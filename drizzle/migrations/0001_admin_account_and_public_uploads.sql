COMMENT ON TABLE public.admin_credentials IS 'DEPRECATED: replaced by admin_account plus the built-in sign-in';

CREATE TABLE public.admin_account (
  id boolean PRIMARY KEY DEFAULT true CHECK (id),
  username text NOT NULL DEFAULT 'admin' CHECK (username ~ '^[A-Za-z0-9._-]{3,100}$'),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, UPDATE ON public.admin_account TO authenticated;
GRANT ALL ON public.admin_account TO service_role;
ALTER TABLE public.admin_account ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admin reads account" ON public.admin_account FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admin updates account" ON public.admin_account FOR UPDATE TO authenticated
  USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
INSERT INTO public.admin_account (id, username) VALUES (true, 'admin');

CREATE POLICY "Anyone views uploaded site images" ON storage.objects FOR SELECT TO anon, authenticated
  USING (bucket_id = 'site-media' AND name ~ '^uploads/[A-Za-z0-9][A-Za-z0-9._-]{0,180}$');