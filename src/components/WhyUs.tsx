"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
  MotionValue,
} from "framer-motion";
import {
  Zap,
  DollarSign,
  HeadphonesIcon,
  ShieldCheck,
  TrendingUp,
  Users,
  Clock,
  Award,
  Phone,
} from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Phát triển nhanh chóng",
    description:
      "Quy trình Agile linh hoạt, sprint review liên tục. MVP hoàn chỉnh chỉ trong 1 tuần, sẵn sàng test với khách hàng thực.",
    badge: "< 1 TUẦN CHO MVP",
    badgeColor: "bg-amber-500/12 text-amber-400 border-amber-500/20",
    iconColor: "text-amber-400",
    iconBg: "bg-amber-500/8",
    borderHover: "hover:border-amber-500/30",
    delay: 0,
  },
  {
    icon: DollarSign,
    title: "Chi phí tối ưu cao",
    description:
      "Không phí ẩn, báo giá minh bạch ngay từ đầu. Tiết kiệm 40-60% so với mặt bằng thị trường mà vẫn đảm bảo chất lượng.",
    badge: "40-60% TIẾT KIỆM",
    badgeColor: "bg-emerald-500/12 text-emerald-400 border-emerald-500/20",
    iconColor: "text-emerald-400",
    iconBg: "bg-emerald-500/8",
    borderHover: "hover:border-emerald-500/30",
    delay: 0.08,
  },
  {
    icon: HeadphonesIcon,
    title: "Hỗ trợ 24/7 Premium",
    description:
      "Team Việt Nam & quốc tế sẵn sàng nhiều múi giờ. Phản hồi nhanh qua Zalo, Telegram, Email — không bao giờ để bạn chờ lâu.",
    badge: "< 15 PHÚT PHẢN HỒI",
    badgeColor: "bg-sky-500/12 text-sky-400 border-sky-500/20",
    iconColor: "text-sky-400",
    iconBg: "bg-sky-500/8",
    borderHover: "hover:border-sky-500/30",
    delay: 0.16,
  },
  {
    icon: ShieldCheck,
    title: "Bảo mật tuyệt đối",
    description:
      "Code review nghiêm ngặt, testing tự động, CI/CD pipeline hoàn chỉnh. Uptime cam kết 99.99% với monitoring 24/7.",
    badge: "99.99% UPTIME",
    badgeColor: "bg-violet-500/12 text-violet-400 border-violet-500/20",
    iconColor: "text-violet-400",
    iconBg: "bg-violet-500/8",
    borderHover: "hover:border-violet-500/30",
    delay: 0.24,
  },
];

function ParallaxFeatureCard({
  feature,
  progressBg,
  progressContent,
}: {
  feature: (typeof features)[0];
  progressBg: MotionValue<number>;
  progressContent: MotionValue<number>;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.6,
        delay: feature.delay,
        type: "spring",
        stiffness: 80,
      }}
      className={`group relative rounded-2xl bg-surface/80 border border-border ${feature.borderHover} p-4 sm:p-5 overflow-hidden transition-all duration-400 hover:shadow-xl hover:shadow-primary/8 h-full`}
      style={{ willChange: "transform" }}
    >
      {/* Parallax background layer */}
      <motion.div
        style={{ y: progressBg }}
        className="absolute inset-0 pointer-events-none"
      >
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/[0.03] rounded-full blur-[60px] group-hover:bg-primary/[0.06] transition-colors duration-700" />
        <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-accent/[0.02] rounded-full blur-[50px] group-hover:bg-accent/[0.04] transition-colors duration-700" />
      </motion.div>

      {/* Parallax content layer */}
      <motion.div style={{ y: progressContent }} className="relative z-10">
        <div className="flex items-start justify-between mb-3">
          <div
            className={`w-8 h-8 rounded-xl ${feature.iconBg} border border-white/5 flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
          >
            <feature.icon className={`w-4 h-4 ${feature.iconColor}`} />
          </div>
          <span
            className={`px-3 py-1 text-[0.55rem] font-extrabold tracking-[0.12em] uppercase rounded-full border ${feature.badgeColor}`}
          >
            {feature.badge}
          </span>
        </div>

        <h3
          className="text-base font-bold mb-1.5 text-foreground group-hover:text-primary-light transition-colors"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {feature.title}
        </h3>
        <p className="text-muted text-[0.8rem] leading-snug">
          {feature.description}
        </p>
      </motion.div>
    </motion.div>
  );
}

export default function WhyUs() {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: "-80px" });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Parallax transforms — different speeds for depth
  const yFeatureBg = useTransform(scrollYProgress, [0, 1], [60, -100]);
  const yFeatureContent = useTransform(scrollYProgress, [0, 1], [20, -30]);
  const yBgOrb1 = useTransform(scrollYProgress, [0, 1], [0, -180]);
  const yBgOrb2 = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const opacityOrb = useTransform(
    scrollYProgress,
    [0, 0.3, 0.7, 1],
    [0.3, 0.6, 0.6, 0.3],
  );

  return (
    <section
      id="why-us"
      className="relative py-4 sm:py-6 overflow-hidden flex flex-col justify-center min-h-full"
      ref={sectionRef}
      aria-label="Tại sao chọn DuoTechCompany"
    >
      <div className="absolute top-0 left-0 right-0 divider" />

      {/* Parallax background orbs */}
      <motion.div
        style={{ y: yBgOrb1, opacity: opacityOrb }}
        className="absolute top-[10%] -left-32 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[140px] pointer-events-none"
      />
      <motion.div
        style={{ y: yBgOrb2, opacity: opacityOrb }}
        className="absolute bottom-[10%] -right-40 w-[400px] h-[400px] bg-accent/4 rounded-full blur-[120px] pointer-events-none"
      />

      {/* Subtle dot grid */}
      <div className="absolute inset-0 dots-pattern opacity-20 pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 40 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-5"
        >
          <span className="pill mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            TẠI SAO CHỌN CHÚNG TÔI
          </span>
          <h2
            className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-extrabold mt-2 max-w-2xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Tại sao chọn <span className="text-gradient">DuoTechCompany?</span>
          </h2>
          <p className="text-muted text-xs sm:text-sm mt-3 max-w-lg leading-relaxed">
            Chúng tôi không chỉ code — chúng tôi là đối tác công nghệ đồng hành
            cùng sự phát triển bền vững của doanh nghiệp bạn.
          </p>
        </motion.div>

        {/* Features Grid — parallax layers */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
          {features.map((feature) => (
            <ParallaxFeatureCard
              key={feature.title}
              feature={feature}
              progressBg={yFeatureBg}
              progressContent={yFeatureContent}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-6 text-center"
        >
          <a
            href="tel:0335111783"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-background text-[0.65rem] font-bold tracking-[0.1em] uppercase rounded-full hover:bg-primary-light hover:shadow-xl hover:shadow-primary/25 transition-all duration-300 group"
          >
            <Phone className="w-4 h-4" />
            LIÊN HỆ NGAY: 0335 111 783
          </a>
        </motion.div>
      </div>
    </section>
  );
}
