"use client";

import { Facebook, Mail, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-[#010609] pt-24 md:pt-32 pb-8 overflow-hidden flex flex-col items-center border-t border-white/5">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 w-full flex flex-col items-center relative z-10">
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
          <p className="text-[0.6rem] md:text-[0.65rem] font-bold tracking-[0.2em] text-muted-light mb-8 md:mb-12 uppercase">
            TRUSTED BY GLOBAL INDUSTRY LEADERS
          </p>
          <div className="flex flex-wrap justify-center items-center gap-x-10 md:gap-x-16 gap-y-8 opacity-50 grayscale font-sans">
            <span className="text-lg md:text-xl font-medium tracking-widest">
              GOV.UK
            </span>
            <span className="text-lg md:text-xl font-medium tracking-wide">
              DELOITTE
            </span>
            <span className="text-lg md:text-xl font-medium tracking-widest">
              PWC
            </span>
            <span className="text-lg md:text-xl font-medium tracking-wide">
              GOLDMAN
            </span>
            <span className="text-lg md:text-xl font-medium tracking-wide">
              MERCY
            </span>
          </div>
        </div>
      </div>

      {/* Massive Background Text */}
      <div className="w-full relative flex items-center justify-center overflow-hidden pointer-events-none mt-10 md:mt-16 mb-4 px-4 h-[12vw] sm:h-[15vw]">
        <h1
          className="absolute top-0 text-[35vw] sm:text-[25vw] lg:text-[22vw] font-serif font-black leading-[0.7] tracking-tighter select-none"
          style={{
            background:
              "linear-gradient(to bottom, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0) 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          duotech
        </h1>
      </div>

      {/* Bottom Links & Copyright */}
      <div className="max-w-[1400px] w-full mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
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
