"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Clock, AlertCircle, CheckCircle2, User, ChevronRight } from 'lucide-react';

export default function TicketQueue() {
  const tickets = [
    { id: 'T-1001', client: 'My Awesome Shop', title: 'Lỗi hiển thị banner trên mobile', severity: 'high', status: 'open', time: '10 phút trước' },
    { id: 'T-1002', client: 'Luxury Spa', title: 'Cập nhật nội dung trang bảng giá', severity: 'medium', status: 'in_progress', time: '2 giờ trước' },
    { id: 'T-1003', client: 'Tech Insights', title: 'Gia hạn gói bảo hành Premium', severity: 'low', status: 'resolved', time: '1 ngày trước' },
  ];

  const getSeverityStyle = (sev: string) => {
    switch (sev) {
      case 'high': return 'text-red-400 bg-red-400/10 border-red-400/20';
      case 'medium': return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20';
      default: return 'text-blue-400 bg-blue-400/10 border-blue-400/20';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'open': return <AlertCircle className="text-red-400" size={14} />;
      case 'in_progress': return <Clock className="text-yellow-400" size={14} />;
      case 'resolved': return <CheckCircle2 className="text-emerald-400" size={14} />;
      default: return null;
    }
  };

  return (
    <div className="space-y-4">
      {tickets.map((ticket) => (
        <motion.div
          key={ticket.id}
          whileHover={{ x: 4 }}
          className="bg-white/5 border border-white/10 rounded-2xl p-5 flex items-center justify-between group cursor-pointer hover:bg-white/[0.08] transition-all"
        >
          <div className="flex items-center gap-5 flex-1">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center border ${getSeverityStyle(ticket.severity)}`}>
              <MessageSquare size={20} />
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-3">
                <span className="text-[10px] font-bold text-gray-500 tracking-widest">{ticket.id}</span>
                <span className={`text-[10px] px-2 py-0.5 rounded-full border flex items-center gap-1.5 ${getSeverityStyle(ticket.severity)}`}>
                  {ticket.severity === 'high' ? 'Khẩn cấp' : ticket.severity === 'medium' ? 'Trung bình' : 'Thấp'}
                </span>
              </div>
              <h4 className="font-bold text-white group-hover:text-blue-400 transition-colors">{ticket.title}</h4>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1 text-xs text-gray-500">
                  <User size={12} /> {ticket.client}
                </div>
                <div className="flex items-center gap-1 text-xs text-gray-500">
                  <Clock size={12} /> {ticket.time}
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex flex-col items-end gap-1">
              <div className="flex items-center gap-1.5 text-xs font-medium text-gray-400 capitalize">
                {getStatusIcon(ticket.status)}
                {ticket.status.replace('_', ' ')}
              </div>
            </div>
            <ChevronRight className="text-gray-600 group-hover:text-white transition-colors" size={20} />
          </div>
        </motion.div>
      ))}
      
      <button className="w-full py-4 text-sm text-gray-500 hover:text-white transition-colors font-medium">
        Xem tất cả yêu cầu hỗ trợ
      </button>
    </div>
  );
}
