import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../../lib/supabase';
import {
  Search, Heart, CheckCircle2, Clock, Loader2, TrendingUp,
  Trash2, Filter
} from 'lucide-react';
import type { Donation } from '../../lib/supabase';

export default function DonationsManager() {
  const [donations, setDonations] = useState<Donation[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const fetchDonations = useCallback(async () => {
    setLoading(true);
    try {
      let query = supabase.from('donations').select('*').order('created_at', { ascending: false });
      if (statusFilter !== 'all') {
        query = query.eq('status', statusFilter);
      }
      const { data, error } = await query;
      if (error) throw error;
      setDonations(data || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, [statusFilter]);

  useEffect(() => { fetchDonations(); }, [fetchDonations]);

  const filtered = donations.filter(d =>
    d.donor_name.toLowerCase().includes(search.toLowerCase()) ||
    (d.donor_email || '').toLowerCase().includes(search.toLowerCase())
  );

  const totalAmount = donations.reduce((sum, d) => sum + (d.amount || 0), 0);
  const pendingCount = donations.filter(d => d.status === 'pending').length;
  const confirmedCount = donations.filter(d => d.status === 'confirmed').length;
  const receivedCount = donations.filter(d => d.status === 'received').length;

  async function updateStatus(id: string, status: string) {
    try {
      await supabase.from('donations').update({ status }).eq('id', id);
      fetchDonations();
    } catch (e) {
      alert('Failed to update status');
    }
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this donation record?')) return;
    try {
      await supabase.from('donations').delete().eq('id', id);
      fetchDonations();
    } catch (e) {
      alert('Failed to delete');
    }
  }

  const statusColors: Record<string, string> = {
    pending: 'bg-amber-100 text-amber-700',
    confirmed: 'bg-blue-100 text-blue-700',
    received: 'bg-green-100 text-green-700',
  };

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-gray-200 p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">₹{totalAmount.toLocaleString()}</p>
              <p className="text-xs text-gray-500">Total Pledged</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-gray-200 p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center text-amber-600">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{pendingCount}</p>
              <p className="text-xs text-gray-500">Pending</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-gray-200 p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{confirmedCount}</p>
              <p className="text-xs text-gray-500">Confirmed</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-gray-200 p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center text-green-600">
              <Heart className="w-5 h-5" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{receivedCount}</p>
              <p className="text-xs text-gray-500">Received</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search donors..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-sm"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-gray-400" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="confirmed">Confirmed</option>
            <option value="received">Received</option>
          </select>
        </div>
      </div>

      {/* Table */}
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="w-6 h-6 animate-spin text-primary" />
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50">
                  <th className="text-left px-6 py-3.5 font-semibold text-gray-700">Donor</th>
                  <th className="text-left px-6 py-3.5 font-semibold text-gray-700">Email</th>
                  <th className="text-left px-6 py-3.5 font-semibold text-gray-700">Phone</th>
                  <th className="text-left px-6 py-3.5 font-semibold text-gray-700">Amount</th>
                  <th className="text-left px-6 py-3.5 font-semibold text-gray-700">Status</th>
                  <th className="text-left px-6 py-3.5 font-semibold text-gray-700">Date</th>
                  <th className="text-left px-6 py-3.5 font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtered.map((d) => (
                  <tr key={d.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-gray-900">{d.donor_name}</td>
                    <td className="px-6 py-4 text-gray-600">{d.donor_email || '-'}</td>
                    <td className="px-6 py-4 text-gray-600">{d.donor_phone || '-'}</td>
                    <td className="px-6 py-4 font-bold text-primary">₹{d.amount?.toLocaleString()}</td>
                    <td className="px-6 py-4">
                      <select
                        value={d.status}
                        onChange={(e) => updateStatus(d.id, e.target.value)}
                        className={`text-xs px-2.5 py-1 rounded-lg border-0 font-medium cursor-pointer ${statusColors[d.status] || 'bg-gray-100 text-gray-600'}`}
                      >
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="received">Received</option>
                      </select>
                    </td>
                    <td className="px-6 py-4 text-gray-500 text-xs">{new Date(d.created_at).toLocaleDateString()}</td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => handleDelete(d.id)}
                        className="p-2 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-600 transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filtered.length === 0 && (
            <div className="text-center py-12">
              <Heart className="w-12 h-12 text-gray-200 mx-auto mb-3" />
              <p className="text-gray-400 text-sm">No donations found.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
