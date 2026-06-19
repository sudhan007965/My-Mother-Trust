import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import {
  LayoutDashboard, Mail, Heart, Image, Calendar, Settings, LogOut,
  Users, Eye, CheckCircle, XCircle, Search, ChevronLeft, ChevronRight,
  Loader2, AlertTriangle
} from 'lucide-react';
import type { Contact, Donation, GalleryImage, Event } from '../../lib/supabase';

export default function AdminDashboard() {
  const [session, setSession] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'contacts' | 'donations' | 'gallery' | 'events'>('overview');
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [donations, setDonations] = useState<Donation[]>([]);
  const [gallery, setGallery] = useState<GalleryImage[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  const [dataLoading, setDataLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
      if (!session) navigate('/admin/login');
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (!session) navigate('/admin/login');
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  useEffect(() => {
    if (!session) return;
    fetchData();
  }, [session, activeTab]);

  async function fetchData() {
    setDataLoading(true);
    try {
      if (activeTab === 'contacts' || activeTab === 'overview') {
        const { data } = await supabase.from('contacts').select('*').order('created_at', { ascending: false });
        setContacts(data || []);
      }
      if (activeTab === 'donations' || activeTab === 'overview') {
        const { data } = await supabase.from('donations').select('*').order('created_at', { ascending: false });
        setDonations(data || []);
      }
      if (activeTab === 'gallery' || activeTab === 'overview') {
        const { data } = await supabase.from('gallery_images').select('*').order('sort_order', { ascending: true });
        setGallery(data || []);
      }
      if (activeTab === 'events' || activeTab === 'overview') {
        const { data } = await supabase.from('events').select('*').order('event_date', { ascending: false });
        setEvents(data || []);
      }
    } finally {
      setDataLoading(false);
    }
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    navigate('/admin/login');
  }

  async function markContactRead(id: string, read: boolean) {
    await supabase.from('contacts').update({ is_read: read }).eq('id', id);
    fetchData();
  }

  async function updateDonationStatus(id: string, status: string) {
    await supabase.from('donations').update({ status }).eq('id', id);
    fetchData();
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!session) return null;

  const unreadCount = contacts.filter(c => !c.is_read).length;
  const pendingDonations = donations.filter(d => d.status === 'pending').length;
  const totalDonated = donations.reduce((sum, d) => sum + (d.amount || 0), 0);

  const navItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'contacts', label: `Contacts ${unreadCount > 0 ? `(${unreadCount})` : ''}`, icon: Mail },
    { id: 'donations', label: 'Donations', icon: Heart },
    { id: 'gallery', label: 'Gallery', icon: Image },
    { id: 'events', label: 'Events', icon: Calendar },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col fixed h-full">
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
              <Heart className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-gray-900">Admin Panel</span>
          </div>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as any)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  activeTab === item.id
                    ? 'bg-primary text-white shadow-sm'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </button>
            );
          })}
        </nav>
        <div className="p-4 border-t border-gray-100">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 ml-64">
        <header className="bg-white border-b border-gray-200 px-8 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold text-gray-900 capitalize">{activeTab}</h1>
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-500">{session.user?.email}</span>
          </div>
        </header>

        <div className="p-8">
          {dataLoading && (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-6 h-6 animate-spin text-primary" />
            </div>
          )}

          {!dataLoading && activeTab === 'overview' && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard icon={Mail} label="Total Contacts" value={contacts.length} color="bg-blue-500" />
                <StatCard icon={Heart} label="Total Donations" value={donations.length} color="bg-red-500" />
                <StatCard icon={Users} label="Pending Donations" value={pendingDonations} color="bg-amber-500" />
                <StatCard icon={Image} label="Gallery Images" value={gallery.length} color="bg-green-500" />
              </div>

              <div className="grid lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-2xl border border-gray-200 p-6">
                  <h3 className="font-bold text-gray-900 mb-4">Recent Contacts</h3>
                  <div className="space-y-3">
                    {contacts.slice(0, 5).map((c) => (
                      <div key={c.id} className="flex items-center justify-between p-3 rounded-xl bg-gray-50">
                        <div>
                          <p className="font-medium text-sm text-gray-900">{c.name}</p>
                          <p className="text-xs text-gray-500">{c.email}</p>
                        </div>
                        <span className={`text-xs px-2 py-1 rounded-full font-medium ${c.is_read ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                          {c.is_read ? 'Read' : 'New'}
                        </span>
                      </div>
                    ))}
                    {contacts.length === 0 && <p className="text-gray-500 text-sm">No contacts yet.</p>}
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-gray-200 p-6">
                  <h3 className="font-bold text-gray-900 mb-4">Recent Donations</h3>
                  <div className="space-y-3">
                    {donations.slice(0, 5).map((d) => (
                      <div key={d.id} className="flex items-center justify-between p-3 rounded-xl bg-gray-50">
                        <div>
                          <p className="font-medium text-sm text-gray-900">{d.donor_name}</p>
                          <p className="text-xs text-gray-500">{d.donor_email}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-sm text-primary">₹{d.amount?.toLocaleString()}</p>
                          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${d.status === 'confirmed' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                            {d.status}
                          </span>
                        </div>
                      </div>
                    ))}
                    {donations.length === 0 && <p className="text-gray-500 text-sm">No donations yet.</p>}
                  </div>
                </div>
              </div>
            </div>
          )}

          {!dataLoading && activeTab === 'contacts' && (
            <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
              <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                <h3 className="font-bold text-gray-900">All Contacts ({contacts.length})</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="text-left px-6 py-3 font-semibold text-gray-700">Name</th>
                      <th className="text-left px-6 py-3 font-semibold text-gray-700">Email</th>
                      <th className="text-left px-6 py-3 font-semibold text-gray-700">Phone</th>
                      <th className="text-left px-6 py-3 font-semibold text-gray-700">Message</th>
                      <th className="text-left px-6 py-3 font-semibold text-gray-700">Status</th>
                      <th className="text-left px-6 py-3 font-semibold text-gray-700">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {contacts.map((c) => (
                      <tr key={c.id} className="border-t border-gray-100 hover:bg-gray-50">
                        <td className="px-6 py-4 font-medium text-gray-900">{c.name}</td>
                        <td className="px-6 py-4 text-gray-600">{c.email}</td>
                        <td className="px-6 py-4 text-gray-600">{c.phone || '-'}</td>
                        <td className="px-6 py-4 text-gray-600 max-w-xs truncate">{c.message}</td>
                        <td className="px-6 py-4">
                          <button
                            onClick={() => markContactRead(c.id, !c.is_read)}
                            className={`inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full font-medium transition-colors ${
                              c.is_read
                                ? 'bg-green-100 text-green-700'
                                : 'bg-amber-100 text-amber-700 hover:bg-amber-200'
                            }`}
                          >
                            {c.is_read ? <CheckCircle className="w-3 h-3" /> : <AlertTriangle className="w-3 h-3" />}
                            {c.is_read ? 'Read' : 'New'}
                          </button>
                        </td>
                        <td className="px-6 py-4 text-gray-500 text-xs">
                          {new Date(c.created_at).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {!dataLoading && activeTab === 'donations' && (
            <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
              <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-gray-900">All Donations ({donations.length})</h3>
                  <p className="text-sm text-gray-500 mt-1">Total pledged: ₹{totalDonated.toLocaleString()}</p>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="text-left px-6 py-3 font-semibold text-gray-700">Donor</th>
                      <th className="text-left px-6 py-3 font-semibold text-gray-700">Email</th>
                      <th className="text-left px-6 py-3 font-semibold text-gray-700">Phone</th>
                      <th className="text-left px-6 py-3 font-semibold text-gray-700">Amount</th>
                      <th className="text-left px-6 py-3 font-semibold text-gray-700">Status</th>
                      <th className="text-left px-6 py-3 font-semibold text-gray-700">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {donations.map((d) => (
                      <tr key={d.id} className="border-t border-gray-100 hover:bg-gray-50">
                        <td className="px-6 py-4 font-medium text-gray-900">{d.donor_name}</td>
                        <td className="px-6 py-4 text-gray-600">{d.donor_email || '-'}</td>
                        <td className="px-6 py-4 text-gray-600">{d.donor_phone || '-'}</td>
                        <td className="px-6 py-4 font-semibold text-primary">₹{d.amount?.toLocaleString()}</td>
                        <td className="px-6 py-4">
                          <select
                            value={d.status}
                            onChange={(e) => updateDonationStatus(d.id, e.target.value)}
                            className="text-xs px-2 py-1 rounded-lg border border-gray-200 bg-white focus:ring-2 focus:ring-primary/20 outline-none"
                          >
                            <option value="pending">Pending</option>
                            <option value="confirmed">Confirmed</option>
                            <option value="received">Received</option>
                          </select>
                        </td>
                        <td className="px-6 py-4 text-gray-500 text-xs">
                          {new Date(d.created_at).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {!dataLoading && activeTab === 'gallery' && (
            <div className="space-y-6">
              <div className="bg-white rounded-2xl border border-gray-200 p-6">
                <h3 className="font-bold text-gray-900 mb-4">Gallery Images ({gallery.length})</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                  {gallery.map((img) => (
                    <div key={img.id} className="relative group rounded-xl overflow-hidden aspect-square bg-gray-100">
                      <img src={img.image_url} alt={img.title || ''} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span className="text-white text-xs font-medium text-center px-2">{img.title}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {!dataLoading && activeTab === 'events' && (
            <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
              <div className="p-6 border-b border-gray-100">
                <h3 className="font-bold text-gray-900">Events ({events.length})</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="text-left px-6 py-3 font-semibold text-gray-700">Title</th>
                      <th className="text-left px-6 py-3 font-semibold text-gray-700">Date</th>
                      <th className="text-left px-6 py-3 font-semibold text-gray-700">Location</th>
                      <th className="text-left px-6 py-3 font-semibold text-gray-700">Category</th>
                    </tr>
                  </thead>
                  <tbody>
                    {events.map((e) => (
                      <tr key={e.id} className="border-t border-gray-100 hover:bg-gray-50">
                        <td className="px-6 py-4 font-medium text-gray-900">{e.title}</td>
                        <td className="px-6 py-4 text-gray-600">{e.event_date ? new Date(e.event_date).toLocaleDateString() : '-'}</td>
                        <td className="px-6 py-4 text-gray-600">{e.location || '-'}</td>
                        <td className="px-6 py-4">
                          <span className="text-xs px-2 py-1 rounded-full bg-light text-primary font-medium">
                            {e.category}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, color }: { icon: any; label: string; value: number; color: string }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6">
      <div className="flex items-center gap-4">
        <div className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center text-white`}>
          <Icon className="w-6 h-6" />
        </div>
        <div>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
          <p className="text-sm text-gray-500">{label}</p>
        </div>
      </div>
    </div>
  );
}
