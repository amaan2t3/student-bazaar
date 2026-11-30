import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

import { useAuth } from '../../context/AuthContext';
import orderService from '../../services/orderService';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';

export const MyDownloads = () => {
  const { user } = useAuth();
  const [purchases, setPurchases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Active signed URL vault states: { [projectId]: { signedUrl, expiresAt, secondsRemaining } }
  const [activeTokens, setActiveTokens] = useState({});
  const [generatingForId, setGeneratingForId] = useState(null);

  const fetchPurchases = () => {
    setLoading(true);
    orderService.getMyPurchases()
      .then(res => {
        const paidOrders = res.data || [];
        setPurchases(paidOrders);
        setLoading(false);

        // Prepare the secure ZIP/PPT links automatically for approved orders.
        // The links still expire and can be regenerated with the button below.
        Promise.allSettled(paidOrders.map(async (order) => {
          const project = order.project || {};
          const projectId = project.id || order.project_id;
          const response = await orderService.getSecureDownloadUrl(projectId);
          const { signedUrl, expiresInSeconds, fileName, files = [] } = response.data;
          return [projectId, {
            signedUrl,
            secondsRemaining: expiresInSeconds,
            fileName,
            files,
            title: project.title
          }];
        })).then((results) => {
          const readyTokens = results
            .filter((result) => result.status === 'fulfilled')
            .map((result) => result.value);
          if (readyTokens.length) {
            setActiveTokens((previous) => ({ ...previous, ...Object.fromEntries(readyTokens) }));
          }
        });
      })
      .catch(err => {
        setError(typeof err === 'string' ? err : 'Failed to load purchased packages.');
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchPurchases();
  }, [user]);

  // Request 15-Minute Signed Download URL
  const handleGenerateSignedUrl = async (projectId, projectTitle) => {
    setGeneratingForId(projectId);
    setError('');
    try {
      const res = await orderService.getSecureDownloadUrl(projectId);
      const { signedUrl, expiresInSeconds, fileName, files = [] } = res.data;

      setActiveTokens(prev => ({
        ...prev,
        [projectId]: {
          signedUrl,
          secondsRemaining: expiresInSeconds,
          fileName,
          files,
          title: projectTitle
        }
      }));

      setGeneratingForId(null);
    } catch (err) {
      setGeneratingForId(null);
      setError(typeof err === 'string' ? err : 'Failed to generate signed download token.');
    }
  };

  // Timer tick for active signed tokens
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTokens(prev => {
        const next = {};
        Object.keys(prev).forEach(key => {
          if (prev[key].secondsRemaining > 1) {
            next[key] = {
              ...prev[key],
              secondsRemaining: prev[key].secondsRemaining - 1
            };
          }
        });
        return next;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatTimer = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-soft/30 text-navy text-xs font-semibold mb-1">
             <span>Digital Assets Vault</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            My Purchased Project Downloads
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Access your licensed project packages. Downloads are served via secure, time-expiring cryptographic signed URLs.
          </p>
        </div>

      </div>

      {error && (
        <div className="p-3.5 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-center gap-2">
           <span>{error}</span>
        </div>
      )}


      {/* Purchases List */}
      {loading ? (
        <div className="p-12 text-center text-xs text-slate-400">Loading your purchased packages...</div>
      ) : purchases.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center max-w-md mx-auto space-y-4">

          <h3 className="font-bold text-slate-900 text-base">No purchased projects yet</h3>
          <p className="text-xs text-slate-500">
            Explore our curated catalog to purchase semester projects with complete IEEE documentation.
          </p>
          <Link to="/browse">
            <Button variant="primary" size="sm">
              Browse Marketplace Catalog
            </Button>
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {purchases.map((order) => {
            const proj = order.project || {};
            const projectId = proj.id || order.project_id;
            const activeToken = activeTokens[projectId];

            return (
              <div
                key={order.id}
                className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:border-slate-300 transition-all flex flex-col lg:flex-row items-start justify-between gap-6"
              >
                {/* Left Column: Project Metadata */}
                <div className="space-y-3 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-slate-900 text-base">{proj.title}</span>
                    <span className="bg-ivory text-navy font-semibold text-[10px] px-2 py-0.5 rounded border border-gold-soft">
                      PAID & LICENSED
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600">
                    <span className="font-semibold text-navy-mid bg-ivory px-2 py-0.5 rounded">
                      {proj.degree} &bull; Sem {proj.semester}
                    </span>
                    <span>Course: <strong>{proj.subject}</strong></span>
                    <span className="text-slate-400">&bull;</span>
                    <span>Order: <strong className="font-mono text-slate-900">{order.order_number}</strong></span>
                    <span className="text-slate-400">&bull;</span>
                    <span>Amount: <strong>Rs. {Number(order.total_amount_pkr).toLocaleString()} PKR</strong></span>
                  </div>

                  {/* Included Deliverables Pills */}
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-1.5 text-xs">
                    <div className="font-semibold text-slate-900 text-[11px] uppercase tracking-wider">
                      Included in Your Download Archive:
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px] text-slate-700">
                      <div className="flex items-center gap-1.5">

                        <span>Runnable Source Code (.zip)</span>
                      </div>
                      <div className="flex items-center gap-1.5">

                        <span>Database Script (.sql / schema)</span>
                      </div>
                      <div className="flex items-center gap-1.5">

                        <span>Complete SRS Documentation (PDF)</span>
                      </div>
                      <div className="flex items-center gap-1.5">

                        <span>Viva Defense Presentation Slides</span>
                      </div>
                    </div>
                  </div>

                  {/* Active Signed Token Alert if generated */}
                  {activeToken && (
                    <div className="bg-ivory border border-emerald-300 p-4 rounded-xl text-xs space-y-2 animate-in fade-in">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-navy flex items-center gap-1.5">

                          <span>Signed Token Active: {formatTimer(activeToken.secondsRemaining)}</span>
                        </span>
                        <span className="text-[10px] text-navy-mid font-medium">Auto-expires for security</span>
                      </div>
                      <div className="pt-1 flex flex-wrap items-center gap-2">
                        {(activeToken.files.length ? activeToken.files : [{ signedUrl: activeToken.signedUrl, fileName: activeToken.fileName, type: 'source_archive' }]).map((file) => (
                          <a
                            key={`${file.type}-${file.fileName}`}
                            href={file.signedUrl}
                            download={file.fileName}
                            className="px-3 py-1.5 bg-gold hover:bg-navy-mid text-white rounded-lg font-semibold text-xs inline-flex items-center gap-1.5 shadow-sm"
                          >
                            <span>{file.type === 'presentation' ? 'Download PPT' : 'Download Project ZIP'}</span>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Right Column: Actions */}
                <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-2 shrink-0">
                  <Button
                    variant="primary"
                    size="md"
                    isLoading={generatingForId === projectId}
                    onClick={() => handleGenerateSignedUrl(projectId, proj.title)}
                    className="w-full sm:w-auto shadow-md text-xs sm:text-sm"
                  >
                    {activeToken ? 'Regenerate Signed Token' : 'Generate Secure Download Link'}
                  </Button>

                  <Link to={`/project/${proj.slug}`} target="_blank" className="w-full sm:w-auto">
                    <Button variant="outline" size="sm" className="w-full text-xs">
                      View Setup Guide
                    </Button>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};

export default MyDownloads;
