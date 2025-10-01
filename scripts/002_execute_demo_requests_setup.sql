-- Execute the demo_requests table setup
-- This script creates the table and sets up Row Level Security policies

-- Create demo_requests table for lead capture
CREATE TABLE IF NOT EXISTS public.demo_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  institute_name TEXT,
  student_count TEXT,
  budget TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS (though this is a public form, we still enable it for security)
ALTER TABLE public.demo_requests ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist to avoid conflicts
DROP POLICY IF EXISTS "Anyone can submit demo requests" ON public.demo_requests;
DROP POLICY IF EXISTS "Authenticated users can view demo requests" ON public.demo_requests;

-- Allow anyone to insert demo requests (public form)
CREATE POLICY "Anyone can submit demo requests"
  ON public.demo_requests
  FOR INSERT
  WITH CHECK (true);

-- Only authenticated users can view demo requests (for admin purposes)
CREATE POLICY "Authenticated users can view demo requests"
  ON public.demo_requests
  FOR SELECT
  USING (auth.role() = 'authenticated');
