"use client";

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';

const PROJECTS = [
  {
    id: "01",
    title: "THE IELTS DICTIONARY",
    client: "TID Education",
    description: "Nền tảng luyện thi IELTS toàn diện với hệ thống học liệu thông minh, Dashboard theo dõi tiến độ và giao diện tương tác hiện đại. Giúp học viên tối ưu hóa lộ trình học tập.",
    images: [
      "/ielts-website/Screenshot 2026-05-02 224312.png",
      "/ielts-website/Screenshot 2026-05-02 224257.png",
      "/ielts-website/Screenshot 2026-05-02 224321.png"
    ],
    color: "#FFFFFF",
    link: "#"
  },
  {
    id: "02",
    title: "LUXURY HOTEL BOOKING",
    client: "Ez Group",
    description: "Hệ thống đặt phòng khách sạn cao cấp với giao diện sang trọng, tích hợp bản đồ, thanh toán trực tuyến và quản lý phòng thời gian thực.",
    images: [
      "/hotel-website/Screenshot 2026-05-02 224538.png",
      "/hotel-website/Screenshot 2026-05-02 224552.png",
      "/hotel-website/Screenshot 2026-05-02 224618.png"
    ],
    color: "#F8F9FA",
    link: "#"
  },
  {
    id: "03",
    title: "MUSIC EVENT BOOKING",
    client: "Duo Tech",
    description: "Nền tảng đặt vé sự kiện âm nhạc và giải trí. Tích hợp sơ đồ chỗ ngồi tương tác, hệ thống QR code check-in và quản lý nghệ sĩ chuyên nghiệp.",
    images: [
      "/music-booking/Screenshot 2026-05-02 224653.png",
      "/music-booking/Screenshot 2026-05-02 224700.png",
      "/music-booking/Screenshot 2026-05-02 224721.png"
    ],
    color: "#F1F3F5",
    link: "#"
  }
];

export default function StackedProjects() {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end end'],
  });

  return (
    <section ref={container} className="relative bg-white pt-12 pb-10">
      <div className="max-w-[1200px] mx-auto px-6 -mb-18">
        <h2 className="text-4xl md:text-6xl font-black text-gray-900 mb-4 tracking-tighter">
          DỰ ÁN TIÊU BIỂU
        </h2>
        <p className="text-gray-500 text-lg max-w-2xl font-medium">
          Những sản phẩm công nghệ đột phá chúng tôi đã kiến tạo cho đối tác.
        </p>
      </div>

      <div className="space-y-0">
        {PROJECTS.map((project, i) => {
          const targetScale = 1 - (PROJECTS.length - i) * 0.05;
          return (
            <Card
              key={project.id}
              i={i}
              {...project}
              progress={scrollYProgress}
              range={[i * 0.25, 1]}
              targetScale={targetScale}
            />
          );
        })}
      </div>
    </section>
  );
}

interface CardProps {
  i: number;
  id: string;
  title: string;
  client: string;
  description: string;
  images: string[];
  color: string;
  link: string;
  progress: MotionValue<number>;
  range: [number, number];
  targetScale: number;
}

function Card({
  i,
  id,
  title,
  client,
  description,
  images,
  color,
  link,
  progress,
  range,
  targetScale,
}: CardProps) {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start end', 'start start'],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [1.2, 1]);
  const scale = useTransform(progress, range, [1, targetScale]);

  return (
    <div
      ref={container}
      className="h-screen flex items-center justify-center sticky top-0 px-4 md:px-6"
    >
      <motion.div
        style={{
          backgroundColor: color,
          scale,
          top: `calc(5vh + ${i * 40}px)`,
        }}
        className="relative h-[85vh] md:h-[75vh] w-full max-w-[1200px] rounded-[30px] overflow-hidden border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.1)] flex flex-col origin-top"
      >
        {/* Card Header */}
        <div className="p-6 md:p-10 flex justify-between items-center relative overflow-hidden">
          <div className="flex items-center gap-6 md:gap-10 relative z-10">
            <span className="text-8xl md:text-[15rem] font-black text-gray-200 leading-none absolute -left-4 -top-8 md:-left-12 md:-top-16 select-none pointer-events-none">
              {id}
            </span>
            <div className="relative">
              <p className="text-blue-600 text-[10px] md:text-xs font-bold tracking-[0.3em] uppercase mb-1">
                CLIENT: {client}
              </p>
              <h3 className="text-xl md:text-4xl font-black text-gray-900 tracking-tighter uppercase">
                {title}
              </h3>
            </div>
          </div>
          <a
            href={link}
            className="hidden md:flex px-6 py-2 border border-gray-200 rounded-full text-xs font-bold text-gray-900 hover:bg-gray-900 hover:text-white transition-all items-center gap-2"
          >
            LIVE PROJECT
            <span className="text-lg">→</span>
          </a>
        </div>

        {/* Card Body - Grid Layout */}
        <div className="flex-1 p-6 md:p-10 pt-0 overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 h-full">
            
            {/* Left Column: Two Small Images */}
            <div className="md:col-span-4 flex flex-col gap-4 md:gap-6 h-full">
              <div className="flex-1 relative rounded-2xl overflow-hidden border border-gray-100 shadow-sm bg-gray-50">
                <Image 
                  fill 
                  sizes="(max-width: 768px) 100vw, 33vw"
                  src={images[0]} 
                  alt={`${title} detail 1`} 
                  className="object-cover"
                />
              </div>
              <div className="flex-1 relative rounded-2xl overflow-hidden border border-gray-100 shadow-sm bg-gray-50">
                <Image 
                  fill 
                  sizes="(max-width: 768px) 100vw, 33vw"
                  src={images[2]} 
                  alt={`${title} detail 2`} 
                  className="object-cover"
                />
              </div>
            </div>

            {/* Right Column: Large Hero Image */}
            <div className="md:col-span-8 relative rounded-3xl overflow-hidden border border-gray-100 shadow-md bg-gray-50 group">
              <motion.div
                className="relative w-full h-full"
                style={{ scale: imageScale }}
              >
                <Image 
                  fill 
                  sizes="(max-width: 768px) 100vw, 66vw"
                  src={images[1]} 
                  alt={`${title} hero`} 
                  className="object-cover"
                />
              </motion.div>
              {/* Mobile Overlay Text */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-6 md:hidden">
                <p className="text-white text-sm leading-relaxed opacity-90">
                  {description}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Desktop Description Overlay (Optional, but keeping clean) */}
        <div className="hidden md:block absolute bottom-12 left-12 max-w-sm pointer-events-none">
           {/* We can put description here or leave it out for a clean gallery look */}
        </div>
      </motion.div>
    </div>
  );
}
