"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Clock, AlertCircle, CheckCircle2, User, ChevronRight, Paperclip, X, Loader2 } from 'lucide-react';

export default function TicketQueue() {
  const [tickets, setTickets] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedTicket, setSelectedTicket] = useState<any | null>(null);
  const [isResolving, setIsResolving] = useState(false);
  const [adminNotes, setAdminNotes] = useState('');
  const [evidence, setEvidence] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const evidenceInputRef = React.useRef<HTMLInputElement>(null);

  const handleEvidenceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onloadend = () => setEvidence(reader.result as string);
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  const handleResolve = async () => {
    if (!adminNotes) {
      alert('Vui lòng nhập nội dung xử lý');
      return;
    }
    setIsSubmitting(true);
    try {
      const res = await fetch(`/api/tickets/${selectedTicket._id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: 'resolved',
          adminNotes: adminNotes,
          attachments: evidence ? [...(selectedTicket.attachments || []), evidence] : selectedTicket.attachments
        }),
      });

      if (res.ok) {
        setTickets(prev => prev.map(t => t._id === selectedTicket._id ? { ...t, status: 'resolved', adminNotes } : t));
        setSelectedTicket(null);
        setIsResolving(false);
        setAdminNotes('');
        setEvidence(null);
      }
    } catch (err) {
      console.error('Failed to resolve ticket:', err);
    } finally {
      setIsSubmitting(false);
    }
  };
  React.useEffect(() => {
    const fetchTickets = async () => {
      try {
        const res = await fetch('/api/tickets');
        if (res.ok) {
          const data = await res.json();
          setTickets(data);
        }
      } catch (err) {
        console.error('Failed to fetch tickets:', err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchTickets();
  }, []);

  const getSeverityStyle = (sev: string) => {
    switch (sev) {
      case 'critical': return 'text-red-500 bg-red-500/10 border-red-500/20';
      case 'high': return 'text-orange-400 bg-orange-400/10 border-orange-400/20';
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
      {isLoading ? (
        <div className="text-center py-10 text-gray-500 italic">Đang tải yêu cầu...</div>
      ) : tickets.length === 0 ? (
        <div className="text-center py-10 text-gray-500 italic">Không có yêu cầu nào cần xử lý</div>
      ) : tickets.map((ticket) => (
        <motion.div
          key={ticket._id}
          whileHover={{ x: 4 }}
          onClick={() => setSelectedTicket(ticket)}
          className="bg-white/5 border border-white/10 rounded-2xl p-5 flex items-center justify-between group cursor-pointer hover:bg-white/[0.08] transition-all"
        >
          <div className="flex items-center gap-5 flex-1">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center border ${getSeverityStyle(ticket.severity)}`}>
              <MessageSquare size={20} />
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-3">
                <span className="text-[10px] font-bold text-gray-500 tracking-widest">{ticket._id.substring(ticket._id.length - 6).toUpperCase()}</span>
                <span className={`text-[10px] px-2 py-0.5 rounded-full border flex items-center gap-1.5 ${getSeverityStyle(ticket.severity)}`}>
                  {ticket.severity === 'critical' ? 'Khẩn cấp' : ticket.severity === 'high' ? 'Cao' : ticket.severity === 'medium' ? 'Trung bình' : 'Thấp'}
                </span>
                {ticket.attachments?.length > 0 && (
                  <span className="flex items-center gap-1 text-[10px] text-purple-400 bg-purple-400/10 px-2 py-0.5 rounded-full border border-purple-400/20">
                    <Paperclip size={10} /> {ticket.attachments.length}
                  </span>
                )}
              </div>
              <h4 className="font-bold text-white group-hover:text-blue-400 transition-colors">{ticket.title}</h4>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1 text-xs text-gray-500">
                  <User size={12} /> {ticket.clientId?.companyName || 'Unknown Client'}
                </div>
                <div className="flex items-center gap-1 text-xs text-gray-500">
                  <Clock size={12} /> {new Date(ticket.createdAt).toLocaleDateString('vi-VN')}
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

      {/* Detail Modal */}
      {selectedTicket && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSelectedTicket(null)} />
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative w-full max-w-2xl bg-[#0a0a0a] border border-white/10 rounded-[32px] overflow-hidden shadow-2xl"
          >
            <div className="p-6 border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${getSeverityStyle(selectedTicket.severity)}`}>
                  <MessageSquare size={18} />
                </div>
                <div>
                  <h3 className="font-bold text-white">{selectedTicket.title}</h3>
                  <p className="text-[10px] text-gray-500 uppercase tracking-widest">{selectedTicket.clientId?.companyName}</p>
                </div>
              </div>
              <button onClick={() => setSelectedTicket(null)} className="p-2 hover:bg-white/5 rounded-xl text-gray-400 transition-all">
                <X size={20} />
              </button>
            </div>

            <div className="p-8 space-y-6">
              {!isResolving ? (
                <>
                  <div className="space-y-2">
                    <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Chi tiết vấn đề</h4>
                    <div className="p-4 bg-white/5 border border-white/10 rounded-2xl text-gray-300 text-sm leading-relaxed whitespace-pre-wrap">
                      {selectedTicket.description}
                    </div>
                  </div>

                  {selectedTicket.attachments?.length > 0 && (
                    <div className="space-y-3">
                      <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2">
                        <Paperclip size={12} /> Tệp đính kèm ({selectedTicket.attachments.length})
                      </h4>
                      <div className="grid grid-cols-2 gap-4">
                        {selectedTicket.attachments.map((file: string, idx: number) => (
                          <div key={idx} className="group relative aspect-video bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-purple-500/30 transition-all cursor-pointer">
                            {file.startsWith('data:image') ? (
                              <img 
                                src={file} 
                                alt="Attachment" 
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                                <Paperclip size={24} className="text-purple-400" />
                                <span className="text-[10px] text-gray-400 font-mono px-2 text-center truncate w-full">{file}</span>
                              </div>
                            )}
                            <div className="absolute inset-0 bg-purple-600/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex gap-4 pt-4">
                    <button 
                      onClick={() => setSelectedTicket(null)}
                      className="flex-1 py-4 bg-white/5 hover:bg-white/10 text-white text-sm font-bold rounded-2xl border border-white/5 transition-all"
                    >
                      Đóng
                    </button>
                    <button 
                      onClick={() => setIsResolving(true)}
                      className="flex-[2] py-4 bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold rounded-2xl shadow-lg shadow-blue-600/20 transition-all"
                    >
                      Xử lý yêu cầu
                    </button>
                  </div>
                </>
              ) : (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Nội dung xử lý</h4>
                    <textarea
                      value={adminNotes}
                      onChange={(e) => setAdminNotes(e.target.value)}
                      rows={4}
                      className="w-full bg-white/[0.03] border border-white/10 rounded-2xl py-4 px-4 text-white text-sm focus:outline-none focus:border-blue-500/50 transition-all resize-none"
                      placeholder="Mô tả kết quả xử lý..."
                    />
                  </div>

                  <div className="space-y-2">
                    <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Bằng chứng xử lý (Ảnh)</h4>
                    <input
                      type="file"
                      ref={evidenceInputRef}
                      onChange={handleEvidenceChange}
                      className="hidden"
                      accept="image/*"
                    />
                    <button
                      onClick={() => evidenceInputRef.current?.click()}
                      className="w-full aspect-video bg-white/5 border border-white/10 border-dashed rounded-2xl flex flex-col items-center justify-center gap-3 hover:bg-white/[0.08] transition-all group overflow-hidden"
                    >
                      {evidence ? (
                        <img src={evidence} className="w-full h-full object-cover" />
                      ) : (
                        <>
                          <div className="w-12 h-12 bg-blue-600/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                            <Paperclip size={24} className="text-blue-400" />
                          </div>
                          <span className="text-xs text-gray-500 font-medium">Tải lên ảnh bằng chứng</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex gap-4 pt-4">
                    <button 
                      onClick={() => setIsResolving(false)}
                      className="flex-1 py-4 bg-white/5 hover:bg-white/10 text-white text-sm font-bold rounded-2xl border border-white/5 transition-all"
                    >
                      Quay lại
                    </button>
                    <button 
                      onClick={handleResolve}
                      disabled={isSubmitting}
                      className="flex-[2] py-4 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white text-sm font-bold rounded-2xl shadow-lg shadow-emerald-600/20 transition-all flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? <Loader2 className="animate-spin" size={18} /> : 'Xác nhận hoàn tất'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
      
      <button className="w-full py-4 text-sm text-gray-500 hover:text-white transition-colors font-medium">
        Xem tất cả yêu cầu hỗ trợ
      </button>
    </div>
  );
}
