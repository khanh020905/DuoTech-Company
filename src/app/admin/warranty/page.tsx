"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Users, Ticket, LogOut, FolderKanban, MessageSquare, Bell, ShoppingBag } from 'lucide-react';
import { useRouter } from 'next/navigation';
import ClientAccountManager from '@/components/admin/ClientAccountManager';
import TicketQueue from '@/components/admin/TicketQueue';

export default function AdminWarrantyPage() {
  const [activeTab, setActiveTab] = useState<'accounts' | 'tickets'>('accounts');
  const [ticketCount, setTicketCount] = useState(0);
  const router = useRouter();

  React.useEffect(() => {
    const fetchTicketCount = async () => {
      try {
        const res = await fetch('/api/tickets');
        if (res.ok) {
          const tickets = await res.json();
          setTicketCount(tickets.length);
        }
      } catch (err) {
        console.error('Failed to fetch ticket count:', err);
      }
    };
    fetchTicketCount();
  }, []);

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/admin/login');
  };

  return (
    <div className="min-h-screen bg-[#030303] text-white flex">
      {/* Sidebar */}
      <aside className="w-72 border-r border-white/10 flex flex-col sticky top-0 h-screen">
        <div className="p-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center font-bold">DT</div>
            <span className="font-bold text-xl tracking-tight">DuoTech</span>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          {[
            { id: 'warranty', icon: ShieldCheck, label: 'Bảo hành', path: '/admin/warranty', active: true },
            { id: 'projects', icon: FolderKanban, label: 'Dự án', path: '/admin/projects' },
            { id: 'leads', icon: MessageSquare, label: 'Leads / Chat', path: '/admin/leads' },
            { id: 'store', icon: ShoppingBag, label: 'Cửa hàng', path: '/admin/store' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => item.path && router.push(item.path)}
              className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-medium transition-all ${
                item.active 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' 
                  : 'text-gray-500 hover:text-white hover:bg-white/5'
              }`}
            >
              <item.icon size={18} />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-white/5">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-medium text-gray-500 hover:text-red-400 hover:bg-red-400/5 transition-all"
          >
            <LogOut size={18} />
            Đăng xuất
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        {/* Topbar */}
        <header className="h-20 border-b border-white/10 px-10 flex items-center justify-between bg-black/20 backdrop-blur-sm sticky top-0 z-10">
          <div>
            <h1 className="text-xl font-bold">Quản lý Bảo hành</h1>
            <p className="text-xs text-gray-500">Quản lý tài khoản khách hàng và xử lý yêu cầu hỗ trợ</p>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2.5 bg-white/5 border border-white/10 rounded-xl text-gray-400 hover:text-white transition-all relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full" />
            </button>
            <div className="w-10 h-10 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-xl border border-white/20" />
          </div>
        </header>

        <div className="p-10 space-y-10">
          {/* Tab Navigation */}
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-2xl w-fit">
            <button
              onClick={() => setActiveTab('accounts')}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${
                activeTab === 'accounts' ? 'bg-white/10 text-white shadow-lg' : 'text-gray-500 hover:text-gray-300'
              }`}
            >
              <Users size={16} />
              Tài khoản khách hàng
            </button>
            <button
              onClick={() => setActiveTab('tickets')}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${
                activeTab === 'tickets' ? 'bg-white/10 text-white shadow-lg' : 'text-gray-500 hover:text-gray-300'
              }`}
            >
              <Ticket size={16} />
              Yêu cầu hỗ trợ
              {ticketCount > 0 && (
                <span className="bg-blue-600 text-white text-[10px] px-1.5 py-0.5 rounded-md ml-1">{ticketCount}</span>
              )}
            </button>
          </div>

          {/* Tab Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === 'accounts' ? <ClientAccountManager /> : <TicketQueue />}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
