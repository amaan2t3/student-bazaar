import React, { useState, useEffect, useCallback } from 'react';

import noteService from '../../services/noteService';
import { DEGREES, SEMESTERS, SUBJECTS_BY_DEGREE, NOTE_CATEGORIES } from '../../data/academicData';
import Badge from '../../components/common/Badge';
import { BookOpenIcon, SearchIcon, FileTextIcon, XIcon } from '../../components/common/Icons';

const DEGREE_OPTIONS = [{ id: '', name: 'All Degrees' }, ...DEGREES];

export const SubjectNotes = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [selectedDegree, setSelectedDegree] = useState('');
  const [selectedSemester, setSelectedSemester] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [previewNote, setPreviewNote] = useState(null);

  // Subjects available based on selected degree + semester
  const availableSubjects = selectedDegree && selectedSemester
    ? (SUBJECTS_BY_DEGREE[selectedDegree]?.[Number(selectedSemester)] || [])
    : [];

  const fetchNotes = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = {};
      if (selectedDegree) params.degree = selectedDegree;
      if (selectedSemester) params.semester = selectedSemester;
      if (selectedSubject) params.subject = selectedSubject;
      if (selectedCategory) params.category = selectedCategory;
      if (search.trim()) params.search = search.trim();
      const res = await noteService.getNotes(params);
      setNotes(res.data || []);
    } catch (err) {
      setError(typeof err === 'string' ? err : 'Failed to load notes.');
    } finally {
      setLoading(false);
    }
  }, [selectedDegree, selectedSemester, selectedSubject, selectedCategory, search]);

  useEffect(() => {
    const timer = setTimeout(fetchNotes, 350);
    return () => clearTimeout(timer);
  }, [fetchNotes]);

  const handleDegreeChange = (e) => {
    setSelectedDegree(e.target.value);
    setSelectedSemester('');
    setSelectedSubject('');
    setSelectedCategory('');
  };

  const handleSemesterChange = (e) => {
    setSelectedSemester(e.target.value);
    setSelectedSubject('');
  };

  const resetFilters = () => {
    setSelectedDegree('');
    setSelectedSemester('');
    setSelectedSubject('');
    setSearch('');
  };

  const hasFilters = selectedDegree || selectedSemester || selectedSubject || selectedCategory || search;

  // Group notes by degree → semester → subject
  const grouped = notes.reduce((acc, note) => {
    const deg = note.degree || 'General';
    const sem = note.semester ? `Semester ${note.semester}` : 'General';
    const sub = note.subject || 'Other';
    if (!acc[deg]) acc[deg] = {};
    if (!acc[deg][sem]) acc[deg][sem] = {};
    if (!acc[deg][sem][sub]) acc[deg][sem][sub] = [];
    acc[deg][sem][sub].push(note);
    return acc;
  }, {});

  const selectClass = 'h-9 pl-3 pr-8 text-sm bg-white border border-slate-200 text-slate-700 rounded-lg appearance-none cursor-pointer hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-400 transition-colors';

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Page Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">

                <BookOpenIcon className="h-4 w-4 text-[#C89D42]" />
                <span className="text-xs font-semibold uppercase tracking-widest text-slate-500">Academic Resource Library</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">Subject Notes</h1>
              <p className="mt-1.5 text-sm text-slate-500 max-w-xl">
                Course notes, study material, and reference documents organized by degree, semester, and subject.
              </p>
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-500">

              <span>{loading ? '—' : notes.length} notes available</span>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border-b border-slate-100 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
            {/* Search */}
            <div className="relative flex-1 min-w-0 max-w-xs">
              <SearchIcon className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search notes…"
                className="h-9 w-full pl-9 pr-3 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-400 transition-colors placeholder:text-slate-400"
              />
            </div>

            <div className="flex flex-wrap gap-2 items-center">
              {/* Degree */}
              <div className="relative">
                <select value={selectedDegree} onChange={handleDegreeChange} className={selectClass}>
                  {DEGREE_OPTIONS.map(d => (
                    <option key={d.id} value={d.id}>{d.name}</option>
                  ))}
                </select>

              </div>

              {/* Semester */}
              <div className="relative">
                <select value={selectedSemester} onChange={handleSemesterChange} className={selectClass} disabled={!selectedDegree}>
                  <option value="">All Semesters</option>
                  {SEMESTERS.map(s => <option key={s} value={s}>Semester {s}</option>)}
                </select>

              </div>

              {/* Subject */}
              <div className="relative">
                <select value={selectedSubject} onChange={e => setSelectedSubject(e.target.value)} className={selectClass} disabled={!availableSubjects.length}>
                  <option value="">All Subjects</option>
                  {availableSubjects.map(s => <option key={s} value={s}>{s}</option>)}
                </select>

              </div>

              {/* Category */}
              <div className="relative">
                <select value={selectedCategory} onChange={e => setSelectedCategory(e.target.value)} className={selectClass}>
                  <option value="">All Topics</option>
                  {NOTE_CATEGORIES.filter(category => category !== 'Other').map(category => <option key={category} value={category}>{category}</option>)}
                </select>
              </div>

              {hasFilters && (
                <button
                  onClick={resetFilters}
                  className="h-9 px-3 text-xs font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors inline-flex items-center gap-1.5"
                >
                   Reset
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24 lg:pb-8">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-24 gap-3">

            <p className="text-sm text-slate-500">Loading notes…</p>
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center py-24 gap-3">
            <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center">

            </div>
            <p className="text-sm font-medium text-slate-700">{error}</p>
            <button onClick={fetchNotes} className="text-xs text-slate-500 hover:text-slate-700 underline underline-offset-2">Try again</button>
          </div>
        ) : notes.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4">
            <div className="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center">

            </div>
            <div className="text-center">
              <p className="text-sm font-semibold text-slate-700">No notes found</p>
              <p className="text-xs text-slate-500 mt-1">Try adjusting your filters or check back later.</p>
            </div>
            {hasFilters && (
              <button onClick={resetFilters} className="text-xs text-[#C89D42] hover:underline font-medium">Clear all filters</button>
            )}
          </div>
        ) : (
          <div className="space-y-10">
            {Object.entries(grouped).map(([degree, semesters]) => (
              <div key={degree}>
                {/* Degree header */}
                <div className="flex items-center gap-3 mb-5">
                  <div className="flex items-center gap-2">

                    <h2 className="text-base font-bold text-slate-900">{degree}</h2>
                  </div>
                  <div className="flex-1 h-px bg-slate-200" />
                </div>

                <div className="space-y-6">
                  {Object.entries(semesters).sort((a, b) => {
                    const aNum = parseInt(a[0].replace('Semester ', '')) || 999;
                    const bNum = parseInt(b[0].replace('Semester ', '')) || 999;
                    return aNum - bNum;
                  }).map(([semester, subjects]) => (
                    <div key={semester}>
                      <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-3">{semester}</h3>
                      <div className="space-y-3">
                        {Object.entries(subjects).map(([subject, subjectNotes]) => (
                          <div key={subject} className="bg-white border border-slate-200 rounded-lg overflow-hidden">
                            {/* Subject label */}
                            <div className="px-4 py-3 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
                              <div className="flex items-center gap-2">

                                <span className="text-sm font-semibold text-slate-700">{subject}</span>
                              </div>
                              <Badge variant="default" size="sm">{subjectNotes.length} {subjectNotes.length === 1 ? 'note' : 'notes'}</Badge>
                            </div>

                            {/* Notes cards */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4">
                              {subjectNotes.map(note => (
                                <article key={note.id} className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-shadow hover:shadow-md">
                                  <div className="relative h-36 bg-gradient-to-br from-slate-900 via-slate-800 to-[#8C6B23]">
                                    {note.image_url ? (
                                      <img src={note.image_url} alt="" className="h-full w-full object-cover" loading="lazy" />
                                    ) : (
                                      <div className="h-full flex items-center justify-center">
                                        <BookOpenIcon className="h-10 w-10 text-white/70" />
                                      </div>
                                    )}
                                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3 pt-8">
                                      <Badge variant="accent" size="sm">{note.category || 'Computing Fundamentals'}</Badge>
                                    </div>
                                  </div>
                                  <div className="flex flex-1 flex-col p-4">
                                    <h4 className="font-semibold leading-snug text-slate-900 line-clamp-2">{note.title}</h4>
                                    <p className="mt-1 text-xs text-slate-500">
                                      {note.degree || 'General'}{note.semester ? ` · Semester ${note.semester}` : ''}
                                    </p>
                                    <p className="mt-3 text-sm leading-relaxed text-slate-600 line-clamp-3">
                                      {note.content || 'Open this note to preview its study material.'}
                                    </p>
                                    <div className="mt-auto flex items-center justify-between gap-3 pt-4">
                                      <span className="text-xs text-slate-400">
                                        {new Date(note.created_at).toLocaleDateString('en-PK', { day: 'numeric', month: 'short', year: 'numeric' })}
                                      </span>
                                      <button
                                        type="button"
                                        onClick={() => setPreviewNote(note)}
                                        className="inline-flex items-center rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-900/30"
                                      >
                                        Preview note
                                      </button>
                                    </div>
                                    {(note.attachment_url || note.pdf_url || note.file_url) && (
                                      <a href={note.attachment_url || note.pdf_url || note.file_url} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#8C6B23] hover:underline">
                                        <FileTextIcon className="h-3.5 w-3.5" /> {note.attachment_name || 'Open study file'}
                                      </a>
                                    )}
                                  </div>
                                </article>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {previewNote && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="note-preview-title">
          <div className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 sm:px-6">
              <div className="min-w-0 pr-4">
                <p className="text-xs font-semibold text-[#8C6B23]">Note preview</p>
                <h2 id="note-preview-title" className="mt-1 truncate text-lg font-bold text-slate-900">{previewNote.title}</h2>
              </div>
              <button type="button" onClick={() => setPreviewNote(null)} aria-label="Close note preview" className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-900/20">
                <XIcon />
              </button>
            </div>
            {previewNote.image_url && <img src={previewNote.image_url} alt="" className="max-h-72 w-full object-cover" />}
            <div className="space-y-4 px-5 py-5 sm:px-6">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="accent" size="sm">{previewNote.category || 'Computing Fundamentals'}</Badge>
                <span className="text-xs text-slate-500">{previewNote.subject}</span>
                {previewNote.degree && <span className="text-xs text-slate-500">{previewNote.degree}{previewNote.semester ? ` · Semester ${previewNote.semester}` : ''}</span>}
              </div>
              <div className="whitespace-pre-line text-sm leading-7 text-slate-700">
                {previewNote.content || 'No description was added for this note.'}
              </div>
              {(previewNote.attachment_url || previewNote.pdf_url || previewNote.file_url) && (
                <a href={previewNote.attachment_url || previewNote.pdf_url || previewNote.file_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-[#F5EFE6] px-3 py-2 text-sm font-semibold text-[#8C6B23] hover:bg-[#E8DBC5]">
                  <FileTextIcon className="h-4 w-4" /> {previewNote.attachment_name || 'Open full study file'}
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SubjectNotes;
