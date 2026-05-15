"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, FolderKanban, MessageSquare, ShoppingBag, LogOut, RefreshCw, ChevronDown, ChevronUp, Phone, Mail, Calendar, DollarSign, Clock, User } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface Lead {
  _id: string;
  name: string;
  phone: string;
  email: string;
  budgetRange: string;
  deadline: string;
  websiteType: string;
  requirements: string;
  agreedPrice: string;
  chatTranscript: { role: string; content: string }[];
  status: string;
  createdAt: string;
  updatedAt: string;
}

const STATUS_COLORS: Record<string, string> = {
  new: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  contacted: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  in_progress: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  closed: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
};

const STATUS_LABELS: Record<string, string> = {
  new: 'Mới',
  contacted: 'Đã liên hệ',
  in_progress: 'Đang xử lý',
  closed: 'Đã chốt',
};

export default function AdminLeadsPage() {
  const router = useRouter();
  const [leads, setLeads] = useState<Lead[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [expandedLead, setExpandedLead] = useState<string | null>(null);

  const fetchLeads = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/leads', {
        headers: { 'Authorization': 'Basic ' + btoa('admin:duotech') },
      });
      if (!res.ok) throw new Error('Failed to fetch');
      setLeads(await res.json());
    } catch (err) {
      console.error('Failed to fetch leads:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => { fetchLeads(); }, [fetchLeads]);

  const updateStatus = async (leadId: string, newStatus: string) => {
    try {
      await fetch(`/api/leads/${leadId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', 'Authorization': 'Basic ' + btoa('admin:duotech') },
        body: JSON.stringify({ status: newStatus }),
      });
      setLeads((prev) => prev.map((l) => (l._id === leadId ? { ...l, status: newStatus } : l)));
    } catch (err) {
      console.error('Failed to update status:', err);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/admin/login');
  };

  const formatDate = (dateStr: string) => new Date(dateStr).toLocaleDateString('vi-VN', {
    day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit',
  });

  const navItems = [
    { icon: ShieldCheck, label: 'Bảo hành', path: '/admin/warranty' },
    { icon: FolderKanban, label: 'Dự án', path: '/admin/projects' },
    { icon: MessageSquare, label: 'Leads / Chat', path: '/admin/leads', active: true },
    { icon: ShoppingBag, label: 'Cửa hàng', path: '/admin/store' },
  ];

  return (
    <div className="min-h-screen bg-[#030303] text-white flex">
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
              className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-medium transition-all ${item.active ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'text-gray-500 hover:text-white hover:bg-white/5'}`}>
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

      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-20 border-b border-white/10 px-10 flex items-center justify-between bg-black/20 backdrop-blur-sm sticky top-0 z-10 shrink-0">
          <div>
            <h1 className="text-xl font-bold">Leads & Chat</h1>
            <p className="text-xs text-gray-500">Khách hàng tiềm năng từ chatbot</p>
          </div>
          <button onClick={fetchLeads} disabled={isLoading}
            className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-xl text-sm text-gray-400 hover:text-white transition-all">
            <RefreshCw size={14} className={isLoading ? 'animate-spin' : ''} /> Làm mới
          </button>
        </header>

        <div className="p-10 space-y-4">
          {/* Stats */}
          <div className="grid grid-cols-4 gap-4 mb-6">
            {[
              { label: 'Tổng leads', value: leads.length, color: 'text-white' },
              { label: 'Mới', value: leads.filter(l => l.status === 'new').length, color: 'text-blue-400' },
              { label: 'Đang xử lý', value: leads.filter(l => l.status === 'in_progress').length, color: 'text-purple-400' },
              { label: 'Đã chốt', value: leads.filter(l => l.status === 'closed').length, color: 'text-emerald-400' },
            ].map((stat) => (
              <div key={stat.label} className="bg-white/5 border border-white/10 rounded-2xl p-5">
                <p className="text-xs text-gray-500">{stat.label}</p>
                <p className={`text-3xl font-black mt-1 ${stat.color}`}>{stat.value}</p>
              </div>
            ))}
          </div>

          {isLoading && leads.length === 0 && (
            <div className="text-center py-20">
              <div className="w-10 h-10 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin mx-auto mb-4" />
              <p className="text-sm text-gray-500">Đang tải...</p>
            </div>
          )}

          {leads.length === 0 && !isLoading && (
            <div className="text-center py-20 text-gray-500">
              <MessageSquare size={40} className="mx-auto mb-4 opacity-30" />
              <p className="text-sm">Chưa có leads nào</p>
            </div>
          )}

          {leads.map((lead) => (
            <motion.div key={lead._id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
              <div className="p-5 flex items-center justify-between cursor-pointer hover:bg-white/[0.03] transition-colors"
                onClick={() => setExpandedLead(expandedLead === lead._id ? null : lead._id)}>
                <div className="flex items-center gap-4 flex-1 min-w-0">
                  <div className="w-10 h-10 bg-blue-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <User size={18} className="text-blue-400" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-bold text-sm truncate">{lead.name}</h3>
                    <div className="flex items-center gap-3 text-xs text-gray-500 mt-0.5">
                      <span className="flex items-center gap-1"><Phone size={10} /> {lead.phone}</span>
                      <span className="flex items-center gap-1"><Mail size={10} /> {lead.email}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0">
                  <span className={`text-[10px] px-3 py-1 rounded-full border ${STATUS_COLORS[lead.status]}`}>
                    {STATUS_LABELS[lead.status]}
                  </span>
                  <span className="text-[10px] text-gray-500 flex items-center gap-1">
                    <Clock size={10} /> {formatDate(lead.createdAt)}
                  </span>
                  {expandedLead === lead._id ? <ChevronUp size={16} className="text-gray-500" /> : <ChevronDown size={16} className="text-gray-500" />}
                </div>
              </div>

              <AnimatePresence>
                {expandedLead === lead._id && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                    className="border-t border-white/10 overflow-hidden">
                    <div className="p-5 space-y-4">
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        <div>
                          <p className="text-[10px] text-gray-500 mb-1 flex items-center gap-1"><DollarSign size={10} /> Ngân sách</p>
                          <p className="text-sm font-medium">{lead.budgetRange || '—'}</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-gray-500 mb-1 flex items-center gap-1"><Calendar size={10} /> Deadline</p>
                          <p className="text-sm font-medium">{lead.deadline || 'Không có'}</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-gray-500 mb-1">Báo giá AI</p>
                          <p className="text-sm font-medium text-emerald-400">{lead.agreedPrice || '—'}</p>
                        </div>
                      </div>
                      {(lead.websiteType || lead.requirements) && (
                        <div className="bg-blue-500/5 border border-blue-500/10 rounded-xl p-4 space-y-2">
                          <p className="text-[10px] text-blue-400 font-bold">AI Tổng hợp</p>
                          {lead.websiteType && <p className="text-sm"><span className="text-gray-500">Loại website:</span> {lead.websiteType}</p>}
                          {lead.requirements && <p className="text-sm"><span className="text-gray-500">Yêu cầu:</span> {lead.requirements}</p>}
                        </div>
                      )}
                      {lead.chatTranscript && lead.chatTranscript.length > 0 && (
                        <div>
                          <p className="text-[10px] text-gray-500 mb-2 font-bold">Lịch sử chat ({lead.chatTranscript.length} tin nhắn)</p>
                          <div className="bg-black/30 rounded-xl p-4 max-h-64 overflow-y-auto space-y-2">
                            {lead.chatTranscript.map((msg, i) => (
                              <div key={i} className={`text-xs ${msg.role === 'user' ? 'text-blue-300' : 'text-gray-400'}`}>
                                <span className="font-bold">{msg.role === 'user' ? 'Khách:' : 'AI:'}</span>{' '}
                                {msg.content.replace(/\[SHOW_FORM\]/g, '').substring(0, 200)}{msg.content.length > 200 ? '...' : ''}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                      <div className="flex items-center gap-2 pt-2 flex-wrap">
                        <p className="text-[10px] text-gray-500 mr-2">Trạng thái:</p>
                        {Object.entries(STATUS_LABELS).map(([key, label]) => (
                          <button key={key} onClick={() => updateStatus(lead._id, key)}
                            className={`text-[10px] px-3 py-1.5 rounded-full border transition-colors ${lead.status === key ? STATUS_COLORS[key] : 'border-white/10 text-gray-500 hover:border-white/20'}`}>
                            {label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
}
