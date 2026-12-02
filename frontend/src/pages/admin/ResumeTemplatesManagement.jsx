import React, { useCallback, useEffect, useState } from 'react';

import Button from '../../components/common/Button';
import { isSupabaseConfigured, supabase } from '../../services/supabase';
import resumeTemplateService from '../../services/resumeTemplateService';

const EMPTY_FORM = {
  title: '',
  description: '',
  category: 'Professional',
  tags: '',
  file_type: 'image',
  pricing_type: 'free',
  status: 'active',
  is_featured: false,
  layout: 'classic',
  accent_color: '#0F172A',
  preview_image_url: '',
  file_url: ''
};

const LAYOUTS = [
  ['classic', 'Classic'], ['modern', 'Modern'], ['minimal', 'Minimal'],
  ['sidebar', 'Sidebar'], ['creative', 'Creative']
];

export const ResumeTemplatesManagement = () => {
  const [templates, setTemplates] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editing, setEditing] = useState(null);
  const [templateFile, setTemplateFile] = useState(null);
  const [previewFile, setPreviewFile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const loadTemplates = useCallback(async () => {
    setLoading(true);
    try {
      const response = await resumeTemplateService.getAdminTemplates();
      setTemplates(response.data || []);
    } catch (loadError) {
      setError(typeof loadError === 'string' ? loadError : 'Failed to load templates.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadTemplates(); }, [loadTemplates]);

  const updateForm = (event) => {
    const { name, value, type, checked } = event.target;
    setForm((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }));
  };

  const resetForm = () => {
    setEditing(null);
    setForm(EMPTY_FORM);
    setTemplateFile(null);
    setPreviewFile(null);
  };

  const openEdit = (template) => {
    setEditing(template);
    setForm({
      title: template.title || '', description: template.description || '', category: template.category || 'Professional',
      tags: (template.tags || []).join(', '), file_type: template.file_type || 'image', pricing_type: template.pricing_type || 'free',
      status: template.status || 'inactive', is_featured: Boolean(template.is_featured), layout: template.layout || 'classic',
      accent_color: template.accent_color || '#0F172A', preview_image_url: template.preview_image_url || '', file_url: template.file_url || ''
    });
    setTemplateFile(null);
    setPreviewFile(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const uploadAsset = async (file, bucket, fallback) => {
    if (!file) return fallback?.trim() || null;
    if (!isSupabaseConfigured) throw new Error('Supabase storage is not configured. Paste a template URL instead.');
    const extension = file.name.split('.').pop()?.toLowerCase() || 'bin';
    const path = `cv-templates/${crypto.randomUUID?.() || Date.now()}.${extension}`;
    const { error: uploadError } = await supabase.storage.from(bucket).upload(path, file, { contentType: file.type, upsert: false });
    if (uploadError) throw new Error(uploadError.message || 'Template upload failed.');
    return supabase.storage.from(bucket).getPublicUrl(path).data.publicUrl;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!form.title.trim()) return setError('Template name is required.');
    const allowedTemplateTypes = ['image/png', 'image/jpeg', 'image/webp', 'image/svg+xml', 'application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (templateFile && (!allowedTemplateTypes.includes(templateFile.type) || templateFile.size > 50 * 1024 * 1024)) return setError('Template files must be PNG, JPG, WEBP, SVG, PDF, DOC, or DOCX and smaller than 50 MB.');
    if (previewFile && (!previewFile.type.startsWith('image/') || previewFile.size > 10 * 1024 * 1024)) return setError('Preview images must be smaller than 10 MB.');
    setSaving(true); setError(''); setSuccess('');
    try {
      const fileUrl = await uploadAsset(templateFile, 'cv-template-files', form.file_url);
      const previewImageUrl = await uploadAsset(previewFile, 'cv-template-previews', form.preview_image_url);
      const payload = { ...form, title: form.title.trim(), description: form.description.trim(), tags: form.tags.split(',').map((tag) => tag.trim()).filter(Boolean), file_url: fileUrl, preview_image_url: previewImageUrl };
      if (editing) await resumeTemplateService.update(editing.id, payload);
      else await resumeTemplateService.create(payload);
      setSuccess(editing ? 'CV template updated.' : 'CV template uploaded and saved.');
      resetForm();
      await loadTemplates();
    } catch (saveError) {
      setError(typeof saveError === 'string' ? saveError : saveError.message || 'Failed to save template.');
    } finally {
      setSaving(false);
    }
  };

  const deleteTemplate = async (template) => {
    if (!window.confirm(`Delete “${template.title}”?`)) return;
    try {
      await resumeTemplateService.remove(template.id);
      setSuccess('CV template deleted.');
      await loadTemplates();
    } catch (deleteError) {
      setError(typeof deleteError === 'string' ? deleteError : 'Failed to delete template.');
    }
  };

  const inputClass = 'mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none focus:border-gold';

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <header>
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark">Admin resources</span>
          <h1 className="mt-2 text-3xl font-bold text-navy">CV Template Management</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">Upload ready-made CV designs here. Only published templates appear in the public editor, where students can add their own details and download the result.</p>
        </header>

        {error && <div role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}
        {success && <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{success}</div>}

        <section className="marketplace-panel p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div><h2 className="text-lg font-semibold text-navy">{editing ? 'Edit uploaded template' : 'Upload a ready-made template'}</h2><p className="mt-1 text-xs text-slate-500">PNG, JPG, PDF, or a design URL can be used as the admin template asset.</p></div>
            {editing && <Button variant="outline" size="sm" type="button" onClick={resetForm}>Cancel edit</Button>}
          </div>
          <form onSubmit={handleSubmit} className="mt-5 grid gap-4 md:grid-cols-2">
            <label className="text-xs font-semibold text-slate-700">Template name<input name="title" value={form.title} onChange={updateForm} placeholder="e.g. Professional Blue CV" className={inputClass} required /></label>
            <label className="text-xs font-semibold text-slate-700">Category<select name="category" value={form.category} onChange={updateForm} className={inputClass}>{['Professional', 'Student', 'Fresher', 'Developer', 'Designer', 'Business', 'Academic'].map((category) => <option key={category}>{category}</option>)}</select></label>
            <label className="text-xs font-semibold text-slate-700">Layout<select name="layout" value={form.layout} onChange={updateForm} className={inputClass}>{LAYOUTS.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
            <label className="text-xs font-semibold text-slate-700">File type<select name="file_type" value={form.file_type} onChange={updateForm} className={inputClass}>{['image', 'pdf', 'doc', 'docx'].map((type) => <option key={type}>{type.toUpperCase()}</option>)}</select></label>
            <label className="text-xs font-semibold text-slate-700">Pricing<select name="pricing_type" value={form.pricing_type} onChange={updateForm} className={inputClass}><option value="free">Free</option><option value="premium">Premium</option></select></label>
            <label className="text-xs font-semibold text-slate-700">Accent color<div className="mt-1.5 flex gap-2"><input type="color" name="accent_color" value={form.accent_color} onChange={updateForm} className="h-10 w-14 cursor-pointer rounded border border-slate-200 bg-white p-1" /><input value={form.accent_color} onChange={(event) => setForm((current) => ({ ...current, accent_color: event.target.value }))} className="flex-1 rounded-lg border border-slate-200 px-3 text-sm" /></div></label>
            <label className="text-xs font-semibold text-slate-700">Template file<input type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" onChange={(event) => setTemplateFile(event.target.files?.[0] || null)} className={`${inputClass} file:mr-3 file:border-0 file:bg-slate-100 file:px-2 file:py-1 file:text-xs`} /><span className="mt-1 block text-[11px] font-normal text-slate-400">{templateFile ? templateFile.name : 'PNG, JPG, WEBP, SVG, PDF, DOC, DOCX'}</span></label>
            <label className="text-xs font-semibold text-slate-700">Preview image<input type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml" onChange={(event) => setPreviewFile(event.target.files?.[0] || null)} className={`${inputClass} file:mr-3 file:border-0 file:bg-slate-100 file:px-2 file:py-1 file:text-xs`} /><span className="mt-1 block text-[11px] font-normal text-slate-400">{previewFile ? previewFile.name : 'Optional preview image'}</span></label>
            <label className="text-xs font-semibold text-slate-700 md:col-span-2">Template file URL <span className="font-normal text-slate-400">(optional if uploading a file)</span><input name="file_url" value={form.file_url} onChange={updateForm} placeholder="https://.../template.pdf" className={inputClass} /></label>
            <label className="text-xs font-semibold text-slate-700 md:col-span-2">Tags <input name="tags" value={form.tags} onChange={updateForm} placeholder="ATS, internship, software engineer" className={inputClass} /></label>
            <label className="text-xs font-semibold text-slate-700 md:col-span-2">Description<textarea name="description" value={form.description} onChange={updateForm} rows={2} placeholder="Short description shown to students" className={inputClass} /></label>
            <div className="flex flex-wrap gap-5 md:col-span-2"><label className="flex items-center gap-2 text-sm font-semibold text-slate-700"><input type="checkbox" name="is_featured" checked={form.is_featured} onChange={updateForm} className="h-4 w-4 accent-slate-900" /> Featured template</label><label className="text-sm font-semibold text-slate-700">Status <select name="status" value={form.status} onChange={updateForm} className="ml-2 rounded-lg border border-slate-200 px-2 py-1 text-sm"><option value="active">Active</option><option value="inactive">Inactive</option></select></label></div>
            <div className="md:col-span-2"><Button type="submit" variant="primary" disabled={saving}>{saving ? 'Saving…' : editing ? 'Update template' : 'Upload template'}</Button></div>
          </form>
        </section>

        <section className="marketplace-panel overflow-hidden">
          <div className="border-b border-slate-100 px-5 py-4"><h2 className="font-semibold text-navy">Uploaded CV templates</h2></div>
          {loading ? <p className="p-6 text-sm text-slate-500">Loading templates…</p> : templates.length === 0 ? <p className="p-6 text-sm text-slate-500">No templates uploaded yet.</p> : <div className="divide-y divide-slate-100">{templates.map((template) => <div key={template.id} className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between"><div className="flex items-center gap-4"><div className="flex h-20 w-16 items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-slate-50" style={{ borderTop: `4px solid ${template.accent_color}` }}>{template.preview_image_url ? <img src={template.preview_image_url} alt="" className="h-full w-full object-cover" /> : <span className="text-[9px] text-slate-400">{template.file_type}</span>}</div><div><h3 className="font-semibold text-navy">{template.title}</h3><p className="mt-1 text-xs text-slate-500">{template.category} · {template.file_type?.toUpperCase()} · {template.pricing_type}</p><span className={`mt-2 inline-flex rounded-full px-2 py-1 text-[10px] font-semibold ${template.status === 'active' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>{template.status === 'active' ? 'Active' : 'Inactive'}{template.is_featured ? ' · Featured' : ''}</span></div></div><div className="flex gap-2"><Button variant="outline" size="sm" type="button" onClick={() => openEdit(template)}>Edit</Button><Button variant="danger" size="sm" type="button" onClick={() => deleteTemplate(template)}>Delete</Button></div></div>)}</div>}
        </section>
      </div>
    </main>
  );
};

export default ResumeTemplatesManagement;
