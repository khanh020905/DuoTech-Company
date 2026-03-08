"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Brain, Workflow, KeyRound, Code2, ArrowUpRight } from "lucide-react";
import ScrollElement from "@/components/ui/scroll-animation";

const services = [
  {
    icon: Brain,
    num: "01",
    title: "AI Solutions",
    subtitle: "Giải pháp AI thông minh",
    description:
      "Xây dựng AI Agents đa ngôn ngữ, Chatbot thông minh, Computer Vision, NLP, Machine Learning tùy chỉnh cho doanh nghiệp.",
    features: [
      "AI Agents & Chatbot",
      "Computer Vision",
      "NLP & Xử lý ngôn ngữ",
      "Machine Learning",
    ],
    glowFrom: "from-violet-500",
    glowTo: "to-cyan-400",
    iconGlow: "group-hover:shadow-violet-500/30",
    borderGlow: "hover:border-violet-400/40",
    delay: 0,
  },
  {
    icon: Workflow,
    num: "02",
    title: "N8N Automation",
    subtitle: "Tự động hóa quy trình",
    description:
      "Tự động hóa workflow phức tạp với N8N, tích hợp hơn 500+ ứng dụng, tiết kiệm đến 70% thời gian vận hành.",
    features: [
      "500+ App tích hợp",
      "Workflow phức tạp",
      "Tiết kiệm 70% thời gian",
      "Giám sát realtime",
    ],
    glowFrom: "from-cyan-500",
    glowTo: "to-emerald-400",
    iconGlow: "group-hover:shadow-cyan-500/30",
    borderGlow: "hover:border-cyan-400/40",
    delay: 0.1,
  },
  {
    icon: KeyRound,
    num: "03",
    title: "Tài Khoản Số Premium",
    subtitle: "Premium Digital Accounts",
    description:
      "Cung cấp tài khoản premium ổn định: OpenAI, Claude, Midjourney, Cloud VPS, API keys… giá tốt, bảo mật cao.",
    features: [
      "OpenAI & Claude API",
      "Cloud VPS & Hosting",
      "API Keys premium",
      "Support kỹ thuật 24/7",
    ],
    glowFrom: "from-pink-500",
    glowTo: "to-amber-400",
    iconGlow: "group-hover:shadow-pink-500/30",
    borderGlow: "hover:border-pink-400/40",
    delay: 0.2,
  },
  {
    icon: Code2,
    num: "04",
    title: "Custom Development",
    subtitle: "Phát triển Web/App tùy chỉnh",
    description:
      "Phát triển website, ứng dụng di động tích hợp AI theo yêu cầu, tối ưu hiệu suất và trải nghiệm người dùng.",
    features: ["Next.js & React", "Mobile App", "UI/UX Design", "Tích hợp AI"],
    glowFrom: "from-amber-500",
    glowTo: "to-rose-400",
    iconGlow: "group-hover:shadow-amber-500/30",
    borderGlow: "hover:border-amber-400/40",
    delay: 0.3,
  },
];

function ServiceCard({ service }: { service: (typeof services)[0] }) {
  return (
    <ScrollElement
      direction="up"
      viewport={{ amount: 0.1, once: true }}
      delay={service.delay}
    >
      <motion.div
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.4, type: "spring", stiffness: 100 }}
        className={`group relative rounded-3xl bg-white/[0.06] border border-white/[0.08] ${service.borderGlow} p-4 sm:p-5 overflow-hidden transition-colors duration-500 hover:bg-white/[0.1] h-full`}
        style={{ transform: "translateZ(0)" }}
      >
        {/* Card inner glow on hover */}
        <div
          className={`absolute -top-20 -right-20 w-48 h-48 rounded-full bg-gradient-to-br ${service.glowFrom} ${service.glowTo} opacity-0 group-hover:opacity-[0.08] blur-[60px] transition-opacity duration-700 pointer-events-none`}
        />
        <div className="absolute -bottom-16 -left-16 w-40 h-40 rounded-full bg-white/[0.02] blur-[40px] group-hover:bg-white/[0.04] transition-colors duration-700 pointer-events-none" />
        <div className="absolute top-7 right-7 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity duration-500 pointer-events-none">
          <service.icon className="w-24 h-24" />
        </div>

        <div className="relative z-10">
          {/* Top: Num + Icon + Arrow */}
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-3">
              <div
                className={`w-10 h-10 rounded-2xl bg-gradient-to-br ${service.glowFrom} ${service.glowTo} p-[1px] ${service.iconGlow} transition-shadow duration-500`}
              >
                <div className="w-full h-full rounded-2xl bg-black/60 flex items-center justify-center">
                  <service.icon className="w-5 h-5 text-white" />
                </div>
              </div>
              <div>
                <h3
                  className="text-base font-bold text-white mb-0.5"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {service.title}
                </h3>
                <p className="text-[0.65rem] text-white/50">
                  {service.subtitle}
                </p>
              </div>
            </div>
            <div className="w-10 h-10 rounded-full bg-white/[0.04] border border-white/[0.08] flex items-center justify-center group-hover:bg-white/[0.1] transition-colors duration-300">
              <span
                className="text-[0.6rem] font-bold text-white/30 tracking-widest"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {service.num}
              </span>
              <ArrowUpRight className="w-4 h-4 text-white/20 group-hover:text-white/70 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all duration-300" />
            </div>
          </div>

          {/* Description */}
          <p className="text-white/55 text-[0.8rem] leading-snug mb-3 max-w-[90%]">
            {service.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5">
            {service.features.map((f) => (
              <span
                key={f}
                className="px-3 py-1.5 text-[0.6rem] font-bold tracking-wider uppercase rounded-full bg-white/[0.06] text-white/50 border border-white/[0.06] group-hover:bg-white/[0.1] group-hover:text-white/70 group-hover:border-white/[0.12] transition-all duration-300"
              >
                {f}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </ScrollElement>
  );
}

export default function Services() {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: "-80px" });

  return (
    <section
      id="services"
      className="relative py-4 lg:py-6 overflow-hidden min-h-full flex flex-col justify-center"
      ref={sectionRef}
      style={{ transform: "translateZ(0)" }}
    >
      {/* === VIBRANT GRADIENT BACKGROUND === */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Main gradient */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, #4c1d95 0%, #0e7490 25%, #6d28d9 50%, #be185d 75%, #1e3a8a 100%)",
            backgroundSize: "300% 300%",
            animation: "services-gradient-shift 18s ease infinite",
          }}
        />
        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Floating orbs — static position, no parallax */}
      <div className="absolute top-[15%] -left-32 w-[500px] h-[500px] bg-violet-500/15 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[10%] -right-40 w-[450px] h-[450px] bg-cyan-500/12 rounded-full blur-[80px] pointer-events-none" />

      {/* Dot grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-10"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.15) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Content */}
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 40 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-3 mb-6"
        >
          <div>
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.08] border border-white/[0.1] text-[0.65rem] font-bold tracking-[0.15em] text-white/70 uppercase mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              DỊCH VỤ CỦA CHÚNG TÔI
            </span>
            <h2
              className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-extrabold"
              style={{ fontFamily: "var(--font-display)" }}
            >
              <span className="text-white">Giải pháp </span>
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(135deg, #67e8f9, #a78bfa, #f472b6)",
                }}
              >
                toàn diện
              </span>
              <br className="hidden sm:block" />
              <span className="text-white"> cho doanh nghiệp</span>
            </h2>
          </div>
          <p className="text-white/50 text-xs sm:text-sm max-w-sm leading-relaxed hidden sm:block">
            Từ AI thông minh đến Automation mạnh mẽ — chúng tôi cung cấp mọi thứ
            bạn cần để số hóa.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
          {services.map((s) => (
            <ServiceCard key={s.num} service={s} />
          ))}
        </div>
      </div>

      {/* Inline keyframes for gradient animation */}
      <style jsx>{`
        @keyframes services-gradient-shift {
          0%,
          100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }
      `}</style>
    </section>
  );
}
