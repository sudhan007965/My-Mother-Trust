/*
# Initial Schema for My Mother Charitable Trust

1. New Tables
- `contacts` — Stores contact form submissions from the public website
  - `id` (uuid, primary key)
  - `name` (text, not null)
  - `phone` (text)
  - `email` (text, not null)
  - `message` (text, not null)
  - `is_read` (boolean, default false)
  - `created_at` (timestamptz, default now())

- `gallery_images` — Stores gallery images with categories for the photo gallery
  - `id` (uuid, primary key)
  - `title` (text)
  - `category` (text) — e.g. blood, cancer, eye, sapling, general
  - `image_url` (text, not null)
  - `description` (text)
  - `sort_order` (integer, default 0)
  - `is_active` (boolean, default true)
  - `created_at` (timestamptz, default now())

- `events` — Stores timeline events / activities
  - `id` (uuid, primary key)
  - `title` (text, not null)
  - `description` (text)
  - `event_date` (date)
  - `location` (text)
  - `category` (text)
  - `image_url` (text)
  - `is_active` (boolean, default true)
  - `created_at` (timestamptz, default now())

- `donations` — Tracks donation pledges/intentions
  - `id` (uuid, primary key)
  - `donor_name` (text, not null)
  - `donor_email` (text)
  - `donor_phone` (text)
  - `amount` (numeric)
  - `message` (text)
  - `status` (text, default 'pending') — pending, confirmed, received
  - `created_at` (timestamptz, default now())

- `site_content` — CMS-style key-value store for editable content
  - `id` (uuid, primary key)
  - `key` (text, not null, unique)
  - `value` (text)
  - `section` (text)
  - `updated_at` (timestamptz, default now())

2. Security
- Enable RLS on all tables.
- Public (anon) can insert into contacts and donations.
- Public (anon) can read gallery_images, events, and site_content (active/public only).
- Admin users (authenticated) can read all tables and manage all data.
*/

-- contacts table
CREATE TABLE IF NOT EXISTS contacts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text,
  email text NOT NULL,
  message text NOT NULL,
  is_read boolean NOT NULL DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_insert_contacts" ON contacts;
CREATE POLICY "anon_insert_contacts" ON contacts FOR INSERT
TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "admin_select_contacts" ON contacts;
CREATE POLICY "admin_select_contacts" ON contacts FOR SELECT
TO authenticated USING (true);

DROP POLICY IF EXISTS "admin_update_contacts" ON contacts;
CREATE POLICY "admin_update_contacts" ON contacts FOR UPDATE
TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "admin_delete_contacts" ON contacts;
CREATE POLICY "admin_delete_contacts" ON contacts FOR DELETE
TO authenticated USING (true);

-- gallery_images table
CREATE TABLE IF NOT EXISTS gallery_images (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text,
  category text,
  image_url text NOT NULL,
  description text,
  sort_order integer NOT NULL DEFAULT 0,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE gallery_images ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_select_gallery" ON gallery_images;
CREATE POLICY "public_select_gallery" ON gallery_images FOR SELECT
TO anon, authenticated USING (is_active = true);

DROP POLICY IF EXISTS "admin_all_gallery" ON gallery_images;
CREATE POLICY "admin_all_gallery" ON gallery_images FOR ALL
TO authenticated USING (true) WITH CHECK (true);

-- events table
CREATE TABLE IF NOT EXISTS events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  event_date date,
  location text,
  category text,
  image_url text,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE events ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_select_events" ON events;
CREATE POLICY "public_select_events" ON events FOR SELECT
TO anon, authenticated USING (is_active = true);

DROP POLICY IF EXISTS "admin_all_events" ON events;
CREATE POLICY "admin_all_events" ON events FOR ALL
TO authenticated USING (true) WITH CHECK (true);

-- donations table
CREATE TABLE IF NOT EXISTS donations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  donor_name text NOT NULL,
  donor_email text,
  donor_phone text,
  amount numeric,
  message text,
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE donations ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_insert_donations" ON donations;
CREATE POLICY "anon_insert_donations" ON donations FOR INSERT
TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "admin_select_donations" ON donations;
CREATE POLICY "admin_select_donations" ON donations FOR SELECT
TO authenticated USING (true);

DROP POLICY IF EXISTS "admin_update_donations" ON donations;
CREATE POLICY "admin_update_donations" ON donations FOR UPDATE
TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "admin_delete_donations" ON donations;
CREATE POLICY "admin_delete_donations" ON donations FOR DELETE
TO authenticated USING (true);

-- site_content table
CREATE TABLE IF NOT EXISTS site_content (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  key text NOT NULL UNIQUE,
  value text,
  section text,
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE site_content ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_select_site_content" ON site_content;
CREATE POLICY "public_select_site_content" ON site_content FOR SELECT
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "admin_all_site_content" ON site_content;
CREATE POLICY "admin_all_site_content" ON site_content FOR ALL
TO authenticated USING (true) WITH CHECK (true);
