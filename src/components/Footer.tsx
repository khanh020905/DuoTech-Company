"use client";

import { useRef } from "react";
import { Facebook, Mail, MessageCircle, Github, Rocket } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import GridScan from "./GridScan";

export default function Footer() {
  const containerRef = useRef<HTMLElement>(null);

  // Track scroll progress of the footer
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"],
  });

  // Animations mapped to scroll progress
  const yContent = useTransform(scrollYProgress, [0, 1], [150, 0]);
  const opacityContent = useTransform(scrollYProgress, [0, 0.5, 1], [0, 0, 1]);

  const yText = useTransform(scrollYProgress, [0, 1], [100, 0]);
  const scaleText = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const opacityText = useTransform(scrollYProgress, [0.5, 1], [0, 1]);

  const glowScale = useTransform(scrollYProgress, [0, 1], [0.5, 1.2]);
  const glowOpacity = useTransform(scrollYProgress, [0, 1], [0, 0.4]);

  return (
    <footer
      ref={containerRef}
      className="relative bg-[#010609] pt-24 md:pt-32 pb-8 overflow-hidden flex flex-col items-center border-t border-white/5"
    >
      {/* GridScan Background Animation */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-100">
        <GridScan
          sensitivity={0.55}
          lineThickness={1}
          linesColor="#312d4d"
          scanColor="#796be1"
          scanOpacity={0.5}
          gridScale={0.1}
          lineStyle="solid"
          lineJitter={0.1}
          scanDirection="pingpong"
          noiseIntensity={0.01}
          scanGlow={0.6}
          scanSoftness={2}
          scanDuration={2}
          scanDelay={2}
          scanOnClick={false}
          mouseTargetRef={containerRef}
        />
      </div>

      {/* Animated Glowing Orb */}
      <motion.div
        style={{ scale: glowScale, opacity: glowOpacity }}
        className="absolute bottom-[-20%] left-1/2 -translate-x-1/2 w-[800px] h-[500px] rounded-[100%] bg-primary blur-[160px] pointer-events-none z-[1] mix-blend-screen"
      />

      <motion.div
        style={{ y: yContent, opacity: opacityContent }}
        className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 w-full flex flex-col items-center relative z-10"
      >
        {/* Top CTA area */}
        <div className="text-center max-w-3xl mx-auto mb-20 md:mb-32">
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-serif italic text-white mb-6 md:mb-8 tracking-tight">
            Định chuẩn mới cho giải pháp số.
          </h2>
          <p className="text-muted text-sm md:text-base lg:text-lg mb-10 md:mb-12 max-w-2xl mx-auto leading-relaxed">
            DuoTech là hệ điều hành dành cho doanh nghiệp và những nhà kiến tạo
            tương lai. Nhanh chóng, bảo mật, và tinh giản để tối đa hóa hiệu
            suất vận hành.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#contact"
              className="px-8 py-3.5 md:px-10 md:py-4 bg-primary text-background font-bold text-sm md:text-base rounded-2xl md:rounded-3xl hover:bg-primary-light transition-all shadow-[0_0_20px_rgba(0,0,0,0)] hover:shadow-primary/30"
            >
              Book a free demo
            </a>
            <a
              href="#pricing"
              className="px-8 py-3.5 md:px-10 md:py-4 bg-white/5 text-white font-medium text-sm md:text-base rounded-2xl md:rounded-3xl hover:bg-white/10 transition-colors border border-white/10"
            >
              View pricing
            </a>
          </div>
        </div>

        {/* Trusted By */}
        <div className="w-full flex flex-col items-center mb-10 md:mb-16">
          <p className="text-[0.6rem] md:text-[0.65rem] font-bold tracking-[0.2em] text-muted-light mb-8 md:mb-12 uppercase text-center">
            POWERED BY TRUSTED TECHNOLOGIES
          </p>
          <div className="flex flex-wrap justify-center items-center gap-x-10 md:gap-x-16 gap-y-8 opacity-70 font-sans">
            <span className="flex items-center gap-2.5 text-base md:text-lg font-bold tracking-wide transition-transform hover:scale-110 cursor-default">
              <svg
                width="28"
                height="28"
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M5 26 C 9 12, 11 6, 16 6 C 21 6, 23 12, 27 26"
                  stroke="url(#agGrad)"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <defs>
                  <linearGradient id="agGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#3b82f6" />
                    <stop offset="25%" stopColor="#10b981" />
                    <stop offset="50%" stopColor="#ef4444" />
                    <stop offset="75%" stopColor="#f59e0b" />
                    <stop offset="100%" stopColor="#3b82f6" />
                  </linearGradient>
                </defs>
              </svg>
              Antigravity
            </span>
            <span className="flex items-center gap-2.5 text-base md:text-lg font-bold tracking-wide transition-transform hover:scale-110 cursor-default">
              <Github className="w-6 h-6" />
              GitHub
            </span>
            <span className="flex items-center gap-2.5 text-base md:text-lg font-bold tracking-wide transition-transform hover:scale-110 cursor-default">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg"
                alt="Java"
                className="w-6 h-6 grayscale brightness-200"
              />
              Java
            </span>
            <span className="flex items-center gap-2.5 text-base md:text-lg font-bold tracking-wide transition-transform hover:scale-110 cursor-default">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg"
                alt="React"
                className="w-6 h-6 grayscale brightness-200"
              />
              ReactJS
            </span>
            <span className="flex items-center gap-2.5 text-base md:text-lg font-bold tracking-wide transition-transform hover:scale-110 cursor-default">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg"
                alt="Docker"
                className="w-6 h-6 grayscale brightness-200"
              />
              Docker
            </span>
          </div>
        </div>
      </motion.div>

      {/* Massive Background Text */}
      <motion.div
        style={{ y: yText, scale: scaleText, opacity: opacityText }}
        className="w-full relative flex items-center justify-center overflow-hidden pointer-events-none mt-10 md:mt-16 -mb-6 sm:-mb-10 z-10"
      >
        <h1
          className="text-[30vw] sm:text-[25vw] lg:text-[22vw] font-serif font-black leading-none tracking-tighter select-none whitespace-nowrap"
          style={{
            background:
              "linear-gradient(to bottom, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0) 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          duotech
        </h1>
      </motion.div>

      {/* Bottom Links & Copyright */}
      <div className="max-w-[1400px] w-full mx-auto px-5 sm:px-8 lg:px-12 relative z-20">
        <div className="w-full h-[1px] bg-white/10 mb-6 md:mb-8" />

        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-2 text-[0.6rem] md:text-[0.65rem] font-bold tracking-wider text-muted-light uppercase text-center lg:text-left">
            <span>© 2026 DUOTECH SYSTEMS.</span>
            <span>ALL RIGHTS RESERVED.</span>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-5 md:gap-8">
            <a
              href="#services"
              className="text-[0.6rem] md:text-[0.65rem] font-bold tracking-wider text-white hover:text-primary transition-colors uppercase"
            >
              PLATFORM
            </a>
            <a
              href="#why-us"
              className="text-[0.6rem] md:text-[0.65rem] font-bold tracking-wider text-white hover:text-primary transition-colors uppercase"
            >
              LEGAL
            </a>
            <a
              href="#portfolio"
              className="text-[0.6rem] md:text-[0.65rem] font-bold tracking-wider text-white hover:text-primary transition-colors uppercase"
            >
              PRIVACY
            </a>
            <a
              href="#contact"
              className="text-[0.6rem] md:text-[0.65rem] font-bold tracking-wider text-white hover:text-primary transition-colors uppercase"
            >
              CONTACT
            </a>
          </div>

          <div className="flex items-center gap-6">
            <a
              href="https://zalo.me/0335111783"
              className="flex items-center gap-2 text-[0.6rem] md:text-[0.65rem] font-bold tracking-wider text-white hover:text-primary transition-colors uppercase"
            >
              <MessageCircle className="w-3 h-3 md:w-3.5 md:h-3.5" />
              ZALO
            </a>
            <a
              href="https://facebook.com/duotechcompany"
              className="flex items-center gap-2 text-[0.6rem] md:text-[0.65rem] font-bold tracking-wider text-white hover:text-primary transition-colors uppercase"
            >
              <Facebook className="w-3 h-3 md:w-3.5 md:h-3.5" />
              FACEBOOK
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
