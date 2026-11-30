import express from 'express';
import { getDashboardStats } from '../controllers/adminController.js';
import { getPaymentReviewQueue, reviewPayment } from '../controllers/orderController.js';
import { protect, restrictTo } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/dashboard-stats', protect, restrictTo('admin'), getDashboardStats);
router.get('/payment-reviews', protect, restrictTo('admin'), getPaymentReviewQueue);
router.put('/payment-reviews/:paymentId', protect, restrictTo('admin'), reviewPayment);

export default router;
