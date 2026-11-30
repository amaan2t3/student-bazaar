import React, { useState, useEffect } from 'react';

import teamService from '../../services/teamService';
import Button from '../../components/common/Button';
import { Link } from 'react-router-dom';

export const OurTeam = () => {
  const [teamMembers, setTeamMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    teamService.getTeamMembers()
      .then((res) => {
        if (active) {
          setTeamMembers(res.data || []);
        }
      })
      .catch((err) => {
        if (active) {
          setError(typeof err === 'string' ? err : 'Unable to load team members.');
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">

        {/* ── Page Header ── */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#101827] text-[#D6B779] text-xs font-semibold tracking-wide uppercase">
             Leadership &amp; Engineering
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Meet the Team Powering <span className="text-[#101827]">student</span><span className="text-[#D6B779]">Bazaar</span>
          </h1>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            We are students, software engineers, and campus researchers from top Pakistani institutions committed to revolutionizing how CS &amp; IT undergraduates share, learn, and monetize high-grade academic code.
          </p>
        </div>

        {/* ── Team Grid ── */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm animate-pulse space-y-4">
                <div className="w-24 h-24 bg-slate-200 rounded-full mx-auto" />
                <div className="h-4 bg-slate-200 rounded w-3/4 mx-auto" />
                <div className="h-3 bg-slate-100 rounded w-1/2 mx-auto" />
                <div className="h-16 bg-slate-100 rounded" />
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="p-6 bg-red-50 text-red-700 rounded-2xl border border-red-200 text-center text-sm">
            {error}
          </div>
        ) : teamMembers.length === 0 ? (
          <div className="text-center py-12 text-slate-500 text-sm">
            No team members listed yet. Check back soon!
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member) => (
              <div
                key={member.id}
                className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm hover:shadow-xl hover:border-[#D6B779]/60 transition-all duration-300 flex flex-col justify-between group"
              >
                <div className="space-y-4 text-center">
                  {/* Avatar */}
                  <div className="relative inline-block mx-auto">
                    <img
                      src={member.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400'}
                      alt={member.name}
                      className="w-28 h-28 rounded-full object-cover border-4 border-[#F8F5ED] shadow-md group-hover:scale-105 transition-transform"
                    />
                    <div className="absolute bottom-0 right-0 p-1.5 rounded-full bg-[#101827] text-[#D6B779] shadow-sm">

                    </div>
                  </div>

                  {/* Name & Role */}
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#101827]">
                      {member.name}
                    </h3>
                    <p className="text-xs font-semibold text-[#D6B779] mt-0.5">
                      {member.role}
                    </p>
                  </div>

                  {/* University */}
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-50 border border-slate-200 text-[11px] font-medium text-slate-600">

                    <span>{member.university}</span>
                  </div>

                  {/* Bio */}
                  <p className="text-xs text-slate-500 leading-relaxed text-left line-clamp-4 pt-1">
                    {member.bio}
                  </p>
                </div>

                {/* Social links */}
                <div className="pt-6 mt-4 border-t border-slate-100 flex items-center justify-center gap-3 text-black">
                  {member.linkedin_url && (
                    <a
                      href={member.linkedin_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${member.name}'s LinkedIn profile`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#0A66C2] hover:bg-blue-50 transition-colors"
                      title="LinkedIn"
                    >
                      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M5.2 3.5A2.2 2.2 0 1 1 5.2 8a2.2 2.2 0 0 1 0-4.5ZM3.4 9.7h3.6v10.8H3.4V9.7Zm5.8 0h3.5v1.5h.1c.5-.9 1.7-1.9 3.5-1.9 3.7 0 4.4 2.4 4.4 5.6v5.6h-3.6v-5c0-1.2 0-2.9-1.8-2.9s-2 1.4-2 2.8v5.1H9.2V9.7Z" />
                      </svg>
                      <span className="sr-only">LinkedIn</span>
                    </a>
                  )}
                  {member.github_url && (
                    <a
                      href={member.github_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${member.name}'s GitHub profile`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-800 hover:bg-slate-100 transition-colors"
                      title="GitHub"
                    >
                      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path fillRule="evenodd" d="M12 2.8a9.2 9.2 0 0 0-2.9 17.9c.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.2-3.4-1.2-.5-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 0 1.5 1 1.5 1 .9 1.5 2.4 1.1 3 .8.1-.6.3-1.1.6-1.4-2.2-.3-4.5-1.1-4.5-4.8 0-1.1.4-2 .9-2.7-.1-.2-.4-1.3.1-2.6 0 0 .8-.3 2.7 1a9.3 9.3 0 0 1 4.9 0c1.9-1.3 2.7-1 2.7-1 .5 1.3.2 2.4.1 2.6.6.7.9 1.6.9 2.7 0 3.7-2.3 4.5-4.5 4.8.3.3.6 1 .6 1.9v2.8c0 .3.2.6.7.5A9.2 9.2 0 0 0 12 2.8Z" clipRule="evenodd" />
                      </svg>
                      <span className="sr-only">GitHub</span>
                    </a>
                  )}
                  {member.twitter_url && (
                    <a
                      href={member.twitter_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg hover:bg-slate-100 hover:text-sky-500 transition-colors"
                      title="Twitter"
                    >

                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}



        {/* ── Contact CTA ── */}
        <div className="text-center bg-[#F8F5ED] rounded-3xl p-10 border border-[#D6B779]/30 space-y-4">
          <h3 className="text-2xl font-bold text-slate-900">Want to join or collaborate with our team?</h3>
          <p className="text-slate-600 text-sm max-w-xl mx-auto">
            Whether you want to build campus integrations, become a lead seller, or write technical solutions, we’d love to connect.
          </p>
          <div className="pt-2">
            <Link to="/contact">
              <Button className="px-6 py-3 font-semibold inline-flex items-center gap-2">
                Get in Touch via Contact Page

              </Button>
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
};

export default OurTeam;
