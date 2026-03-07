"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
  MotionValue,
} from "framer-motion";
import { Brain, Workflow, KeyRound, Code2, ArrowUpRight } from "lucide-react";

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
    features: [
      "Next.js & React",
      "Mobile App",
      "UI/UX Design",
      "Tích hợp AI",
    ],
    glowFrom: "from-amber-500",
    glowTo: "to-rose-400",
    iconGlow: "group-hover:shadow-amber-500/30",
    borderGlow: "hover:border-amber-400/40",
    delay: 0.3,
  },
];

function ServiceCard({
  service,
  yContent,
}: {
  service: (typeof services)[0];
  yContent: MotionValue<number>;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50, scale: 0.95 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{
        duration: 0.7,
        delay: service.delay,
        type: "spring",
        stiffness: 80,
      }}
      className={`group relative rounded-3xl bg-white/[0.06] backdrop-blur-xl border border-white/[0.08] ${service.borderGlow} p-7 sm:p-8 overflow-hidden transition-all duration-500 hover:scale-[1.03] hover:bg-white/[0.1] hover:shadow-2xl`}
      style={{ willChange: "transform" }}
    >
      {/* Card inner glow on hover */}
      <div
        className={`absolute -top-20 -right-20 w-48 h-48 rounded-full bg-gradient-to-br ${service.glowFrom} ${service.glowTo} opacity-0 group-hover:opacity-[0.08] blur-[60px] transition-opacity duration-700 pointer-events-none`}
      />
      <div className="absolute -bottom-16 -left-16 w-40 h-40 rounded-full bg-white/[0.02] blur-[40px] group-hover:bg-white/[0.04] transition-colors duration-700 pointer-events-none" />

      {/* Parallax content */}
      <motion.div style={{ y: yContent }} className="relative z-10">
        {/* Top: Num + Icon + Arrow */}
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            <div
              className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.glowFrom} ${service.glowTo} p-[1px] ${service.iconGlow} transition-shadow duration-500`}
            >
              <div className="w-full h-full rounded-2xl bg-black/60 backdrop-blur-sm flex items-center justify-center">
                <service.icon className="w-7 h-7 text-white" />
              </div>
            </div>
            <div>
              <h3
                className="text-lg font-bold text-white"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {service.title}
              </h3>
              <p className="text-[0.65rem] text-white/50 font-medium">
                {service.subtitle}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[0.6rem] font-extrabold text-white/20 tracking-widest">
              {service.num}
            </span>
            <ArrowUpRight className="w-4 h-4 text-white/20 group-hover:text-white/70 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all duration-300" />
          </div>
        </div>

        {/* Description */}
        <p className="text-white/55 text-sm leading-relaxed mb-6">
          {service.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {service.features.map((f) => (
            <span
              key={f}
              className="px-3 py-1.5 text-[0.6rem] font-bold tracking-wider uppercase rounded-full bg-white/[0.06] text-white/50 border border-white/[0.06] group-hover:bg-white/[0.1] group-hover:text-white/70 group-hover:border-white/[0.12] transition-all duration-300"
            >
              {f}
            </span>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Services() {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: "-80px" });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Parallax
  const yBg = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const yContent = useTransform(scrollYProgress, [0, 1], [15, -20]);
  const yOrb1 = useTransform(scrollYProgress, [0, 1], [40, -160]);
  const yOrb2 = useTransform(scrollYProgress, [0, 1], [20, -100]);

  return (
    <section
      id="services"
      className="relative py-28 sm:py-36 overflow-hidden"
      ref={sectionRef}
    >
      {/* === VIBRANT GRADIENT BACKGROUND === */}
      <motion.div
        style={{ y: yBg }}
        className="absolute inset-0 -top-20 -bottom-20 pointer-events-none"
      >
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
        {/* Noise texture */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")" }} />
      </motion.div>

      {/* Parallax floating orbs */}
      <motion.div
        style={{ y: yOrb1 }}
        className="absolute top-[15%] -left-32 w-[500px] h-[500px] bg-violet-500/15 rounded-full blur-[120px] pointer-events-none"
      />
      <motion.div
        style={{ y: yOrb2 }}
        className="absolute bottom-[10%] -right-40 w-[450px] h-[450px] bg-cyan-500/12 rounded-full blur-[100px] pointer-events-none"
      />
      <motion.div
        style={{ y: yOrb1 }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-pink-500/8 rounded-full blur-[140px] pointer-events-none"
      />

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
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16"
        >
          <div>
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.08] border border-white/[0.1] text-[0.65rem] font-bold tracking-[0.15em] text-white/70 uppercase mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              DỊCH VỤ CỦA CHÚNG TÔI
            </span>
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold"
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
          <p className="text-white/50 text-sm max-w-md leading-relaxed">
            Từ AI thông minh đến Automation mạnh mẽ — chúng tôi cung cấp mọi
            thứ bạn cần để số hóa, tối ưu hóa và dẫn đầu kinh doanh.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {services.map((s) => (
            <ServiceCard key={s.num} service={s} yContent={yContent} />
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
