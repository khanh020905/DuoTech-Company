"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronRight, Zap, Award, Users } from "lucide-react";

export default function HeroMain() {
    return (
        <section className="relative h-screen w-full bg-[#0B0B0F] text-white overflow-hidden flex flex-col items-center justify-center">
            {/* Background Decorations */}
            <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-blue-600/10 blur-[150px] rounded-full"></div>
                <div className="absolute top-[20%] right-[10%] w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                <div className="absolute bottom-[30%] left-[15%] w-3 h-3 bg-purple-500 rounded-full animate-bounce-slow"></div>

                {/* Grid Pattern */}
                <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:60px_60px]"></div>
            </div>

            {/* Content Top */}
            <div className="relative z-10 container mx-auto px-6 text-center max-w-5xl">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="mb-8"
                >
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-7xl md:text-9xl font-black tracking-tighter mb-6 select-none"
                    >
                        DUO <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-white to-blue-400">TECH</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-gray-400 max-w-2xl mx-auto text-lg md:text-xl mb-12 leading-relaxed font-bold tracking-wide"
                    >
                        KIẾN TẠO GIẢI PHÁP CÔNG NGHỆ ĐỘT PHÁ. <br className="hidden md:block" />
                        PHÁT TRIỂN WEB, AI & TỰ ĐỘNG HÓA CHUYÊN NGHIỆP.
                    </motion.p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-6"
                >
                    <a href="#contact" className="px-10 py-4 bg-[#DFFF1A] text-black font-black rounded-full hover:scale-105 transition-all text-base flex items-center gap-2 shadow-[0_0_40px_rgba(223,255,26,0.3)] group">
                        Bắt đầu ngay <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </a>
                    <a href="#portfolio" className="px-10 py-4 bg-white/5 border border-white/10 text-white font-black rounded-full hover:bg-white/10 transition-all text-base flex items-center gap-2 backdrop-blur-sm">
                        Xem dự án <ChevronRight className="w-5 h-5" />
                    </a>
                </motion.div>

                {/* Minimalist Stats at bottom of Hero */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8, duration: 1 }}
                    className="mt-20 flex flex-wrap justify-center gap-12 text-blue-400/50"
                >
                    <div className="flex items-center gap-2">
                        <Zap className="w-4 h-4" />
                        <span className="text-xs font-black uppercase tracking-widest italic">Fast Delivery</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Award className="w-4 h-4" />
                        <span className="text-xs font-black uppercase tracking-widest italic">Premium Quality</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Users className="w-4 h-4" />
                        <span className="text-xs font-black uppercase tracking-widest italic">24/7 Support</span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
