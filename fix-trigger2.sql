-- Rebuild the trigger function to avoid raw_user_meta_data issues
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, user_id, name, plan)
  VALUES (
    gen_random_uuid(),
    NEW.id,
    '',
    'free'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Verify it
SELECT pg_get_functiondef(p.oid)
FROM pg_proc p 
JOIN pg_namespace n ON n.oid = p.pronamespace 
WHERE p.proname = 'handle_new_user';
