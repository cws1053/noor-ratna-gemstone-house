CREATE TABLE public.studio_reports (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 owner_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
 client_name text NOT NULL,
 service text NOT NULL,
 input_data jsonb NOT NULL DEFAULT '{}'::jsonb,
 calculations jsonb NOT NULL DEFAULT '{}'::jsonb,
 report_text text NOT NULL DEFAULT '',
 status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','generating','ready','failed','cancelled')),
 storage_path text,
 safe_error text,
 created_at timestamptz NOT NULL DEFAULT now(),
 updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.studio_reports TO authenticated;
GRANT ALL ON public.studio_reports TO service_role;
ALTER TABLE public.studio_reports ENABLE ROW LEVEL SECURITY;
CREATE POLICY studio_reports_owner_admin ON public.studio_reports FOR ALL TO authenticated USING (owner_id = auth.uid() AND public.has_role(auth.uid(), 'admin')) WITH CHECK (owner_id = auth.uid() AND public.has_role(auth.uid(), 'admin'));
CREATE INDEX studio_reports_owner_created ON public.studio_reports(owner_id, created_at DESC);
CREATE TABLE public.studio_ai_access (
 id text PRIMARY KEY DEFAULT 'report-studio' CHECK (id = 'report-studio'),
 paused boolean NOT NULL DEFAULT false,
 reason text,
 status_code integer,
 requires text,
 updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE ON public.studio_ai_access TO authenticated;
GRANT ALL ON public.studio_ai_access TO service_role;
ALTER TABLE public.studio_ai_access ENABLE ROW LEVEL SECURITY;
CREATE POLICY studio_ai_admin ON public.studio_ai_access FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
