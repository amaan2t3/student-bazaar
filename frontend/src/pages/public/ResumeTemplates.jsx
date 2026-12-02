import React, { useMemo, useState } from 'react';

import Button from '../../components/common/Button';

const TEMPLATE_STYLES = {
  classic: { name: 'Classic', accent: '#0F172A', label: 'Clean and formal' },
  modern: { name: 'Modern', accent: '#C89D42', label: 'Warm academic accent' },
  minimal: { name: 'Minimal', accent: '#0F766E', label: 'Quiet and direct' }
};

const INITIAL_RESUME = {
  name: 'Your Name',
  role: 'Computer Science Student',
  email: 'your.email@example.com',
  phone: '+92 300 0000000',
  location: 'Lahore, Pakistan',
  summary: 'Motivated computing student with a focus on building reliable software, learning from practical projects, and contributing to thoughtful teams.',
  skills: 'JavaScript, React, Python, SQL, Git',
  education: 'BS Computer Science — Your University | 2022–2026',
  experience: 'Project Developer — StudentBazaar\nBuilt academic web applications with clean interfaces, documented APIs, and reusable components.'
};

const escapeHtml = (value) => value.replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;'
}[character]));

export const ResumeTemplates = () => {
  const [template, setTemplate] = useState('classic');
  const [resume, setResume] = useState(INITIAL_RESUME);
  const style = TEMPLATE_STYLES[template];

  const updateField = (field, value) => setResume((current) => ({ ...current, [field]: value }));

  const downloadTemplate = () => {
    const html = `<!doctype html><html><head><meta charset="utf-8"><title>${escapeHtml(resume.name)} - CV</title><style>body{font-family:Arial,sans-serif;color:#1e293b;max-width:850px;margin:40px auto;padding:0 24px;line-height:1.55}h1{color:${style.accent};margin-bottom:4px}h2{color:${style.accent};font-size:14px;border-bottom:1px solid #e2e8f0;padding-bottom:6px;margin-top:26px}p{white-space:pre-line}.meta{color:#64748b;font-size:14px}.skills span{display:inline-block;background:#f1f5f9;border-radius:14px;padding:4px 10px;margin:3px;font-size:13px}</style></head><body><h1>${escapeHtml(resume.name)}</h1><strong>${escapeHtml(resume.role)}</strong><p class="meta">${escapeHtml(resume.email)} · ${escapeHtml(resume.phone)} · ${escapeHtml(resume.location)}</p><h2>Profile</h2><p>${escapeHtml(resume.summary)}</p><h2>Skills</h2><p class="skills">${resume.skills.split(',').map((skill) => `<span>${escapeHtml(skill.trim())}</span>`).join('')}</p><h2>Education</h2><p>${escapeHtml(resume.education)}</p><h2>Experience</h2><p>${escapeHtml(resume.experience)}</p></body></html>`;
    const url = URL.createObjectURL(new Blob([html], { type: 'text/html' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `${resume.name.trim().replace(/\s+/g, '-').toLowerCase() || 'student-cv'}-template.html`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const skills = useMemo(() => resume.skills.split(',').map((skill) => skill.trim()).filter(Boolean), [resume.skills]);

  return (
    <div className="marketplace-page space-y-8">
      <header className="max-w-3xl">
        <span className="marketplace-eyebrow">Free career resources</span>
        <h1 className="marketplace-page-title">Resume &amp; CV Templates</h1>
        <p className="mt-3 text-sm leading-7 text-slate-600">
          Choose a clean student-ready layout, edit your details, and download a free HTML template you can open, print, or adapt for applications.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <section className="marketplace-panel p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-lg font-semibold text-navy">Edit your template</h2>
              <p className="mt-1 text-xs text-slate-500">Your changes update the preview instantly.</p>
            </div>
            <span className="rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-700">Free download</span>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-2">
            {Object.entries(TEMPLATE_STYLES).map(([key, item]) => (
              <button key={key} type="button" onClick={() => setTemplate(key)} className={`rounded-lg border px-2 py-3 text-left transition-colors ${template === key ? 'border-gold bg-gold-soft' : 'border-slate-200 bg-white hover:border-gold/50'}`}>
                <span className="block h-1.5 rounded-full" style={{ backgroundColor: item.accent }} />
                <span className="mt-2 block text-xs font-semibold text-navy">{item.name}</span>
                <span className="mt-1 block text-[10px] text-slate-500">{item.label}</span>
              </button>
            ))}
          </div>

          <div className="mt-5 space-y-3">
            {[
              ['name', 'Full name'], ['role', 'Professional title'], ['email', 'Email address'],
              ['phone', 'Phone number'], ['location', 'Location'], ['education', 'Education']
            ].map(([field, label]) => (
              <label key={field} className="block text-xs font-semibold text-slate-700">
                {label}
                <input value={resume[field]} onChange={(event) => updateField(field, event.target.value)} className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-normal text-slate-800 outline-none transition-colors focus:border-gold focus:bg-white" />
              </label>
            ))}
            <label className="block text-xs font-semibold text-slate-700">
              Profile summary
              <textarea rows={3} value={resume.summary} onChange={(event) => updateField('summary', event.target.value)} className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-normal text-slate-800 outline-none focus:border-gold focus:bg-white" />
            </label>
            <label className="block text-xs font-semibold text-slate-700">
              Skills <span className="font-normal text-slate-400">(comma separated)</span>
              <input value={resume.skills} onChange={(event) => updateField('skills', event.target.value)} className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-normal text-slate-800 outline-none focus:border-gold focus:bg-white" />
            </label>
            <label className="block text-xs font-semibold text-slate-700">
              Experience
              <textarea rows={4} value={resume.experience} onChange={(event) => updateField('experience', event.target.value)} className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-normal text-slate-800 outline-none focus:border-gold focus:bg-white" />
            </label>
          </div>
        </section>

        <section className="marketplace-panel bg-slate-100/70 p-4 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Live preview</span>
              <h2 className="text-lg font-semibold text-navy">{style.name} CV</h2>
            </div>
            <Button size="sm" variant="primary" onClick={downloadTemplate}>Download free template</Button>
          </div>
          <article className="min-h-[680px] bg-white p-6 shadow-sm sm:p-10" style={{ borderTop: `5px solid ${style.accent}` }}>
            <h1 className="text-3xl font-bold text-navy">{resume.name}</h1>
            <p className="mt-1 font-semibold" style={{ color: style.accent }}>{resume.role}</p>
            <p className="mt-3 text-xs leading-5 text-slate-500">{resume.email} · {resume.phone} · {resume.location}</p>
            <div className="mt-8 space-y-6 text-sm text-slate-600">
              <div><h3 className="border-b border-slate-200 pb-2 text-xs font-bold uppercase tracking-wider" style={{ color: style.accent }}>Profile</h3><p className="mt-3 leading-7">{resume.summary}</p></div>
              <div><h3 className="border-b border-slate-200 pb-2 text-xs font-bold uppercase tracking-wider" style={{ color: style.accent }}>Skills</h3><div className="mt-3 flex flex-wrap gap-2">{skills.map((skill) => <span key={skill} className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-700">{skill}</span>)}</div></div>
              <div><h3 className="border-b border-slate-200 pb-2 text-xs font-bold uppercase tracking-wider" style={{ color: style.accent }}>Education</h3><p className="mt-3 whitespace-pre-line leading-7">{resume.education}</p></div>
              <div><h3 className="border-b border-slate-200 pb-2 text-xs font-bold uppercase tracking-wider" style={{ color: style.accent }}>Experience</h3><p className="mt-3 whitespace-pre-line leading-7">{resume.experience}</p></div>
            </div>
          </article>
        </section>
      </div>
    </div>
  );
};

export default ResumeTemplates;
