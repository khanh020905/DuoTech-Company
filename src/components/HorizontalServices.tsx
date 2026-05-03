"use client";

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const SERVICES = [
  {
    title: "ỨNG DỤNG WEB",
    subtitle: "Web Application",
    color: "#3b82f6",
    description: "Xây dựng hệ thống web phức tạp, tối ưu hiệu suất và trải nghiệm người dùng với Next.js & React. Tích hợp AI, Dashboard quản trị và hệ thống thanh toán hiện đại."
  },
  {
    title: "ỨNG DỤNG MOBILE",
    subtitle: "Mobile Application",
    color: "#10b981",
    description: "Phát triển ứng dụng di động đa nền tảng iOS & Android mượt mà với React Native & Flutter. Tối ưu trải nghiệm native và hiệu năng vượt trội."
  },
  {
    title: "AUTOMATION",
    subtitle: "Process Automation",
    color: "#8b5cf6",
    description: "Tự động hóa quy trình kinh doanh lặp đi lặp lại với N8N & AI. Tiết kiệm tối đa thời gian, nhân lực và chi phí vận hành cho doanh nghiệp."
  },
  {
    title: "THƯƠNG MẠI ĐIỆN TỬ",
    subtitle: "E-Commerce",
    color: "#f59e0b",
    description: "Giải pháp bán hàng trực tuyến toàn diện, từ landing page chuyển đổi cao đến sàn TMĐT đa kênh phức tạp với quản lý kho và vận chuyển tự động."
  },
  {
    title: "CÔNG NGHỆ 3D",
    subtitle: "3D & Animation",
    color: "#ec4899",
    description: "Tích hợp không gian 3D tương tác, WebGL & Animation mãn nhãn trực tiếp trên trình duyệt. Nâng tầm đẳng cấp và sự khác biệt cho thương hiệu Việt."
  }
];

export default function HorizontalServices(): JSX.Element {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", `-${(SERVICES.length - 1) * 100}vw`]);

  return (
    <div className="bg-[#0B0B0F] relative min-h-screen w-full">
      <div ref={containerRef} className="h-[500vh] relative">
        <div className="sticky top-0 h-screen overflow-hidden">
          <motion.ul style={{ x }} className="flex h-full w-max">
            {SERVICES.map((service, index) => (
              <li 
                key={index} 
                className="h-screen w-screen flex flex-col justify-center items-center relative px-6 md:px-20 overflow-hidden shrink-0"
              >
                {/* Background Glow */}
                <div 
                  className="absolute inset-0 opacity-10 pointer-events-none"
                  style={{ background: `radial-gradient(circle at center, ${service.color}80 0%, transparent 70%)` }}
                />

                {/* Vertical Large Index */}
                <div className="absolute left-10 md:left-20 top-1/2 -translate-y-1/2 flex flex-col items-center gap-4 opacity-20">
                   <div className="w-px h-24 bg-gradient-to-b from-transparent via-white to-transparent" />
                   <span className="text-4xl md:text-6xl font-black italic select-none text-white">0{index + 1}</span>
                   <div className="w-px h-24 bg-gradient-to-b from-transparent via-white to-transparent" />
                </div>

                <div className="relative z-10 flex flex-col items-center max-w-5xl w-full text-center">
                  <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="space-y-6 md:space-y-10"
                  >
                    <div className="space-y-4">
                      <motion.p 
                        className="text-xs md:text-base font-bold tracking-[0.5em] text-blue-400 uppercase"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                      >
                        {service.subtitle}
                      </motion.p>
                      
                      <div className="relative inline-block">
                        <motion.h2 
                          className="text-5xl md:text-[10vw] font-black text-white tracking-tighter leading-none whitespace-nowrap"
                          initial={{ scale: 0.9, opacity: 0 }}
                          whileInView={{ scale: 1, opacity: 1 }}
                          transition={{ duration: 0.6, delay: 0.3 }}
                        >
                          {service.title}
                        </motion.h2>
                        {/* Underline animation */}
                        <motion.div 
                          className="absolute -bottom-4 left-0 h-2 md:h-4 rounded-full opacity-50"
                          style={{ backgroundColor: service.color }}
                          initial={{ width: 0 }}
                          whileInView={{ width: "100%" }}
                          transition={{ duration: 1, delay: 0.5 }}
                        />
                      </div>
                    </div>

                    <motion.p 
                      className="text-lg md:text-3xl text-gray-400 font-medium leading-relaxed max-w-4xl mx-auto"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ delay: 0.6 }}
                    >
                      {service.description}
                    </motion.p>

                    <motion.div 
                      className="pt-10 flex justify-center items-center gap-6"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ delay: 0.8 }}
                    >
                      <button className="px-8 md:px-12 py-4 md:py-6 bg-white text-black font-black text-sm md:text-lg uppercase tracking-widest rounded-full hover:scale-110 transition-transform flex items-center gap-4 group">
                        Khám phá ngay
                        <span className="group-hover:translate-x-2 transition-transform">→</span>
                      </button>
                    </motion.div>
                  </motion.div>
                </div>

                {/* Progress Indicators */}
                <div className="absolute bottom-10 left-0 right-0 flex justify-center gap-4">
                  {SERVICES.map((_, i) => (
                    <div 
                      key={i} 
                      className={`h-1 rounded-full transition-all duration-500 ${i === index ? 'w-12 bg-white' : 'w-4 bg-white/10'}`}
                    />
                  ))}
                </div>
              </li>
            ))}
          </motion.ul>
        </div>
      </div>
    </div>
  );
}
