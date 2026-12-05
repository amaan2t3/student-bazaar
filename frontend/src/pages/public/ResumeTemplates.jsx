import React, { useEffect, useMemo, useRef, useState } from 'react';

import Button from '../../components/common/Button';
import resumeTemplateService from '../../services/resumeTemplateService';
import TemplatePreviewModal from '../../components/templates/TemplatePreviewModal';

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

const drawWrappedText = (context, text, x, y, maxWidth, lineHeight, maxLines = 20) => {
  const words = text.split(/\s+/);
  let line = '';
  let lineCount = 0;
  words.forEach((word) => {
    const nextLine = line ? `${line} ${word}` : word;
    if (context.measureText(nextLine).width > maxWidth && line) {
      context.fillText(line, x, y + lineCount * lineHeight);
      line = word;
      lineCount += 1;
    } else {
      line = nextLine;
    }
  });
  if (line && lineCount < maxLines) context.fillText(line, x, y + lineCount * lineHeight);
  return y + Math.min(lineCount + 1, maxLines) * lineHeight;
};

export const ResumeTemplates = () => {
  const [templates, setTemplates] = useState([]);
  const [template, setTemplate] = useState('');
  const [resume, setResume] = useState(INITIAL_RESUME);
  const [loadingTemplates, setLoadingTemplates] = useState(true);
  const [templateError, setTemplateError] = useState('');
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [pricingFilter, setPricingFilter] = useState('All');
  const [previewTemplate, setPreviewTemplate] = useState(null);
  const editorRef = useRef(null);
  const [customAccent, setCustomAccent] = useState('');
  const [fontScale, setFontScale] = useState(1);
  const [canvasZoom, setCanvasZoom] = useState(1);
  const [activeField, setActiveField] = useState('name');
  const selectedTemplate = templates.find((item) => item.id === template) || templates[0];
  const style = selectedTemplate ? {
    name: selectedTemplate.title,
    accent: selectedTemplate.accent_color || '#0F172A',
    label: selectedTemplate.description || 'Ready-made editable CV design',
    layout: selectedTemplate.layout || 'classic',
    previewUrl: selectedTemplate.preview_image_url || selectedTemplate.file_url,
    fileUrl: selectedTemplate.file_url,
    fileType: selectedTemplate.file_type,
    category: selectedTemplate.category,
    pricingType: selectedTemplate.pricing_type,
    featured: selectedTemplate.is_featured
  } : null;
  const accent = customAccent || style?.accent || '#0F172A';

  useEffect(() => {
    setCustomAccent('');
    setFontScale(1);
    setCanvasZoom(1);
    setActiveField('name');
  }, [selectedTemplate?.id]);

  const categories = useMemo(() => ['All', ...new Set(templates.map((item) => item.category).filter(Boolean))], [templates]);
  const visibleTemplates = useMemo(() => templates.filter((item) => {
    const matchesSearch = `${item.title} ${item.description || ''} ${(item.tags || []).join(' ')}`.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = categoryFilter === 'All' || item.category === categoryFilter;
    const matchesPricing = pricingFilter === 'All' || item.pricing_type === pricingFilter.toLowerCase();
    return matchesSearch && matchesCategory && matchesPricing;
  }), [templates, search, categoryFilter, pricingFilter]);

  useEffect(() => {
    let active = true;
    resumeTemplateService.getPublished()
      .then((response) => {
        if (!active) return;
        const published = response.data || [];
        setTemplates(published);
        setTemplate(published[0]?.id || '');
      })
      .catch((error) => {
        if (active) setTemplateError(typeof error === 'string' ? error : 'CV templates are unavailable right now.');
      })
      .finally(() => { if (active) setLoadingTemplates(false); });
    return () => { active = false; };
  }, []);

  const updateField = (field, value) => setResume((current) => ({ ...current, [field]: value }));

  const editable = (field) => ({
    contentEditable: true,
    suppressContentEditableWarning: true,
    onFocus: () => setActiveField(field),
    onBlur: (event) => updateField(field, event.currentTarget.textContent || '')
  });

  const startEditing = (id) => {
    setTemplate(id);
    setPreviewTemplate(null);
    window.setTimeout(() => editorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
  };

  const downloadJpeg = () => {
    if (!style) return;
    const canvas = document.createElement('canvas');
    canvas.width = 1400;
    canvas.height = 1900;
    const context = canvas.getContext('2d');
    const padding = 100;
    context.fillStyle = '#ffffff';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = accent;
    context.fillRect(0, 0, canvas.width, style.layout === 'sidebar' ? canvas.height : 22);
    if (style.layout === 'sidebar') {
      context.fillStyle = accent;
      context.fillRect(0, 0, 390, canvas.height);
      context.fillStyle = '#ffffff';
      context.font = '700 54px Arial';
      let y = 150;
      y = drawWrappedText(context, resume.name, padding, y, 230, 64, 3);
      context.font = '500 24px Arial';
      y = drawWrappedText(context, resume.role, padding, y + 30, 230, 34, 3);
      context.font = '400 20px Arial';
      drawWrappedText(context, `${resume.email} · ${resume.phone} · ${resume.location}`, padding, y + 70, 230, 30, 5);
      context.fillStyle = '#1e293b';
      context.font = '700 28px Arial';
      context.fillText('Profile', 470, 150);
      context.font = '400 24px Arial';
      let mainY = drawWrappedText(context, resume.summary, 470, 200, 800, 36, 6);
      context.fillStyle = accent;
      context.font = '700 28px Arial';
      context.fillText('Experience', 470, mainY + 55);
      context.fillStyle = '#1e293b';
      context.font = '400 24px Arial';
      mainY = drawWrappedText(context, resume.experience, 470, mainY + 105, 800, 36, 12);
      context.fillStyle = accent;
      context.font = '700 28px Arial';
      context.fillText('Education', 470, mainY + 55);
      context.fillStyle = '#1e293b';
      context.font = '400 24px Arial';
      drawWrappedText(context, resume.education, 470, mainY + 105, 800, 36, 6);
    } else {
      context.fillStyle = '#0f172a';
      context.font = '700 58px Arial';
      context.fillText(resume.name, padding, 145);
      context.fillStyle = style.accent;
      context.font = '600 28px Arial';
      context.fillText(resume.role, padding, 195);
      context.fillStyle = '#64748b';
      context.font = '400 22px Arial';
      context.fillText(`${resume.email} · ${resume.phone} · ${resume.location}`, padding, 245);
      let y = 350;
      ['Profile', 'Skills', 'Education', 'Experience'].forEach((section) => {
        context.fillStyle = accent;
        context.font = '700 25px Arial';
        context.fillText(section, padding, y);
        context.fillStyle = '#1e293b';
        context.font = '400 23px Arial';
        const content = section === 'Profile' ? resume.summary : section === 'Skills' ? resume.skills : section === 'Education' ? resume.education : resume.experience;
        y = drawWrappedText(context, content, padding, y + 42, canvas.width - padding * 2, 35, 8) + 65;
      });
    }
    const fileName = `${resume.name.trim().replace(/\s+/g, '-').toLowerCase() || 'student-cv'}-template.jpg`;
    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = fileName;
      link.click();
      URL.revokeObjectURL(url);
    }, 'image/jpeg', 0.92);
  };

  const printToPdf = () => window.print();

  const skills = useMemo(() => resume.skills.split(',').map((skill) => skill.trim()).filter(Boolean), [resume.skills]);

  return (
    <div className="marketplace-page space-y-8">
      <header className="max-w-3xl">
        <span className="marketplace-eyebrow">Free career resources</span>
        <h1 className="marketplace-page-title">Resume &amp; CV Templates</h1>
        <p className="mt-3 text-sm leading-7 text-slate-600">
          Choose a ready-made CV uploaded by our admin team, replace the sample details with your own information, and download your finished CV as a PDF or JPEG for free.
        </p>
      </header>

      {templateError && <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{templateError}</div>}
      {loadingTemplates && <div className="marketplace-panel p-8 text-center text-sm text-slate-500">Loading ready-made CV templates…</div>}
      {!loadingTemplates && !style && <div className="marketplace-panel p-10 text-center"><h2 className="text-lg font-semibold text-navy">Templates are coming soon</h2><p className="mt-2 text-sm text-slate-500">The admin team has not published a CV template yet.</p></div>}

      {style && <div className="grid gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <section ref={editorRef} id="cv-editor" className="marketplace-panel scroll-mt-24 p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-lg font-semibold text-navy">Edit your template</h2>
              <p className="mt-1 text-xs text-slate-500">Your changes update the preview instantly.</p>
            </div>
            <span className={`rounded-full px-3 py-1 text-[11px] font-semibold ${style.pricingType === 'premium' ? 'bg-amber-50 text-amber-700' : 'bg-emerald-50 text-emerald-700'}`}>{style.pricingType === 'premium' ? 'Premium template' : 'Free download'}</span>
          </div>

          <div className="mt-5 grid gap-2 sm:grid-cols-[1fr_auto_auto]">
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search CV templates…" className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-gold focus:bg-white" />
            <select value={categoryFilter} onChange={(event) => setCategoryFilter(event.target.value)} className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-gold"><option value="All">All categories</option>{categories.filter((category) => category !== 'All').map((category) => <option key={category}>{category}</option>)}</select>
            <select value={pricingFilter} onChange={(event) => setPricingFilter(event.target.value)} className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-gold"><option>All</option><option>Free</option><option>Premium</option></select>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {visibleTemplates.map((item) => (
              <div key={item.id} className={`rounded-xl border p-2 transition-all ${template === item.id ? 'border-gold bg-gold-soft shadow-sm ring-2 ring-gold/20' : 'border-slate-200 bg-white hover:border-gold/50 hover:shadow-sm'}`}>
              <button type="button" onClick={() => setTemplate(item.id)} className="w-full text-left">
                <span className="relative block h-24 overflow-hidden rounded-lg border border-slate-100 bg-white" style={{ borderTopColor: item.accent_color || '#0F172A', borderTopWidth: item.layout === 'minimal' ? 1 : 4 }}>
                  {(item.preview_image_url || item.file_url) && /\.(png|jpe?g|webp|gif|svg)(\?|$)/i.test(item.preview_image_url || item.file_url) && <img src={item.preview_image_url || item.file_url} alt="" className="absolute inset-0 h-full w-full object-cover opacity-80" />}
                  {item.layout === 'sidebar' && <span className="absolute inset-y-0 left-0 w-1/3" style={{ backgroundColor: item.accent_color || '#0F172A' }} />}
                  {item.layout === 'creative' && <span className="absolute left-0 top-0 h-1/2 w-full" style={{ backgroundColor: item.accent_color || '#0F172A' }} />}
                  {item.layout === 'modern' && <span className="absolute right-2 top-2 h-5 w-5 rounded-full" style={{ backgroundColor: item.accent_color || '#0F172A' }} />}
                  <span className={`absolute ${item.layout === 'sidebar' ? 'left-1/2' : 'left-3'} top-3 block h-2 w-12 rounded-full ${item.layout === 'creative' ? 'bg-white/80' : 'bg-slate-800/80'}`} />
                  <span className={`absolute ${item.layout === 'sidebar' ? 'left-1/2' : 'left-3'} top-7 block h-1.5 w-20 rounded-full ${item.layout === 'creative' ? 'bg-white/50' : 'bg-slate-300'}`} />
                  <span className={`absolute ${item.layout === 'sidebar' ? 'left-1/2' : 'left-3'} top-14 block h-1 w-24 rounded-full ${item.layout === 'creative' ? 'bg-slate-300' : 'bg-slate-200'}`} />
                  <span className={`absolute ${item.layout === 'sidebar' ? 'left-1/2' : 'left-3'} top-[4.25rem] block h-1 w-16 rounded-full ${item.layout === 'creative' ? 'bg-slate-200' : 'bg-slate-200'}`} />
                </span>
                <span className="mt-2 block text-xs font-semibold text-navy">{item.title}</span>
                <span className="mt-1 block text-[10px] leading-4 text-slate-500">{item.description || 'Ready-made editable CV design'}</span>
                <span className="mt-2 flex gap-1.5"><span className="rounded-full bg-slate-100 px-2 py-0.5 text-[9px] text-slate-600">{item.category}</span><span className={`rounded-full px-2 py-0.5 text-[9px] ${item.pricing_type === 'premium' ? 'bg-amber-50 text-amber-700' : 'bg-emerald-50 text-emerald-700'}`}>{item.pricing_type === 'premium' ? 'Premium' : 'Free'}</span></span>
              </button>
              <div className="mt-2 flex items-center gap-3"><button type="button" onClick={() => setPreviewTemplate(item)} className="text-[11px] font-semibold text-navy-mid hover:text-navy">Preview uploaded file</button><button type="button" onClick={() => startEditing(item.id)} className="text-[11px] font-semibold text-gold-dark hover:text-navy">Edit CV →</button></div>
              </div>
            ))}
          </div>
          {!visibleTemplates.length && <p className="mt-4 rounded-lg bg-slate-50 p-4 text-center text-xs text-slate-500">No templates match your filters.</p>}

          <div className="mt-5 flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3">
            <div><p className="text-xs font-semibold text-navy">Edit on the canvas</p><p className="mt-1 text-[11px] text-slate-500">Click any name, title, or section in the CV to type directly.</p></div>
            <button type="button" onClick={() => { setCustomAccent(''); setFontScale(1); setCanvasZoom(1); }} className="shrink-0 text-[11px] font-semibold text-slate-500 hover:text-navy">Reset design</button>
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
            <div className="flex flex-wrap justify-end gap-2">
              <Button size="sm" variant="primary" onClick={printToPdf}>Download PDF</Button>
              <Button size="sm" variant="outline" onClick={downloadJpeg}>Download JPEG</Button>
            </div>
          </div>
          <div className="mb-3 flex flex-wrap items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"><span className="mr-auto font-semibold text-slate-600">Design controls</span><label className="flex items-center gap-1.5 text-slate-500">Accent <input type="color" value={accent} onChange={(event) => setCustomAccent(event.target.value)} className="h-6 w-7 cursor-pointer rounded border-0 p-0" /></label><label className="flex items-center gap-1.5 text-slate-500">Text size <select value={fontScale} onChange={(event) => setFontScale(Number(event.target.value))} className="rounded border border-slate-200 px-1.5 py-1"><option value="0.9">Small</option><option value="1">Normal</option><option value="1.12">Large</option></select></label><label className="flex items-center gap-1.5 text-slate-500">Canvas <select value={canvasZoom} onChange={(event) => setCanvasZoom(Number(event.target.value))} className="rounded border border-slate-200 px-1.5 py-1"><option value="0.85">85%</option><option value="1">100%</option><option value="1.15">115%</option></select></label></div>
          <div className="overflow-auto rounded-xl bg-slate-200/70 p-3 sm:p-6"><article className={`resume-print-sheet resume-template-${style.layout} mx-auto min-h-[680px] origin-top bg-white p-6 shadow-sm transition-transform sm:p-10 ${style.layout === 'sidebar' ? 'grid grid-cols-[150px_minmax(0,1fr)] gap-6 sm:grid-cols-[190px_minmax(0,1fr)]' : ''}`} style={{ transform: `scale(${canvasZoom})`, marginBottom: `${(canvasZoom - 1) * 680}px`, fontSize: `${fontScale}em`, ...(style.layout === 'sidebar' ? { borderLeft: `8px solid ${accent}` } : style.layout === 'minimal' ? { borderTop: `1px solid ${accent}` } : { borderTop: `5px solid ${accent}` }) }}>
            {style.layout === 'sidebar' && <aside className="-ml-6 -my-6 bg-slate-900 px-4 py-8 text-white sm:-ml-10 sm:-my-10 sm:px-6 sm:py-10"><h1 {...editable('name')} className={`break-words text-2xl font-bold outline-none sm:text-3xl ${activeField === 'name' ? 'ring-1 ring-gold/60' : ''}`}>{resume.name}</h1><p {...editable('role')} className={`mt-2 text-xs leading-5 text-white/70 outline-none ${activeField === 'role' ? 'ring-1 ring-gold/60' : ''}`}>{resume.role}</p><p className="mt-6 break-words text-[11px] leading-5 text-white/65">{resume.email}<br />{resume.phone}<br />{resume.location}</p><h3 className="mt-8 border-b border-white/20 pb-2 text-[10px] font-bold uppercase tracking-wider text-white/70">Skills</h3><div className="mt-3 space-y-2 text-[11px] text-white/80">{skills.map((skill) => <p key={skill}>{skill}</p>)}</div></aside>}
            <div className={style.layout === 'sidebar' ? '' : ''}>
              {style.layout !== 'sidebar' && <div className={style.layout === 'creative' ? 'rounded-xl p-5 text-white' : style.layout === 'modern' ? 'rounded-xl bg-amber-50 p-5' : style.layout === 'minimal' ? 'border-b border-slate-200 pb-6' : ''} style={style.layout === 'creative' ? { backgroundColor: accent } : undefined}><h1 {...editable('name')} className={`text-3xl font-bold outline-none ${style.layout === 'creative' ? 'text-white' : 'text-navy'} ${activeField === 'name' ? 'ring-1 ring-gold/60' : ''}`}>{resume.name}</h1><p {...editable('role')} className={`mt-1 font-semibold outline-none ${activeField === 'role' ? 'ring-1 ring-gold/60' : ''}`} style={{ color: style.layout === 'creative' ? '#ffffff' : accent }}>{resume.role}</p><p className={`mt-3 text-xs leading-5 ${style.layout === 'creative' ? 'text-white/75' : 'text-slate-500'}`}>{resume.email} · {resume.phone} · {resume.location}</p></div>}
              <div className={`${style.layout === 'sidebar' ? 'mt-0' : 'mt-8'} space-y-6 text-sm text-slate-600`}>
                {style.layout === 'sidebar' && <div><h3 className="border-b border-slate-200 pb-2 text-xs font-bold uppercase tracking-wider" style={{ color: accent }}>Profile</h3><p {...editable('summary')} className={`mt-3 leading-7 outline-none ${activeField === 'summary' ? 'ring-1 ring-gold/60' : ''}`}>{resume.summary}</p></div>}
                {style.layout !== 'sidebar' && <div><h3 className="border-b border-slate-200 pb-2 text-xs font-bold uppercase tracking-wider" style={{ color: accent }}>Profile</h3><p {...editable('summary')} className={`mt-3 leading-7 outline-none ${activeField === 'summary' ? 'ring-1 ring-gold/60' : ''}`}>{resume.summary}</p></div>}
                {style.layout !== 'sidebar' && <div><h3 className="border-b border-slate-200 pb-2 text-xs font-bold uppercase tracking-wider" style={{ color: accent }}>Skills</h3><div className="mt-3 flex flex-wrap gap-2">{skills.map((skill) => <span key={skill} className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-700">{skill}</span>)}</div></div>}
                <div><h3 className="border-b border-slate-200 pb-2 text-xs font-bold uppercase tracking-wider" style={{ color: accent }}>Education</h3><p {...editable('education')} className={`mt-3 whitespace-pre-line leading-7 outline-none ${activeField === 'education' ? 'ring-1 ring-gold/60' : ''}`}>{resume.education}</p></div>
                <div><h3 className="border-b border-slate-200 pb-2 text-xs font-bold uppercase tracking-wider" style={{ color: accent }}>Experience</h3><p {...editable('experience')} className={`mt-3 whitespace-pre-line leading-7 outline-none ${activeField === 'experience' ? 'ring-1 ring-gold/60' : ''}`}>{resume.experience}</p></div>
              </div>
            </div>
          </article></div>
        </section>
      </div>}

      {previewTemplate && <TemplatePreviewModal template={previewTemplate} onClose={() => setPreviewTemplate(null)} onUse={startEditing} />}
    </div>
  );
};

export default ResumeTemplates;
