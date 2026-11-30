-- ==============================================================================
-- studentBazaar (CodeShelf) — Supabase PostgreSQL Schema (Phase 5)
-- Run this script in the Supabase SQL Editor: https://supabase.com/dashboard/project/_/sql
-- ==============================================================================

-- 1. Create custom types
DO $$ BEGIN
    CREATE TYPE user_role AS ENUM ('buyer', 'seller', 'admin');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- 2. Create the Public Profiles Table (Extends Supabase auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    role user_role NOT NULL DEFAULT 'buyer',
    university TEXT NOT NULL,
    degree TEXT NOT NULL,
    semester INTEGER NOT NULL CHECK (semester >= 1 AND semester <= 8),
    avatar_url TEXT DEFAULT 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150',
    wallet_balance NUMERIC(12, 2) NOT NULL DEFAULT 0.00 CHECK (wallet_balance >= 0),
    escrow_balance NUMERIC(12, 2) NOT NULL DEFAULT 0.00 CHECK (escrow_balance >= 0),
    is_verified BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 3. Enable Row Level Security (RLS)
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Profile policies and column grants are applied after the signup trigger.

-- 5. Trigger Function to automatically synchronize auth.users with public.profiles
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (
    id,
    full_name,
    email,
    role,
    university,
    degree,
    semester,
    avatar_url
  )
  VALUES (
    new.id,
    COALESCE(new.raw_user_meta_data->>'full_name', 'Student User'),
    new.email,
    'buyer',
    COALESCE(new.raw_user_meta_data->>'university', 'Pakistani University'),
    COALESCE(new.raw_user_meta_data->>'degree', 'BSCS'),
    COALESCE((new.raw_user_meta_data->>'semester')::integer, 1),
    COALESCE(new.raw_user_meta_data->>'avatar_url', 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150')
  );
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger firing on every user registration
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Indexing for fast role and university queries
CREATE INDEX IF NOT EXISTS idx_profiles_role ON public.profiles(role);
CREATE INDEX IF NOT EXISTS idx_profiles_degree_semester ON public.profiles(degree, semester);

-- Keep profile access private; only non-sensitive seller fields are public.
DROP POLICY IF EXISTS "Public profiles are viewable by everyone." ON public.profiles;
DROP POLICY IF EXISTS "Users can update their own profile." ON public.profiles;
DROP POLICY IF EXISTS "Users can update their own profile" ON public.profiles;
DROP POLICY IF EXISTS "Public can view seller profiles" ON public.profiles;
DROP POLICY IF EXISTS "Users can view their own profile" ON public.profiles;
DROP POLICY IF EXISTS "Admins can view all profiles" ON public.profiles;
DROP POLICY IF EXISTS "Users can insert their own profile." ON public.profiles;

CREATE OR REPLACE FUNCTION public.is_current_user_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.profiles
    WHERE id = auth.uid() AND role = 'admin'
  );
$$;

REVOKE ALL ON FUNCTION public.is_current_user_admin() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.is_current_user_admin() TO authenticated;

DROP POLICY IF EXISTS "Public can view seller profiles" ON public.profiles;
CREATE POLICY "Public can view seller profiles"
ON public.profiles FOR SELECT
TO anon
USING (role IN ('seller', 'admin'));

DROP POLICY IF EXISTS "Users can view their own profile" ON public.profiles;
CREATE POLICY "Users can view their own profile"
ON public.profiles FOR SELECT
TO authenticated
USING (auth.uid() = id);

DROP POLICY IF EXISTS "Users can update their own profile" ON public.profiles;
CREATE POLICY "Users can update their own profile"
ON public.profiles FOR UPDATE
TO authenticated
USING (auth.uid() = id)
WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "Authenticated users can view seller profiles" ON public.profiles;
CREATE POLICY "Authenticated users can view seller profiles"
ON public.profiles FOR SELECT
TO authenticated
USING (role = 'seller');

DROP POLICY IF EXISTS "Admins can view all profiles" ON public.profiles;
CREATE POLICY "Admins can view all profiles"
ON public.profiles FOR SELECT
TO authenticated
USING (public.is_current_user_admin());

REVOKE ALL ON public.profiles FROM anon, authenticated;
REVOKE ALL ON public.profiles FROM PUBLIC;
REVOKE SELECT (email, wallet_balance, escrow_balance, is_verified, created_at, updated_at)
ON public.profiles FROM anon, authenticated, PUBLIC;
REVOKE INSERT (id, full_name, email, role, university, degree, semester, avatar_url,
               wallet_balance, escrow_balance, is_verified, created_at, updated_at)
ON public.profiles FROM anon, authenticated, PUBLIC;
REVOKE UPDATE (id, email, role, wallet_balance, escrow_balance, is_verified, created_at)
ON public.profiles FROM anon, authenticated, PUBLIC;
GRANT SELECT (id, full_name, role, university, degree, semester, avatar_url)
ON public.profiles TO anon, authenticated;
GRANT UPDATE (full_name, university, degree, semester, avatar_url, updated_at)
ON public.profiles TO authenticated;


-- ==============================================================================
-- Phase 6: Seller Applications Table & RLS Policies
-- ==============================================================================

DO $$ BEGIN
    CREATE TYPE application_status AS ENUM ('pending', 'approved', 'rejected');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

CREATE TABLE IF NOT EXISTS public.seller_applications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    github_url TEXT NOT NULL,
    portfolio_url TEXT,
    id_card_url TEXT NOT NULL,
    specializations TEXT[] NOT NULL DEFAULT '{}',
    bio TEXT,
    status application_status NOT NULL DEFAULT 'pending',
    admin_feedback TEXT,
    reviewed_by UUID REFERENCES public.profiles(id),
    reviewed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

ALTER TABLE public.seller_applications ENABLE ROW LEVEL SECURITY;

-- Buyers can view their own applications
DROP POLICY IF EXISTS "Users can view their own seller application" ON public.seller_applications;
CREATE POLICY "Users can view their own seller application"
ON public.seller_applications FOR SELECT
USING (auth.uid() = user_id);

-- Buyers can submit a seller application
DROP POLICY IF EXISTS "Users can insert their own seller application" ON public.seller_applications;
CREATE POLICY "Users can insert their own seller application"
ON public.seller_applications FOR INSERT
WITH CHECK (auth.uid() = user_id);

-- Admins can view and update all seller applications
DROP POLICY IF EXISTS "Admins can view and moderate all seller applications" ON public.seller_applications;
CREATE POLICY "Admins can view and moderate all seller applications"
ON public.seller_applications FOR ALL
USING (
    EXISTS (
        SELECT 1 FROM public.profiles
        WHERE profiles.id = auth.uid() AND profiles.role = 'admin'
    )
);

CREATE INDEX IF NOT EXISTS idx_seller_apps_user ON public.seller_applications(user_id);
CREATE INDEX IF NOT EXISTS idx_seller_apps_status ON public.seller_applications(status);

CREATE OR REPLACE FUNCTION public.prevent_seller_application_review_changes()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
BEGIN
  IF NOT public.is_current_user_admin() THEN
    IF TG_OP = 'INSERT' THEN
      IF NEW.status <> 'pending' OR NEW.admin_feedback IS NOT NULL OR
         NEW.reviewed_by IS NOT NULL OR NEW.reviewed_at IS NOT NULL THEN
        RAISE EXCEPTION 'Seller applications must be submitted as pending.'
          USING ERRCODE = '42501';
      END IF;
    ELSIF NEW.status IS DISTINCT FROM OLD.status OR
          NEW.admin_feedback IS DISTINCT FROM OLD.admin_feedback OR
          NEW.reviewed_by IS DISTINCT FROM OLD.reviewed_by OR
          NEW.reviewed_at IS DISTINCT FROM OLD.reviewed_at THEN
      RAISE EXCEPTION 'Only administrators may review seller applications.'
        USING ERRCODE = '42501';
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS prevent_seller_application_review_changes ON public.seller_applications;
CREATE TRIGGER prevent_seller_application_review_changes
  BEFORE INSERT OR UPDATE ON public.seller_applications
  FOR EACH ROW EXECUTE FUNCTION public.prevent_seller_application_review_changes();

CREATE OR REPLACE FUNCTION public.review_seller_application(
  application_id_param UUID,
  status_param TEXT,
  feedback_param TEXT
)
RETURNS public.seller_applications
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  reviewed_application public.seller_applications%ROWTYPE;
BEGIN
  IF NOT public.is_current_user_admin() THEN
    RAISE EXCEPTION 'Only administrators may review seller applications.'
      USING ERRCODE = '42501';
  END IF;

  IF status_param NOT IN ('approved', 'rejected') THEN
    RAISE EXCEPTION 'Invalid seller application status.'
      USING ERRCODE = '22023';
  END IF;

  UPDATE public.seller_applications
  SET status = status_param::application_status,
      admin_feedback = feedback_param,
      reviewed_by = auth.uid(),
      reviewed_at = now(),
      updated_at = now()
  WHERE id = application_id_param
  RETURNING * INTO reviewed_application;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Seller application not found.'
      USING ERRCODE = 'P0002';
  END IF;

  IF status_param = 'approved' THEN
    UPDATE public.profiles
    SET role = 'seller', is_verified = true
    WHERE id = reviewed_application.user_id;
  END IF;

  RETURN reviewed_application;
END;
$$;

REVOKE ALL ON FUNCTION public.review_seller_application(UUID, TEXT, TEXT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.review_seller_application(UUID, TEXT, TEXT) TO authenticated;


-- ==============================================================================
-- Phase 7: Projects & Project Files Tables & RLS Policies
-- ==============================================================================

DO $$ BEGIN
    CREATE TYPE project_status AS ENUM ('draft', 'pending', 'approved', 'rejected', 'archived');
    CREATE TYPE difficulty_level AS ENUM ('beginner', 'intermediate', 'advanced');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

CREATE TABLE IF NOT EXISTS public.projects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    seller_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    summary TEXT NOT NULL,
    detailed_description TEXT NOT NULL,
    category TEXT NOT NULL,
    degree TEXT NOT NULL,
    semester INTEGER NOT NULL CHECK (semester >= 1 AND semester <= 8),
    subject TEXT NOT NULL,
    technologies TEXT[] NOT NULL DEFAULT '{}',
    difficulty difficulty_level NOT NULL DEFAULT 'intermediate',
    price_pkr NUMERIC(10, 2) NOT NULL CHECK (price_pkr >= 500),
    screenshots TEXT[] NOT NULL DEFAULT '{}',
    demo_video_url TEXT,
    features_list TEXT[] NOT NULL DEFAULT '{}',
    system_prerequisites TEXT[] NOT NULL DEFAULT '{}',
    installation_guide TEXT NOT NULL,
    package_includes JSONB NOT NULL DEFAULT '[]'::jsonb,
    has_documentation BOOLEAN NOT NULL DEFAULT true,
    has_diagrams BOOLEAN NOT NULL DEFAULT true,
    total_sales_count INTEGER NOT NULL DEFAULT 0,
    average_rating NUMERIC(3, 2) NOT NULL DEFAULT 0.00,
    ratings_count INTEGER NOT NULL DEFAULT 0,
    status project_status NOT NULL DEFAULT 'pending',
    moderation_feedback TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

CREATE TABLE IF NOT EXISTS public.project_files (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID UNIQUE NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
    archive_storage_key TEXT NOT NULL,
    archive_file_name TEXT NOT NULL,
    archive_size_bytes BIGINT NOT NULL,
    archive_checksum_sha256 TEXT,
    presentation_storage_key TEXT,
    presentation_file_name TEXT,
    presentation_size_bytes BIGINT,
    srs_document_key TEXT,
    readme_key TEXT,
    included_database_dump BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.project_files ENABLE ROW LEVEL SECURITY;

-- Public can view approved projects
DROP POLICY IF EXISTS "Public can view approved projects" ON public.projects;
CREATE POLICY "Public can view approved projects"
ON public.projects FOR SELECT
USING (status = 'approved');

-- Sellers can view all their own projects regardless of status
DROP POLICY IF EXISTS "Sellers can view own projects" ON public.projects;
CREATE POLICY "Sellers can view own projects"
ON public.projects FOR SELECT
USING (auth.uid() = seller_id);

-- Approved sellers can create project listings
DROP POLICY IF EXISTS "Approved sellers can create projects" ON public.projects;
CREATE POLICY "Approved sellers can create projects"
ON public.projects FOR INSERT
WITH CHECK (
    auth.uid() = seller_id AND
    EXISTS (
        SELECT 1 FROM public.profiles
        WHERE profiles.id = auth.uid() AND (profiles.role = 'seller' OR profiles.role = 'admin')
    )
);

-- Sellers can update their own projects
DROP POLICY IF EXISTS "Sellers can update own projects" ON public.projects;
CREATE POLICY "Sellers can update own projects"
ON public.projects FOR UPDATE
USING (auth.uid() = seller_id);

-- Admins can view and moderate all projects
DROP POLICY IF EXISTS "Admins can view and moderate all projects" ON public.projects;
CREATE POLICY "Admins can view and moderate all projects"
ON public.projects FOR ALL
USING (
    EXISTS (
        SELECT 1 FROM public.profiles
        WHERE profiles.id = auth.uid() AND profiles.role = 'admin'
    )
);

-- Project files can only be accessed by seller or admin (or buyers with paid orders via secure RPC/backend)
DROP POLICY IF EXISTS "Seller and Admin can access project files" ON public.project_files;
CREATE POLICY "Seller and Admin can access project files"
ON public.project_files FOR ALL
USING (
    EXISTS (
        SELECT 1 FROM public.projects
        WHERE projects.id = project_files.project_id AND (projects.seller_id = auth.uid() OR EXISTS (
            SELECT 1 FROM public.profiles WHERE profiles.id = auth.uid() AND profiles.role = 'admin'
        ))
    )
);

-- Indexes for high performance academic curriculum queries
CREATE INDEX IF NOT EXISTS idx_projects_curriculum ON public.projects(degree, semester, subject, status);
CREATE INDEX IF NOT EXISTS idx_projects_slug ON public.projects(slug);
CREATE INDEX IF NOT EXISTS idx_projects_price ON public.projects(price_pkr);
CREATE INDEX IF NOT EXISTS idx_projects_rating ON public.projects(average_rating DESC);

-- Increment sales only after an administrator approves a payment proof.
-- The admin check prevents a normal authenticated user from calling this RPC directly.
CREATE OR REPLACE FUNCTION public.increment_project_sales(project_id_param UUID)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
BEGIN
  IF NOT public.is_current_user_admin() THEN
    RAISE EXCEPTION 'Only administrators can record a project sale.'
      USING ERRCODE = '42501';
  END IF;

  UPDATE public.projects
  SET total_sales_count = COALESCE(total_sales_count, 0) + 1,
      updated_at = timezone('utc'::text, now())
  WHERE id = project_id_param;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Project not found.' USING ERRCODE = 'P0002';
  END IF;
END;
$$;

REVOKE ALL ON FUNCTION public.increment_project_sales(UUID) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.increment_project_sales(UUID) TO authenticated;

CREATE OR REPLACE FUNCTION public.prevent_seller_project_moderation_changes()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
BEGIN
  IF NOT public.is_current_user_admin() THEN
    IF TG_OP = 'INSERT' THEN
      IF NEW.status <> 'pending' OR NEW.moderation_feedback IS NOT NULL THEN
        RAISE EXCEPTION 'New projects must be submitted for administrator review.'
          USING ERRCODE = '42501';
      END IF;
    ELSIF NEW.status IS DISTINCT FROM OLD.status OR
          NEW.moderation_feedback IS DISTINCT FROM OLD.moderation_feedback THEN
      RAISE EXCEPTION 'Only administrators may change project moderation fields.'
        USING ERRCODE = '42501';
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS prevent_seller_project_moderation_changes ON public.projects;
CREATE TRIGGER prevent_seller_project_moderation_changes
  BEFORE INSERT OR UPDATE ON public.projects
  FOR EACH ROW EXECUTE FUNCTION public.prevent_seller_project_moderation_changes();


-- ==============================================================================
-- Phase 8: Orders, Payments & Secure Download Vault Tables & RLS Policies
-- ==============================================================================

DO $$ BEGIN
    CREATE TYPE order_type_enum AS ENUM ('ready_made', 'custom_request');
    CREATE TYPE payment_status_enum AS ENUM ('unpaid', 'paid', 'refunded');
    CREATE TYPE fulfillment_status_enum AS ENUM ('completed', 'in_progress', 'delivered', 'revision_requested', 'disputed', 'cancelled');
    CREATE TYPE payment_method_enum AS ENUM ('easypaisa_simulated', 'jazzcash_simulated', 'sandbox_card', 'bank_transfer');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

CREATE TABLE IF NOT EXISTS public.orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_number TEXT UNIQUE NOT NULL,
    buyer_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    seller_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    order_type order_type_enum NOT NULL DEFAULT 'ready_made',
    project_id UUID REFERENCES public.projects(id),
    total_amount_pkr NUMERIC(10, 2) NOT NULL,
    platform_commission_pkr NUMERIC(10, 2) NOT NULL,
    seller_net_earnings_pkr NUMERIC(10, 2) NOT NULL,
    payment_status payment_status_enum NOT NULL DEFAULT 'unpaid',
    fulfillment_status fulfillment_status_enum NOT NULL DEFAULT 'completed',
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

CREATE TABLE IF NOT EXISTS public.payments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id UUID NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
    payer_id UUID NOT NULL REFERENCES public.profiles(id),
    amount_pkr NUMERIC(10, 2) NOT NULL,
    payment_method payment_method_enum NOT NULL,
    transaction_reference TEXT UNIQUE NOT NULL,
    payer_account_number TEXT,
    payment_proof_path TEXT,
    payment_proof_name TEXT,
    status TEXT NOT NULL DEFAULT 'successful',
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

CREATE TABLE IF NOT EXISTS public.download_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id UUID NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES public.profiles(id),
    project_id UUID NOT NULL REFERENCES public.projects(id),
    ip_address TEXT,
    downloaded_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.download_logs ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.project_files
    ADD COLUMN IF NOT EXISTS presentation_storage_key TEXT,
    ADD COLUMN IF NOT EXISTS presentation_file_name TEXT,
    ADD COLUMN IF NOT EXISTS presentation_size_bytes BIGINT;

ALTER TABLE public.payments
    ADD COLUMN IF NOT EXISTS payer_account_number TEXT,
    ADD COLUMN IF NOT EXISTS payment_proof_path TEXT,
    ADD COLUMN IF NOT EXISTS payment_proof_name TEXT;

DROP POLICY IF EXISTS "Buyers can record own downloads" ON public.download_logs;
CREATE POLICY "Buyers can record own downloads"
ON public.download_logs FOR INSERT TO authenticated
WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Buyers can view own download logs" ON public.download_logs;
CREATE POLICY "Buyers can view own download logs"
ON public.download_logs FOR SELECT TO authenticated
USING (auth.uid() = user_id);

-- Buyers can view their own orders
DROP POLICY IF EXISTS "Buyers can view own orders" ON public.orders;
CREATE POLICY "Buyers can view own orders"
ON public.orders FOR SELECT TO authenticated
USING (auth.uid() = buyer_id);

-- Buyers can create an unpaid order while submitting payment proof.
-- Approval is still restricted to administrators below; this policy only allows
-- the authenticated buyer to create an order belonging to their own account.
DROP POLICY IF EXISTS "Buyers can create own pending orders" ON public.orders;
CREATE POLICY "Buyers can create own pending orders"
ON public.orders FOR INSERT TO authenticated
WITH CHECK (
    auth.uid() = buyer_id
    AND payment_status = 'unpaid'
    AND fulfillment_status = 'in_progress'
);

-- A buyer may read only the metadata for files belonging to a paid order.
-- The actual private storage objects are still delivered through backend-signed URLs.
DROP POLICY IF EXISTS "Paid buyers can view purchased project files" ON public.project_files;
CREATE POLICY "Paid buyers can view purchased project files"
ON public.project_files FOR SELECT TO authenticated
USING (
    EXISTS (
        SELECT 1
        FROM public.orders
        WHERE orders.project_id = project_files.project_id
          AND orders.buyer_id = auth.uid()
          AND orders.payment_status = 'paid'
    )
);

-- Sellers can view orders placed for their projects
DROP POLICY IF EXISTS "Sellers can view own project orders" ON public.orders;
CREATE POLICY "Sellers can view own project orders"
ON public.orders FOR SELECT
USING (auth.uid() = seller_id);

-- Admins can view all orders
DROP POLICY IF EXISTS "Admins can view all orders" ON public.orders;
CREATE POLICY "Admins can view all orders"
ON public.orders FOR ALL
USING (
    EXISTS (
        SELECT 1 FROM public.profiles
        WHERE profiles.id = auth.uid() AND profiles.role = 'admin'
    )
);

-- Payments RLS
DROP POLICY IF EXISTS "Users can view own payments" ON public.payments;
CREATE POLICY "Users can view own payments"
ON public.payments FOR SELECT TO authenticated
USING (auth.uid() = payer_id);

DROP POLICY IF EXISTS "Buyers can submit own payment proof" ON public.payments;
CREATE POLICY "Buyers can submit own payment proof"
ON public.payments FOR INSERT TO authenticated
WITH CHECK (auth.uid() = payer_id);

DROP POLICY IF EXISTS "Admins can view all payments" ON public.payments;
CREATE POLICY "Admins can view all payments"
ON public.payments FOR SELECT TO authenticated
USING (public.is_current_user_admin());

DROP POLICY IF EXISTS "Admins can review payments" ON public.payments;
CREATE POLICY "Admins can review payments"
ON public.payments FOR UPDATE TO authenticated
USING (public.is_current_user_admin())
WITH CHECK (public.is_current_user_admin());

CREATE INDEX IF NOT EXISTS idx_orders_buyer ON public.orders(buyer_id);
CREATE INDEX IF NOT EXISTS idx_orders_seller ON public.orders(seller_id);
CREATE INDEX IF NOT EXISTS idx_orders_project ON public.orders(project_id);
CREATE INDEX IF NOT EXISTS idx_payments_order ON public.payments(order_id);
CREATE INDEX IF NOT EXISTS idx_project_files_project ON public.project_files(project_id);


-- ==============================================================================
-- Phase 9: Custom Project Requests Table & RLS Policies
-- ==============================================================================

DO $$ BEGIN
    CREATE TYPE custom_request_status_enum AS ENUM ('pending_review', 'open_for_bidding', 'awarded', 'completed', 'cancelled');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

CREATE TABLE IF NOT EXISTS public.custom_requests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    buyer_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    university TEXT NOT NULL DEFAULT 'Not specified',
    degree TEXT NOT NULL,
    semester INTEGER NOT NULL CHECK (semester >= 1 AND semester <= 8),
    subject TEXT NOT NULL,
    project_level TEXT NOT NULL DEFAULT 'simple',
    deliverable_bundle TEXT NOT NULL DEFAULT 'project_only',
    detailed_scope TEXT NOT NULL,
    budget_pkr NUMERIC(10, 2) NOT NULL CHECK (budget_pkr >= 1000),
    deadline DATE NOT NULL,
    attachment_urls TEXT[] NOT NULL DEFAULT '{}',
    technologies_needed TEXT[] NOT NULL DEFAULT '{}',
    proposals_count INTEGER NOT NULL DEFAULT 0,
    status custom_request_status_enum NOT NULL DEFAULT 'pending_review',
    awarded_proposal_id UUID,
    admin_feedback TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

ALTER TABLE public.custom_requests
    ADD COLUMN IF NOT EXISTS university TEXT NOT NULL DEFAULT 'Not specified',
    ADD COLUMN IF NOT EXISTS project_level TEXT NOT NULL DEFAULT 'simple',
    ADD COLUMN IF NOT EXISTS deliverable_bundle TEXT NOT NULL DEFAULT 'project_only';

ALTER TABLE public.custom_requests ENABLE ROW LEVEL SECURITY;

-- Buyers can create and view their own requests; only admins may moderate them.
DROP POLICY IF EXISTS "Buyers can manage own custom requests" ON public.custom_requests;
DROP POLICY IF EXISTS "Buyers can view own custom requests" ON public.custom_requests;
CREATE POLICY "Buyers can view own custom requests"
ON public.custom_requests FOR SELECT
USING (auth.uid() = buyer_id);

DROP POLICY IF EXISTS "Buyers can create own custom requests" ON public.custom_requests;
CREATE POLICY "Buyers can create own custom requests"
ON public.custom_requests FOR INSERT
WITH CHECK (auth.uid() = buyer_id);

CREATE OR REPLACE FUNCTION public.prevent_custom_request_moderation_changes()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
BEGIN
  IF NOT public.is_current_user_admin() THEN
    IF TG_OP = 'INSERT' THEN
      IF NEW.status <> 'pending_review' OR NEW.admin_feedback IS NOT NULL THEN
        RAISE EXCEPTION 'New custom requests must be submitted for administrator review.'
          USING ERRCODE = '42501';
      END IF;
    ELSIF NEW.status IS DISTINCT FROM OLD.status OR
          NEW.admin_feedback IS DISTINCT FROM OLD.admin_feedback THEN
      RAISE EXCEPTION 'Only administrators may moderate custom requests.'
        USING ERRCODE = '42501';
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS prevent_custom_request_moderation_changes ON public.custom_requests;
CREATE TRIGGER prevent_custom_request_moderation_changes
  BEFORE INSERT OR UPDATE ON public.custom_requests
  FOR EACH ROW EXECUTE FUNCTION public.prevent_custom_request_moderation_changes();

-- Sellers can view requests that are open for bidding
DROP POLICY IF EXISTS "Sellers can view open requests" ON public.custom_requests;
CREATE POLICY "Sellers can view open requests"
ON public.custom_requests FOR SELECT
USING (
    status = 'open_for_bidding' OR status = 'awarded' OR
    auth.uid() = buyer_id OR
    EXISTS (
        SELECT 1 FROM public.profiles
        WHERE profiles.id = auth.uid() AND profiles.role = 'admin'
    )
);

-- Admins can view and moderate all custom requests
DROP POLICY IF EXISTS "Admins can moderate all custom requests" ON public.custom_requests;
CREATE POLICY "Admins can moderate all custom requests"
ON public.custom_requests FOR ALL
USING (
    EXISTS (
        SELECT 1 FROM public.profiles
        WHERE profiles.id = auth.uid() AND profiles.role = 'admin'
    )
);

CREATE INDEX IF NOT EXISTS idx_custom_req_buyer ON public.custom_requests(buyer_id);
CREATE INDEX IF NOT EXISTS idx_custom_req_status ON public.custom_requests(status);
CREATE INDEX IF NOT EXISTS idx_custom_req_curriculum ON public.custom_requests(degree, semester, subject);

CREATE OR REPLACE FUNCTION public.admin_notification_recipient(user_id_param UUID)
RETURNS TABLE(email TEXT, full_name TEXT)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
BEGIN
  IF NOT public.is_current_user_admin() THEN
    RAISE EXCEPTION 'Only administrators may retrieve notification recipients.'
      USING ERRCODE = '42501';
  END IF;

  RETURN QUERY
  SELECT p.email, p.full_name
  FROM public.profiles AS p
  WHERE p.id = user_id_param;
END;
$$;

REVOKE ALL ON FUNCTION public.admin_notification_recipient(UUID) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.admin_notification_recipient(UUID) TO authenticated;

CREATE OR REPLACE FUNCTION public.admin_dashboard_totals()
RETURNS TABLE(total_paid_revenue NUMERIC, total_request_budget NUMERIC)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
BEGIN
  IF NOT public.is_current_user_admin() THEN
    RAISE EXCEPTION 'Only administrators may retrieve dashboard totals.'
      USING ERRCODE = '42501';
  END IF;

  RETURN QUERY
  SELECT
    COALESCE((SELECT SUM(o.total_amount_pkr) FROM public.orders AS o WHERE o.payment_status = 'paid'), 0)::NUMERIC,
    COALESCE((SELECT SUM(r.budget_pkr) FROM public.custom_requests AS r), 0)::NUMERIC;
END;
$$;

REVOKE ALL ON FUNCTION public.admin_dashboard_totals() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.admin_dashboard_totals() TO authenticated;

-- Table privileges are required in addition to RLS policies. RLS continues
-- to limit each authenticated user to rows permitted by the policies above.
GRANT SELECT ON public.projects TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.projects TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.project_files TO authenticated;
GRANT SELECT, INSERT, UPDATE ON public.orders TO authenticated;
GRANT SELECT, INSERT, UPDATE ON public.payments TO authenticated;
GRANT SELECT, INSERT ON public.download_logs TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.custom_requests TO authenticated;
GRANT SELECT ON public.custom_requests TO anon;
GRANT SELECT, INSERT, UPDATE ON public.seller_applications TO authenticated;

-- ===============================================================================
-- Phase 10: Computing Subject Notes Library
-- ===============================================================================

CREATE TABLE IF NOT EXISTS public.notes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    subject TEXT NOT NULL,
    category TEXT NOT NULL DEFAULT 'Computing Fundamentals',
    degree TEXT,
    semester INTEGER CHECK (semester IS NULL OR (semester >= 1 AND semester <= 8)),
    content TEXT,
    file_url TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- PostgREST requires schema and table privileges in addition to RLS policies.
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT ON TABLE public.notes TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON TABLE public.notes TO authenticated;

ALTER TABLE public.notes ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.notes
    ADD COLUMN IF NOT EXISTS image_url TEXT,
    ADD COLUMN IF NOT EXISTS pdf_url TEXT,
    ADD COLUMN IF NOT EXISTS attachment_url TEXT,
    ADD COLUMN IF NOT EXISTS attachment_name TEXT,
    ADD COLUMN IF NOT EXISTS attachment_type TEXT,
    ADD COLUMN IF NOT EXISTS category TEXT NOT NULL DEFAULT 'Computing Fundamentals';

UPDATE public.notes
SET category = 'Computing Fundamentals'
WHERE category IS NULL OR btrim(category) = '';

ALTER TABLE public.notes
    ALTER COLUMN category SET DEFAULT 'Computing Fundamentals',
    ALTER COLUMN category SET NOT NULL;

DROP POLICY IF EXISTS "Public can view notes" ON public.notes;
CREATE POLICY "Public can view notes"
ON public.notes FOR SELECT
USING (true);

DROP POLICY IF EXISTS "Admins can manage notes" ON public.notes;
CREATE POLICY "Admins can manage notes"
ON public.notes FOR ALL
USING (public.is_current_user_admin())
WITH CHECK (public.is_current_user_admin());

CREATE INDEX IF NOT EXISTS idx_notes_curriculum ON public.notes(degree, semester, subject);
CREATE INDEX IF NOT EXISTS idx_notes_category ON public.notes(category);
CREATE INDEX IF NOT EXISTS idx_notes_created_at ON public.notes(created_at DESC);

GRANT SELECT ON public.notes TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.notes TO authenticated;

-- Private project packages and payment proofs. Buyers receive signed URLs only
-- after the backend verifies a paid order.
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('project-files', 'project-files', false, 157286400, NULL),
       ('payment-proofs', 'payment-proofs', false, 5242880, ARRAY['image/jpeg', 'image/png', 'image/webp']::text[]),
       ('project-images', 'project-images', true, 10485760, ARRAY['image/jpeg', 'image/png', 'image/webp']::text[])
ON CONFLICT (id) DO UPDATE SET
    public = EXCLUDED.public,
    file_size_limit = EXCLUDED.file_size_limit,
    allowed_mime_types = EXCLUDED.allowed_mime_types;

DROP POLICY IF EXISTS "Sellers can upload project files" ON storage.objects;
CREATE POLICY "Sellers can upload project files"
ON storage.objects FOR INSERT TO authenticated
WITH CHECK (
    bucket_id = 'project-files'
    AND (storage.foldername(name))[1] = auth.uid()::text
    AND EXISTS (
        SELECT 1 FROM public.profiles
        WHERE id = auth.uid() AND role IN ('seller', 'admin')
    )
);

DROP POLICY IF EXISTS "Sellers can manage own project files" ON storage.objects;
CREATE POLICY "Sellers can manage own project files"
ON storage.objects FOR DELETE TO authenticated
USING (
    bucket_id = 'project-files'
    AND ((storage.foldername(name))[1] = auth.uid()::text OR public.is_current_user_admin())
);

DROP POLICY IF EXISTS "Sellers can upload project images" ON storage.objects;
CREATE POLICY "Sellers can upload project images"
ON storage.objects FOR INSERT TO authenticated
WITH CHECK (
    bucket_id = 'project-images'
    AND (storage.foldername(name))[1] = auth.uid()::text
    AND EXISTS (
        SELECT 1 FROM public.profiles
        WHERE id = auth.uid() AND role IN ('seller', 'admin')
    )
);

DROP POLICY IF EXISTS "Sellers can delete project images" ON storage.objects;
CREATE POLICY "Sellers can delete project images"
ON storage.objects FOR DELETE TO authenticated
USING (
    bucket_id = 'project-images'
    AND ((storage.foldername(name))[1] = auth.uid()::text OR public.is_current_user_admin())
);

DROP POLICY IF EXISTS "Buyers can upload payment proofs" ON storage.objects;
CREATE POLICY "Buyers can upload payment proofs"
ON storage.objects FOR INSERT TO authenticated
WITH CHECK (
    bucket_id = 'payment-proofs'
    AND (storage.foldername(name))[1] = auth.uid()::text
);

DROP POLICY IF EXISTS "Admins can view payment proofs" ON storage.objects;
CREATE POLICY "Admins can view payment proofs"
ON storage.objects FOR SELECT TO authenticated
USING (bucket_id = 'payment-proofs' AND public.is_current_user_admin());

DROP POLICY IF EXISTS "Paid buyers can download project files" ON storage.objects;
CREATE POLICY "Paid buyers can download project files"
ON storage.objects FOR SELECT TO authenticated
USING (
    bucket_id = 'project-files'
    AND EXISTS (
        SELECT 1
        FROM public.project_files AS pf
        INNER JOIN public.orders AS o ON o.project_id = pf.project_id
        WHERE o.buyer_id = auth.uid()
          AND o.payment_status = 'paid'
          AND (pf.archive_storage_key = storage.objects.name
               OR pf.presentation_storage_key = storage.objects.name)
    )
);

-- Public bucket for note thumbnails and downloadable study files. Upload/delete is
-- restricted to administrators through storage object policies.
INSERT INTO storage.buckets (id, name, public)
VALUES ('note-files', 'note-files', true)
ON CONFLICT (id) DO UPDATE SET
    public = true,
    file_size_limit = 52428800,
    allowed_mime_types = NULL;

UPDATE storage.buckets
SET public = true,
    file_size_limit = 52428800,
    allowed_mime_types = NULL
WHERE id = 'note-files';

DROP POLICY IF EXISTS "Admins can upload note files" ON storage.objects;
CREATE POLICY "Admins can upload note files"
ON storage.objects FOR INSERT TO authenticated
WITH CHECK (bucket_id = 'note-files' AND public.is_current_user_admin());

DROP POLICY IF EXISTS "Admins can update note files" ON storage.objects;
CREATE POLICY "Admins can update note files"
ON storage.objects FOR UPDATE TO authenticated
USING (bucket_id = 'note-files' AND public.is_current_user_admin())
WITH CHECK (bucket_id = 'note-files' AND public.is_current_user_admin());

DROP POLICY IF EXISTS "Admins can delete note files" ON storage.objects;
CREATE POLICY "Admins can delete note files"
ON storage.objects FOR DELETE TO authenticated
USING (bucket_id = 'note-files' AND public.is_current_user_admin());

-- Student reviews for approved project purchases.
CREATE TABLE IF NOT EXISTS public.project_reviews (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
    reviewer_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
    review_text TEXT NOT NULL CHECK (char_length(btrim(review_text)) BETWEEN 3 AND 2000),
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
    UNIQUE (project_id, reviewer_id)
);

ALTER TABLE public.project_reviews ENABLE ROW LEVEL SECURITY;
GRANT SELECT ON public.project_reviews TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.project_reviews TO authenticated;

DROP POLICY IF EXISTS "Public can view project reviews" ON public.project_reviews;
CREATE POLICY "Public can view project reviews"
ON public.project_reviews FOR SELECT
USING (true);

DROP POLICY IF EXISTS "Paid buyers can create project reviews" ON public.project_reviews;
CREATE POLICY "Paid buyers can create project reviews"
ON public.project_reviews FOR INSERT TO authenticated
WITH CHECK (
    auth.uid() = reviewer_id
    AND EXISTS (
        SELECT 1 FROM public.orders
        WHERE orders.project_id = project_reviews.project_id
          AND orders.buyer_id = auth.uid()
          AND orders.payment_status = 'paid'
    )
);

DROP POLICY IF EXISTS "Reviewers can update own project reviews" ON public.project_reviews;
CREATE POLICY "Reviewers can update own project reviews"
ON public.project_reviews FOR UPDATE TO authenticated
USING (auth.uid() = reviewer_id)
WITH CHECK (auth.uid() = reviewer_id);

DROP POLICY IF EXISTS "Reviewers can delete own project reviews" ON public.project_reviews;
CREATE POLICY "Reviewers can delete own project reviews"
ON public.project_reviews FOR DELETE TO authenticated
USING (auth.uid() = reviewer_id);

DROP POLICY IF EXISTS "Admins can manage project reviews" ON public.project_reviews;
CREATE POLICY "Admins can manage project reviews"
ON public.project_reviews FOR ALL TO authenticated
USING (public.is_current_user_admin())
WITH CHECK (public.is_current_user_admin());

CREATE INDEX IF NOT EXISTS idx_project_reviews_project_id ON public.project_reviews(project_id);
CREATE INDEX IF NOT EXISTS idx_project_reviews_reviewer_id ON public.project_reviews(reviewer_id);

CREATE OR REPLACE FUNCTION public.refresh_project_rating()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
    target_project_id UUID;
BEGIN
    target_project_id := COALESCE(NEW.project_id, OLD.project_id);
    UPDATE public.projects
    SET average_rating = COALESCE((
            SELECT ROUND(AVG(rating)::numeric, 2)
            FROM public.project_reviews
            WHERE project_id = target_project_id
        ), 0),
        ratings_count = (
            SELECT COUNT(*)
            FROM public.project_reviews
            WHERE project_id = target_project_id
        ),
        updated_at = timezone('utc', now())
    WHERE id = target_project_id;
    IF TG_OP = 'DELETE' THEN
        RETURN OLD;
    END IF;
    RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS project_reviews_refresh_rating ON public.project_reviews;
CREATE TRIGGER project_reviews_refresh_rating
AFTER INSERT OR UPDATE OR DELETE ON public.project_reviews
FOR EACH ROW EXECUTE FUNCTION public.refresh_project_rating();
