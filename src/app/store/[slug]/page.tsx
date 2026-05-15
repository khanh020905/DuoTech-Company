"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  ChevronLeft,
  ExternalLink,
  ShoppingCart,
  CheckCircle2,
  Layers,
  Smartphone,
  Zap,
  X,
  Loader2
} from 'lucide-react';
import { useRouter, useParams } from 'next/navigation';
import { HeaderTop, MainNav } from '@/components/navigation/LandingNav';

export default function ProductDetailPage() {
  const router = useRouter();
  const { slug } = useParams();
  const [product, setProduct] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);
  const [showPurchaseModal, setShowPurchaseModal] = useState(false);
  const [orderForm, setOrderForm] = useState({ customerName: '', customerEmail: '', customerPhone: '', paymentMethod: 'bank_transfer', notes: '' });
  const [isOrdering, setIsOrdering] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);

  useEffect(() => {
    fetchProduct();
  }, [slug]);

  const fetchProduct = async () => {
    try {
      const res = await fetch(`/api/products/${slug}`);
      if (res.ok) {
        const data = await res.json();
        setProduct(data);
      }
    } catch (err) {
      console.error('Failed to fetch product:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsOrdering(true);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId: product._id, ...orderForm }),
      });
      if (res.ok) {
        setOrderSuccess(true);
      }
    } catch (err) {
      console.error('Order failed:', err);
    } finally {
      setIsOrdering(false);
    }
  };

  if (isLoading) return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <Loader2 size={32} className="animate-spin text-blue-500" />
    </div>
  );
  if (!product) return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center gap-4 text-center px-4">
      <p className="text-5xl">🔍</p>
      <h1 className="text-2xl font-bold text-gray-900">Không tìm thấy sản phẩm</h1>
      <p className="text-gray-500 text-sm">Sản phẩm chưa được xuất bản hoặc không tồn tại.</p>
      <button onClick={() => router.push('/store')}
        className="mt-2 px-6 py-3 bg-blue-600 text-white rounded-2xl text-sm font-bold hover:bg-blue-500 transition-all">
        Quay về cửa hàng
      </button>
    </div>
  );

  const images = [product.thumbnailUrl, ...(product.screenshots || [])];

  return (
    <div className="min-h-screen bg-white pb-20">
      <HeaderTop />
      <MainNav />

      <main className="max-w-[1200px] mx-auto px-6 pt-12">
        <button 
          onClick={() => router.back()}
          className="flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-gray-900 transition-all mb-8 group"
        >
          <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-gray-100 transition-colors">
            <ChevronLeft size={16} />
          </div>
          Quay lại cửa hàng
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Left: Gallery */}
          <div className="lg:col-span-7 space-y-6">
            <div className="aspect-[4/3] rounded-[40px] overflow-hidden border border-gray-100 shadow-sm">
              <img 
                src={images[activeImage]} 
                alt={product.title} 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`relative w-24 h-24 rounded-2xl overflow-hidden border-2 shrink-0 transition-all ${
                    activeImage === i ? 'border-[#2563EB]' : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Info & Actions */}
          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-4">
              <span className="px-4 py-1 rounded-full bg-blue-50 text-[#2563EB] text-[10px] font-black uppercase tracking-widest">
                {product.category}
              </span>
              <h1 className="text-4xl font-black text-gray-900 leading-tight">
                {product.title}
              </h1>
              <p className="text-gray-500 leading-relaxed text-lg">
                {product.description}
              </p>
            </div>

            <div className="bg-gray-50 rounded-[32px] p-8 space-y-6">
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Giá bán</p>
                  <p className="text-3xl font-black text-[#2563EB]">
                    {product.priceType === 'on_request' ? 'Liên hệ' : 
                     product.price === 0 ? 'Miễn phí' : 
                     `${product.price.toLocaleString()}đ`}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Bán chạy</p>
                  <p className="text-sm font-bold text-gray-900">{product.purchaseCount || 0} lượt mua</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200/50">
                <a 
                  href={product.previewUrl} 
                  target="_blank"
                  className="flex items-center justify-center gap-2 py-4 border-2 border-gray-200 rounded-2xl text-sm font-bold text-gray-900 hover:bg-white hover:border-[#2563EB] transition-all"
                >
                  <ExternalLink size={18} /> Xem Demo
                </a>
                <button
                  onClick={() => setShowPurchaseModal(true)}
                  className="flex items-center justify-center gap-2 py-4 bg-[#2563EB] text-white rounded-2xl text-sm font-bold hover:bg-blue-600 shadow-lg shadow-blue-600/20 transition-all"
                >
                  <ShoppingCart size={18} /> Mua ngay
                </button>
              </div>
            </div>

            <div className="space-y-6">
              <h4 className="text-sm font-black text-gray-900 uppercase tracking-widest">Tính năng nổi bật</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { icon: Zap, label: 'Tốc độ tải trang cực nhanh' },
                  { icon: Smartphone, label: 'Tương thích mọi thiết bị' },
                  { icon: Layers, label: 'Dễ dàng tùy chỉnh màu sắc' },
                  { icon: CheckCircle2, label: 'Chuẩn SEO Google' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 p-4 bg-gray-50 rounded-2xl">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-[#2563EB] shadow-sm">
                      <item.icon size={20} />
                    </div>
                    <span className="text-xs font-bold text-gray-700">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-black text-gray-900 uppercase tracking-widest">Công nghệ sử dụng</h4>
              <div className="flex flex-wrap gap-2">
                {product.techStack?.map((tech: string, i: number) => (
                  <span key={i} className="px-4 py-2 bg-white border border-gray-100 rounded-xl text-xs font-bold text-gray-500 shadow-sm">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Purchase Modal */}
      {showPurchaseModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={(e) => e.target === e.currentTarget && !orderSuccess && setShowPurchaseModal(false)}>
          <div className="bg-white rounded-3xl p-8 w-full max-w-md shadow-2xl">
            {orderSuccess ? (
              <div className="text-center space-y-4 py-4">
                <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 size={32} className="text-green-500" />
                </div>
                <h3 className="text-xl font-black text-gray-900">Đặt hàng thành công!</h3>
                <p className="text-gray-500 text-sm">DuoTech sẽ liên hệ với bạn trong vòng 24 giờ để xác nhận đơn hàng.</p>
                <button onClick={() => { setShowPurchaseModal(false); setOrderSuccess(false); }}
                  className="w-full py-3 bg-[#2563EB] text-white rounded-2xl font-bold text-sm">
                  Đóng
                </button>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-lg font-black text-gray-900">Đặt mua giao diện</h3>
                    <p className="text-xs text-gray-400 mt-0.5">{product.title}</p>
                  </div>
                  <button onClick={() => setShowPurchaseModal(false)} className="p-2 rounded-xl hover:bg-gray-50 text-gray-400">
                    <X size={20} />
                  </button>
                </div>
                <form onSubmit={handleOrder} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Họ tên *</label>
                    <input required value={orderForm.customerName} onChange={(e) => setOrderForm({ ...orderForm, customerName: e.target.value })}
                      className="w-full border border-gray-100 bg-gray-50 rounded-xl py-3 px-4 text-sm outline-none focus:border-[#2563EB]/50" placeholder="Nguyễn Văn A" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Email *</label>
                    <input required type="email" value={orderForm.customerEmail} onChange={(e) => setOrderForm({ ...orderForm, customerEmail: e.target.value })}
                      className="w-full border border-gray-100 bg-gray-50 rounded-xl py-3 px-4 text-sm outline-none focus:border-[#2563EB]/50" placeholder="email@example.com" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Số điện thoại *</label>
                    <input required value={orderForm.customerPhone} onChange={(e) => setOrderForm({ ...orderForm, customerPhone: e.target.value })}
                      className="w-full border border-gray-100 bg-gray-50 rounded-xl py-3 px-4 text-sm outline-none focus:border-[#2563EB]/50" placeholder="0901234567" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Hình thức thanh toán *</label>
                    <select value={orderForm.paymentMethod} onChange={(e) => setOrderForm({ ...orderForm, paymentMethod: e.target.value })}
                      className="w-full border border-gray-100 bg-gray-50 rounded-xl py-3 px-4 text-sm outline-none focus:border-[#2563EB]/50 appearance-none">
                      <option value="bank_transfer">Chuyển khoản ngân hàng</option>
                      <option value="momo">MoMo</option>
                      <option value="zalo_pay">ZaloPay</option>
                    </select>
                  </div>
                  <div className="flex items-center justify-between py-3 border-t border-gray-100">
                    <span className="text-sm text-gray-500">Tổng thanh toán</span>
                    <span className="text-lg font-black text-[#2563EB]">
                      {product.priceType === 'on_request' ? 'Liên hệ' : product.price === 0 ? 'Miễn phí' : `${product.price.toLocaleString()}đ`}
                    </span>
                  </div>
                  <button type="submit" disabled={isOrdering}
                    className="w-full py-4 bg-[#2563EB] hover:bg-blue-600 disabled:opacity-50 text-white font-bold rounded-2xl text-sm flex items-center justify-center gap-2 transition-all shadow-lg shadow-blue-600/20">
                    {isOrdering ? <><Loader2 size={18} className="animate-spin" /> Đang xử lý...</> : 'Xác nhận đặt hàng'}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
