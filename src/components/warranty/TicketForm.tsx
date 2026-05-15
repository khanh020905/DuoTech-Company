"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Paperclip, X, Loader2, MessageSquarePlus } from 'lucide-react';

export default function TicketForm() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [severity, setSeverity] = useState('medium');
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [attachment, setAttachment] = useState<File | null>(null);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setAttachment(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      let attachmentData = '';
      if (attachment) {
        // Convert to base64 for preview
        attachmentData = await new Promise((resolve) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result as string);
          reader.readAsDataURL(attachment);
        });
      }

      const res = await fetch('/api/tickets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          title, 
          description, 
          severity,
          attachments: attachmentData ? [attachmentData] : [] 
        }),
      });

      if (res.ok) {
        setSuccess(true);
        setTitle('');
        setDescription('');
        setAttachment(null);
      } else {
        const data = await res.json();
        alert(data.error || 'Có lỗi xảy ra khi gửi yêu cầu');
      }
    } catch (err) {
      console.error('Ticket submission error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  if (success) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-emerald-500/10 border border-emerald-500/20 rounded-3xl p-10 text-center space-y-4"
      >
        <div className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto">
          <MessageSquarePlus className="text-emerald-400" size={32} />
        </div>
        <h3 className="text-xl font-bold text-white">Gửi yêu cầu thành công!</h3>
        <p className="text-gray-400 text-sm max-w-xs mx-auto">
          Yêu cầu hỗ trợ của bạn đã được tiếp nhận. Đội ngũ kỹ thuật sẽ phản hồi trong vòng 24h.
        </p>
        <button
          onClick={() => setSuccess(false)}
          className="text-emerald-400 font-bold text-sm hover:underline"
        >
          Gửi thêm yêu cầu khác
        </button>
      </motion.div>
    );
  }

  return (
    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-xl">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 bg-purple-500/20 rounded-xl flex items-center justify-center">
          <Send className="text-purple-400" size={20} />
        </div>
        <h3 className="text-xl font-bold text-white">Gửi yêu cầu hỗ trợ</h3>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Tiêu đề</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full bg-white/[0.03] border border-white/10 rounded-2xl py-3 px-4 text-white focus:outline-none focus:border-purple-500/50 transition-all"
            placeholder="Mô tả ngắn gọn vấn đề..."
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Mức độ ưu tiên</label>
            <select
              value={severity}
              onChange={(e) => setSeverity(e.target.value)}
              className="w-full bg-white/[0.03] border border-white/10 rounded-2xl py-3 px-4 text-white focus:outline-none focus:border-purple-500/50 transition-all appearance-none cursor-pointer"
            >
              <option value="low" className="bg-[#121212]">Thấp</option>
              <option value="medium" className="bg-[#121212]">Trung bình</option>
              <option value="high" className="bg-[#121212]">Cao</option>
              <option value="critical" className="bg-[#121212]">Khẩn cấp</option>
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Tệp đính kèm</label>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              className="hidden"
              accept="image/*"
            />
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className={`flex-1 bg-white/[0.03] border border-white/10 border-dashed rounded-2xl py-3 px-4 text-sm flex items-center justify-center gap-2 hover:bg-white/[0.05] transition-all ${
                  attachment ? 'text-purple-400 border-purple-500/30' : 'text-gray-500'
                }`}
              >
                <Paperclip size={18} />
                <span className="truncate max-w-[150px]">
                  {attachment ? attachment.name : 'Chọn ảnh'}
                </span>
              </button>
              {attachment && (
                <button
                  type="button"
                  onClick={() => setAttachment(null)}
                  className="p-3 bg-red-400/10 border border-red-400/20 rounded-2xl text-red-400 hover:bg-red-400/20 transition-all"
                >
                  <X size={18} />
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Chi tiết vấn đề</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            className="w-full bg-white/[0.03] border border-white/10 rounded-2xl py-3 px-4 text-white focus:outline-none focus:border-purple-500/50 transition-all resize-none"
            placeholder="Hãy cho chúng tôi biết bạn đang gặp vấn đề gì..."
            required
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-purple-600 hover:bg-purple-500 disabled:bg-purple-600/50 text-white font-bold py-4 rounded-2xl transition-all shadow-lg shadow-purple-600/20 flex items-center justify-center gap-2 group"
        >
          {isLoading ? (
            <Loader2 className="animate-spin" size={20} />
          ) : (
            <>
              Gửi yêu cầu hỗ trợ
              <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </>
          )}
        </button>
      </form>
    </div>
  );
}
