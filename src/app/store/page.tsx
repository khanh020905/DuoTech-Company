"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, SlidersHorizontal, Sparkles, ChevronDown } from 'lucide-react';
import { HeaderTop, MainNav } from '@/components/navigation/LandingNav';
import ProductCard from '@/components/store/ProductCard';

const CATEGORIES = [
  { id: '', label: 'Tất cả' },
  { id: 'restaurant', label: 'Nhà hàng' },
  { id: 'spa', label: 'Làm đẹp & Spa' },
  { id: 'real_estate', label: 'Bất động sản' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'saas', label: 'Phần mềm' },
  { id: 'event', label: 'Sự kiện' },
  { id: 'landing_page', label: 'Landing Page' },
];

export default function StorePage() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [priceFilter, setPriceFilter] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [showSortMenu, setShowSortMenu] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, [activeCategory]);

  const fetchProducts = async () => {
    setIsLoading(true);
    try {
      const params = new URLSearchParams();
      if (activeCategory) params.append('category', activeCategory);
      const res = await fetch(`/api/products?${params.toString()}`);
      if (res.ok) setProducts(await res.json());
    } catch (err) {
      console.error('Failed to fetch products:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const SORT_LABELS: Record<string, string> = { newest: 'Mới nhất', price_asc: 'Giá thấp → cao', price_desc: 'Giá cao → thấp', popular: 'Phổ biến nhất' };

  const filteredProducts = products
    .filter((p: any) => {
      const matchSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.tags?.some((t: string) => t.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchPrice = !priceFilter ||
        (priceFilter === 'free' && p.price === 0) ||
        (priceFilter === 'under1m' && p.price > 0 && p.price < 1000000) ||
        (priceFilter === 'over1m' && p.price >= 1000000);
      return matchSearch && matchPrice;
    })
    .sort((a: any, b: any) => {
      if (sortBy === 'price_asc') return a.price - b.price;
      if (sortBy === 'price_desc') return b.price - a.price;
      if (sortBy === 'popular') return (b.purchaseCount || 0) - (a.purchaseCount || 0);
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

  return (
    <div className="min-h-screen bg-white">
      <HeaderTop />
      <MainNav />

      {/* Hero Section */}
      <section className="bg-[#f8f9fb] pt-20 pb-20 border-b border-gray-100 relative overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-6 relative z-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 text-[#2563EB] text-xs font-black uppercase tracking-widest mb-6">
              <Sparkles size={14} /> Marketplace
            </span>
            <h1 className="text-4xl md:text-6xl font-black text-gray-900 leading-[1.1] tracking-tight mb-6">
              Giao diện <br />
              <span className="text-[#2563EB]">Chuẩn SEO & Đỉnh Cao</span>
            </h1>
            <p className="text-lg text-gray-500 leading-relaxed">
              Kho giao diện landing page được thiết kế độc bản bởi DuoTech. Tối ưu chuyển đổi, tốc độ tải trang cực nhanh và dễ dàng tùy chỉnh.
            </p>
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-50/50 to-transparent pointer-events-none" />
      </section>

      {/* Main Store Area */}
      <main className="max-w-[1200px] mx-auto px-6 py-16">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Sidebar Filters */}
          <aside className="w-full lg:w-64 shrink-0 space-y-10">
            <div>
              <h4 className="text-sm font-black text-gray-900 uppercase tracking-widest mb-6">Danh mục</h4>
              <div className="flex flex-wrap lg:flex-col gap-2">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`px-4 py-2.5 rounded-xl text-sm font-bold text-left transition-all ${
                      activeCategory === cat.id 
                        ? 'bg-[#2563EB] text-white shadow-lg shadow-blue-600/20' 
                        : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-sm font-black text-gray-900 uppercase tracking-widest mb-6">Lọc theo giá</h4>
              <div className="space-y-4">
                {[
                  { id: '', label: 'Tất cả' },
                  { id: 'free', label: 'Miễn phí' },
                  { id: 'under1m', label: 'Dưới 1.000.000đ' },
                  { id: 'over1m', label: 'Trên 1.000.000đ' },
                ].map((opt) => (
                  <label key={opt.id} onClick={() => setPriceFilter(opt.id)} className="flex items-center gap-3 cursor-pointer group">
                    <div className={`w-5 h-5 rounded-md border-2 transition-colors flex items-center justify-center ${priceFilter === opt.id ? 'bg-[#2563EB] border-[#2563EB]' : 'border-gray-200 group-hover:border-[#2563EB]'}`}>
                      {priceFilter === opt.id && <div className="w-2.5 h-2.5 rounded-sm bg-white" />}
                    </div>
                    <span className="text-sm font-medium text-gray-600">{opt.label}</span>
                  </label>
                ))}
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1 space-y-8">
            {/* Search & Sort Bar */}
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between pb-8 border-b border-gray-100">
              <div className="relative w-full md:w-96">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="text"
                  placeholder="Tìm kiếm giao diện..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-3 pl-12 pr-4 text-sm focus:bg-white focus:border-[#2563EB]/50 outline-none transition-all"
                />
              </div>
              <div className="flex items-center gap-4 w-full md:w-auto relative">
                <button
                  onClick={() => setShowSortMenu(!showSortMenu)}
                  className="flex-1 md:flex-none flex items-center justify-center gap-2 px-5 py-3 border border-gray-100 rounded-2xl text-sm font-bold text-gray-600 hover:bg-gray-50 transition-all"
                >
                  <SlidersHorizontal size={16} /> {SORT_LABELS[sortBy]} <ChevronDown size={14} />
                </button>
                {showSortMenu && (
                  <div className="absolute top-full right-0 mt-2 bg-white border border-gray-100 rounded-2xl shadow-xl z-10 overflow-hidden min-w-48">
                    {Object.entries(SORT_LABELS).map(([key, label]) => (
                      <button key={key} onClick={() => { setSortBy(key); setShowSortMenu(false); }}
                        className={`w-full text-left px-5 py-3 text-sm font-medium hover:bg-gray-50 transition-colors ${sortBy === key ? 'text-[#2563EB] font-bold' : 'text-gray-600'}`}>
                        {label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Grid */}
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[1, 2, 3, 4].map((n) => (
                  <div key={n} className="aspect-[4/5] bg-gray-50 animate-pulse rounded-3xl" />
                ))}
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="py-20 text-center">
                <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Search className="text-gray-300" size={32} />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Không tìm thấy sản phẩm</h3>
                <p className="text-gray-500">Thử thay đổi từ khóa hoặc bộ lọc của bạn.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {filteredProducts.map((product: any) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
