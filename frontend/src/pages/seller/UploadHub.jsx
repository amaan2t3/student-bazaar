import React from 'react';
import { Link } from 'react-router-dom';

import Button from '../../components/common/Button';

const uploadOptions = [
  { title: 'Project package', description: 'List a complete project with source code, documentation, screenshots, and a setup guide.', to: '/seller/add-project', action: 'Upload project', accent: 'bg-navy' },
  { title: 'CV or resume template', description: 'Share a polished editable resume template for students and early-career applicants.', to: '/resume-templates', action: 'Open templates', accent: 'bg-gold' },
  { title: 'Subject notes', description: 'Prepare lecture notes, revision sheets, and study material for the academic resource library.', to: '/contact', action: 'Submit notes', accent: 'bg-emerald-700' }
];

export const UploadHub = () => (
  <div className="marketplace-page space-y-8">
    <header className="max-w-2xl">
      <span className="marketplace-eyebrow">Creator workspace</span>
      <h1 className="marketplace-page-title">Upload to StudentBazaar</h1>
      <p className="mt-3 text-sm leading-7 text-slate-600">Choose what you want to share. Projects continue through the verified seller listing workflow, while templates and notes are prepared for review.</p>
    </header>

    <div className="grid gap-5 md:grid-cols-3">
      {uploadOptions.map((option) => (
        <article key={option.title} className="marketplace-panel flex flex-col overflow-hidden">
          <div className={`${option.accent} p-5 text-white`}><span className="text-xs font-semibold uppercase tracking-wider text-white/65">Upload type</span><h2 className="mt-2 text-xl font-semibold">{option.title}</h2></div>
          <div className="flex flex-1 flex-col p-5"><p className="text-sm leading-6 text-slate-600">{option.description}</p><Link to={option.to} className="mt-6"><Button variant={option.title === 'Project package' ? 'primary' : 'outline'} size="sm">{option.action}</Button></Link></div>
        </article>
      ))}
    </div>

    <div className="rounded-xl border border-gold-border bg-gold-soft p-5 text-sm text-navy">
      <strong className="font-semibold">Creator review standard:</strong> Upload original, useful material with clear titles, accurate descriptions, and files that open correctly. StudentBazaar reviews submissions before publishing them.
    </div>
  </div>
);

export default UploadHub;
