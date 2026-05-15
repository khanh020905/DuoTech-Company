import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, CheckCircle2, AlertCircle, ChevronRight, MessageSquare, Paperclip, X } from 'lucide-react';

interface TicketHistoryProps {
  tickets: any[];
}

export default function TicketHistory({ tickets }: TicketHistoryProps) {
  const [selectedTicket, setSelectedTicket] = useState<any | null>(null);

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'resolved': return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20';
      case 'in_progress': return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20';
      default: return 'text-blue-400 bg-blue-400/10 border-blue-400/20';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'resolved': return 'Đã xử lý';
      case 'in_progress': return 'Đang xử lý';
      case 'open': return 'Chờ tiếp nhận';
      default: return status;
    }
  };

  return (
    <div className="space-y-4">
      {tickets.length === 0 ? (
        <div className="bg-white/5 border border-white/10 rounded-3xl p-10 text-center text-gray-500 italic text-sm">
          Bạn chưa có yêu cầu hỗ trợ nào
        </div>
      ) : (
        tickets.map((ticket) => (
          <motion.div
            key={ticket._id}
            whileHover={{ scale: 1.01 }}
            onClick={() => setSelectedTicket(ticket)}
            className="bg-white/5 border border-white/10 rounded-2xl p-5 flex items-center justify-between group cursor-pointer hover:bg-white/[0.08] transition-all"
          >
            <div className="flex items-center gap-4">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${getStatusStyle(ticket.status)}`}>
                <MessageSquare size={18} />
              </div>
              <div>
                <h4 className="font-bold text-sm text-white group-hover:text-emerald-400 transition-colors">{ticket.title}</h4>
                <div className="flex items-center gap-3 mt-1">
                  <span className={`text-[10px] px-2 py-0.5 rounded-full border font-bold uppercase tracking-wider ${getStatusStyle(ticket.status)}`}>
                    {getStatusLabel(ticket.status)}
                  </span>
                  <span className="text-[10px] text-gray-500">{new Date(ticket.createdAt).toLocaleDateString('vi-VN')}</span>
                </div>
              </div>
            </div>
            <ChevronRight className="text-gray-600 group-hover:text-white" size={18} />
          </motion.div>
        ))
      )}

      {/* Ticket Detail Modal */}
      <AnimatePresence>
        {selectedTicket && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedTicket(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-xl bg-[#0a0a0a] border border-white/10 rounded-[32px] overflow-hidden shadow-2xl"
            >
              <div className="p-6 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${getStatusStyle(selectedTicket.status)}`}>
                    <MessageSquare size={18} />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-sm">{selectedTicket.title}</h3>
                    <p className="text-[10px] text-gray-500 uppercase tracking-widest">{getStatusLabel(selectedTicket.status)}</p>
                  </div>
                </div>
                <button onClick={() => setSelectedTicket(null)} className="p-2 hover:bg-white/5 rounded-xl text-gray-400 hover:text-white transition-all">
                  <X size={20} />
                </button>
              </div>

              <div className="p-8 space-y-6 max-h-[70vh] overflow-y-auto scrollbar-hide">
                <div className="space-y-2">
                  <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Chi tiết yêu cầu</h4>
                  <div className="p-4 bg-white/5 border border-white/10 rounded-2xl text-gray-300 text-sm leading-relaxed">
                    {selectedTicket.description}
                  </div>
                </div>

                {selectedTicket.adminNotes && (
                  <div className="space-y-2">
                    <h4 className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest flex items-center gap-2">
                      <CheckCircle2 size={12} /> Phản hồi từ kỹ thuật
                    </h4>
                    <div className="p-4 bg-emerald-500/5 border border-emerald-500/20 rounded-2xl text-emerald-100 text-sm leading-relaxed border-l-4 border-l-emerald-500">
                      {selectedTicket.adminNotes}
                    </div>
                  </div>
                )}

                {selectedTicket.attachments?.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2">
                      <Paperclip size={12} /> Tệp đính kèm / Bằng chứng
                    </h4>
                    <div className="grid grid-cols-2 gap-3">
                      {selectedTicket.attachments.map((file: string, idx: number) => (
                        <div key={idx} className="aspect-video bg-white/5 border border-white/10 rounded-xl overflow-hidden">
                          {file.startsWith('data:image') ? (
                            <img src={file} className="w-full h-full object-cover" alt="Attachment" />
                          ) : (
                            <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-gray-500 italic text-[10px]">
                              <Paperclip size={20} />
                              {file}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              
              <div className="p-6 bg-white/[0.02] border-t border-white/5">
                <button
                  onClick={() => setSelectedTicket(null)}
                  className="w-full py-3 bg-white/5 hover:bg-white/10 text-white text-sm font-bold rounded-xl transition-all"
                >
                  Đóng
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
