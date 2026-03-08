"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star, Quote, Phone } from "lucide-react";
import ScrollElement from "@/components/ui/scroll-animation";

const testimonials = [
  {
    name: "Nguyễn Minh Tuấn",
    role: "CEO, TravelTech Startup",
    content:
      "DuoTechCompany đã giúp chúng tôi xây dựng nền tảng booking tích hợp AI chatbot trong vòng 3 tuần. Chất lượng vượt kỳ vọng, team support rất nhanh và nhiệt tình.",
    avatar: "NMT",
    gradient: "from-sky-500 to-cyan-400",
  },
  {
    name: "Trần Thị Hương",
    role: "Founder, EdTech Platform",
    content:
      "Hệ thống N8N automation giúp tiết kiệm hơn 15 giờ/tuần cho team marketing. ROI thấy rõ sau chỉ 1 tháng sử dụng. Quá tuyệt vời!",
    avatar: "TTH",
    gradient: "from-emerald-500 to-teal-400",
  },
  {
    name: "David Chen",
    role: "CTO, SaaS Company",
    content:
      "Professional team with deep AI expertise. They delivered our AI agent solution on time and the quality was outstanding. Highly recommend for any AI project.",
    avatar: "DC",
    gradient: "from-violet-500 to-purple-400",
  },
  {
    name: "Lê Văn Hải",
    role: "Giám đốc, Công ty TMĐT",
    content:
      "Dịch vụ tài khoản số ổn định, giá tốt hơn nhiều chỗ khác, hỗ trợ 24/7 luôn. Giúp chúng tôi scale nhanh chóng mà không lo gián đoạn.",
    avatar: "LVH",
    gradient: "from-amber-500 to-orange-400",
  },
  {
    name: "Sophia Lee",
    role: "Marketing Lead, International Agency",
    content:
      "The custom AI workflow with N8N saved us thousands in manual work every month. DuoTechCompany is reliable, innovative and very responsive to feedback.",
    avatar: "SL",
    gradient: "from-pink-500 to-rose-400",
  },
  {
    name: "Phạm Quốc Anh",
    role: "Founder, Startup Fintech",
    content:
      "Website trọn gói từ 5 triệu, tích hợp AI chatbot, giao nhanh 2 tuần, bảo hành 12 tháng. Rất hài lòng với chất lượng và giá cả!",
    avatar: "PQA",
    gradient: "from-blue-500 to-indigo-400",
  },
  {
    name: "Emma Wong",
    role: "Product Manager, Global EdTech",
    content:
      "Deep understanding of AI agents and automation workflows. Delivered beyond our expectations. Will definitely work with DuoTechCompany again on future projects.",
    avatar: "EW",
    gradient: "from-teal-500 to-green-400",
  },
  {
    name: "Trần Văn Nam",
    role: "Owner, Agency Digital Marketing",
    content:
      "Tích hợp chatbot AI đa ngôn ngữ cho khách hàng, tăng chuyển đổi 40% chỉ sau 1 tháng. Team DuoTechCompany cực kỳ chuyên nghiệp và tận tâm.",
    avatar: "TVN",
    gradient: "from-red-500 to-pink-400",
  },
];

function TestimonialCard({ t, i }: { t: (typeof testimonials)[0]; i: number }) {
  return (
    <ScrollElement
      direction="up"
      viewport={{ amount: 0.1, once: true }}
      delay={0.1 + (i % 4) * 0.1}
    >
      <div
        className="flex-shrink-0 w-[280px] sm:w-[320px] mx-2 rounded-2xl bg-surface border border-border hover:border-primary/25 p-4 flex flex-col transition-all duration-300 hover:scale-[1.03] hover:shadow-lg hover:shadow-primary/8 group"
        style={{ willChange: "transform" }}
      >
        {/* Quote */}
        <Quote className="w-5 h-5 text-primary/25 mb-3 group-hover:text-primary/40 transition-colors" />

        {/* Stars */}
        <div className="flex gap-0.5 mb-2">
          {[...Array(5)].map((_, j) => (
            <Star
              key={j}
              className="w-3.5 h-3.5 text-amber-400 fill-amber-400"
            />
          ))}
        </div>

        {/* Content */}
        <p className="text-muted text-[0.8rem] leading-snug mb-3 flex-1 italic">
          &quot;{t.content}&quot;
        </p>

        {/* Author */}
        <div className="flex items-center gap-2 pt-3 border-t border-border">
          <div
            className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.gradient} flex items-center justify-center text-[0.5rem] font-extrabold text-white shadow-md`}
          >
            {t.avatar}
          </div>
          <div>
            <div className="text-sm font-bold text-foreground">{t.name}</div>
            <div className="text-[0.6rem] text-muted font-medium">{t.role}</div>
          </div>
        </div>
      </div>
    </ScrollElement>
  );
}

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="testimonials"
      className="relative py-4 sm:py-6 min-h-full flex flex-col justify-center"
      ref={ref}
      aria-label="Đánh giá từ khách hàng"
    >
      <div className="absolute top-0 left-0 right-0 divider" />

      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-primary/4 rounded-full blur-[150px] pointer-events-none" />

      {/* Header */}
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 mb-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-3"
        >
          <div>
            <span className="pill mb-4">
              <Star className="w-3 h-3 fill-primary text-primary" />
              ĐÁNH GIÁ TỪ KHÁCH HÀNG
            </span>
            <h2
              className="text-xl sm:text-2xl lg:text-3xl font-extrabold mt-2"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Khách hàng <span className="text-gradient">nói gì?</span>
            </h2>
          </div>
          <p className="text-muted text-xs max-w-sm leading-relaxed hidden sm:block">
            Hơn{" "}
            <span className="text-foreground font-semibold">
              50+ khách hàng
            </span>{" "}
            đã tin tưởng và thành công cùng DuoTechCompany.
          </p>
        </motion.div>
      </div>

      {/* Marquee Row 1 — left to right */}
      <div className="relative mb-5">
        {/* Fade edges */}
        <div className="absolute inset-y-0 left-0 w-24 sm:w-40 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-24 sm:w-40 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

        <div
          className="flex animate-marquee hover:[animation-play-state:paused]"
          style={{ animationDuration: "35s" }}
        >
          {/* Duplicate for seamless loop */}
          {[...testimonials.slice(0, 4), ...testimonials.slice(0, 4)].map(
            (t, i) => (
              <TestimonialCard key={`row1-${i}`} t={t} i={i} />
            ),
          )}
        </div>
      </div>

      {/* Marquee Row 2 — right to left */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 w-24 sm:w-40 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-24 sm:w-40 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

        <div
          className="flex animate-marquee hover:[animation-play-state:paused]"
          style={{ animationDirection: "reverse", animationDuration: "40s" }}
        >
          {[...testimonials.slice(4), ...testimonials.slice(4)].map((t, i) => (
            <TestimonialCard key={`row2-${i}`} t={t} i={i} />
          ))}
        </div>
      </div>

      {/* Bottom CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 mt-6 text-center"
      >
        <p className="text-muted text-xs mb-3">
          Bạn muốn trở thành khách hàng tiếp theo?
        </p>
        <a
          href="tel:0335111783"
          className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-primary text-background text-[0.7rem] font-bold tracking-[0.1em] uppercase rounded-full hover:bg-primary-light hover:shadow-lg hover:shadow-primary/25 transition-all duration-300 group"
        >
          <Phone className="w-4 h-4" />
          LIÊN HỆ NGAY: 0335 111 783
        </a>
      </motion.div>
    </section>
  );
}
