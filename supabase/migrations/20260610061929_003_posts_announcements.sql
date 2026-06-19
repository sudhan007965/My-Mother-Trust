/*
# Posts and Announcements Tables for CMS

1. New Tables
- `posts` — Daily updates / blog posts from trust members
  - `id` (uuid, primary key)
  - `title` (text, not null)
  - `content` (text, not null)
  - `excerpt` (text)
  - `image_url` (text)
  - `category` (text) — e.g. event, update, achievement
  - `author_name` (text)
  - `is_published` (boolean, default true)
  - `published_at` (timestamptz, default now())
  - `created_at` (timestamptz, default now())

- `announcements` — Short announcements / alerts
  - `id` (uuid, primary key)
  - `title` (text, not null)
  - `content` (text, not null)
  - `priority` (text, default 'normal') — low, normal, high, urgent
  - `is_active` (boolean, default true)
  - `expires_at` (timestamptz)
  - `created_at` (timestamptz, default now())

2. Security
- Public can read published posts and active announcements.
- Admin (authenticated) can manage all tables.
*/

CREATE TABLE IF NOT EXISTS posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  content text NOT NULL,
  excerpt text,
  image_url text,
  category text DEFAULT 'update',
  author_name text,
  is_published boolean NOT NULL DEFAULT true,
  published_at timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE posts ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_select_posts" ON posts;
CREATE POLICY "public_select_posts" ON posts FOR SELECT
TO anon, authenticated USING (is_published = true);

DROP POLICY IF EXISTS "admin_all_posts" ON posts;
CREATE POLICY "admin_all_posts" ON posts FOR ALL
TO authenticated USING (true) WITH CHECK (true);

CREATE TABLE IF NOT EXISTS announcements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  content text NOT NULL,
  priority text NOT NULL DEFAULT 'normal',
  is_active boolean NOT NULL DEFAULT true,
  expires_at timestamptz,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE announcements ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_select_announcements" ON announcements;
CREATE POLICY "public_select_announcements" ON announcements FOR SELECT
TO anon, authenticated USING (is_active = true);

DROP POLICY IF EXISTS "admin_all_announcements" ON announcements;
CREATE POLICY "admin_all_announcements" ON announcements FOR ALL
TO authenticated USING (true) WITH CHECK (true);
