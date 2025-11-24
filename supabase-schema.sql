-- Create the plans table for storing fitness plans
CREATE TABLE IF NOT EXISTS plans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_data JSONB NOT NULL,
  workout_plan JSONB NOT NULL,
  diet_plan JSONB NOT NULL,
  tips JSONB NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create an index on created_at for faster queries
CREATE INDEX IF NOT EXISTS idx_plans_created_at ON plans(created_at DESC);

-- Enable Row Level Security (RLS) but allow all operations for anonymous users
ALTER TABLE plans ENABLE ROW LEVEL SECURITY;

-- Create a policy that allows anyone to insert (save plans)
CREATE POLICY "Allow anonymous insert" ON plans
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Create a policy that allows anyone to select (view plans)
CREATE POLICY "Allow anonymous select" ON plans
  FOR SELECT
  TO anon
  USING (true);

