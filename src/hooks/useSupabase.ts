import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import type { GalleryImage, Event, SiteContent, Contact, Donation, Post, Announcement } from '../lib/supabase';

export function useGalleryImages() {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchImages() {
      try {
        const { data, error } = await supabase
          .from('gallery_images')
          .select('*')
          .eq('is_active', true)
          .order('sort_order', { ascending: true });
        if (error) throw error;
        setImages(data || []);
      } catch (e: any) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    }
    fetchImages();
  }, []);

  return { images, loading, error };
}

export function useEvents() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchEvents() {
      try {
        const { data, error } = await supabase
          .from('events')
          .select('*')
          .eq('is_active', true)
          .order('event_date', { ascending: false });
        if (error) throw error;
        setEvents(data || []);
      } catch (e: any) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    }
    fetchEvents();
  }, []);

  return { events, loading, error };
}

export function usePosts() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchPosts() {
      try {
        const { data, error } = await supabase
          .from('posts')
          .select('*')
          .eq('is_published', true)
          .order('published_at', { ascending: false });
        if (error) throw error;
        setPosts(data || []);
      } catch (e: any) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    }
    fetchPosts();
  }, []);

  return { posts, loading, error };
}

export function useAnnouncements() {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchAnnouncements() {
      try {
        const { data, error } = await supabase
          .from('announcements')
          .select('*')
          .eq('is_active', true)
          .order('created_at', { ascending: false });
        if (error) throw error;
        setAnnouncements(data || []);
      } catch (e) {
        console.error('Failed to load announcements', e);
      } finally {
        setLoading(false);
      }
    }
    fetchAnnouncements();
  }, []);

  return { announcements, loading };
}

export function useSiteContent() {
  const [content, setContent] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchContent() {
      try {
        const { data, error } = await supabase.from('site_content').select('*');
        if (error) throw error;
        const map: Record<string, string> = {};
        (data || []).forEach((item: SiteContent) => {
          if (item.key && item.value) map[item.key] = item.value;
        });
        setContent(map);
      } catch (e) {
        console.error('Failed to load site content', e);
      } finally {
        setLoading(false);
      }
    }
    fetchContent();
  }, []);

  return { content, loading };
}

export function useSubmitContact() {
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = useCallback(async (contact: { name: string; phone?: string; email: string; message: string }) => {
    setSubmitting(true);
    setSuccess(false);
    setError(null);
    try {
      const { error } = await supabase.from('contacts').insert(contact);
      if (error) throw error;
      setSuccess(true);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setSubmitting(false);
    }
  }, []);

  return { submit, submitting, success, error };
}

export function useSubmitDonation() {
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = useCallback(async (donation: { donor_name: string; donor_email?: string; donor_phone?: string; amount?: number; message?: string }) => {
    setSubmitting(true);
    setSuccess(false);
    setError(null);
    try {
      const { error } = await supabase.from('donations').insert(donation);
      if (error) throw error;
      setSuccess(true);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setSubmitting(false);
    }
  }, []);

  return { submit, submitting, success, error };
}
