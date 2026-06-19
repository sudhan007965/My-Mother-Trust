import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../../lib/supabase';
import {
  Search, CheckCircle2, Mail, Phone, Clock, Loader2,
  Eye, EyeOff, Trash2, MessageSquare
} from 'lucide-react';
import type { Contact } from '../../lib/supabase';

export default function ContactsManager() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<Contact | null>(null);

  const fetchContacts = useCallback(async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('contacts')
        .select('*')
        .order('created_at', { ascending: false });
      if (error) throw error;
      setContacts(data || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchContacts(); }, [fetchContacts]);

  const filtered = contacts.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.email.toLowerCase().includes(search.toLowerCase()) ||
    c.message.toLowerCase().includes(search.toLowerCase())
  );

  const unreadCount = contacts.filter(c => !c.is_read).length;

  async function markRead(id: string, read: boolean) {
    try {
      await supabase.from('contacts').update({ is_read: read }).eq('id', id);
      fetchContacts();
      if (selected?.id === id) setSelected({ ...selected, is_read: read });
    } catch (e) {
      alert('Failed to update');
    }
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this message?')) return;
    try {
      await supabase.from('contacts').delete().eq('id', id);
      fetchContacts();
      if (selected?.id === id) setSelected(null);
    } catch (e) {
      alert('Failed to delete');
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="relative max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search messages..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-sm"
            />
          </div>
          {unreadCount > 0 && (
            <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-700 text-xs font-semibold">
              {unreadCount} unread
            </span>
          )}
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* List */}
        <div className="lg:col-span-1 bg-white rounded-2xl border border-gray-200 overflow-hidden max-h-[70vh] overflow-y-auto">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-5 h-5 animate-spin text-primary" />
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {filtered.map((c) => (
                <button
                  key={c.id}
                  onClick={() => { setSelected(c); if (!c.is_read) markRead(c.id, true); }}
                  className={`w-full text-left p-4 hover:bg-gray-50 transition-colors ${selected?.id === c.id ? 'bg-light/50' : ''} ${!c.is_read ? 'border-l-4 border-l-primary' : ''}`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className={`text-sm font-semibold ${!c.is_read ? 'text-gray-900' : 'text-gray-600'}`}>
                      {c.name}
                    </span>
                    <span className="text-[10px] text-gray-400">
                      {new Date(c.created_at).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 truncate">{c.email}</p>
                  <p className="text-xs text-gray-400 truncate mt-1">{c.message}</p>
                </button>
              ))}
              {filtered.length === 0 && (
                <p className="p-4 text-sm text-gray-400 text-center">No messages found.</p>
              )}
            </div>
          )}
        </div>

        {/* Detail */}
        <div className="lg:col-span-2">
          {selected ? (
            <div className="bg-white rounded-2xl border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
                <div>
                  <h3 className="font-bold text-gray-900 text-lg">{selected.name}</h3>
                  <div className="flex items-center gap-4 mt-1 text-sm text-gray-500">
                    <span className="flex items-center gap-1"><Mail className="w-3.5 h-3.5" /> {selected.email}</span>
                    {selected.phone && <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5" /> {selected.phone}</span>}
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {new Date(selected.created_at).toLocaleString()}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => markRead(selected.id, !selected.is_read)}
                    className="p-2 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-primary transition-colors"
                    title={selected.is_read ? 'Mark unread' : 'Mark read'}
                  >
                    {selected.is_read ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                  <button
                    onClick={() => handleDelete(selected.id)}
                    className="p-2 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-600 transition-colors"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="bg-gray-50 rounded-xl p-5">
                <div className="flex items-center gap-2 mb-3">
                  <MessageSquare className="w-4 h-4 text-gray-400" />
                  <span className="text-sm font-medium text-gray-500">Message</span>
                </div>
                <p className="text-gray-800 leading-relaxed whitespace-pre-wrap">{selected.message}</p>
              </div>
              <div className="mt-4 flex items-center gap-2">
                <span className={`inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full font-medium ${selected.is_read ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                  {selected.is_read ? <CheckCircle2 className="w-3 h-3" /> : null}
                  {selected.is_read ? 'Read' : 'Unread'}
                </span>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center">
              <Mail className="w-12 h-12 text-gray-200 mx-auto mb-3" />
              <p className="text-gray-400 text-sm">Select a message to view details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
