"use client";

import { motion } from "framer-motion";
import { ArrowRight, Star, Cpu, Bot, Zap, Sparkles } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export default function Hero() {
  const { locale } = useI18n();

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0f1115] pt-32 pb-60">
      {/* Immersive Background Decorations */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#f5c542]/5 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#f5c542]/5 rounded-full blur-[150px]"></div>
      </div>

      <div className="relative z-20 max-w-[1400px] w-full mx-auto px-6 text-center">
        {/* Modern Subtitle Badge */}
        <motion.div
           initial={{ opacity: 0, y: -20 }}
           animate={{ opacity: 1, y: 0 }}
           className="inline-flex items-center gap-2 text-[#f5c542] font-black text-[12px] md:text-[14px] tracking-[0.4em] uppercase mb-10"
        >
          <Sparkles className="w-4 h-4" />
          <span>{locale === "vi" ? "KIẾN TẠO TƯƠNG LAI CÙNG AI" : "MAKE YOUR LIFE EASILY"}</span>
        </motion.div>

        {/* Epic Main Heading - Wide Bold Style */}
        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 0.8, ease: "easeOut" }}
           className="mb-14"
        >
          <h1 className="text-5xl md:text-7xl lg:text-[7.5rem] font-black leading-[0.95] tracking-tighter text-white uppercase drop-shadow-[0_0_30px_rgba(255,255,255,0.1)]">
            {locale === "vi" ? (
              <>GIẢI PHÁP <br/> HIỆN ĐẠI <br/> <span className="text-[#f5c542]">CHO DOANH NGHIỆP</span></>
            ) : (
              <>THE MODERN <br className="hidden md:block" /> WAY <br className="hidden md:block" /> TO <span className="text-[#f5c542]">LIVE</span></>
            )}
          </h1>
        </motion.div>

        {/* Start Now CTA */}
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.4 }}
           className="mb-32 relative z-30"
        >
          <a href="#contact" className="bg-[#f5c542] text-black px-12 py-5 rounded-[22px] text-xl font-black tracking-tighter hover:scale-105 active:scale-95 transition-all shadow-[0_20px_60px_rgba(245,197,66,0.3)] inline-flex items-center gap-4">
            {locale === "vi" ? "Bắt đầu ngay" : "Start now"}
            <div className="bg-black/10 p-1.5 rounded-full">
              <ArrowRight className="w-5 h-5" />
            </div>
          </a>
        </motion.div>

        {/* Immersive Floating Elements Layer */}
        <div className="relative w-full max-w-6xl mx-auto h-[400px] md:h-[600px] mt-10">
          {/* Main Tilted Dashboard */}
          <motion.div
            initial={{ opacity: 0, y: 100, rotateX: 30, rotateZ: -10 }}
            animate={{ opacity: 1, y: 0, rotateX: 20, rotateZ: -5 }}
            transition={{ duration: 1.2, delay: 0.5 }}
            whileHover={{ rotateY: 10, y: -20 }}
            className="absolute left-1/2 -translate-x-1/2 top-0 w-[90%] md:w-[70%] z-20 shadow-[0_50px_100px_rgba(0,0,0,0.8)] rounded-3xl overflow-hidden border border-white/10"
          >
            <img src="/dashboard.png" alt="SaaS Dashboard" className="w-full h-auto" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0f1115] via-transparent to-transparent opacity-60"></div>
          </motion.div>

          {/* Floating QR Code */}
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute right-0 top-10 w-24 md:w-48 z-30 shadow-2xl rounded-2xl md:rounded-[36px] overflow-hidden rotate-[15deg] hidden sm:block border border-white/5"
          >
            <img src="/qr.png" alt="QR" className="w-full h-auto" />
          </motion.div>

          {/* Yellow Star Badge */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute left-0 bottom-20 w-32 md:w-56 z-30 opacity-70 pointer-events-none hidden sm:block text-[#f5c542]"
          >
            <Star className="w-full h-full fill-current" strokeWidth={0.5} />
          </motion.div>

          {/* Small Floating Action Card */}
          <motion.div
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute left-[10%] top-20 bg-[#1a1d23] border border-white/10 p-6 rounded-3xl z-30 shadow-2xl hidden md:flex items-center gap-4 rotate-[-12deg]"
          >
            <div className="w-12 h-12 bg-[#f5c542] rounded-2xl flex items-center justify-center text-black">
              <Zap className="w-7 h-7" />
            </div>
            <div className="text-left">
              <div className="text-white font-bold text-lg leading-none mb-1">High Performance AI</div>
              <div className="text-white/40 text-[10px] tracking-widest uppercase font-black font-sans">Enterprise Ready</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
