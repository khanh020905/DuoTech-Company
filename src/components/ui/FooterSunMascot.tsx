'use client'

import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import SunMascotSVG from './SunMascotSVG';

interface FooterSunMascotProps {
  onChatOpen?: () => void;
}

export default function FooterSunMascot({ onChatOpen }: FooterSunMascotProps) {
  const [mounted, setMounted] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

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
            xin chào! Tôi là trợ lí AI của Duo Tech Company nếu bạn muốn tư vấn hoặc báo giá thì <button onClick={(e) => { e.preventDefault(); onChatOpen?.(); }} className="font-bold text-blue-600 hover:underline cursor-pointer">click vào đây</button> nhé
            {/* Bubble Tail */}
            <div className="absolute -bottom-6 left-1/4 -translate-x-1/2 w-4 h-4 bg-white rotate-45 border-r border-b border-white shadow-[2px_2px_2px_rgba(0,0,0,0.05)]"></div>
          </div>
        </motion.div>

        {/* Reusable Sun Mascot SVG */}
        <SunMascotSVG isHovered={isHovered} />
      </motion.div>
    </div>
  );
}
