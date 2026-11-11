CREATE TABLE public.roofing_leads (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), created_at timestamptz NOT NULL DEFAULT now(), submission_id uuid NOT NULL UNIQUE, full_name text NOT NULL, email text NOT NULL, phone text, preferred_contact_method text NOT NULL CHECK (preferred_contact_method IN ('Phone','Email','WhatsApp')), property_location text NOT NULL, service_required text NOT NULL, additional_notes text NOT NULL DEFAULT '', lead_source text NOT NULL CHECK (lead_source IN ('website form','chatbot')), submission_status text NOT NULL DEFAULT 'saved', notification_status text NOT NULL DEFAULT 'not_configured'
);
GRANT ALL ON public.roofing_leads TO service_role;
ALTER TABLE public.roofing_leads ENABLE ROW LEVEL SECURITY;
CREATE INDEX roofing_leads_email_created_idx ON public.roofing_leads(email, created_at);
CREATE FUNCTION public.limit_roofing_enquiries() RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$ BEGIN
 PERFORM pg_advisory_xact_lock(hashtext(lower(NEW.email)));
 IF (SELECT count(*) FROM public.roofing_leads WHERE lower(email)=lower(NEW.email) AND created_at > now() - interval '1 hour') >= 5 THEN RAISE EXCEPTION 'Too many enquiries. Please contact us directly or try again later.'; END IF;
 RETURN NEW; END; $$;
CREATE TRIGGER roofing_enquiry_rate_limit BEFORE INSERT ON public.roofing_leads FOR EACH ROW EXECUTE FUNCTION public.limit_roofing_enquiries();