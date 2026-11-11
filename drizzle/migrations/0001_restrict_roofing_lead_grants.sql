REVOKE ALL ON public.roofing_leads FROM anon, authenticated;
GRANT ALL ON public.roofing_leads TO service_role;
REVOKE EXECUTE ON FUNCTION public.limit_roofing_enquiries() FROM PUBLIC, anon, authenticated;