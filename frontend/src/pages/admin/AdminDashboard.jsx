import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import adminService from '../../services/adminService';
import {
  ArrowRightIcon,
  BookOpenIcon,
  CreditCardIcon,
  DashboardIcon,
  FileTextIcon,
  FolderIcon,
  MessageIcon,
  PlusIcon,
  SettingsIcon,
  UsersIcon
} from '../../components/common/Icons';

const adminSections = [
  {
    title: 'Manage Ready-Made Projects',
    description: 'Review listings, publish seller projects, and manage the ready-made catalog.',
    to: '/admin/projects',
    icon: FolderIcon,
    tone: 'text-blue-700 bg-blue-50'
  },
  {
    title: 'Add Ready-Made Project',
    description: 'Create and publish a project directly from the admin panel.',
    to: '/admin/projects/new',
    icon: PlusIcon,
    tone: 'text-emerald-700 bg-emerald-50'
  },
  {
    title: 'Buyer Custom Requests',
    description: 'Review requests and approve them for seller bidding or reject them.',
    to: '/admin/custom-requests',
    icon: FileTextIcon,
    tone: 'text-violet-700 bg-violet-50'
  },
  {
    title: 'Seller Applications',
    description: 'Verify seller credentials and approve or reject applications.',
    to: '/admin/seller-applications',
    icon: UsersIcon,
    tone: 'text-orange-700 bg-orange-50'
  },
  {
    title: 'Contact Messages & Inquiries',
    description: 'Read and respond to inquiries submitted by students and buyers from the Contact page.',
    to: '/admin/contact-messages',
    badgeKey: 'unread_contact_messages',
    icon: MessageIcon,
    tone: 'text-rose-700 bg-rose-50'
  },
  {
    title: 'Manage Our Team',
    description: 'Add, edit, reorder, or remove team members and campus leads displayed on Our Team page.',
    to: '/admin/team',
    icon: UsersIcon,
    tone: 'text-cyan-700 bg-cyan-50'
  },
  {
    title: 'Contact Page Settings',
    description: 'Update support email, phone numbers, university hub address, and operating hours.',
    to: '/admin/contact-settings',
    icon: SettingsIcon,
    tone: 'text-slate-700 bg-slate-100'
  },
  {
    title: 'Subject Notes Library',
    description: 'Add, update, or remove computing notes organized by degree, semester, and subject.',
    to: '/admin/notes',
    icon: BookOpenIcon,
    tone: 'text-indigo-700 bg-indigo-50'
  },
  {
    title: 'CV & Document Templates',
    description: 'Upload and publish ready-made CV designs that students can edit and download.',
    to: '/admin/resume-templates',
    icon: FileTextIcon,
    tone: 'text-fuchsia-700 bg-fuchsia-50'
  },
  {
    title: 'Payment Proof Reviews',
    description: 'Review EasyPaisa, JazzCash, and 1Bill screenshots before releasing project downloads.',
    to: '/admin/payment-reviews',
    icon: CreditCardIcon,
    tone: 'text-amber-700 bg-amber-50'
  }
];

const formatPKR = (amount) => `PKR ${Number(amount || 0).toLocaleString()}`;

export const AdminDashboard = () => {
  const [totals, setTotals] = useState(null);
  const [loadingTotals, setLoadingTotals] = useState(true);
  const [statsError, setStatsError] = useState('');

  useEffect(() => {
    let active = true;
    adminService.getDashboardStats()
      .then((data) => {
        if (active) setTotals(data);
      })
      .catch((error) => {
        if (active) setStatsError(typeof error === 'string' ? error : 'Failed to load dashboard totals.');
      })
      .finally(() => {
        if (active) setLoadingTotals(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <header className="pb-4 border-b border-slate-200">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 text-gold-soft text-xs font-semibold mb-2">
          <DashboardIcon className="h-3.5 w-3.5" />
          Admin Control Panel
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Administration Dashboard</h1>
        <p className="text-sm text-slate-500 mt-1 max-w-2xl">Manage projects, payment proofs, buyer requests, seller applications, messages, notes, and platform settings from one place.</p>
      </header>

      {statsError && (
        <div role="alert" className="p-3.5 bg-red-50 border border-red-200 rounded-xl text-sm text-red-700 flex items-center gap-2">

          {statsError}
        </div>
      )}

      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4" aria-label="Platform totals">
        <article className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:border-slate-300 transition-colors">
          <div className="flex items-center gap-2 text-slate-500"><CreditCardIcon className="h-4 w-4" /><p className="text-xs font-semibold uppercase tracking-wide">Paid order revenue</p></div>
          <p className="mt-2 text-2xl font-extrabold text-slate-900">
            {loadingTotals ? 'Loading…' : formatPKR(totals?.total_paid_revenue)}
          </p>
          <p className="mt-1 text-xs text-slate-500">Sum of orders marked paid.</p>
        </article>

        <article className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:border-slate-300 transition-colors">
          <div className="flex items-center gap-2 text-slate-500"><FileTextIcon className="h-4 w-4" /><p className="text-xs font-semibold uppercase tracking-wide">Total custom request budgets</p></div>
          <p className="mt-2 text-2xl font-extrabold text-slate-900">
            {loadingTotals ? 'Loading…' : formatPKR(totals?.total_request_budget)}
          </p>
          <p className="mt-1 text-xs text-slate-500">Combined budgets submitted by buyers.</p>
        </article>

        <Link
          to="/admin/contact-messages"
          className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:border-[#D6B779] transition-colors group"
        >
          <div className="flex items-center justify-between">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500"><MessageIcon className="h-4 w-4" />New Contact Inquiries</p>
            {totals?.unread_contact_messages > 0 && (
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse" />
            )}
          </div>
          <p className="mt-2 text-2xl font-extrabold text-slate-900 flex items-center gap-2">
            {loadingTotals ? 'Loading…' : (totals?.unread_contact_messages ?? 0)}
            <span className="text-xs font-normal text-slate-400">unread</span>
          </p>
          <p className="mt-1 text-xs text-amber-600 font-medium group-hover:underline">
            View incoming messages &rarr;
          </p>
        </Link>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4" aria-label="Admin tools">
        {adminSections.map(({ title, description, to, badgeKey, icon: Icon, tone }) => {
          const badgeVal = badgeKey && totals ? totals[badgeKey] : null;

          return (
            <Link
              key={to}
              to={to}
              className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:-translate-y-0.5 hover:border-gold hover:shadow-md transition-all group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${tone}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  {badgeVal > 0 && (
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-500 text-white">
                      {badgeVal} new
                    </span>
                  )}
                </div>
                <h2 className="font-bold text-slate-900 group-hover:text-black">{title}</h2>
                <p className="text-sm text-slate-500 mt-2 min-h-10">{description}</p>
              </div>
              <span className="inline-flex items-center gap-1 text-sm font-semibold text-navy-mid mt-4">
                Open <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          );
        })}
      </section>
    </main>
  );
};

export default AdminDashboard;
