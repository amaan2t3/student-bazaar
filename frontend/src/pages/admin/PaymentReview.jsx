import React, { useEffect, useState } from 'react';
import adminService from '../../services/adminService';
import Button from '../../components/common/Button';

const methodLabel = (method) => ({
  easypaisa_simulated: 'EasyPaisa',
  jazzcash_simulated: 'JazzCash',
  bank_transfer: '1Bill'
}[method] || method);

const formatDateTime = (value) => value
  ? new Intl.DateTimeFormat('en-PK', {
    dateStyle: 'medium',
    timeStyle: 'short'
  }).format(new Date(value))
  : 'Not available';

const statusLabel = (status) => ({
  pending_review: 'Pending review',
  successful: 'Approved',
  rejected: 'Rejected'
}[status] || status || 'Unknown');

const statusClass = (status) => ({
  pending_review: 'bg-amber-50 text-amber-800 border-amber-200',
  successful: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  rejected: 'bg-red-50 text-red-800 border-red-200'
}[status] || 'bg-slate-50 text-slate-700 border-slate-200');

export const PaymentReview = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [busyId, setBusyId] = useState(null);
  const [success, setSuccess] = useState('');

  const loadReviews = () => {
    setLoading(true);
    adminService.getPaymentReviews()
      .then((response) => setReviews(response.data || []))
      .catch((err) => setError(typeof err === 'string' ? err : 'Failed to load payment proofs.'))
      .finally(() => setLoading(false));
  };

  useEffect(() => { loadReviews(); }, []);

  const review = async (item, decision) => {
    setBusyId(item.id);
    setError('');
    setSuccess('');
    try {
      await adminService.reviewPayment(item.id, decision);
      setReviews((current) => current.map((reviewItem) => (
        reviewItem.id === item.id
          ? { ...reviewItem, status: decision === 'approve' ? 'successful' : 'rejected' }
          : reviewItem
      )));
      setSuccess(decision === 'approve'
        ? `${item.projectTitle} approved. The buyer can now generate secure ZIP/PPT downloads from My Downloads.`
        : `${item.projectTitle} payment proof rejected.`);
    } catch (err) {
      setError(typeof err === 'string' ? err : 'Unable to review this payment.');
    } finally {
      setBusyId(null);
    }
  };

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <header className="border-b border-slate-200 pb-5">
        <p className="text-xs font-bold uppercase tracking-wider text-amber-700">Manual payment control</p>
        <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold text-slate-900">Payment Proof Reviews</h1>
      <p className="mt-2 text-sm text-slate-500">Review payment screenshots. Approved payments unlock ZIP/PPT downloads, and the complete payment history remains available after refresh.</p>
      </header>

      {error && <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</div>}
      {success && <div role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800">{success}</div>}
      {loading && <p className="text-sm text-slate-500">Loading payment proofs…</p>}
      {!loading && !reviews.length && <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">No payment proofs have been submitted yet.</div>}

      <section className="grid gap-4">
        {reviews.map((item) => (
          <article key={item.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm grid gap-5 md:grid-cols-[minmax(0,1fr)_260px]">
            <div className="space-y-3 text-sm">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-bold text-slate-900">{item.projectTitle}</h2>
                <span className="rounded-full bg-amber-50 px-2 py-1 text-xs font-semibold text-amber-800">{methodLabel(item.payment_method)}</span>
                <span className={`rounded-full border px-2 py-1 text-xs font-semibold ${statusClass(item.status)}`}>{statusLabel(item.status)}</span>
              </div>
              <div className="grid gap-2 sm:grid-cols-2 rounded-xl bg-slate-50 border border-slate-200 p-3 text-xs">
                <p><span className="text-slate-500">Buyer:</span> <strong className="text-slate-800">{item.buyerName}</strong></p>
                <p><span className="text-slate-500">Order:</span> <strong className="font-mono text-slate-800">{item.orderNumber}</strong></p>
                <p><span className="text-slate-500">Amount:</span> <strong className="text-slate-800">PKR {Number(item.amount_pkr || 0).toLocaleString()}</strong></p>
                <p><span className="text-slate-500">Reference:</span> <strong className="font-mono text-slate-800">{item.transaction_reference || '—'}</strong></p>
                <p className="sm:col-span-2"><span className="text-slate-500">Submitted:</span> <strong className="text-slate-800">{formatDateTime(item.created_at)}</strong></p>
              </div>
              <div className="flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs">
                <span className="font-semibold text-amber-900">Receipt file:</span>
                <span className="truncate text-amber-800">{item.payment_proof_name || 'Unnamed screenshot'}</span>
              </div>
            </div>
            <div className="space-y-3">
              {item.proofUrl ? (
                <a href={item.proofUrl} target="_blank" rel="noreferrer" className="block overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                  <img src={item.proofUrl} alt={`Payment screenshot for ${item.projectTitle}`} className="h-44 w-full object-contain" />
                  <span className="block border-t border-slate-200 bg-white px-3 py-2 text-center text-xs font-semibold text-blue-700">Open full screenshot</span>
                </a>
              ) : <div className="flex h-44 items-center justify-center rounded-xl border border-red-200 bg-red-50 text-center text-xs text-red-600">Screenshot unavailable</div>}
              {item.status === 'pending_review' ? (
                <div className="flex flex-col gap-2">
                  <Button variant="primary" isLoading={busyId === item.id} onClick={() => review(item, 'approve')}>Approve & unlock</Button>
                  <Button variant="ghost" disabled={busyId === item.id} onClick={() => review(item, 'reject')}>Reject proof</Button>
                </div>
              ) : (
                <p className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-center text-xs text-slate-600">This payment has already been reviewed.</p>
              )}
            </div>
          </article>
        ))}
      </section>
    </main>
  );
};

export default PaymentReview;
