import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../../lib/supabase';
import {
  Plus, Pencil, Trash2, X, Search, Loader2,
  Calendar, MapPin, Tag, Eye, EyeOff
} from 'lucide-react';
import type { Event } from '../../lib/supabase';

export default function EventsManager() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Event | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    title: '', description: '', event_date: '', location: '', category: 'event', image_url: '', is_active: true
  });

  const fetchEvents = useCallback(async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase.from('events').select('*').order('event_date', { ascending: false });
      if (error) throw error;
      setEvents(data || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchEvents(); }, [fetchEvents]);

  const filtered = events.filter(e =>
    e.title.toLowerCase().includes(search.toLowerCase()) ||
    (e.description || '').toLowerCase().includes(search.toLowerCase())
  );

  function openNew() {
    setEditing(null);
    setForm({ title: '', description: '', event_date: '', location: '', category: 'event', image_url: '', is_active: true });
    setShowForm(true);
  }

  function openEdit(evt: Event) {
    setEditing(evt);
    setForm({
      title: evt.title,
      description: evt.description || '',
      event_date: evt.event_date ? evt.event_date.slice(0, 10) : '',
      location: evt.location || '',
      category: evt.category || 'event',
      image_url: evt.image_url || '',
      is_active: evt.is_active,
    });
    setShowForm(true);
  }

  async function handleSave() {
    if (!form.title.trim()) return;
    setSaving(true);
    try {
      const payload = {
        ...form,
        event_date: form.event_date || null,
      };
      if (editing) {
        await supabase.from('events').update(payload).eq('id', editing.id);
      } else {
        await supabase.from('events').insert(payload);
      }
      setShowForm(false);
      fetchEvents();
    } catch (e) {
      alert('Failed to save');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this event?')) return;
    try {
      await supabase.from('events').delete().eq('id', id);
      fetchEvents();
    } catch (e) {
      alert('Failed to delete');
    }
  }

  async function toggleActive(evt: Event) {
    try {
      await supabase.from('events').update({ is_active: !evt.is_active }).eq('id', evt.id);
      fetchEvents();
    } catch (e) {
      alert('Failed to update');
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search events..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-sm"
          />
        </div>
        <button
          onClick={openNew}
          className="inline-flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-xl font-medium hover:bg-dark transition-colors shadow-sm"
        >
          <Plus className="w-4 h-4" />
          Add Event
        </button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="w-6 h-6 animate-spin text-primary" />
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((evt) => (
            <div key={evt.id} className={`bg-white rounded-2xl border p-5 transition-all hover:shadow-md ${evt.is_active ? 'border-gray-200' : 'border-gray-100 opacity-50'}`}>
              <div className="flex items-start gap-4">
                {evt.image_url ? (
                  <img src={evt.image_url} alt="" className="w-20 h-20 rounded-xl object-cover shrink-0 bg-gray-100" />
                ) : (
                  <div className="w-20 h-20 rounded-xl bg-gray-100 flex items-center justify-center shrink-0">
                    <Calendar className="w-8 h-8 text-gray-300" />
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-bold text-gray-900">{evt.title}</h4>
                    {!evt.is_active && (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-gray-100 text-gray-500 font-medium">Inactive</span>
                    )}
                  </div>
                  <p className="text-gray-600 text-sm line-clamp-2 mb-2">{evt.description}</p>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500">
                    {evt.event_date && (
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" /> {new Date(evt.event_date).toLocaleDateString()}
                      </span>
                    )}
                    {evt.location && (
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" /> {evt.location}
                      </span>
                    )}
                    {evt.category && (
                      <span className="flex items-center gap-1">
                        <Tag className="w-3 h-3" /> {evt.category}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-4 mt-3">
                    <button onClick={() => toggleActive(evt)} className="text-xs font-medium text-primary hover:underline">
                      {evt.is_active ? 'Deactivate' : 'Activate'}
                    </button>
                    <button onClick={() => openEdit(evt)} className="text-xs font-medium text-gray-500 hover:text-blue-600 flex items-center gap-1">
                      <Pencil className="w-3 h-3" /> Edit
                    </button>
                    <button onClick={() => handleDelete(evt.id)} className="text-xs font-medium text-gray-500 hover:text-red-600 flex items-center gap-1">
                      <Trash2 className="w-3 h-3" /> Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="text-center py-12">
              <Calendar className="w-12 h-12 text-gray-200 mx-auto mb-3" />
              <p className="text-gray-400 text-sm">No events found.</p>
            </div>
          )}
        </div>
      )}

      {showForm && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-100 p-6 flex items-center justify-between rounded-t-2xl">
              <h3 className="text-lg font-bold text-gray-900">{editing ? 'Edit Event' : 'New Event'}</h3>
              <button onClick={() => setShowForm(false)} className="p-2 rounded-lg hover:bg-gray-100 text-gray-400">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Title *</label>
                <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none" />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Date</label>
                  <input type="date" value={form.event_date} onChange={(e) => setForm({ ...form, event_date: e.target.value })} className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Location</label>
                  <input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="e.g. Thiruvarur" className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Category</label>
                <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none">
                  <option value="event">Event</option>
                  <option value="blood">Blood Donation</option>
                  <option value="cancer">Cancer Awareness</option>
                  <option value="eye">Eye Camp</option>
                  <option value="sapling">Sapling Drive</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Image URL</label>
                <input value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} placeholder="https://..." className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Description</label>
                <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={4} className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none resize-none" />
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" id="evtActive" checked={form.is_active} onChange={(e) => setForm({ ...form, is_active: e.target.checked })} className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary" />
                <label htmlFor="evtActive" className="text-sm text-gray-700">Active</label>
              </div>
            </div>
            <div className="sticky bottom-0 bg-white border-t border-gray-100 p-6 flex justify-end gap-3 rounded-b-2xl">
              <button onClick={() => setShowForm(false)} className="px-5 py-2.5 rounded-xl border border-gray-200 text-gray-700 font-medium hover:bg-gray-50">Cancel</button>
              <button onClick={handleSave} disabled={saving || !form.title.trim()} className="px-5 py-2.5 rounded-xl bg-primary text-white font-medium hover:bg-dark disabled:opacity-50 flex items-center gap-2">
                {saving && <Loader2 className="w-4 h-4 animate-spin" />}
                {editing ? 'Update' : 'Create'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
