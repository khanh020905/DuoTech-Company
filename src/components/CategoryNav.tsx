"use client";
import React from "react";
import { Menu, Truck, ShieldCheck, Headphones, ChevronDown, Rocket, Layers, BarChart3, Settings } from "lucide-react";

export default function CategoryNav() {
  return (
    <div className="bg-[#1a1d23] overflow-hidden py-3 text-white border-b border-white/5 shadow-2xl z-50">
      <div className="max-w-[1240px] mx-auto px-6 flex justify-between items-center">
        {/* Category Trigger */}
        <button className="flex items-center gap-4 group relative h-10 px-6 bg-[#f5c542] text-black rounded-xl font-black uppercase text-[11px] tracking-[0.2em] transition-all hover:bg-white shadow-lg overflow-hidden shrink-0">
          <div className="absolute inset-0 bg-white/10 -translate-x-full group-hover:translate-x-full transition-transform duration-700 skew-x-12"></div>
          <Menu size={16} strokeWidth={3} />
          DANH MỤC GIẢI PHÁP
          <ChevronDown size={14} className="ml-2 group-hover:rotate-180 transition-transform opacity-60"/>
        </button>

        {/* Action Highlights - Service Trust */}
        <div className="flex items-center gap-12 text-[#f5c542] text-[10px] font-black uppercase tracking-[0.3em]">
           <div className="flex items-center gap-4 group cursor-pointer hover:bg-white/5 py-3 px-4 rounded-xl transition-all border border-transparent hover:border-white/10">
              <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-white group-hover:bg-[#f5c542] group-hover:text-black transition-all">
                 <Rocket size={16} />
              </div>
              <div className="flex flex-col">
                 <span className="text-white">Triển khai siêu tốc</span>
                 <span className="text-[8px] font-bold text-[#f5c542]/60 mt-0.5">Trong vòng 7 ngày</span>
              </div>
           </div>

           <div className="flex items-center gap-4 group cursor-pointer hover:bg-white/5 py-3 px-4 rounded-xl transition-all border border-transparent hover:border-white/10">
              <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-white group-hover:bg-[#f5c542] group-hover:text-black transition-all">
                 <ShieldCheck size={16} />
              </div>
              <div className="flex flex-col">
                 <span className="text-white">Bảo mật đa tầng</span>
                 <span className="text-[8px] font-bold text-[#f5c542]/60 mt-0.5">Tiêu chuẩn ISO 27001</span>
              </div>
           </div>

           <div className="flex items-center gap-4 group cursor-pointer hover:bg-white/5 py-3 px-4 rounded-xl transition-all border border-transparent hover:border-white/10">
              <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-white group-hover:bg-[#f5c542] group-hover:text-black transition-all">
                 <Settings size={16} />
              </div>
              <div className="flex flex-col">
                 <span className="text-white">Hỗ trợ kỹ thuật 24/7</span>
                 <span className="text-[8px] font-bold text-[#f5c542]/60 mt-0.5">Cam kết SLA 99.9%</span>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
