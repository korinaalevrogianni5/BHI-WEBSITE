
CREATE TABLE public.waitlist_emails (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL,
  source text,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX waitlist_emails_email_idx ON public.waitlist_emails (lower(email));
GRANT INSERT ON public.waitlist_emails TO anon, authenticated;
GRANT ALL ON public.waitlist_emails TO service_role;
ALTER TABLE public.waitlist_emails ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can join waitlist" ON public.waitlist_emails FOR INSERT TO anon, authenticated WITH CHECK (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' AND length(email) <= 320);

CREATE TABLE public.pageviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  path text NOT NULL,
  referrer text,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX pageviews_created_at_idx ON public.pageviews (created_at DESC);
CREATE INDEX pageviews_path_idx ON public.pageviews (path);
GRANT INSERT ON public.pageviews TO anon, authenticated;
GRANT ALL ON public.pageviews TO service_role;
ALTER TABLE public.pageviews ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can log a pageview" ON public.pageviews FOR INSERT TO anon, authenticated WITH CHECK (length(path) <= 512);
