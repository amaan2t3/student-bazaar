import express from 'express';
import {
  getPublishedResumeTemplates,
  getAdminResumeTemplates,
  createResumeTemplate,
  updateResumeTemplate,
  deleteResumeTemplate
} from '../controllers/resumeTemplateController.js';
import { protect, restrictTo } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', getPublishedResumeTemplates);
router.get('/admin/all', protect, restrictTo('admin'), getAdminResumeTemplates);
router.post('/admin', protect, restrictTo('admin'), createResumeTemplate);
router.put('/admin/:id', protect, restrictTo('admin'), updateResumeTemplate);
router.delete('/admin/:id', protect, restrictTo('admin'), deleteResumeTemplate);

export default router;
