"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus, Search, Edit3, Trash2, Eye, Tag, ShieldCheck,
  FolderKanban, LogOut, ShoppingBag, Bell, X, Loader2,
  MessageSquare, ExternalLink, ToggleLeft, ToggleRight, Camera,
} from 'lucide-react';
import { useRouter } from 'next/navigation';

const PRESET_TAGS = ['modern', 'minimal', 'dark', 'light', 'animated', 'elegant', 'bold', 'clean', 'professional', 'colorful', '3D', 'luxury', 'corporate', 'playful'];
const PRESET_TECH = ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Node.js', 'Express', 'MongoDB', 'Supabase', 'PostgreSQL', 'Firebase', 'Three.js', 'Prisma', 'GraphQL', 'shadcn/ui', 'Vercel'];

const CATEGORIES = ['restaurant', 'spa', 'real_estate', 'portfolio', 'saas', 'event', 'landing_page', 'other'] as const;
const CATEGORY_LABELS: Record<string, string> = {
  restaurant: 'Nhà hàng', spa: 'Spa', real_estate: 'Bất động sản',
  portfolio: 'Portfolio', saas: 'SaaS', event: 'Sự kiện',
  landing_page: 'Landing Page', other: 'Khác',
};

interface ProductForm {
  title: string;
  slug: string;
  description: string;
  category: string;
  thumbnailUrl: string;
  previewUrl: string;
  screenshots: string;
  tags: string;
  techStack: string;
  price: number;
  priceType: string;
  isPublished: boolean;
  isFeatured: boolean;
}

const EMPTY_FORM: ProductForm = {
  title: '', slug: '', description: '', category: 'other',
  thumbnailUrl: '', previewUrl: '', screenshots: '', tags: '',
  techStack: '', price: 0, priceType: 'fixed', isPublished: true, isFeatured: false,
};

function toSlug(title: string) {
  return title.toLowerCase()
    .replace(/[àáạảãâầấậẩẫăằắặẳẵ]/g, 'a')
    .replace(/[èéẹẻẽêềếệểễ]/g, 'e')
    .replace(/[ìíịỉĩ]/g, 'i')
    .replace(/[òóọỏõôồốộổỗơờớợởỡ]/g, 'o')
    .replace(/[ùúụủũưừứựửữ]/g, 'u')
    .replace(/[ỳýỵỷỹ]/g, 'y')
    .replace(/[đ]/g, 'd')
    .replace(/\s+/g, '-')
    .replace(/[^\w-]/g, '');
}

// ─── Tag Picker ───────────────────────────────────────────────────────────────
function TagPicker({ value, onChange, presets, placeholder }: {
  value: string;
  onChange: (v: string) => void;
  presets: string[];
  placeholder?: string;
}) {
  const selected = value ? value.split(',').map((t) => t.trim()).filter(Boolean) : [];

  const toggle = (tag: string) => {
    if (selected.includes(tag)) {
      onChange(selected.filter((t) => t !== tag).join(', '));
    } else {
      onChange([...selected, tag].join(', '));
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-1.5">
        {presets.map((tag) => (
          <button key={tag} type="button" onClick={() => toggle(tag)}
            className={`text-xs px-3 py-1.5 rounded-full border transition-all ${
              selected.includes(tag)
                ? 'bg-blue-600 border-blue-500 text-white shadow-sm shadow-blue-600/30'
                : 'bg-white/5 border-white/10 text-gray-400 hover:border-white/25 hover:text-white'
            }`}>
            {tag}
          </button>
        ))}
      </div>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder ?? 'Hoặc nhập thêm, cách nhau bởi dấu phẩy'}
        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-xs text-gray-300 focus:outline-none focus:border-blue-500/50 transition-all placeholder:text-gray-600"
      />
    </div>
  );
}

// ─── Product Form Modal ────────────────────────────────────────────────────────
function ProductModal({
  mode, product, onClose, onSaved,
}: {
  mode: 'create' | 'edit';
  product?: any;
  onClose: () => void;
  onSaved: () => void;
}) {
  const [form, setForm] = useState<ProductForm>(() => {
    if (mode === 'edit' && product) {
      return {
        title: product.title ?? '',
        slug: product.slug ?? '',
        description: product.description ?? '',
        category: product.category ?? 'other',
        thumbnailUrl: product.thumbnailUrl ?? '',
        previewUrl: product.previewUrl ?? '',
        screenshots: (product.screenshots ?? []).join(', '),
        tags: (product.tags ?? []).join(', '),
        techStack: (product.techStack ?? []).join(', '),
        price: product.price ?? 0,
        priceType: product.priceType ?? 'fixed',
        isPublished: product.isPublished ?? false,
        isFeatured: product.isFeatured ?? false,
      };
    }
    return EMPTY_FORM;
  });
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');
  const [slugLocked, setSlugLocked] = useState(mode === 'edit');
  const [captureUrl, setCaptureUrl] = useState('');
  const [isCapturing, setIsCapturing] = useState(false);
  const [captureError, setCaptureError] = useState('');

  const handleCapture = async () => {
    if (!captureUrl) return;
    setCaptureError('');
    setIsCapturing(true);
    try {
      const res = await fetch('/api/screenshot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: captureUrl }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Capture failed');
      set('thumbnailUrl', data.screenshotUrl);
    } catch (err: any) {
      setCaptureError(err.message);
    } finally {
      setIsCapturing(false);
    }
  };

  const set = (key: keyof ProductForm, value: any) => {
    setForm((prev) => {
      const next = { ...prev, [key]: value };
      if (key === 'title' && !slugLocked) next.slug = toSlug(value);
      return next;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSaving(true);
    try {
      const url = mode === 'create' ? '/api/products' : `/api/products/${product.slug}`;
      const method = mode === 'create' ? 'POST' : 'PATCH';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Lỗi lưu sản phẩm');
      }
      onSaved();
      onClose();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsSaving(false);
    }
  };

  const inputCls = "w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500/50 transition-all placeholder:text-gray-600";
  const labelCls = "block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5";

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="flex min-h-full items-start justify-center px-4 pt-24 pb-8">
      <motion.div
        initial={{ scale: 0.95, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.95, y: 20 }}
        className="w-full max-w-2xl bg-[#111] border border-white/10 rounded-3xl overflow-hidden flex flex-col"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <h2 className="font-bold text-lg">{mode === 'create' ? 'Thêm sản phẩm mới' : 'Chỉnh sửa sản phẩm'}</h2>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-xl transition-colors">
            <X size={18} />
          </button>
        </div>

        {/* Scrollable Form */}
        <form onSubmit={handleSubmit} className="overflow-y-auto flex-1 p-6 space-y-5">
          {/* Title + Slug */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Tên sản phẩm *</label>
              <input value={form.title} onChange={(e) => set('title', e.target.value)}
                placeholder="Restaurant Landing Page" required className={inputCls} />
            </div>
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className={labelCls.replace('mb-1.5', '')}>Slug *</label>
                <button type="button" onClick={() => setSlugLocked(!slugLocked)}
                  className="text-[9px] text-blue-400 hover:underline">
                  {slugLocked ? 'Mở khóa' : 'Khóa'}
                </button>
              </div>
              <input value={form.slug} onChange={(e) => set('slug', e.target.value)}
                readOnly={slugLocked} placeholder="restaurant-landing-page" required
                className={`${inputCls} ${slugLocked ? 'opacity-50 cursor-not-allowed' : ''}`} />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className={labelCls}>Mô tả *</label>
            <textarea value={form.description} onChange={(e) => set('description', e.target.value)}
              placeholder="Giao diện chuyên nghiệp cho nhà hàng..." required rows={3}
              className={`${inputCls} resize-none`} />
          </div>

          {/* Category + Price Type + Price */}
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className={labelCls}>Danh mục *</label>
              <select value={form.category} onChange={(e) => set('category', e.target.value)}
                className={`${inputCls} cursor-pointer`}>
                {CATEGORIES.map((c) => (
                  <option key={c} value={c} className="bg-[#111]">{CATEGORY_LABELS[c]}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelCls}>Loại giá</label>
              <select value={form.priceType} onChange={(e) => set('priceType', e.target.value)}
                className={`${inputCls} cursor-pointer`}>
                <option value="fixed" className="bg-[#111]">Giá cố định</option>
                <option value="free" className="bg-[#111]">Miễn phí</option>
                <option value="on_request" className="bg-[#111]">Liên hệ</option>
              </select>
            </div>
            <div>
              <label className={labelCls}>Giá (đ)</label>
              <input type="number" min={0} value={form.price}
                onChange={(e) => set('price', Number(e.target.value))}
                disabled={form.priceType !== 'fixed'}
                className={`${inputCls} ${form.priceType !== 'fixed' ? 'opacity-40 cursor-not-allowed' : ''}`} />
            </div>
          </div>

          {/* Thumbnail — paste URL or auto-capture */}
          <div className="space-y-2">
            <label className={labelCls}>Thumbnail *</label>
            {/* Auto-capture row */}
            <div className="flex gap-2">
              <input
                value={captureUrl}
                onChange={(e) => setCaptureUrl(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleCapture())}
                placeholder="Dán link website để chụp hero tự động…"
                className={`${inputCls} flex-1`}
              />
              <button type="button" onClick={handleCapture} disabled={isCapturing || !captureUrl}
                className="shrink-0 flex items-center gap-2 px-4 py-2.5 bg-purple-600/20 border border-purple-500/30 hover:bg-purple-600/30 disabled:opacity-40 disabled:cursor-not-allowed rounded-xl text-purple-300 text-xs font-bold transition-all">
                {isCapturing ? <Loader2 size={14} className="animate-spin" /> : <Camera size={14} />}
                {isCapturing ? 'Đang chụp…' : 'Chụp Hero'}
              </button>
            </div>
            {captureError && <p className="text-[10px] text-red-400">{captureError}</p>}
            {/* Manual URL + preview */}
            <div className="flex gap-2 items-center">
              <input value={form.thumbnailUrl} onChange={(e) => set('thumbnailUrl', e.target.value)}
                placeholder="Hoặc dán link ảnh trực tiếp (https://...)" required className={`${inputCls} flex-1`} />
              {form.thumbnailUrl && (
                <img src={form.thumbnailUrl} alt="preview"
                  className="w-16 h-10 rounded-lg object-cover border border-white/10 shrink-0" />
              )}
            </div>
          </div>

          {/* Preview URL */}
          <div>
            <label className={labelCls}>Preview URL (demo link)</label>
            <input value={form.previewUrl} onChange={(e) => set('previewUrl', e.target.value)}
              placeholder="https://..." className={inputCls} />
          </div>

          {/* Screenshots */}
          <div>
            <label className={labelCls}>Screenshots (URLs cách nhau bởi dấu phẩy)</label>
            <input value={form.screenshots} onChange={(e) => set('screenshots', e.target.value)}
              placeholder="https://img1.jpg, https://img2.jpg" className={inputCls} />
          </div>

          {/* Tags */}
          <div>
            <label className={labelCls}>Tags</label>
            <TagPicker value={form.tags} onChange={(v) => set('tags', v)} presets={PRESET_TAGS} placeholder="Hoặc nhập tag tuỳ chỉnh, cách nhau bởi dấu phẩy" />
          </div>

          {/* Tech Stack */}
          <div>
            <label className={labelCls}>Tech Stack</label>
            <TagPicker value={form.techStack} onChange={(v) => set('techStack', v)} presets={PRESET_TECH} placeholder="Hoặc nhập tech tuỳ chỉnh, cách nhau bởi dấu phẩy" />
          </div>

          {/* Toggles */}
          <div className="flex items-center gap-6">
            {([
              { key: 'isPublished', label: 'Published (hiển thị trên store)' },
              { key: 'isFeatured', label: 'Nổi bật (featured)' },
            ] as { key: keyof ProductForm; label: string }[]).map(({ key, label }) => (
              <button key={key} type="button"
                onClick={() => set(key, !form[key])}
                className="flex items-center gap-2 text-sm text-gray-300 hover:text-white transition-colors">
                {form[key]
                  ? <ToggleRight size={24} className="text-blue-400" />
                  : <ToggleLeft size={24} className="text-gray-600" />}
                {label}
              </button>
            ))}
          </div>

          {error && <p className="text-xs text-red-400 bg-red-400/10 border border-red-400/20 rounded-xl px-4 py-2">{error}</p>}
        </form>

        {/* Footer */}
        <div className="p-6 border-t border-white/10 flex items-center justify-end gap-3">
          <button type="button" onClick={onClose}
            className="px-5 py-2.5 rounded-xl text-sm text-gray-400 hover:text-white hover:bg-white/5 transition-all">
            Hủy
          </button>
          <button onClick={handleSubmit as any} disabled={isSaving}
            className="px-6 py-2.5 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 rounded-xl text-sm font-bold text-white transition-all flex items-center gap-2">
            {isSaving && <Loader2 size={14} className="animate-spin" />}
            {mode === 'create' ? 'Tạo sản phẩm' : 'Lưu thay đổi'}
          </button>
        </div>
      </motion.div>
      </div>
    </motion.div>
  );
}

// ─── Delete Confirm Inline ─────────────────────────────────────────────────────
function DeleteConfirm({ onConfirm, onCancel }: { onConfirm: () => void; onCancel: () => void }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-xs text-red-400">Xoá?</span>
      <button onClick={onConfirm} className="text-[10px] px-2 py-1 bg-red-500/20 border border-red-500/30 text-red-400 rounded-lg hover:bg-red-500/30 transition-colors">Có</button>
      <button onClick={onCancel} className="text-[10px] px-2 py-1 bg-white/5 border border-white/10 text-gray-400 rounded-lg hover:bg-white/10 transition-colors">Không</button>
    </div>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────
export default function AdminStorePage() {
  const router = useRouter();
  const [products, setProducts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [modalMode, setModalMode] = useState<'create' | 'edit' | null>(null);
  const [editingProduct, setEditingProduct] = useState<any>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [togglingId, setTogglingId] = useState<string | null>(null);

  const fetchProducts = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/products?admin=true');
      if (res.ok) setProducts(await res.json());
    } catch (err) {
      console.error('Failed to fetch products:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => { fetchProducts(); }, [fetchProducts]);

  const handleDelete = async (slug: string) => {
    try {
      await fetch(`/api/products/${slug}`, { method: 'DELETE' });
      setProducts((prev) => prev.filter((p) => p.slug !== slug));
    } catch (err) {
      console.error('Failed to delete:', err);
    } finally {
      setDeletingId(null);
    }
  };

  const handleTogglePublish = async (product: any) => {
    setTogglingId(product._id);
    try {
      const res = await fetch(`/api/products/${product.slug}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isPublished: !product.isPublished }),
      });
      if (res.ok) {
        setProducts((prev) => prev.map((p) => p._id === product._id ? { ...p, isPublished: !p.isPublished } : p));
      }
    } catch (err) {
      console.error('Failed to toggle publish:', err);
    } finally {
      setTogglingId(null);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/admin/login');
  };

  const filteredProducts = products.filter((p) =>
    p.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalRevenue = products.reduce((acc, p) => acc + (p.price * (p.purchaseCount || 0)), 0);

  const navItems = [
    { icon: ShieldCheck, label: 'Bảo hành', path: '/admin/warranty' },
    { icon: FolderKanban, label: 'Dự án', path: '/admin/projects' },
    { icon: MessageSquare, label: 'Leads / Chat', path: '/admin/leads' },
    { icon: ShoppingBag, label: 'Cửa hàng', path: '/admin/store', active: true },
  ];

  return (
    <div className="min-h-screen bg-[#030303] text-white flex">
      {/* Sidebar */}
      <aside className="w-72 border-r border-white/10 flex flex-col sticky top-0 h-screen shrink-0">
        <div className="p-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center font-bold">DT</div>
            <span className="font-bold text-xl tracking-tight">DuoTech</span>
          </div>
        </div>
        <nav className="flex-1 px-4 space-y-2">
          {navItems.map((item) => (
            <button key={item.path} onClick={() => router.push(item.path)}
              className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-medium transition-all ${
                item.active ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'text-gray-500 hover:text-white hover:bg-white/5'
              }`}>
              <item.icon size={18} />
              {item.label}
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-white/5">
          <button onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-medium text-gray-500 hover:text-red-400 hover:bg-red-400/5 transition-all">
            <LogOut size={18} /> Đăng xuất
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-20 border-b border-white/10 px-10 flex items-center justify-between bg-black/20 backdrop-blur-sm sticky top-0 z-10 shrink-0">
          <div>
            <h1 className="text-xl font-bold">Quản lý Cửa hàng</h1>
            <p className="text-xs text-gray-500">Quản lý sản phẩm Landing Page & Đơn hàng</p>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2.5 bg-white/5 border border-white/10 rounded-xl text-gray-400 hover:text-white transition-all">
              <Bell size={20} />
            </button>
            <button
              onClick={() => { setEditingProduct(null); setModalMode('create'); }}
              className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold py-2.5 px-6 rounded-xl flex items-center gap-2 transition-all shadow-lg shadow-blue-600/20">
              <Plus size={16} /> Thêm sản phẩm
            </button>
          </div>
        </header>

        <div className="p-10 space-y-8">
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { label: 'Sản phẩm', value: products.length, icon: Tag, color: 'text-blue-400' },
              { label: 'Đã xuất bản', value: products.filter((p) => p.isPublished).length, icon: Eye, color: 'text-emerald-400' },
              { label: 'Lượt mua', value: products.reduce((acc, p) => acc + (p.purchaseCount || 0), 0), icon: ShoppingBag, color: 'text-purple-400' },
              { label: 'Doanh thu', value: totalRevenue >= 1000000 ? `${(totalRevenue / 1000000).toFixed(1)}M` : `${totalRevenue.toLocaleString()}đ`, icon: Tag, color: 'text-yellow-400' },
            ].map((stat, i) => (
              <div key={i} className="bg-white/5 border border-white/10 rounded-3xl p-6 space-y-2">
                <div className="flex justify-between items-start">
                  <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{stat.label}</p>
                  <stat.icon size={16} className={stat.color} />
                </div>
                <p className="text-2xl font-black text-white">{stat.value}</p>
              </div>
            ))}
          </div>

          {/* Search + Add */}
          <div className="flex items-center gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              <input type="text" placeholder="Tìm kiếm sản phẩm..." value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-12 pr-4 text-sm text-white focus:outline-none focus:border-blue-500/50 transition-all" />
            </div>
            <button
              onClick={() => { setEditingProduct(null); setModalMode('create'); }}
              className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold py-3 px-5 rounded-2xl flex items-center gap-2 transition-all shadow-lg shadow-blue-600/20 shrink-0">
              <Plus size={16} /> Thêm sản phẩm
            </button>
          </div>

          {/* Table */}
          <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.02]">
                  <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Sản phẩm</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Giá</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Lượt mua</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Trạng thái</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider text-right">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {isLoading ? (
                  <tr><td colSpan={5} className="px-6 py-10 text-center">
                    <Loader2 size={24} className="animate-spin text-blue-400 mx-auto" />
                  </td></tr>
                ) : filteredProducts.length === 0 ? (
                  <tr><td colSpan={5} className="px-6 py-10 text-center text-gray-500 italic text-sm">
                    {searchTerm ? 'Không tìm thấy sản phẩm nào' : 'Chưa có sản phẩm — hãy tạo sản phẩm đầu tiên!'}
                  </td></tr>
                ) : filteredProducts.map((p) => (
                  <tr key={p._id} className="hover:bg-white/[0.02] transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        {p.thumbnailUrl ? (
                          <img src={p.thumbnailUrl} alt={p.title}
                            className="w-12 h-12 rounded-xl object-cover border border-white/10 shrink-0" />
                        ) : (
                          <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 shrink-0 flex items-center justify-center">
                            <ShoppingBag size={16} className="text-gray-600" />
                          </div>
                        )}
                        <div>
                          <p className="text-sm font-bold text-white">{p.title}</p>
                          <p className="text-[10px] text-gray-500 uppercase tracking-widest">{CATEGORY_LABELS[p.category] ?? p.category}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm font-bold text-blue-400">
                        {p.priceType === 'on_request' ? 'Liên hệ' : p.priceType === 'free' ? 'Miễn phí' : `${(p.price ?? 0).toLocaleString()}đ`}
                      </p>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">{p.purchaseCount || 0}</td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => handleTogglePublish(p)}
                        disabled={togglingId === p._id}
                        className={`text-[10px] px-3 py-1 rounded-full border transition-all cursor-pointer ${
                          p.isPublished
                            ? 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20 hover:bg-emerald-400/20'
                            : 'text-gray-500 bg-white/5 border-white/10 hover:border-white/20'
                        }`}>
                        {togglingId === p._id ? '...' : p.isPublished ? '● Published' : '○ Draft'}
                      </button>
                    </td>
                    <td className="px-6 py-4 text-right">
                      {deletingId === p._id ? (
                        <DeleteConfirm
                          onConfirm={() => handleDelete(p.slug)}
                          onCancel={() => setDeletingId(null)}
                        />
                      ) : (
                        <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          {p.previewUrl && (
                            <a href={p.previewUrl} target="_blank" rel="noopener noreferrer"
                              className="p-2 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-colors">
                              <ExternalLink size={15} />
                            </a>
                          )}
                          <button
                            onClick={() => { setEditingProduct(p); setModalMode('edit'); }}
                            className="p-2 hover:bg-white/10 rounded-lg text-gray-400 hover:text-blue-400 transition-colors">
                            <Edit3 size={15} />
                          </button>
                          <button
                            onClick={() => setDeletingId(p._id)}
                            className="p-2 hover:bg-white/10 rounded-lg text-gray-400 hover:text-red-400 transition-colors">
                            <Trash2 size={15} />
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Modal */}
      <AnimatePresence>
        {modalMode && (
          <ProductModal
            mode={modalMode}
            product={editingProduct}
            onClose={() => { setModalMode(null); setEditingProduct(null); }}
            onSaved={fetchProducts}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
