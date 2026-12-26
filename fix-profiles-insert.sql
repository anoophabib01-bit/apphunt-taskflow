-- Fix: add missing INSERT policy on profiles so the auth trigger can create profiles
CREATE POLICY "Users can insert their own profile"
  ON profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

-- Verify final state
SELECT policyname, tablename, cmd FROM pg_policies WHERE tablename IN ('tasks','profiles') ORDER BY tablename, cmd, policyname;
