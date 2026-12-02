import { supabase, isSupabaseConfigured } from '../config/supabase.js';

const requireSupabase = (res) => {
  if (!isSupabaseConfigured || !supabase) {
    res.status(503).json({ success: false, message: 'Database not configured.' });
    return true;
  }
  return false;
};

const cleanPayload = (body, partial = false) => {
  const fields = ['title', 'description', 'category', 'file_type', 'preview_image_url', 'file_url', 'layout', 'accent_color', 'tags', 'pricing_type', 'status'];
  const payload = { updated_at: new Date().toISOString() };
  fields.forEach((field) => {
    if (!partial || body[field] !== undefined) payload[field] = body[field]?.trim?.() || null;
  });
  if (body.is_featured !== undefined) payload.is_featured = Boolean(body.is_featured);
  if (!partial && body.status === undefined) payload.status = 'active';
  if (body.tags !== undefined) payload.tags = Array.isArray(body.tags) ? body.tags : String(body.tags || '').split(',').map((tag) => tag.trim()).filter(Boolean);
  if (!partial && !payload.title) throw new Error('Template title is required.');
  return payload;
};

export const getPublishedResumeTemplates = async (req, res) => {
  if (requireSupabase(res)) return;
  try {
    const { data, error } = await supabase
      .from('cv_templates')
      .select('*')
      .eq('status', 'active')
      .order('created_at', { ascending: false });
    if (error) throw error;
    res.json({ success: true, data: data || [] });
  } catch (error) {
    console.error('[getPublishedResumeTemplates]', error);
    res.status(500).json({ success: false, message: error.message || 'Failed to load CV templates.' });
  }
};

export const getAdminResumeTemplates = async (req, res) => {
  if (requireSupabase(res)) return;
  try {
    const { data, error } = await (req.supabase || supabase)
      .from('cv_templates')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw error;
    res.json({ success: true, data: data || [] });
  } catch (error) {
    console.error('[getAdminResumeTemplates]', error);
    res.status(500).json({ success: false, message: error.message || 'Failed to load CV templates.' });
  }
};

export const createResumeTemplate = async (req, res) => {
  if (requireSupabase(res)) return;
  try {
    const payload = { ...cleanPayload(req.body), created_by: req.user.id, created_at: new Date().toISOString() };
    const { data, error } = await (req.supabase || supabase).from('cv_templates').insert([payload]).select().single();
    if (error) throw error;
    res.status(201).json({ success: true, data, message: 'CV template uploaded successfully.' });
  } catch (error) {
    console.error('[createResumeTemplate]', error);
    res.status(400).json({ success: false, message: error.message || 'Failed to create CV template.' });
  }
};

export const updateResumeTemplate = async (req, res) => {
  if (requireSupabase(res)) return;
  try {
    const payload = cleanPayload(req.body, true);
    const { data, error } = await (req.supabase || supabase)
      .from('cv_templates').update(payload).eq('id', req.params.id).select().single();
    if (error) throw error;
    if (!data) return res.status(404).json({ success: false, message: 'CV template not found.' });
    res.json({ success: true, data, message: 'CV template updated successfully.' });
  } catch (error) {
    console.error('[updateResumeTemplate]', error);
    res.status(400).json({ success: false, message: error.message || 'Failed to update CV template.' });
  }
};

export const deleteResumeTemplate = async (req, res) => {
  if (requireSupabase(res)) return;
  try {
    const { error } = await (req.supabase || supabase).from('cv_templates').delete().eq('id', req.params.id);
    if (error) throw error;
    res.json({ success: true, message: 'CV template deleted successfully.' });
  } catch (error) {
    console.error('[deleteResumeTemplate]', error);
    res.status(400).json({ success: false, message: error.message || 'Failed to delete CV template.' });
  }
};
