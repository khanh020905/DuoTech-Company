'use client'

import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, ShieldCheck, ShoppingBag, X } from 'lucide-react';
import { useRouter } from 'next/navigation';
import SunMascotSVG from './SunMascotSVG';

interface FooterSunMascotProps {
  onChatOpen?: () => void;
}

const OPTIONS = [
  {
    icon: MessageCircle,
    label: 'Tư vấn thiết kế website',
    sub: 'Chat trực tiếp với AI tư vấn',
    color: 'bg-blue-50 text-blue-600 border-blue-100',
    action: 'chat',
  },
  {
    icon: ShieldCheck,
    label: 'Kiểm tra bảo hành',
    sub: 'Đăng nhập cổng bảo hành của bạn',
    color: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    action: 'warranty',
  },
  {
    icon: ShoppingBag,
    label: 'Mua landing page',
    sub: 'Xem kho giao diện có sẵn',
    color: 'bg-purple-50 text-purple-600 border-purple-100',
    action: 'store',
  },
];

export default function FooterSunMascot({ onChatOpen }: FooterSunMascotProps) {
  const [mounted, setMounted] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => { setMounted(true); }, []);

  const handleOption = (action: string) => {
    setShowMenu(false);
    if (action === 'chat') onChatOpen?.();
    else if (action === 'warranty') router.push('/client/login');
    else if (action === 'store') router.push('/store');
  };

  if (!mounted) return <div className="h-[300px] shrink-0 md:h-[400px] lg:h-[430px]" />;

  return (
    <div
      className="relative w-full h-[150px] sm:h-[250px] md:h-[350px] lg:h-[400px] flex items-end justify-center"
      ref={containerRef}
    >
      <motion.div
        style={{ originY: "100%" }}
        className="relative w-[300px] sm:w-[450px] md:w-[550px] lg:w-[600px] xl:w-[700px] aspect-square translate-y-[20%] cursor-pointer group"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Speech Bubble */}
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="absolute top-18 -right-[15%] -translate-x-1/2 -translate-y-[110%] w-[280px] bg-white text-gray-800 p-4 rounded-2xl shadow-xl text-sm leading-relaxed z-20 pointer-events-auto"
        >
          <div className="relative">
            xin chào! Tôi là trợ lí AI của Duo Tech Company nếu bạn muốn tư vấn hoặc báo giá thì{' '}
            <button
              onClick={(e) => { e.preventDefault(); setShowMenu(!showMenu); }}
              className="font-bold text-blue-600 hover:underline cursor-pointer"
            >
              click vào đây
            </button>{' '}
            nhé

            {/* Bubble Tail */}
            <div className="absolute -bottom-6 left-1/4 -translate-x-1/2 w-4 h-4 bg-white rotate-45 border-r border-b border-white shadow-[2px_2px_2px_rgba(0,0,0,0.05)]" />
          </div>

          {/* Options Menu */}
          <AnimatePresence>
            {showMenu && (
              <motion.div
                initial={{ opacity: 0, y: 6, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.97 }}
                transition={{ duration: 0.15 }}
                className="absolute top-full left-0 mt-3 w-full bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden z-30"
              >
                <div className="flex items-center justify-between px-4 pt-3 pb-2">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Bạn cần gì?</p>
                  <button onClick={() => setShowMenu(false)} className="p-1 rounded-lg hover:bg-gray-50 text-gray-400">
                    <X size={12} />
                  </button>
                </div>
                {OPTIONS.map((opt) => (
                  <button
                    key={opt.action}
                    onClick={() => handleOption(opt.action)}
                    className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors text-left"
                  >
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center border shrink-0 ${opt.color}`}>
                      <opt.icon size={16} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-800 leading-tight">{opt.label}</p>
                      <p className="text-[10px] text-gray-400 mt-0.5">{opt.sub}</p>
                    </div>
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        <SunMascotSVG isHovered={isHovered} />
      </motion.div>
    </div>
  );
}
