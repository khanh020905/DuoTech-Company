"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { LogOut, ExternalLink, FileText, LayoutDashboard, MessageSquare } from 'lucide-react';
import { useRouter } from 'next/navigation';
import WarrantyCard from '@/components/warranty/WarrantyCard';
import TicketForm from '@/components/warranty/TicketForm';
import TicketHistory from '@/components/warranty/TicketHistory';

export default function ClientDashboard() {
  const router = useRouter();
  const [clientData, setClientData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [meRes, ticketsRes] = await Promise.all([
          fetch('/api/client/me'),
          fetch('/api/tickets')
        ]);

        if (meRes.ok && ticketsRes.ok) {
          const meData = await meRes.json();
          const ticketsData = await ticketsRes.json();
          
          setClientData({
            ...meData,
            tickets: ticketsData,
            deliverables: meData.deliverables || [
              { name: 'Source Code (GitHub)', url: '#' },
              { name: 'Design Files (Figma)', url: '#' },
              { name: 'Handover Document', url: '#' },
            ]
          });
        } else {
          router.push('/client/login');
        }
      } catch (err) {
        console.error('Failed to fetch dashboard data:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [router]);

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/client/login');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#030303] flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#030303] text-white">
      {/* Sidebar / Topbar */}
      <nav className="border-b border-white/10 bg-black/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center font-bold">EZ</div>
              <span className="font-bold text-xl tracking-tight">Client Portal</span>
            </div>
            <div className="hidden md:flex items-center gap-6">
              <a href="#" className="text-sm font-medium text-emerald-400 flex items-center gap-2">
                <LayoutDashboard size={16} /> Dashboard
              </a>
              <a href="#" className="text-sm font-medium text-gray-500 hover:text-white transition-colors flex items-center gap-2">
                <MessageSquare size={16} /> Hỗ trợ
              </a>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-sm text-gray-400 hover:text-red-400 transition-colors"
          >
            <LogOut size={16} />
            <span className="hidden sm:inline">Đăng xuất</span>
          </button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Warranty & Deliverables */}
          <div className="lg:col-span-2 space-y-8">
            <section>
              <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-4">Thông tin bảo hành</h3>
              <WarrantyCard data={clientData} />
            </section>

            <section>
              <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-4">Tài liệu bàn giao</h3>
              <div className="bg-white/5 border border-white/10 rounded-3xl p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                {clientData.deliverables.map((item: any, i: number) => (
                  <a
                    key={i}
                    href={item.url}
                    className="flex items-center justify-between p-4 bg-white/[0.02] border border-white/5 rounded-2xl hover:bg-white/[0.05] hover:border-white/10 transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                        <FileText className="text-gray-400" size={20} />
                      </div>
                      <span className="text-sm font-medium">{item.name}</span>
                    </div>
                    <ExternalLink size={14} className="text-gray-600 group-hover:text-white" />
                  </a>
                ))}
              </div>
            </section>

            <section>
              <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-4">Lịch sử yêu cầu hỗ trợ</h3>
              <TicketHistory tickets={clientData.tickets} />
            </section>
          </div>

          {/* Right Column: Support Form */}
          <div className="space-y-8">
            <section>
              <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-4">Hỗ trợ kỹ thuật</h3>
              <TicketForm />
            </section>
            
            <section className="bg-blue-600/10 border border-blue-600/20 rounded-3xl p-6">
              <h4 className="font-bold mb-2">Cần hỗ trợ gấp?</h4>
              <p className="text-sm text-gray-400 mb-4 leading-relaxed">
                Nếu website của bạn gặp sự cố nghiêm trọng, vui lòng gọi hotline kỹ thuật 24/7 của chúng tôi.
              </p>
              <a href="tel:0123456789" className="block text-center bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-2xl transition-all">
                Gọi ngay: 0123 456 789
              </a>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
