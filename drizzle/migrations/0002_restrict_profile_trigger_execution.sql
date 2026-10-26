REVOKE EXECUTE ON FUNCTION public.create_customer_profile() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.validate_gem_price() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.has_role(uuid,text) FROM anon;
COMMENT ON FUNCTION public.has_role(uuid,text) IS 'Intentionally callable by authenticated users for server authorization and RLS. Reads only role membership; cannot assign roles.';