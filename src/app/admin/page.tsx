"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, LogOut, RefreshCw, ChevronDown, ChevronUp, Phone, Mail, Calendar, DollarSign, MessageSquare, Clock, User } from 'lucide-react';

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

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [leads, setLeads] = useState<Lead[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [expandedLead, setExpandedLead] = useState<string | null>(null);

  const fetchLeads = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/leads', {
        headers: {
          'Authorization': 'Basic ' + btoa('admin:duotech'),
        },
      });
      if (!res.ok) throw new Error('Failed to fetch');
      const data = await res.json();
      setLeads(data);
    } catch (err) {
      console.error('Failed to fetch leads:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      fetchLeads();
    }
  }, [isAuthenticated, fetchLeads]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'admin' && password === 'duotech') {
      setIsAuthenticated(true);
      setLoginError('');
    } else {
      setLoginError('Sai tên đăng nhập hoặc mật khẩu');
    }
  };

  const updateStatus = async (leadId: string, newStatus: string) => {
    try {
      await fetch(`/api/leads/${leadId}`, {
        method: 'PATCH',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': 'Basic ' + btoa('admin:duotech'),
        },
        body: JSON.stringify({ status: newStatus }),
      });
      setLeads((prev) =>
        prev.map((l) => (l._id === leadId ? { ...l, status: newStatus } : l))
      );
    } catch (err) {
      console.error('Failed to update status:', err);
    }
  };

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('vi-VN', {
      day: '2-digit', month: '2-digit', year: 'numeric',
      hour: '2-digit', minute: '2-digit',
    });
  };

  // Login Screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#0B0B0F] flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-sm"
        >
          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 space-y-6">
            <div className="text-center space-y-2">
              <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Lock size={28} className="text-blue-400" />
              </div>
              <h1 className="text-xl font-bold text-white">Duo Tech Admin</h1>
              <p className="text-xs text-gray-500">Đăng nhập để quản lý leads</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="text-xs text-gray-400 mb-1 block">Tên đăng nhập</label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-blue-500/50 transition-colors"
                  placeholder="admin"
                />
              </div>
              <div>
                <label className="text-xs text-gray-400 mb-1 block">Mật khẩu</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-blue-500/50 transition-colors"
                  placeholder="••••••••"
                />
              </div>

              {loginError && (
                <p className="text-xs text-red-400 text-center">{loginError}</p>
              )}

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-500 text-white font-medium py-3 rounded-xl transition-colors text-sm"
              >
                Đăng nhập
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    );
  }

  // Dashboard
  return (
    <div className="min-h-screen bg-[#0B0B0F] text-white">
      {/* Header */}
      <header className="border-b border-white/10 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-xs font-bold">DT</div>
          <div>
            <h1 className="font-bold text-lg">Duo Tech Admin</h1>
            <p className="text-[10px] text-gray-500">Quản lý leads khách hàng</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={fetchLeads}
            disabled={isLoading}
            className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2 rounded-xl text-sm transition-colors"
          >
            <RefreshCw size={14} className={isLoading ? 'animate-spin' : ''} />
            Làm mới
          </button>
          <button
            onClick={() => setIsAuthenticated(false)}
            className="flex items-center gap-2 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 px-4 py-2 rounded-xl text-sm text-red-400 transition-colors"
          >
            <LogOut size={14} />
            Đăng xuất
          </button>
        </div>
      </header>

      {/* Stats */}
      <div className="px-6 py-6 grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Tổng leads', value: leads.length, color: 'text-blue-400' },
          { label: 'Mới', value: leads.filter(l => l.status === 'new').length, color: 'text-blue-400' },
          { label: 'Đang xử lý', value: leads.filter(l => l.status === 'in_progress').length, color: 'text-purple-400' },
          { label: 'Đã chốt', value: leads.filter(l => l.status === 'closed').length, color: 'text-emerald-400' },
        ].map((stat) => (
          <div key={stat.label} className="bg-white/5 border border-white/10 rounded-2xl p-4">
            <p className="text-xs text-gray-500">{stat.label}</p>
            <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Leads List */}
      <div className="px-6 pb-6 space-y-3">
        {leads.length === 0 && !isLoading && (
          <div className="text-center py-20 text-gray-500">
            <MessageSquare size={40} className="mx-auto mb-4 opacity-30" />
            <p className="text-sm">Chưa có leads nào</p>
          </div>
        )}

        {isLoading && leads.length === 0 && (
          <div className="text-center py-20">
            <RefreshCw size={24} className="mx-auto mb-4 animate-spin text-blue-400" />
            <p className="text-sm text-gray-500">Đang tải...</p>
          </div>
        )}

        {leads.map((lead) => (
          <motion.div
            key={lead._id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden"
          >
            {/* Lead Header */}
            <div
              className="p-5 flex items-center justify-between cursor-pointer hover:bg-white/5 transition-colors"
              onClick={() => setExpandedLead(expandedLead === lead._id ? null : lead._id)}
            >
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

            {/* Expanded Details */}
            <AnimatePresence>
              {expandedLead === lead._id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="border-t border-white/10 overflow-hidden"
                >
                  <div className="p-5 space-y-4">
                    {/* Info Grid */}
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
                        <p className="text-[10px] text-gray-500 mb-1">Báo giá</p>
                        <p className="text-sm font-medium text-emerald-400">{lead.agreedPrice || '—'}</p>
                      </div>
                    </div>

                    {/* AI Summary */}
                    {(lead.websiteType || lead.requirements) && (
                      <div className="bg-blue-500/5 border border-blue-500/10 rounded-xl p-4 space-y-2">
                        <p className="text-[10px] text-blue-400 font-bold">🤖 AI Tổng hợp</p>
                        {lead.websiteType && (
                          <p className="text-sm"><span className="text-gray-500">Loại website:</span> {lead.websiteType}</p>
                        )}
                        {lead.requirements && (
                          <p className="text-sm"><span className="text-gray-500">Yêu cầu:</span> {lead.requirements}</p>
                        )}
                      </div>
                    )}

                    {/* Chat Transcript */}
                    {lead.chatTranscript && lead.chatTranscript.length > 0 && (
                      <div>
                        <p className="text-[10px] text-gray-500 mb-2 font-bold">💬 Lịch sử chat ({lead.chatTranscript.length} tin nhắn)</p>
                        <div className="bg-black/30 rounded-xl p-4 max-h-[300px] overflow-y-auto space-y-2">
                          {lead.chatTranscript.map((msg, i) => (
                            <div key={i} className={`text-xs ${msg.role === 'user' ? 'text-blue-300' : 'text-gray-400'}`}>
                              <span className="font-bold">{msg.role === 'user' ? 'Khách:' : 'AI:'}</span>{' '}
                              {msg.content.replace(/\[SHOW_FORM\]/g, '').substring(0, 200)}
                              {msg.content.length > 200 ? '...' : ''}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Status Update */}
                    <div className="flex items-center gap-2 pt-2">
                      <p className="text-[10px] text-gray-500 mr-2">Cập nhật trạng thái:</p>
                      {Object.entries(STATUS_LABELS).map(([key, label]) => (
                        <button
                          key={key}
                          onClick={() => updateStatus(lead._id, key)}
                          className={`text-[10px] px-3 py-1.5 rounded-full border transition-colors ${
                            lead.status === key
                              ? STATUS_COLORS[key]
                              : 'border-white/10 text-gray-500 hover:border-white/20'
                          }`}
                        >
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
    </div>
  );
}
