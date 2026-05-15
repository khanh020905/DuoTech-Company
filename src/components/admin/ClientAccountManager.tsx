"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Plus, MoreVertical, Globe, Shield, Edit3, Trash2, Key } from 'lucide-react';

export default function ClientAccountManager() {
  const [searchTerm, setSearchTerm] = useState('');

  // Dummy data for now
  const clients = [
    { id: '1', domain: 'myshop.vn', company: 'My Awesome Shop', plan: 'premium', expiry: '2027-05-15', status: 'active' },
    { id: '2', domain: 'spa-luxury.com', company: 'Luxury Spa', plan: 'standard', expiry: '2026-12-01', status: 'active' },
    { id: '3', domain: 'tech-blog.io', company: 'Tech Insights', plan: 'basic', expiry: '2026-06-20', status: 'expired' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
          <input
            type="text"
            placeholder="Tìm kiếm domain hoặc công ty..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-12 pr-4 text-sm text-white focus:outline-none focus:border-blue-500/50 transition-all"
          />
        </div>
        <button className="bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold py-3 px-6 rounded-2xl flex items-center gap-2 transition-all shadow-lg shadow-blue-600/20">
          <Plus size={18} />
          Thêm tài khoản mới
        </button>
      </div>

      <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-white/10 bg-white/[0.02]">
              <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Khách hàng</th>
              <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Gói / Hạn dùng</th>
              <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Trạng thái</th>
              <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider text-right">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {clients.map((client) => (
              <tr key={client.id} className="hover:bg-white/[0.02] transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center border border-blue-500/20">
                      <Globe className="text-blue-400" size={18} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white">{client.company}</p>
                      <p className="text-xs text-gray-500">{client.domain}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 text-xs text-white">
                      <Shield size={12} className="text-blue-400" />
                      <span className="capitalize font-medium">{client.plan}</span>
                    </div>
                    <p className="text-[10px] text-gray-500">Hết hạn: {client.expiry}</p>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`text-[10px] px-2 py-0.5 rounded-full border ${
                    client.status === 'active' 
                      ? 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20' 
                      : 'text-red-400 bg-red-400/10 border-red-400/20'
                  }`}>
                    {client.status === 'active' ? 'Active' : 'Expired'}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button title="Đổi mật khẩu" className="p-2 hover:bg-white/10 rounded-lg text-gray-400 hover:text-blue-400 transition-colors">
                      <Key size={16} />
                    </button>
                    <button title="Chỉnh sửa" className="p-2 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-colors">
                      <Edit3 size={16} />
                    </button>
                    <button title="Xóa" className="p-2 hover:bg-white/10 rounded-lg text-gray-400 hover:text-red-400 transition-colors">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
