"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  ExternalLink,
  Globe,
  Bot,
  GraduationCap,
  Gamepad2,
  Search,
} from "lucide-react";
import ScrollElement from "@/components/ui/scroll-animation";

const projects = [
  {
    title: "EZTravel",
    url: "http://eztravel.site/",
    description:
      "Nền tảng đặt tour Đà Nẵng tích hợp AI Chatbot đa ngôn ngữ, đề xuất lịch trình thông minh.",
    tags: ["AI Chatbot", "Booking", "Next.js"],
    icon: Globe,
    accent: "text-emerald-400",
    accentBg: "bg-emerald-400/8",
  },
  {
    title: "UniBuddy Campus",
    url: "https://uni-buddy-campus.vercel.app/",
    description:
      "Công cụ hỗ trợ sinh viên: tra cứu lịch học, quản lý deadline, kết nối cộng đồng.",
    tags: ["AI Assistant", "Education", "React"],
    icon: GraduationCap,
    accent: "text-primary-light",
    accentBg: "bg-primary/8",
  },
  {
    title: "Finder Campus",
    url: "https://finder-campus.lovable.app/",
    description:
      "Tìm kiếm campus thông minh, tích hợp bản đồ và AI khám phá tiện ích xung quanh.",
    tags: ["AI Search", "Maps", "UX"],
    icon: Search,
    accent: "text-violet-400",
    accentBg: "bg-violet-400/8",
  },
  {
    title: "EZ Luyện Thi",
    url: "https://ezluyenthi.id.vn",
    description:
      "Nền tảng luyện thi tích hợp AI Tutor, phân tích kết quả và đề thi thực chiến.",
    tags: ["AI Tutor", "EdTech", "Analytics"],
    icon: Bot,
    accent: "text-amber-400",
    accentBg: "bg-amber-400/8",
  },
  {
    title: "FPT Game",
    url: "https://fpt-game.vercel.app/",
    description:
      "Nền tảng game tương tác gamification, giúp sinh viên vừa chơi vừa học hiệu quả.",
    tags: ["Gamification", "Interactive", "Fun"],
    icon: Gamepad2,
    accent: "text-rose-400",
    accentBg: "bg-rose-400/8",
  },
];

export default function Portfolio() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="portfolio"
      className="relative py-8 sm:py-10 flex flex-col justify-center min-h-full"
      ref={ref}
    >
      <div className="absolute top-0 left-0 right-0 divider" />

      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8"
        >
          <div>
            <span className="pill mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              PORTFOLIO
            </span>
            <h2
              className="text-2xl sm:text-3xl lg:text-4xl font-extrabold mt-3"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Dự án <span className="text-gradient">đã thực hiện</span>
            </h2>
          </div>
          <p className="text-muted text-xs sm:text-sm max-w-sm leading-relaxed hidden sm:block">
            Những sản phẩm thực tế chúng tôi đã xây dựng cho khách hàng.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-3 sm:gap-4">
          {projects.map((p, i) => {
            // First project spans 4 cols, second spans 2, etc.
            const spanClass =
              i === 0
                ? "md:col-span-4"
                : i === 1
                  ? "md:col-span-2"
                  : i === 2
                    ? "md:col-span-2"
                    : i === 3
                      ? "md:col-span-2"
                      : "md:col-span-2";

            return (
              <ScrollElement
                key={p.title}
                direction="up"
                viewport={{ amount: 0.1, once: true }}
                delay={i * 0.1}
                className={spanClass}
              >
                <motion.a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                  className="group relative rounded-2xl bg-surface border border-border hover:border-primary/25 card-lift p-5 sm:p-6 flex flex-col h-full"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className={`w-10 h-10 rounded-xl ${p.accentBg} flex items-center justify-center`}
                    >
                      <p.icon className={`w-4 h-4 ${p.accent}`} />
                    </div>
                    <ExternalLink className="w-4 h-4 text-muted/30 group-hover:text-foreground group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
                  </div>

                  <h3
                    className="text-base font-bold mb-1.5 group-hover:text-primary-light transition-colors"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {p.title}
                  </h3>
                  <p className="text-muted text-sm leading-relaxed mb-5 flex-1">
                    {p.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 text-[0.6rem] font-semibold rounded-full bg-surface-lighter text-muted tracking-wider uppercase"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.a>
              </ScrollElement>
            );
          })}
        </div>
      </div>
    </section>
  );
}
