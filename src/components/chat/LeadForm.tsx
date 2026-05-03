"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Loader2, CheckCircle } from 'lucide-react';

interface LeadFormProps {
  chatTranscript: { role: string; content: string }[];
  onSubmitted: () => void;
}

const BUDGET_OPTIONS = [
  'Dưới 10 triệu',
  '10 - 20 triệu',
  '20 - 50 triệu',
  'Trên 50 triệu',
];

export default function LeadForm({ chatTranscript, onSubmitted }: LeadFormProps) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    budgetRange: '',
    deadline: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.email || !form.budgetRange) {
      setError('Vui lòng điền đầy đủ thông tin bắt buộc');
      return;
    }
    setError('');
    setIsSubmitting(true);

    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          chatTranscript,
        }),
      });

      if (!res.ok) throw new Error('Failed to submit');

      setIsSubmitted(true);
      onSubmitted();
    } catch (err) {
      setError('Đã có lỗi xảy ra, vui lòng thử lại');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-6 text-center space-y-3"
      >
        <CheckCircle size={40} className="text-emerald-400 mx-auto" />
        <p className="text-sm font-medium text-emerald-300">
          Bạn đã gửi thành công! ✅
        </p>
        <p className="text-xs text-gray-400">
          Bộ phận hỗ trợ của Duo Tech sẽ phản hồi trong thời gian sớm nhất!
        </p>
      </motion.div>
    );
  }

  return (
    <motion.form
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      onSubmit={handleSubmit}
      className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-4"
    >
      <h4 className="text-sm font-bold text-blue-400 mb-1">📋 Điền thông tin liên hệ</h4>

      {/* Name */}
      <div>
        <label className="text-xs text-gray-400 mb-1 block">Họ tên <span className="text-red-400">*</span></label>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Nguyễn Văn A"
          className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 px-4 text-sm focus:outline-none focus:border-blue-500/50 transition-colors"
        />
      </div>

      {/* Phone */}
      <div>
        <label className="text-xs text-gray-400 mb-1 block">Số điện thoại <span className="text-red-400">*</span></label>
        <input
          type="tel"
          name="phone"
          value={form.phone}
          onChange={handleChange}
          placeholder="0912 345 678"
          className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 px-4 text-sm focus:outline-none focus:border-blue-500/50 transition-colors"
        />
      </div>

      {/* Email */}
      <div>
        <label className="text-xs text-gray-400 mb-1 block">Email <span className="text-red-400">*</span></label>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="email@example.com"
          className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 px-4 text-sm focus:outline-none focus:border-blue-500/50 transition-colors"
        />
      </div>

      {/* Budget */}
      <div>
        <label className="text-xs text-gray-400 mb-1 block">Ngân sách dự kiến <span className="text-red-400">*</span></label>
        <select
          name="budgetRange"
          value={form.budgetRange}
          onChange={handleChange}
          className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 px-4 text-sm focus:outline-none focus:border-blue-500/50 transition-colors appearance-none"
        >
          <option value="" className="bg-[#0B0B0F]">Chọn ngân sách</option>
          {BUDGET_OPTIONS.map((opt) => (
            <option key={opt} value={opt} className="bg-[#0B0B0F]">{opt}</option>
          ))}
        </select>
      </div>

      {/* Deadline */}
      <div>
        <label className="text-xs text-gray-400 mb-1 block">Deadline <span className="text-gray-600">(không bắt buộc)</span></label>
        <input
          type="text"
          name="deadline"
          value={form.deadline}
          onChange={handleChange}
          placeholder="Ví dụ: 2 tuần, 1 tháng..."
          className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 px-4 text-sm focus:outline-none focus:border-blue-500/50 transition-colors"
        />
      </div>

      {error && <p className="text-xs text-red-400">{error}</p>}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-medium py-3 rounded-xl transition-colors flex items-center justify-center gap-2 text-sm"
      >
        {isSubmitting ? (
          <><Loader2 size={16} className="animate-spin" /> Đang gửi...</>
        ) : (
          <><Send size={16} /> Gửi thông tin</>
        )}
      </button>
    </motion.form>
  );
}
