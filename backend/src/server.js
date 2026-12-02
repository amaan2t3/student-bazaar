
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';

import authRoutes from './routes/authRoutes.js';
import sellerRoutes from './routes/sellerRoutes.js';
import projectRoutes from './routes/projectRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import customRequestRoutes from './routes/customRequestRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import contactRoutes from './routes/contactRoutes.js';
import teamRoutes from './routes/teamRoutes.js';
import noteRoutes from './routes/noteRoutes.js';
import resumeTemplateRoutes from './routes/resumeTemplateRoutes.js';
import { isSupabaseConfigured, isSupabaseAdminConfigured, supabaseAdmin } from './config/supabase.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Normalize origins
const normalizeOrigin = (origin) => {
  if (!origin) return '';

  try {
    return new URL(origin.trim()).origin;
  } catch {
    return '';
  }
};

// Allowed frontend origins
const allowedClientOrigins = new Set([
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'https://student-bazaar-rho.vercel.app',

  ...(process.env.CLIENT_URL || '')
    .split(',')
    .map(normalizeOrigin)
    .filter(Boolean),
]);

// Check whether the origin is allowed
const isAllowedClientOrigin = (origin) => {
  if (!origin) return true;

  const normalizedOrigin = normalizeOrigin(origin);

  if (allowedClientOrigins.has(normalizedOrigin)) {
    return true;
  }

  // Allow localhost during development
  if (process.env.NODE_ENV !== 'production') {
    try {
      const url = new URL(origin);

      return (
        url.protocol === 'http:' &&
        ['localhost', '127.0.0.1'].includes(url.hostname)
      );
    } catch {
      return false;
    }
  }

  // Allow Vercel preview deployments for this project
  try {
    const url = new URL(origin);

    return (
      url.protocol === 'https:' &&
      /^student-bazaar(?:-[a-z0-9-]+)?\.vercel\.app$/i.test(url.hostname)
    );
  } catch {
    return false;
  }
};

// CORS configuration
const corsOptions = {
  origin: (origin, callback) => {
    if (isAllowedClientOrigin(origin)) {
      return callback(null, origin || true);
    }

    console.warn(`[CORS blocked]: ${origin}`);
    return callback(null, false);
  },

  credentials: true,

  methods: [
    'GET',
    'POST',
    'PUT',
    'PATCH',
    'DELETE',
    'OPTIONS',
  ],

  allowedHeaders: [
    'Content-Type',
    'Authorization',
    'apikey',
    'X-Requested-With',
  ],

  maxAge: 86400,
};

// Middleware
app.use(cors(corsOptions));

// Explicit preflight handling
app.options(/.*/, cors(corsOptions));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(morgan('dev'));

// Root and API index
app.get(['/', '/api/v1'], (req, res) => {
  res.status(200).json({
    success: true,
    message: 'studentBazaar API v1 is active and running',
    database: isSupabaseConfigured
      ? 'Supabase PostgreSQL'
      : 'Not configured',
    authentication: isSupabaseConfigured
      ? 'Supabase Auth'
      : 'Disabled',
    endpoints: {
      health: '/api/v1/health',
      projects: '/api/v1/projects',
      auth: '/api/v1/auth',
      sellers: '/api/v1/sellers',
      orders: '/api/v1/orders',
      customRequests: '/api/v1/custom-requests',
      contact: '/api/v1/contact',
      team: '/api/v1/team',
      notes: '/api/v1/notes',
      resumeTemplates: '/api/v1/resume-templates',
      admin: '/api/v1/admin',
    },
  });
});

// Health check
app.get('/api/v1/health', (req, res) => {
  res.status(200).json({
    success: true,
    status: 'healthy',
    service: 'studentBazaar API',
    database: isSupabaseConfigured
      ? 'Supabase PostgreSQL'
      : 'Not configured',
    authentication: isSupabaseConfigured
      ? 'Supabase Auth'
      : 'Disabled',
    timestamp: new Date().toISOString(),
  });
});

// API routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/sellers', sellerRoutes);
app.use('/api/v1/projects', projectRoutes);
app.use('/api/v1/orders', orderRoutes);
app.use('/api/v1/custom-requests', customRequestRoutes);
app.use('/api/v1/admin', adminRoutes);
app.use('/api/v1/contact', contactRoutes);
app.use('/api/v1/team', teamRoutes);
app.use('/api/v1/notes', noteRoutes);
app.use('/api/v1/resume-templates', resumeTemplateRoutes);

// 404 handler (Express 5 compatible)
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `API endpoint not found: ${req.method} ${req.originalUrl}`,
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('[Unhandled Server Error]:', err);

  if (res.headersSent) {
    return next(err);
  }

  res.status(err.status || 500).json({
    success: false,
    message:
      process.env.NODE_ENV === 'production'
        ? 'Internal Server Error'
        : err.message || 'Internal Server Error',
  });
});

const ensureStorageBuckets = async () => {
  if (!isSupabaseAdminConfigured) {
    console.warn('[Supabase Storage] Skipping bucket provisioning because SUPABASE_SERVICE_ROLE_KEY is not configured.');
    return;
  }

  const buckets = [
    { id: 'project-files', public: false, fileSizeLimit: 157286400 },
    { id: 'payment-proofs', public: false, fileSizeLimit: 5242880 },
    { id: 'project-images', public: true, fileSizeLimit: 10485760 }
  ];

  const { data: existing, error: listError } = await supabaseAdmin.storage.listBuckets();
  if (listError) {
    console.error('[Supabase Storage] Could not list buckets:', listError.message);
    return;
  }

  for (const bucket of buckets) {
    if (existing?.some((current) => current.id === bucket.id)) continue;
    const { error } = await supabaseAdmin.storage.createBucket(bucket.id, {
      public: bucket.public,
      fileSizeLimit: bucket.fileSizeLimit
    });
    if (error && !/already exists/i.test(error.message || '')) {
      console.error(`[Supabase Storage] Could not create ${bucket.id}:`, error.message);
    } else {
      console.log(`[Supabase Storage] Created missing bucket: ${bucket.id}`);
    }
  }
};

ensureStorageBuckets().catch((error) => {
  console.error('[Supabase Storage] Bucket provisioning failed:', error.message);
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
  console.log(
    `🚀 studentBazaar backend running on port ${PORT}`
  );

  console.log(
    `📡 Supabase: ${
      isSupabaseConfigured ? 'Configured' : 'Not configured'
    }`
  );
});
