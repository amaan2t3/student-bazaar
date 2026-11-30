import { supabase, isSupabaseConfigured } from '../config/supabase.js';

const reviewFields = 'id, project_id, reviewer_id, rating, review_text, created_at, updated_at';

export const getProjectReviews = async (req, res) => {
  try {
    if (!isSupabaseConfigured) {
      return res.status(503).json({ success: false, message: 'Reviews are unavailable until Supabase is configured.' });
    }

    const { data, error } = await (req.supabase || supabase)
      .from('project_reviews')
      .select(`${reviewFields}, reviewer:reviewer_id(full_name, avatar_url)`)
      .eq('project_id', req.params.projectId)
      .order('created_at', { ascending: false });

    if (error) return res.status(400).json({ success: false, message: error.message });
    return res.json({ success: true, count: data.length, data });
  } catch (error) {
    console.error('[Get Project Reviews Error]:', error);
    return res.status(500).json({ success: false, message: 'Server error retrieving project reviews.' });
  }
};

export const createProjectReview = async (req, res) => {
  try {
    const rating = Number(req.body.rating);
    const reviewText = String(req.body.reviewText || '').trim();
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      return res.status(400).json({ success: false, message: 'Rating must be a whole number from 1 to 5.' });
    }
    if (reviewText.length < 3 || reviewText.length > 2000) {
      return res.status(400).json({ success: false, message: 'Review must be between 3 and 2,000 characters.' });
    }

    const { data, error } = await (req.supabase || supabase)
      .from('project_reviews')
      .insert({ project_id: req.params.projectId, reviewer_id: req.user.id, rating, review_text: reviewText })
      .select(`${reviewFields}, reviewer:reviewer_id(full_name, avatar_url)`)
      .single();

    if (error) {
      if (error.code === '23505') return res.status(409).json({ success: false, message: 'You have already reviewed this project.' });
      if (error.code === '42501') return res.status(403).json({ success: false, message: 'Only students with an approved purchase can review this project.' });
      return res.status(400).json({ success: false, message: error.message });
    }
    return res.status(201).json({ success: true, data, message: 'Review submitted successfully.' });
  } catch (error) {
    console.error('[Create Project Review Error]:', error);
    return res.status(500).json({ success: false, message: 'Server error submitting review.' });
  }
};

export const updateProjectReview = async (req, res) => {
  try {
    const rating = Number(req.body.rating);
    const reviewText = String(req.body.reviewText || '').trim();
    if (!Number.isInteger(rating) || rating < 1 || rating > 5 || reviewText.length < 3 || reviewText.length > 2000) {
      return res.status(400).json({ success: false, message: 'Please provide a rating from 1 to 5 and a review from 3 to 2,000 characters.' });
    }
    const { data, error } = await (req.supabase || supabase)
      .from('project_reviews')
      .update({ rating, review_text: reviewText, updated_at: new Date().toISOString() })
      .eq('id', req.params.reviewId)
      .eq('project_id', req.params.projectId)
      .eq('reviewer_id', req.user.id)
      .select(`${reviewFields}, reviewer:reviewer_id(full_name, avatar_url)`)
      .single();
    if (error) return res.status(error.code === 'PGRST116' ? 404 : 400).json({ success: false, message: error.message });
    return res.json({ success: true, data, message: 'Review updated successfully.' });
  } catch (error) {
    console.error('[Update Project Review Error]:', error);
    return res.status(500).json({ success: false, message: 'Server error updating review.' });
  }
};

export const deleteProjectReview = async (req, res) => {
  try {
    const { error } = await (req.supabase || supabase)
      .from('project_reviews')
      .delete()
      .eq('id', req.params.reviewId)
      .eq('project_id', req.params.projectId)
      .eq('reviewer_id', req.user.id);
    if (error) return res.status(400).json({ success: false, message: error.message });
    return res.json({ success: true, message: 'Review deleted successfully.' });
  } catch (error) {
    console.error('[Delete Project Review Error]:', error);
    return res.status(500).json({ success: false, message: 'Server error deleting review.' });
  }
};
