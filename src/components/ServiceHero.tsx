"use client";
import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function ServiceHero() {
  const canisters = [
    { src: "/can_final_1.png" },
    { src: "/can_final_2.png" },
    { src: "/can_final_1.png" },
    { src: "/can_final_2.png" },
    { src: "/can_final_1.png" },
    { src: "/can_final_2.png" },
  ];

  // Doubling the canisters to ensure seamless infinite scroll
  const displayCanisters = [...canisters, ...canisters, ...canisters, ...canisters];

  return (
    <div className="bg-[#121a16] min-h-[95vh] relative overflow-hidden flex flex-col pt-32 lg:pt-48">
      {/* Elegant Hero Typography */}
      <div className="max-w-[1240px] mx-auto px-6 text-center z-10 relative">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-white text-5xl lg:text-8xl font-serif italic mb-12 leading-[1.05] tracking-tight max-w-5xl mx-auto"
          style={{ fontFamily: "'Times New Roman', serif" }}
        >
          Discover the Strategic Harmony <br/> of AI & IT Elegance
        </motion.h2>
        
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 1.2, delay: 0.5 }}
        >
          <button className="border border-white/20 text-white/50 px-12 py-5 rounded-full text-base font-medium hover:bg-white hover:text-[#121a16] hover:border-white transition-all flex items-center justify-center gap-6 mx-auto group">
            Discover Solutions
            <div className="w-8 h-[1px] bg-white/20 group-hover:bg-[#121a16]/40 transition-colors"></div>
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      </div>

      {/* INFINITE HORIZONTAL SCROLL - Bottom Marquee */}
      <div className="flex-1 relative flex items-end justify-center mt-32 overflow-hidden select-none">
         <div className="flex relative whitespace-nowrap overflow-hidden py-20 translate-y-20">
            <motion.div 
               className="flex h-[500px] lg:h-[700px] shrink-0"
               animate={{ x: [0, -2400] }}
               transition={{ 
                 duration: 60, 
                 repeat: Infinity, 
                 ease: "linear" 
               }}
            >
               {displayCanisters.map((can, i) => (
                 <div key={i} className="h-full w-[350px] lg:w-[450px] flex items-end justify-center transform hover:scale-110 hover:-translate-y-10 transition-transform duration-700 cursor-pointer">
                    <img 
                      src={can.src} 
                      alt={`DUO TECH Canister ${i}`} 
                      className="h-full w-auto object-contain drop-shadow-[0_40px_80px_rgba(0,0,0,0.6)]"
                    />
                 </div>
               ))}
            </motion.div>
         </div>
      </div>
      
      {/* Decorative Overlays - Matching the Shistaka Look */}
      <div className="absolute inset-x-0 bottom-0 h-[400px] bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none"></div>
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-black/40 via-transparent to-transparent pointer-events-none"></div>
      
      {/* Texture Layer - subtle grain */}
      <div className="absolute inset-0 bg-white/5 opacity-[0.03] pointer-events-none z-0 mix-blend-overlay"></div>
    </div>
  );
}
