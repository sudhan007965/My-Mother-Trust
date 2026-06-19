import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Contact = {
  id: string;
  name: string;
  phone: string | null;
  email: string;
  message: string;
  is_read: boolean;
  created_at: string;
};

export type GalleryImage = {
  id: string;
  title: string | null;
  category: string | null;
  image_url: string;
  description: string | null;
  sort_order: number;
  is_active: boolean;
  created_at: string;
};

export type Event = {
  id: string;
  title: string;
  description: string | null;
  event_date: string | null;
  location: string | null;
  category: string | null;
  image_url: string | null;
  is_active: boolean;
  created_at: string;
};

export type Donation = {
  id: string;
  donor_name: string;
  donor_email: string | null;
  donor_phone: string | null;
  amount: number | null;
  message: string | null;
  status: string;
  created_at: string;
};

export type SiteContent = {
  id: string;
  key: string;
  value: string | null;
  section: string | null;
  updated_at: string;
};

export type Post = {
  id: string;
  title: string;
  content: string;
  excerpt: string | null;
  image_url: string | null;
  category: string | null;
  author_name: string | null;
  is_published: boolean;
  published_at: string;
  created_at: string;
};

export type Announcement = {
  id: string;
  title: string;
  content: string;
  priority: string;
  is_active: boolean;
  expires_at: string | null;
  created_at: string;
};
