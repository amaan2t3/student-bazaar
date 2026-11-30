import React, { useState, useEffect, useCallback } from 'react';

import noteService from '../../services/noteService';
import { DEGREES, SEMESTERS, SUBJECTS_BY_DEGREE, NOTE_CATEGORIES } from '../../data/academicData';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import { BookOpenIcon, PencilIcon, TrashIcon, XIcon, SearchIcon, ImageIcon, FileTextIcon } from '../../components/common/Icons';
import { isSupabaseConfigured, supabase } from '../../services/supabase';

const DEGREE_OPTIONS = DEGREES;

const EMPTY_FORM = {
  title: '',
  subject: '',
  category: 'Computing Fundamentals',
  custom_category: '',
  degree: '',
  semester: '',
  content: '',
  file_url: '',
  image_url: '',
  pdf_url: '',
  attachment_url: '',
  attachment_name: '',
  attachment_type: '',
};

export const NotesManagement = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [imageFile, setImageFile] = useState(null);
  const [attachmentFile, setAttachmentFile] = useState(null);
  const [previewImageUrl, setPreviewImageUrl] = useState('');
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [actionSuccess, setActionSuccess] = useState('');
  const [actionError, setActionError] = useState('');
  const [filterDegree, setFilterDegree] = useState('');
  const [filterSearch, setFilterSearch] = useState('');

  // Subjects for the form (based on formData.degree + formData.semester)
  const formSubjects = formData.degree && formData.semester
    ? (SUBJECTS_BY_DEGREE[formData.degree]?.[Number(formData.semester)] || [])
    : [];

  const fetchNotes = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (filterDegree) params.degree = filterDegree;
      if (filterSearch.trim()) params.search = filterSearch.trim();
      const res = await noteService.getNotes(params);
      setNotes(res.data || []);
    } catch (err) {
      setActionError(typeof err === 'string' ? err : 'Failed to load notes.');
    } finally {
      setLoading(false);
    }
  }, [filterDegree, filterSearch]);

  useEffect(() => {
    const t = setTimeout(fetchNotes, 350);
    return () => clearTimeout(t);
  }, [fetchNotes]);

  const showSuccess = (msg) => {
    setActionSuccess(msg);
    setTimeout(() => setActionSuccess(''), 4000);
  };

  const openAdd = () => {
    setEditingNote(null);
    setFormData(EMPTY_FORM);
    setImageFile(null);
    setAttachmentFile(null);
    setPreviewImageUrl('');
    setActionError('');
    setModalOpen(true);
  };

  const openEdit = (note) => {
    setEditingNote(note);
    const knownCategory = NOTE_CATEGORIES.includes(note.category) ? note.category : 'Other';
    setFormData({
      title: note.title || '',
      subject: note.subject || '',
      category: knownCategory,
      custom_category: knownCategory === 'Other' ? (note.category || '') : '',
      degree: note.degree || '',
      semester: note.semester?.toString() || '',
      content: note.content || '',
      file_url: note.file_url || '',
      image_url: note.image_url || '',
      pdf_url: note.pdf_url || note.file_url || '',
      attachment_url: note.attachment_url || '',
      attachment_name: note.attachment_name || '',
      attachment_type: note.attachment_type || '',
    });
    setImageFile(null);
    setAttachmentFile(null);
    setPreviewImageUrl(note.image_url || '');
    setActionError('');
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingNote(null);
    setFormData(EMPTY_FORM);
    setImageFile(null);
    setAttachmentFile(null);
    setPreviewImageUrl('');
    setActionError('');
  };

  const handleFileChange = (e, type) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const isImage = type === 'image';
    const validType = isImage ? file.type.startsWith('image/') : true;
    const maxSize = isImage ? 5 * 1024 * 1024 : 50 * 1024 * 1024;
    if (!validType) {
      setActionError('Please select a valid image file.');
      e.target.value = '';
      return;
    }
    if (file.size > maxSize) {
      setActionError(`${isImage ? 'Image' : 'File'} must be smaller than ${isImage ? '5 MB' : '50 MB'}.`);
      e.target.value = '';
      return;
    }
    setActionError('');
    if (isImage) {
      setImageFile(file);
      setPreviewImageUrl(URL.createObjectURL(file));
    }
    else {
      setAttachmentFile(file);
      setFormData(prev => ({ ...prev, attachment_name: file.name, attachment_type: file.type || 'application/octet-stream' }));
    }
  };

  const uploadNoteFile = async (file, type) => {
    if (!file) return null;
    if (!isSupabaseConfigured) throw new Error('Supabase storage is not configured. Use a file URL instead.');
    const extension = file.name.split('.').pop()?.toLowerCase() || (type === 'image' ? 'jpg' : 'bin');
    const randomPart = typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : Date.now();
    const path = `notes/${randomPart}-${type}.${extension}`;
    const { error } = await supabase.storage.from('note-files').upload(path, file, {
      contentType: file.type,
      upsert: false,
    });
    if (error) {
      throw new Error(`Note ${type} upload failed: ${error.message || 'Storage rejected the file.'}`);
    }
    const { data } = supabase.storage.from('note-files').getPublicUrl(path);
    return data.publicUrl;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => {
      const updated = { ...prev, [name]: value };
      if (name === 'category' && value !== 'Other') updated.custom_category = '';
      // Reset subject when degree or semester changes
      if (name === 'degree') { updated.semester = ''; updated.subject = ''; }
      if (name === 'semester') { updated.subject = ''; }
      return updated;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.subject.trim()) {
      setActionError('Title and subject are required.');
      return;
    }
    setSaving(true);
    setActionError('');
    try {
      const payload = {
        title: formData.title.trim(),
        subject: formData.subject.trim(),
        category: (formData.category === 'Other' ? formData.custom_category : formData.category).trim() || 'Other',
        degree: formData.degree || null,
        semester: formData.semester ? Number(formData.semester) : null,
        content: formData.content.trim() || null,
        file_url: formData.file_url.trim() || null,
        image_url: formData.image_url.trim() || null,
        pdf_url: formData.pdf_url.trim() || null,
        attachment_url: formData.attachment_url.trim() || null,
        attachment_name: formData.attachment_name.trim() || null,
        attachment_type: formData.attachment_type.trim() || null,
      };

      if (imageFile) payload.image_url = await uploadNoteFile(imageFile, 'image');
      if (attachmentFile) payload.attachment_url = await uploadNoteFile(attachmentFile, 'file');

      if (editingNote) {
        await noteService.updateNote(editingNote.id, payload);
        showSuccess('Note updated successfully.');
      } else {
        await noteService.createNote(payload);
        showSuccess('Note added successfully.');
      }
      closeModal();
      fetchNotes();
    } catch (err) {
      setActionError(typeof err === 'string' ? err : err.message || 'Failed to save note.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    setDeletingId(id);
    setActionError('');
    try {
      await noteService.deleteNote(id);
      showSuccess('Note deleted.');
      setConfirmDeleteId(null);
      fetchNotes();
    } catch (err) {
      setActionError(typeof err === 'string' ? err : err.message || 'Failed to delete note.');
    } finally {
      setDeletingId(null);
    }
  };

  const inputClass = 'w-full h-9 px-3 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-400 transition-colors placeholder:text-slate-400';
  const selectClass = 'w-full h-9 px-3 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-400 transition-colors appearance-none cursor-pointer';
  const labelClass = 'block text-xs font-semibold text-slate-700 mb-1.5';

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">

                <BookOpenIcon className="h-4 w-4 text-[#C89D42]" />
                <span className="text-xs font-semibold uppercase tracking-widest text-slate-400">Admin</span>
              </div>
              <h1 className="text-2xl font-bold text-slate-900">Notes Management</h1>
              <p className="text-sm text-slate-500 mt-0.5">Add, edit, and delete subject notes for all degrees.</p>
            </div>
            <Button
              variant="primary"
              size="md"
              onClick={openAdd}
              leftIcon={<BookOpenIcon className="h-4 w-4" />}
            >
              Add Note
            </Button>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border-b border-slate-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap gap-3 items-center">
          <div className="relative">
            <SearchIcon className="absolute left-2.5 top-2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={filterSearch}
              onChange={e => setFilterSearch(e.target.value)}
              placeholder="Search notes…"
              className="h-8 pl-8 pr-3 text-sm bg-slate-50 border border-slate-200 rounded-lg w-52 focus:outline-none focus:ring-2 focus:ring-slate-900/10 transition-colors placeholder:text-slate-400"
            />
          </div>
          <div className="relative">
            <select value={filterDegree} onChange={e => setFilterDegree(e.target.value)} className="h-8 pl-3 pr-7 text-sm bg-slate-50 border border-slate-200 rounded-lg appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-slate-900/10 transition-colors text-slate-700">
              <option value="">All Degrees</option>
              {DEGREE_OPTIONS.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
            </select>

          </div>
          <span className="text-xs text-slate-400 ml-auto">{loading ? '—' : notes.length} notes</span>
        </div>
      </div>

      {/* Feedback */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        {actionSuccess && (
          <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm rounded-lg px-4 py-2.5 mb-4">

            {actionSuccess}
          </div>
        )}
        {actionError && !modalOpen && (
          <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg px-4 py-2.5 mb-4">

            {actionError}
          </div>
        )}
      </div>

      {/* Notes table */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        {loading ? (
          <div className="flex items-center justify-center py-20 gap-3">

            <span className="text-sm text-slate-500">Loading notes…</span>
          </div>
        ) : notes.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center">

            </div>
            <div className="text-center">
              <p className="text-sm font-semibold text-slate-700">No notes yet</p>
              <p className="text-xs text-slate-500 mt-1">Click "Add Note" to create the first one.</p>
            </div>
          </div>
        ) : (
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden mt-2">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Title</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide hidden sm:table-cell">Subject</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide hidden md:table-cell">Degree / Sem</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide hidden lg:table-cell">Assets</th>
                  <th className="text-right px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {notes.map(note => (
                  <tr key={note.id} className="hover:bg-slate-50 transition-colors group">
                    <td className="px-4 py-3">
                      <div className="flex items-start gap-2">

                        <div>
                          <p className="font-medium text-slate-800 leading-snug">{note.title}</p>
                          {note.content && (
                            <p className="text-xs text-slate-400 mt-0.5 line-clamp-1 max-w-xs">{note.content}</p>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 hidden sm:table-cell">
                      <span className="text-slate-600">{note.subject}</span>
                    </td>
                    <td className="px-4 py-3 hidden md:table-cell">
                      <div className="flex flex-col gap-0.5">
                        {note.degree && <Badge variant="default" size="sm">{note.degree}</Badge>}
                        {note.semester && <span className="text-xs text-slate-400">Sem {note.semester}</span>}
                      </div>
                    </td>
                    <td className="px-4 py-3 hidden lg:table-cell">
                      <div className="flex items-center gap-2">
                        {(note.image_url) && (
                          <a href={note.image_url} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-slate-900" title="Open note image">
                            <ImageIcon />
                          </a>
                        )}
                        {(note.attachment_url || note.pdf_url || note.file_url) && (
                          <a href={note.attachment_url || note.pdf_url || note.file_url} target="_blank" rel="noopener noreferrer" className="text-[#C89D42] hover:text-[#8C6B23]" title="Open note file">
                            <FileTextIcon />
                          </a>
                        )}
                        {!note.image_url && !note.attachment_url && !note.pdf_url && !note.file_url && <span className="text-xs text-slate-300">—</span>}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-2">
                        {confirmDeleteId === note.id ? (
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-red-600 font-medium">Delete?</span>
                            <button
                              onClick={() => handleDelete(note.id)}
                              disabled={deletingId === note.id}
                              className="text-xs font-semibold text-white bg-red-600 hover:bg-red-700 px-2.5 py-1 rounded-md transition-colors disabled:opacity-50"
                            >
                              {deletingId === note.id ? '…' : 'Yes'}
                            </button>
                            <button
                              onClick={() => setConfirmDeleteId(null)}
                              className="text-xs font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 px-2.5 py-1 rounded-md transition-colors"
                            >
                              No
                            </button>
                          </div>
                        ) : (
                          <>
                            <button
                              onClick={() => openEdit(note)}
                              className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-md transition-colors"
                              title="Edit"
                            >
                              <PencilIcon />
                            </button>
                            <button
                              onClick={() => setConfirmDeleteId(note.id)}
                              className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
                              title="Delete"
                            >
                              <TrashIcon />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
              <h2 className="text-base font-bold text-slate-900">
                {editingNote ? 'Edit Note' : 'Add New Note'}
              </h2>
              <button onClick={closeModal} aria-label="Close note editor" className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-md transition-colors">
                <XIcon />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
              {actionError && (
                <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg px-3 py-2">

                  {actionError}
                </div>
              )}

              {/* Title */}
              <div>
                <label className={labelClass}>Title <span className="text-red-500">*</span></label>
                <input
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="e.g. Chapter 3: Linked Lists"
                  required
                  className={inputClass}
                />
              </div>

              {/* Note category */}
              <div>
                <label className={labelClass}>Note category</label>
                <select name="category" value={formData.category} onChange={handleChange} className={selectClass}>
                  {NOTE_CATEGORIES.map(category => <option key={category} value={category}>{category}</option>)}
                </select>
                {formData.category === 'Other' && (
                  <input
                    name="custom_category"
                    value={formData.custom_category}
                    onChange={handleChange}
                    placeholder="e.g. Blockchain, UI/UX, Robotics"
                    className={`${inputClass} mt-2`}
                  />
                )}
              </div>

              {/* Degree + Semester */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelClass}>Degree</label>
                  <div className="relative">
                    <select name="degree" value={formData.degree} onChange={handleChange} className={selectClass}>
                      <option value="">Select degree</option>
                      {DEGREE_OPTIONS.map(d => <option key={d.id} value={d.id}>{d.id} — {d.name}</option>)}
                    </select>

                  </div>
                </div>
                <div>
                  <label className={labelClass}>Semester</label>
                  <div className="relative">
                    <select name="semester" value={formData.semester} onChange={handleChange} disabled={!formData.degree} className={`${selectClass} disabled:opacity-50`}>
                      <option value="">Select semester</option>
                      {SEMESTERS.map(s => <option key={s} value={s}>Semester {s}</option>)}
                    </select>

                  </div>
                </div>
              </div>

              {/* Subject */}
              <div>
                <label className={labelClass}>Subject <span className="text-red-500">*</span></label>
                {formSubjects.length > 0 ? (
                  <div className="relative">
                    <select name="subject" value={formData.subject} onChange={handleChange} required className={selectClass}>
                      <option value="">Select subject</option>
                      {formSubjects.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>

                  </div>
                ) : (
                  <input
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="e.g. Data Structures and Algorithms"
                    required
                    className={inputClass}
                  />
                )}
                {!formSubjects.length && formData.degree && formData.semester && (
                  <p className="text-xs text-slate-400 mt-1">No subjects found — enter manually.</p>
                )}
              </div>

              {/* Content */}
              <div>
                <label className={labelClass}>Content / Description</label>
                <textarea
                  name="content"
                  value={formData.content}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Paste note content, summary, or key points here…"
                  className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-400 transition-colors placeholder:text-slate-400 resize-y min-h-[96px]"
                />
              </div>

              {/* File URL */}
              <div>
                <label className={labelClass}>Legacy file / download URL</label>
                <input
                  name="file_url"
                  value={formData.file_url}
                  onChange={handleChange}
                  type="url"
                  placeholder="https://drive.google.com/… or PDF link"
                  className={inputClass}
                />
                <p className="text-xs text-slate-400 mt-1">Kept for older notes. Use the separate image and PDF fields below for new notes.</p>
              </div>

              {/* Note attachments */}
              <div className="border-t border-slate-100 pt-4 space-y-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <ImageIcon className="h-4 w-4 text-slate-500" />
                    <label className={labelClass.replace('mb-1.5', '')}>Note image</label>
                  </div>
                  <input
                    name="image_url"
                    value={formData.image_url}
                    onChange={handleChange}
                    type="url"
                    placeholder="https://… image URL"
                    className={inputClass}
                  />
                  <label className="mt-2 flex items-center justify-center h-9 px-3 text-xs font-medium text-slate-600 bg-slate-50 border border-dashed border-slate-300 rounded-lg cursor-pointer hover:bg-slate-100 transition-colors">
                    Choose image from device (max 5 MB)
                    <input type="file" accept="image/*" className="sr-only" onChange={e => handleFileChange(e, 'image')} />
                  </label>
                  {imageFile && <p className="text-xs text-emerald-700 mt-1 truncate">Selected: {imageFile.name}</p>}
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <FileTextIcon className="h-4 w-4 text-[#C89D42]" />
                    <label className={labelClass.replace('mb-1.5', '')}>Study file</label>
                  </div>
                  <input
                    name="attachment_url"
                    value={formData.attachment_url}
                    onChange={handleChange}
                    type="url"
                    placeholder="https://… file or Google Drive URL"
                    className={inputClass}
                  />
                  <label className="mt-2 flex items-center justify-center h-9 px-3 text-xs font-medium text-slate-600 bg-slate-50 border border-dashed border-slate-300 rounded-lg cursor-pointer hover:bg-slate-100 transition-colors">
                    Choose any file (PPT, Excel, Word, ZIP… max 50 MB)
                    <input type="file" accept="*/*" className="sr-only" onChange={e => handleFileChange(e, 'file')} />
                  </label>
                  {attachmentFile && <p className="text-xs text-emerald-700 mt-1 truncate">Selected: {attachmentFile.name}</p>}
                </div>
                <p className="text-xs text-slate-400">Supports PDF, PowerPoint, Excel, Word, ZIP, CSV, text, and other study files. URL fields also work without storage upload.</p>
              </div>

              {/* Live preview */}
              <div className="border border-slate-200 rounded-xl bg-slate-50 p-4">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Live preview</p>
                    <p className="text-xs text-slate-400 mt-0.5">This is how the note will appear in the library.</p>
                  </div>
                  <Badge variant="default" size="sm">{(formData.category === 'Other' ? formData.custom_category : formData.category) || 'Category'}</Badge>
                </div>
                <article className="bg-white border border-slate-200 rounded-lg overflow-hidden">
                  {previewImageUrl || formData.image_url ? (
                    <img src={previewImageUrl || formData.image_url} alt="Note preview" className="w-full h-32 object-cover" />
                  ) : null}
                  <div className="p-3">
                    <h3 className="font-semibold text-slate-900">{formData.title.trim() || 'Untitled note'}</h3>
                    <p className="text-xs text-slate-500 mt-1">{formData.subject || 'Subject'}{formData.degree ? ` · ${formData.degree}` : ''}</p>
                    <p className="text-sm text-slate-600 mt-3 whitespace-pre-line line-clamp-4">{formData.content.trim() || 'Your note description will appear here.'}</p>
                    {(attachmentFile || formData.attachment_url || formData.pdf_url || formData.file_url) && <p className="text-xs text-[#8C6B23] mt-3 font-medium">Study file attached</p>}
                  </div>
                </article>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-100">
                <Button type="button" variant="outline" size="md" onClick={closeModal} disabled={saving}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary" size="md" isLoading={saving}>
                  {editingNote ? 'Save Changes' : 'Add Note'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default NotesManagement;
