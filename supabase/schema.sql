-- ============================================================================
-- SHARVIL & SAYLI — Royal Maharashtrian Engagement Website
-- Supabase PostgreSQL + Auth + RLS + Storage Setup Script
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. Admin allow-list table (links strictly to Supabase Auth users)
CREATE TABLE IF NOT EXISTS public.admin_users (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Admins can read own record" ON public.admin_users;
CREATE POLICY "Admins can read own record"
  ON public.admin_users
  FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
SECURITY DEFINER
STABLE
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.admin_users
    WHERE user_id = auth.uid()
  );
$$;

-- 2. Engagement RSVPs Table (mobile_number is optional)
CREATE TABLE IF NOT EXISTS public.engagement_rsvps (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  guest_name TEXT NOT NULL CHECK (char_length(trim(guest_name)) >= 2 AND char_length(guest_name) <= 120),
  mobile_number TEXT,
  number_of_guests INTEGER NOT NULL DEFAULT 1 CHECK (number_of_guests >= 1 AND number_of_guests <= 20),
  attendance_status TEXT NOT NULL CHECK (attendance_status IN ('attending', 'not_attending')),
  message TEXT CHECK (message IS NULL OR char_length(message) <= 600),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- If migrating an older table where mobile_number was NOT NULL, relax it safely:
ALTER TABLE public.engagement_rsvps ALTER COLUMN mobile_number DROP NOT NULL;
DROP INDEX IF EXISTS idx_engagement_rsvps_unique_mobile;

CREATE INDEX IF NOT EXISTS idx_engagement_rsvps_created_at
  ON public.engagement_rsvps (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_engagement_rsvps_status
  ON public.engagement_rsvps (attendance_status);

-- 3. Enable Row Level Security (RLS)
ALTER TABLE public.engagement_rsvps ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can submit RSVP" ON public.engagement_rsvps;
CREATE POLICY "Public can submit RSVP"
  ON public.engagement_rsvps
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    char_length(trim(guest_name)) >= 2
    AND number_of_guests BETWEEN 1 AND 20
    AND attendance_status IN ('attending', 'not_attending')
  );

DROP POLICY IF EXISTS "Admins can view all RSVPs" ON public.engagement_rsvps;
CREATE POLICY "Admins can view all RSVPs"
  ON public.engagement_rsvps
  FOR SELECT
  TO authenticated
  USING (public.is_admin());

DROP POLICY IF EXISTS "Admins can update RSVPs" ON public.engagement_rsvps;
CREATE POLICY "Admins can update RSVPs"
  ON public.engagement_rsvps
  FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins can delete RSVPs" ON public.engagement_rsvps;
CREATE POLICY "Admins can delete RSVPs"
  ON public.engagement_rsvps
  FOR DELETE
  TO authenticated
  USING (public.is_admin());

-- 4. Optional Supabase Storage bucket for couple & gallery photographs
INSERT INTO storage.buckets (id, name, public)
VALUES ('engagement-photos', 'engagement-photos', true)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "Public can view engagement photos" ON storage.objects;
CREATE POLICY "Public can view engagement photos"
  ON storage.objects
  FOR SELECT
  TO public
  USING (bucket_id = 'engagement-photos');

DROP POLICY IF EXISTS "Admins can manage engagement photos" ON storage.objects;
CREATE POLICY "Admins can manage engagement photos"
  ON storage.objects
  FOR ALL
  TO authenticated
  USING (bucket_id = 'engagement-photos' AND public.is_admin())
  WITH CHECK (bucket_id = 'engagement-photos' AND public.is_admin());
