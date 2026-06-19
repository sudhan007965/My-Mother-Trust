import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../../lib/supabase';
import {
  Plus, Pencil, Trash2, X, Check, Search, Loader2,
  Image as ImageIcon, MoveUp, MoveDown, Eye, EyeOff
} from 'lucide-react';
import type { GalleryImage } from '../../lib/supabase';

export default function GalleryManager() {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<GalleryImage | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    title: '', category: 'general' as string, image_url: '', description: '', sort_order: 0, is_active: true
  });

  const fetchImages = useCallback(async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('gallery_images')
        .select('*')
        .order('sort_order', { ascending: true });
      if (error) throw error;
      setImages(data || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchImages(); }, [fetchImages]);

  const filtered = images.filter(img =>
    (img.title || '').toLowerCase().includes(search.toLowerCase()) ||
    (img.description || '').toLowerCase().includes(search.toLowerCase())
  );

  function openNew() {
    setEditing(null);
    setForm({ title: '', category: 'general', image_url: '', description: '', sort_order: images.length, is_active: true });
    setShowForm(true);
  }

  function openEdit(img: GalleryImage) {
    setEditing(img);
    setForm({
      title: img.title || '',
      category: img.category || 'general',
      image_url: img.image_url,
      description: img.description || '',
      sort_order: img.sort_order,
      is_active: img.is_active,
    });
    setShowForm(true);
  }

  async function handleSave() {
    if (!form.image_url.trim()) return;
    setSaving(true);
    try {
      if (editing) {
        await supabase.from('gallery_images').update(form).eq('id', editing.id);
      } else {
        await supabase.from('gallery_images').insert(form);
      }
      setShowForm(false);
      fetchImages();
    } catch (e) {
      alert('Failed to save');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this image?')) return;
    try {
      await supabase.from('gallery_images').delete().eq('id', id);
      fetchImages();
    } catch (e) {
      alert('Failed to delete');
    }
  }

  async function toggleActive(img: GalleryImage) {
    try {
      await supabase.from('gallery_images').update({ is_active: !img.is_active }).eq('id', img.id);
      fetchImages();
    } catch (e) {
      alert('Failed to update');
    }
  }

  async function moveOrder(id: string, direction: 'up' | 'down') {
    const idx = images.findIndex(i => i.id === id);
    if (idx === -1) return;
    const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
    if (targetIdx < 0 || targetIdx >= images.length) return;

    const current = images[idx];
    const target = images[targetIdx];

    try {
      await Promise.all([
        supabase.from('gallery_images').update({ sort_order: target.sort_order }).eq('id', current.id),
        supabase.from('gallery_images').update({ sort_order: current.sort_order }).eq('id', target.id),
      ]);
      fetchImages();
    } catch (e) {
      alert('Failed to reorder');
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search images..."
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
          Add Image
        </button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="w-6 h-6 animate-spin text-primary" />
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {filtered.map((img, idx) => (
            <div key={img.id} className={`group bg-white rounded-2xl border overflow-hidden transition-all hover:shadow-md ${img.is_active ? 'border-gray-200' : 'border-gray-100 opacity-50'}`}>
              <div className="aspect-square bg-gray-100 relative overflow-hidden">
                <img src={img.image_url} alt={img.title || ''} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
                  <button onClick={() => openEdit(img)} className="p-2 rounded-lg bg-white/90 text-gray-700 hover:text-primary shadow-sm">
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button onClick={() => handleDelete(img.id)} className="p-2 rounded-lg bg-white/90 text-gray-700 hover:text-red-600 shadow-sm">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <div className="absolute top-2 right-2 flex gap-1">
                  <button
                    onClick={() => toggleActive(img)}
                    className={`p-1.5 rounded-lg shadow-sm ${img.is_active ? 'bg-green-500 text-white' : 'bg-gray-500 text-white'}`}
                    title={img.is_active ? 'Active' : 'Inactive'}
                  >
                    {img.is_active ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                  </button>
                </div>
              </div>
              <div className="p-3">
                <p className="font-medium text-sm text-gray-900 truncate">{img.title || 'Untitled'}</p>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-light text-primary font-medium">
                    {img.category}
                  </span>
                  <div className="flex gap-0.5">
                    <button onClick={() => moveOrder(img.id, 'up')} disabled={idx === 0} className="p-1 rounded hover:bg-gray-100 disabled:opacity-30">
                      <MoveUp className="w-3 h-3 text-gray-400" />
                    </button>
                    <button onClick={() => moveOrder(img.id, 'down')} disabled={idx === images.length - 1} className="p-1 rounded hover:bg-gray-100 disabled:opacity-30">
                      <MoveDown className="w-3 h-3 text-gray-400" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {showForm && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <h3 className="text-lg font-bold text-gray-900">{editing ? 'Edit Image' : 'Add Image'}</h3>
              <button onClick={() => setShowForm(false)} className="p-2 rounded-lg hover:bg-gray-100 text-gray-400">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Image URL *</label>
                <input
                  value={form.image_url}
                  onChange={(e) => setForm({ ...form, image_url: e.target.value })}
                  placeholder="https://..."
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Title</label>
                  <input
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Category</label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                  >
                    <option value="general">General</option>
                    <option value="blood">Blood Donation</option>
                    <option value="cancer">Cancer Awareness</option>
                    <option value="eye">Eye Camp</option>
                    <option value="sapling">Sapling Drive</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Description</label>
                <textarea
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none resize-none"
                />
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="imgActive"
                  checked={form.is_active}
                  onChange={(e) => setForm({ ...form, is_active: e.target.checked })}
                  className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary"
                />
                <label htmlFor="imgActive" className="text-sm text-gray-700">Show on website</label>
              </div>
            </div>
            <div className="p-6 border-t border-gray-100 flex justify-end gap-3">
              <button onClick={() => setShowForm(false)} className="px-5 py-2.5 rounded-xl border border-gray-200 text-gray-700 font-medium hover:bg-gray-50">Cancel</button>
              <button
                onClick={handleSave}
                disabled={saving || !form.image_url.trim()}
                className="px-5 py-2.5 rounded-xl bg-primary text-white font-medium hover:bg-dark disabled:opacity-50 flex items-center gap-2"
              >
                {saving && <Loader2 className="w-4 h-4 animate-spin" />}
                {editing ? 'Update' : 'Add'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
