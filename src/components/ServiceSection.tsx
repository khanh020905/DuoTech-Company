"use client";
import React from "react";
import { ChevronRight, Zap, Target, Database, Bot, Infinity, Globe, ShieldCheck } from "lucide-react";

const services = [
  {
    title: "AI Chatbot Doanh Nghiệp (LLM)",
    icon: Bot,
    features: ["Tích hợp GPT-4o, Claude 3.5", "RAG Data (Knowledge Base)", "Phòng ban ảo cho doanh nghiệp"],
    tag: "Phổ biến",
    tagColor: "bg-red-600",
  },
  {
    title: "Hệ thống N8N Tự động hóa",
    icon: Infinity,
    features: ["Workflow liên ứng dụng", "Tiết kiệm 70% thời gian", "Tích hợp 500+ App"],
    tag: "Đề xuất",
    tagColor: "bg-blue-600",
  },
  {
    title: "Thiết kế Website Cao Cấp",
    icon: Globe,
    features: ["Next.js 15 & Framer Motion", "Tối ưu hóa SEO & UI/UX", "Bảo trì trọn đời"],
    tag: "Giải thưởng",
    tagColor: "bg-green-600",
  },
];

export default function ServiceSection() {
  return (
    <div className="py-20 bg-[#f4f6f8]">
      <div className="max-w-[1240px] mx-auto px-4">
        {/* Section Title Bar */}
        <div className="flex bg-white items-center h-14 mb-10 shadow-sm border border-[#e5e5e5]">
          <div className="bg-[#f5c542] px-10 h-full flex items-center text-black font-black uppercase text-sm tracking-widest relative">
            GIẢI PHÁP CÔNG NGHỆ CHIẾN LƯỢC
            <div className="absolute left-full top-0 border-y-[28px] border-y-transparent border-l-[20px] border-l-[#f5c542]"></div>
          </div>
          <div className="flex-1 flex justify-end items-center px-6 gap-8 text-[11px] font-black text-[#555] uppercase tracking-tighter">
            <a href="#" className="hover:text-[#f5c542] transition-colors">AI Research</a>
            <a href="#" className="hover:text-[#f5c542] transition-colors">Digital Transformation</a>
            <a href="#" className="hover:text-[#f5c542] transition-colors">System Architecture</a>
            <a href="#" className="hover:text-[#333] flex items-center gap-2 underline underline-offset-4">XEM TẤT CẢ GIẢI PHÁP</a>
          </div>
        </div>

        {/* Product Grid Layout */}
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Big Featured Card */}
          <div className="w-full lg:w-[32%] bg-white border border-[#e5e5e5] rounded-2xl overflow-hidden shadow-sm relative group flex flex-col">
            <div className="relative aspect-[4/5] overflow-hidden">
              <img 
                 src="/ai_special_offer_card.png" 
                 alt="AI Special Offer" 
                 className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
              <div className="absolute bottom-10 left-8 right-8 text-white">
                <span className="bg-[#f5c542] text-black text-[10px] font-black uppercase px-3 py-1 rounded mb-4 inline-block tracking-widest">
                  Ưu đãi 2026
                </span>
                <h3 className="text-3xl font-black mb-4 leading-none uppercase tracking-tighter">AI Automation <br/> Ecosystem</h3>
                <p className="text-white/70 text-sm mb-8 leading-relaxed font-medium">Xây dựng hệ sinh thái tự động hoàn chỉnh, giảm thiểu sai sót và tối đa lợi nhuận.</p>
                <button className="bg-white text-black font-black text-[12px] uppercase px-10 py-4 rounded-full transition-all tracking-widest hover:bg-[#f5c542]">
                  NHẬN TƯ VẤN LỘ TRÌNH
                </button>
              </div>
            </div>
          </div>

          {/* Grid of Professional Cards */}
          <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-6">
             {services.map((service, i) => (
               <div key={i} className="bg-white border border-[#e5e5e5] rounded-2xl flex flex-col p-8 shadow-sm hover:shadow-2xl hover:border-[#f5c542]/40 transition-all group relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1 bg-[#f5c542]/10 group-hover:bg-[#f5c542] transition-colors"></div>
                  
                  {/* Badge */}
                  <div className={`absolute top-6 right-6 ${service.tagColor} text-white font-black text-[9px] uppercase px-4 py-1.5 rounded-full z-10 tracking-widest shadow-lg`}>
                    {service.tag}
                  </div>
                  
                  {/* Icon Container */}
                  <div className="w-20 h-20 bg-[#f9fafb] rounded-[30px] flex items-center justify-center mb-8 border border-[#eee] group-hover:bg-[#f5c542] transition-all group-hover:rotate-6 group-hover:scale-110 shadow-inner">
                    <service.icon size={36} className="text-[#333] group-hover:text-black transition-colors" strokeWidth={1.5} />
                  </div>

                  <h3 className="text-xl font-black text-black group-hover:text-[#f5c542] transition-colors mb-6 leading-tight uppercase tracking-tighter">{service.title}</h3>
                  
                  {/* Features List */}
                  <div className="space-y-4 mb-10 flex-1">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-3 text-sm text-[#555] font-bold tracking-tight">
                        <div className="w-1.5 h-1.5 bg-[#f5c542] rounded-full"></div>
                        {feature}
                      </div>
                    ))}
                  </div>

                  {/* Action Button */}
                  <button className="w-full bg-[#1a1d23] text-white py-4 rounded-xl font-black text-[11px] uppercase tracking-[0.2em] group-hover:bg-[#f5c542] group-hover:text-black transition-all flex items-center justify-center gap-2 group/btn shadow-xl shadow-black/5">
                    LIÊN HỆ BÁO GIÁ
                    <ChevronRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                  </button>
               </div>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
}
