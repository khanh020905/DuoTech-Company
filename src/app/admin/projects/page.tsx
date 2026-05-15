"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldCheck,
  FolderKanban,
  Settings,
  LogOut,
  Plus,
  Search,
  Filter,
  List,
  DollarSign,
  Bell,
  MessageSquare,
  ShoppingBag
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import KanbanBoard from '@/components/admin/projects/KanbanBoard';
import AddProjectModal from '@/components/admin/AddProjectModal';

export default function AdminProjectsPage() {
  const router = useRouter();
  const [view, setView] = useState<'kanban' | 'list' | 'finance'>('kanban');
  const [projects, setProjects] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchProjects = async () => {
    try {
      setIsLoading(true);
      const res = await fetch('/api/admin/projects');
      if (res.ok) {
        const data = await res.json();
        setProjects(data);
      }
    } catch (err) {
      console.error('Failed to fetch projects:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);
  const handleStatusChange = async (projectId: string, newStatus: string) => {
    try {
      await fetch(`/api/admin/projects/${projectId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
    } catch (err) {
      console.error('Failed to update status:', err);
      fetchProjects(); // Revert on failure
    }
  };

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/admin/login');
  };

  return (
    <div className="min-h-screen bg-[#030303] text-white flex">
      {/* Sidebar - Reusing styles from Warranty Portal */}
      <aside className="w-72 border-r border-white/10 flex flex-col sticky top-0 h-screen shrink-0">
        <div className="p-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center font-bold">DT</div>
            <span className="font-bold text-xl tracking-tight">DuoTech</span>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          {[
            { id: 'warranty', icon: ShieldCheck, label: 'Bảo hành', path: '/admin/warranty' },
            { id: 'projects', icon: Settings, label: 'Dự án', path: '/admin/projects', active: true },
            { id: 'leads', icon: MessageSquare, label: 'Leads / Chat', path: '/admin/leads' },
            { id: 'store', icon: ShoppingBag, label: 'Cửa hàng', path: '/admin/store' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => router.push(item.path)}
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
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-20 border-b border-white/10 px-10 flex items-center justify-between bg-black/20 backdrop-blur-sm sticky top-0 z-10 shrink-0">
          <div>
            <h1 className="text-xl font-bold">Quản lý Dự án</h1>
            <p className="text-xs text-gray-500">Theo dõi tiến độ phát triển và bàn giao</p>
          </div>
          <div className="flex items-center gap-4">
             <div className="relative hidden md:block w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
              <input 
                type="text" 
                placeholder="Tìm dự án..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl py-2 pl-10 pr-4 text-xs focus:outline-none focus:border-blue-500/50 transition-all"
              />
            </div>
            <button className="p-2.5 bg-white/5 border border-white/10 rounded-xl text-gray-400 hover:text-white transition-all">
              <Bell size={20} />
            </button>
            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold py-2.5 px-5 rounded-xl flex items-center gap-2 transition-all shadow-lg shadow-blue-600/20"
            >
              <Plus size={16} />
              <span className="hidden sm:inline">Dự án mới</span>
            </button>
          </div>
        </header>

        <div className="p-10 space-y-8 flex-1 flex flex-col min-h-0">
          {/* Sub Navigation / Views */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1 bg-white/5 p-1 rounded-2xl w-fit">
              <button
                onClick={() => setView('kanban')}
                className={`flex items-center gap-2 px-6 py-2 rounded-xl text-xs font-bold transition-all ${
                  view === 'kanban' ? 'bg-white/10 text-white' : 'text-gray-500 hover:text-gray-300'
                }`}
              >
                <FolderKanban size={14} />
                Kanban
              </button>
              <button
                onClick={() => setView('list')}
                className={`flex items-center gap-2 px-6 py-2 rounded-xl text-xs font-bold transition-all ${
                  view === 'list' ? 'bg-white/10 text-white' : 'text-gray-500 hover:text-gray-300'
                }`}
              >
                <List size={14} />
                Danh sách
              </button>
              <button
                onClick={() => setView('finance')}
                className={`flex items-center gap-2 px-6 py-2 rounded-xl text-xs font-bold transition-all ${
                  view === 'finance' ? 'bg-white/10 text-white' : 'text-gray-500 hover:text-gray-300'
                }`}
              >
                <DollarSign size={14} />
                Tài chính
              </button>
            </div>
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-xs text-gray-400 hover:text-white transition-all">
                <Filter size={14} /> Lọc
              </button>
            </div>
          </div>

          {/* Board / List Area */}
          <div className="flex-1 min-h-0">
            {isLoading ? (
              <div className="h-full flex items-center justify-center">
                <div className="w-10 h-10 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin" />
              </div>
            ) : view === 'kanban' ? (
              <KanbanBoard 
                initialProjects={projects} 
                onStatusChange={handleStatusChange}
                onProjectClick={(id: string) => router.push(`/admin/projects/${id}`)}
                onAddProject={() => setIsModalOpen(true)}
              />
            ) : view === 'finance' ? (
              <div className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-white/5 border border-white/10 rounded-3xl p-6 space-y-2">
                    <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">Tổng doanh thu dự kiến</p>
                    <p className="text-3xl font-black text-white">
                      {projects.reduce((acc: number, p: any) => acc + p.agreedPrice, 0).toLocaleString()}đ
                    </p>
                  </div>
                  <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-3xl p-6 space-y-2">
                    <p className="text-xs text-emerald-500/60 font-bold uppercase tracking-widest">Đã thu (Cọc & Thanh toán)</p>
                    <p className="text-3xl font-black text-emerald-400">
                      {projects.reduce((acc: number, p: any) => {
                        let total = acc;
                        if (p.depositPaid) total += p.agreedPrice * 0.5; // Assuming 50% deposit
                        if (p.finalPaymentPaid) total += p.agreedPrice * 0.5;
                        return total;
                      }, 0).toLocaleString()}đ
                    </p>
                  </div>
                  <div className="bg-blue-500/10 border border-blue-500/20 rounded-3xl p-6 space-y-2">
                    <p className="text-xs text-blue-500/60 font-bold uppercase tracking-widest">Công nợ hiện tại</p>
                    <p className="text-3xl font-black text-blue-400">
                      {projects.reduce((acc: number, p: any) => {
                        let outstanding = p.agreedPrice;
                        if (p.depositPaid) outstanding -= p.agreedPrice * 0.5;
                        if (p.finalPaymentPaid) outstanding -= p.agreedPrice * 0.5;
                        return acc + outstanding;
                      }, 0).toLocaleString()}đ
                    </p>
                  </div>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="border-b border-white/10 bg-white/[0.02]">
                        <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Dự án / Khách hàng</th>
                        <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider text-right">Tổng giá trị</th>
                        <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider text-center">Đặt cọc</th>
                        <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider text-center">Tất toán</th>
                        <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider text-right">Còn lại</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {projects.map((p: any) => (
                        <tr key={p._id} className="hover:bg-white/[0.02] transition-colors group">
                          <td className="px-6 py-4">
                            <p className="text-sm font-bold text-white">{p.name}</p>
                            <p className="text-xs text-gray-500">{p.clientName}</p>
                          </td>
                          <td className="px-6 py-4 text-right font-medium text-sm">
                            {p.agreedPrice.toLocaleString()}đ
                          </td>
                          <td className="px-6 py-4 text-center">
                            <span className={`text-[10px] px-2 py-0.5 rounded-full border ${
                              p.depositPaid ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' : 'bg-red-500/10 border-red-500/20 text-red-400'
                            }`}>
                              {p.depositPaid ? 'X' : 'O'}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-center">
                            <span className={`text-[10px] px-2 py-0.5 rounded-full border ${
                              p.finalPaymentPaid ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' : 'bg-red-500/10 border-red-500/20 text-red-400'
                            }`}>
                              {p.finalPaymentPaid ? 'X' : 'O'}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right font-bold text-sm text-blue-400">
                            {((p.depositPaid ? 0 : p.agreedPrice * 0.5) + (p.finalPaymentPaid ? 0 : p.agreedPrice * 0.5)).toLocaleString()}đ
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-white/10 bg-white/[0.02]">
                      <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Tên dự án</th>
                      <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Khách hàng</th>
                      <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Trạng thái</th>
                      <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Deadline</th>
                      <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider text-right">Hành động</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {projects.map((p: any) => (
                      <tr 
                        key={p._id} 
                        className="hover:bg-white/[0.02] transition-colors group cursor-pointer"
                        onClick={() => router.push(`/admin/projects/${p._id}`)}
                      >
                        <td className="px-6 py-4">
                          <p className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors">{p.name}</p>
                          <p className="text-[10px] text-gray-500 uppercase tracking-widest">{p.type.replace('_', ' ')}</p>
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-sm text-gray-300">{p.clientName}</p>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`text-[10px] px-2 py-0.5 rounded-full border border-white/10 capitalize ${
                            p.status === 'delivered' ? 'text-emerald-400 bg-emerald-400/10' :
                            p.status === 'in_progress' ? 'text-blue-400 bg-blue-400/10' :
                            'text-gray-400 bg-white/5'
                          }`}>
                            {p.status.replace('_', ' ')}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-500">
                          {new Date(p.deadline).toLocaleDateString('vi-VN')}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button className="text-xs text-blue-400 hover:text-white transition-colors">Chi tiết</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </main>

      <AddProjectModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSuccess={fetchProjects} 
      />
    </div>
  );
}
