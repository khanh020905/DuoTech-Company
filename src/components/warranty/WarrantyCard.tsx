"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Calendar, Clock, CheckCircle2, AlertCircle } from 'lucide-react';

interface WarrantyCardProps {
  data: {
    companyName: string;
    domain: string;
    plan: string;
    warrantyExpiry: string;
    status: string;
  };
}

export default function WarrantyCard({ data }: WarrantyCardProps) {
  const expiryDate = new Date(data.warrantyExpiry);
  const now = new Date();
  const totalDays = 365; // Assuming 1 year for the progress bar demo
  const diffTime = expiryDate.getTime() - now.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  const progress = Math.max(0, Math.min(100, (diffDays / totalDays) * 100));

  const getStatusColor = () => {
    if (data.status === 'active') return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20';
    if (data.status === 'expired') return 'text-red-400 bg-red-400/10 border-red-400/20';
    return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20';
  };

  return (
    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-xl relative overflow-hidden">
      <div className="absolute top-0 right-0 p-6">
        <span className={`text-[10px] uppercase tracking-widest font-bold px-3 py-1 rounded-full border ${getStatusColor()}`}>
          {data.status === 'active' ? 'Đang hoạt động' : 'Hết hạn'}
        </span>
      </div>

      <div className="flex items-start gap-6 mb-8">
        <div className="w-16 h-16 bg-blue-600/20 rounded-2xl flex items-center justify-center border border-blue-600/30">
          <Shield className="text-blue-400" size={32} />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white">{data.companyName}</h2>
          <p className="text-gray-400 flex items-center gap-1.5 text-sm mt-1">
            <Clock size={14} /> {data.domain}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <div className="space-y-2">
          <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Gói dịch vụ</p>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="text-blue-400" size={18} />
            <span className="text-lg font-bold text-white capitalize">{data.plan} Premium</span>
          </div>
        </div>
        <div className="space-y-2">
          <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Ngày hết hạn</p>
          <div className="flex items-center gap-2">
            <Calendar className="text-emerald-400" size={18} />
            <span className="text-lg font-bold text-white">
              {expiryDate.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' })}
            </span>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex justify-between items-end">
          <p className="text-sm text-gray-400">
            Thời gian bảo hành còn lại: <span className="text-white font-bold">{Math.max(0, diffDays)} ngày</span>
          </p>
          <p className="text-xs text-gray-500">{progress.toFixed(0)}%</p>
        </div>
        <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className={`h-full rounded-full ${progress < 20 ? 'bg-red-500' : progress < 50 ? 'bg-yellow-500' : 'bg-blue-500'}`}
          />
        </div>
      </div>

      {diffDays < 30 && data.status === 'active' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8 p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-2xl flex items-start gap-3"
        >
          <AlertCircle className="text-yellow-400 shrink-0" size={20} />
          <div className="space-y-1">
            <p className="text-sm font-bold text-yellow-400">Yêu cầu gia hạn</p>
            <p className="text-xs text-yellow-500/70">
              Thời gian bảo hành của bạn sắp hết hạn. Hãy liên hệ với DuoTech để duy trì dịch vụ tốt nhất.
            </p>
            <button className="mt-2 text-xs bg-yellow-500 hover:bg-yellow-400 text-black font-bold py-1.5 px-4 rounded-lg transition-colors">
              Gia hạn ngay
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
