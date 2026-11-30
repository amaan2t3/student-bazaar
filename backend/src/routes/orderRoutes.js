import express from 'express';
import { 
  checkout, 
  getMyPurchases, 
  generateSecureDownloadUrl,
  getPaymentReviewQueue,
  reviewPayment
} from '../controllers/orderController.js';
import { getPaymentMethods } from '../controllers/orderController.js';
import { protect, restrictTo } from '../middleware/authMiddleware.js';

const router = express.Router();

// Order Checkout & Purchases
router.get('/payment-methods', getPaymentMethods);
router.post('/checkout', protect, checkout);
router.get('/my-purchases', protect, getMyPurchases);
router.get('/admin/payment-reviews', protect, restrictTo('admin'), getPaymentReviewQueue);
router.put('/admin/payment-reviews/:paymentId', protect, restrictTo('admin'), reviewPayment);

// Secure Signed Downloads
router.get('/downloads/:projectId', protect, generateSecureDownloadUrl);

export default router;
