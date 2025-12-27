/*
  # Create Dashboard Schema

  1. New Tables
    - `team_members`
      - `id` (uuid, primary key)
      - `name` (text)
      - `avatar_url` (text)
      - `email` (text)
      - `created_at` (timestamptz)
    
    - `deals`
      - `id` (uuid, primary key)
      - `title` (text)
      - `amount` (decimal)
      - `status` (text)
      - `user_id` (uuid, references team_members)
      - `created_at` (timestamptz)
    
    - `sales_metrics`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references team_members)
      - `revenue` (decimal)
      - `percentage` (decimal)
      - `sales_count` (integer)
      - `leads_count` (integer)
      - `kpi` (decimal)
      - `win_rate` (integer)
      - `loss_rate` (integer)
      - `period_start` (date)
      - `period_end` (date)
      - `created_at` (timestamptz)
    
    - `platform_metrics`
      - `id` (uuid, primary key)
      - `platform_name` (text)
      - `revenue` (decimal)
      - `percentage` (decimal)
      - `leads` (integer)
      - `win_rate` (decimal)
      - `period_start` (date)
      - `period_end` (date)
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Add policies for authenticated users to read data
*/

CREATE TABLE IF NOT EXISTS team_members (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  avatar_url text,
  email text,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS deals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  amount decimal NOT NULL DEFAULT 0,
  status text DEFAULT 'active',
  user_id uuid REFERENCES team_members(id),
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS sales_metrics (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES team_members(id),
  revenue decimal NOT NULL DEFAULT 0,
  percentage decimal NOT NULL DEFAULT 0,
  sales_count integer DEFAULT 0,
  leads_count integer DEFAULT 0,
  kpi decimal DEFAULT 0,
  win_rate integer DEFAULT 0,
  loss_rate integer DEFAULT 0,
  period_start date NOT NULL,
  period_end date NOT NULL,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS platform_metrics (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  platform_name text NOT NULL,
  revenue decimal NOT NULL DEFAULT 0,
  percentage decimal NOT NULL DEFAULT 0,
  leads integer DEFAULT 0,
  win_rate decimal DEFAULT 0,
  period_start date NOT NULL,
  period_end date NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE team_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE deals ENABLE ROW LEVEL SECURITY;
ALTER TABLE sales_metrics ENABLE ROW LEVEL SECURITY;
ALTER TABLE platform_metrics ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read team members"
  ON team_members FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Anyone can read deals"
  ON deals FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Anyone can read sales metrics"
  ON sales_metrics FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Anyone can read platform metrics"
  ON platform_metrics FOR SELECT
  TO public
  USING (true);