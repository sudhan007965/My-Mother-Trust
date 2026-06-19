import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import {
  Mail, Heart, Image, Calendar, FileText, Megaphone,
  TrendingUp, Users, Clock, ArrowUpRight
} from 'lucide-react';
import type { Contact, Donation, GalleryImage, Event, Post, Announcement } from '../../lib/supabase';

export default function Overview() {
  const [stats, setStats] = useState({
    contacts: 0, donations: 0, gallery: 0, events: 0, posts: 0, announcements: 0
  });
  const [recentContacts, setRecentContacts] = useState<Contact[]>([]);
  const [recentDonations, setRecentDonations] = useState<Donation[]>([]);
  const [recentPosts, setRecentPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchAll() {
      try {
        const [
          { count: contactsCount },
          { count: donationsCount },
          { count: galleryCount },
          { count: eventsCount },
          { count: postsCount },
          { count: announcementsCount },
          { data: contactsData },
          { data: donationsData },
          { data: postsData }
        ] = await Promise.all([
          supabase.from('contacts').select('*', { count: 'exact', head: true }),
          supabase.from('donations').select('*', { count: 'exact', head: true }),
          supabase.from('gallery_images').select('*', { count: 'exact', head: true }),
          supabase.from('events').select('*', { count: 'exact', head: true }),
          supabase.from('posts').select('*', { count: 'exact', head: true }),
          supabase.from('announcements').select('*', { count: 'exact', head: true }),
          supabase.from('contacts').select('*').order('created_at', { ascending: false }).limit(5),
          supabase.from('donations').select('*').order('created_at', { ascending: false }).limit(5),
          supabase.from('posts').select('*').order('published_at', { ascending: false }).limit(3),
        ]);

        setStats({
          contacts: contactsCount || 0,
          donations: donationsCount || 0,
          gallery: galleryCount || 0,
          events: eventsCount || 0,
          posts: postsCount || 0,
          announcements: announcementsCount || 0,
        });
        setRecentContacts(contactsData || []);
        setRecentDonations(donationsData || []);
        setRecentPosts(postsData || []);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    fetchAll();
  }, []);

  const statCards = [
    { label: 'Total Contacts', value: stats.contacts, icon: Mail, color: 'bg-blue-500', path: '/admin/contacts' },
    { label: 'Donations', value: stats.donations, icon: Heart, color: 'bg-red-500', path: '/admin/donations' },
    { label: 'Gallery Images', value: stats.gallery, icon: Image, color: 'bg-green-500', path: '/admin/gallery' },
    { label: 'Events', value: stats.events, icon: Calendar, color: 'bg-amber-500', path: '/admin/events' },
    { label: 'Posts', value: stats.posts, icon: FileText, color: 'bg-purple-500', path: '/admin/posts' },
    { label: 'Announcements', value: stats.announcements, icon: Megaphone, color: 'bg-pink-500', path: '/admin/announcements' },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {statCards.map((s) => (
          <a
            key={s.label}
            href={s.path}
            className="bg-white rounded-2xl border border-gray-200 p-5 hover:shadow-md transition-all group"
          >
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 rounded-xl ${s.color} flex items-center justify-center text-white`}>
                <s.icon className="w-5 h-5" />
              </div>
              <ArrowUpRight className="w-4 h-4 text-gray-300 group-hover:text-primary transition-colors" />
            </div>
            <p className="text-2xl font-bold text-gray-900">{s.value}</p>
            <p className="text-xs text-gray-500 mt-0.5">{s.label}</p>
          </a>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent contacts */}
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
          <div className="p-5 border-b border-gray-100 flex items-center justify-between">
            <h3 className="font-bold text-gray-900 flex items-center gap-2">
              <Mail className="w-4 h-4 text-primary" />
              Recent Contacts
            </h3>
            <a href="/admin/contacts" className="text-xs text-primary font-medium hover:underline">View all</a>
          </div>
          <div className="divide-y divide-gray-100">
            {recentContacts.map((c) => (
              <div key={c.id} className="p-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-start justify-between">
                  <div className="min-w-0">
                    <p className="font-medium text-sm text-gray-900 truncate">{c.name}</p>
                    <p className="text-xs text-gray-500 truncate">{c.email}</p>
                  </div>
                  <span className={`shrink-0 text-[10px] px-2 py-0.5 rounded-full font-medium ${c.is_read ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                    {c.is_read ? 'Read' : 'New'}
                  </span>
                </div>
                <p className="text-xs text-gray-400 mt-1 truncate">{c.message}</p>
              </div>
            ))}
            {recentContacts.length === 0 && (
              <p className="p-4 text-sm text-gray-400">No contacts yet.</p>
            )}
          </div>
        </div>

        {/* Recent donations */}
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
          <div className="p-5 border-b border-gray-100 flex items-center justify-between">
            <h3 className="font-bold text-gray-900 flex items-center gap-2">
              <Heart className="w-4 h-4 text-red-500" />
              Recent Donations
            </h3>
            <a href="/admin/donations" className="text-xs text-primary font-medium hover:underline">View all</a>
          </div>
          <div className="divide-y divide-gray-100">
            {recentDonations.map((d) => (
              <div key={d.id} className="p-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="min-w-0">
                    <p className="font-medium text-sm text-gray-900 truncate">{d.donor_name}</p>
                    <p className="text-xs text-gray-500">{d.donor_email || 'No email'}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-bold text-sm text-primary">₹{d.amount?.toLocaleString()}</p>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${d.status === 'received' ? 'bg-green-100 text-green-700' : d.status === 'confirmed' ? 'bg-blue-100 text-blue-700' : 'bg-amber-100 text-amber-700'}`}>
                      {d.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
            {recentDonations.length === 0 && (
              <p className="p-4 text-sm text-gray-400">No donations yet.</p>
            )}
          </div>
        </div>

        {/* Recent posts */}
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
          <div className="p-5 border-b border-gray-100 flex items-center justify-between">
            <h3 className="font-bold text-gray-900 flex items-center gap-2">
              <FileText className="w-4 h-4 text-purple-500" />
              Recent Posts
            </h3>
            <a href="/admin/posts" className="text-xs text-primary font-medium hover:underline">View all</a>
          </div>
          <div className="divide-y divide-gray-100">
            {recentPosts.map((p) => (
              <div key={p.id} className="p-4 hover:bg-gray-50 transition-colors">
                <p className="font-medium text-sm text-gray-900 line-clamp-2">{p.title}</p>
                <div className="flex items-center gap-2 mt-1.5">
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-light text-primary font-medium">
                    {p.category}
                  </span>
                  <span className="text-[10px] text-gray-400">
                    {new Date(p.published_at).toLocaleDateString()}
                  </span>
                </div>
              </div>
            ))}
            {recentPosts.length === 0 && (
              <p className="p-4 text-sm text-gray-400">No posts yet.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
