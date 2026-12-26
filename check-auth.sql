-- Check auth trigger function
SELECT p.proname 
FROM pg_proc p 
JOIN pg_namespace n ON n.oid = p.pronamespace 
WHERE p.proname = 'handle_new_user';

-- Check if password policy is enforced via auth settings
SELECT * FROM auth.settings;
