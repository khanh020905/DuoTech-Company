"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Check,
  Star,
  Rocket,
  Crown,
  Phone,
  MessageCircle,
  ArrowRight,
  Sparkles,
  Shield,
  Globe,
  Clock,
  Headphones,
  Bot,
  Zap,
} from "lucide-react";
import ScrollElement from "@/components/ui/scroll-animation";
import TechStack from "@/components/TechStack";

const plans = [
  {
    name: "Gói Cơ Bản",
    icon: Rocket,
    price: "2.000.000",
    priceNote: "VNĐ",
    popular: false,
    delivery: "7-10 ngày",
    description:
      "Website giới thiệu chuyên nghiệp, phù hợp cá nhân & startup muốn hiện diện online nhanh chóng.",
    features: [
      "Landing page / Website giới thiệu",
      "5-7 trang nội dung",
      "Template tùy chỉnh theo brand",
      "Responsive hoàn hảo (Mobile + PC)",
      "Chuẩn SEO cơ bản (meta, sitemap)",
      "Tặng tên miền .com/.vn năm đầu",
      "Hosting chất lượng cao 1 năm",
      "SSL miễn phí (HTTPS)",
      "Bảo hành lỗi 12 tháng",
      "Hỗ trợ cập nhật nhỏ 3 tháng",
    ],
    accent: "border-primary/20",
    accentHover: "hover:border-primary/40",
    iconBg: "bg-primary/10",
    iconColor: "text-primary",
    btnClass: "bg-surface-lighter text-foreground hover:bg-surface-bright",
  },
  {
    name: "Gói Tiêu Chuẩn",
    icon: Star,
    price: "5.000.000 – 8.000.000",
    priceNote: "VNĐ",
    popular: true,
    delivery: "10-15 ngày",
    description:
      "Web bán hàng / doanh nghiệp đầy đủ tính năng, tích hợp thanh toán & quản trị nội dung.",
    features: [
      "Website bán hàng / doanh nghiệp",
      "Thiết kế UI/UX riêng theo yêu cầu",
      "Tích hợp thanh toán online",
      "Admin Dashboard quản lý nội dung",
      "Tối ưu tốc độ (Core Web Vitals)",
      "SEO nâng cao (Schema, Open Graph)",
      "Tặng tên miền .com/.vn năm đầu",
      "Hosting cao cấp 1 năm",
      "SSL miễn phí (HTTPS)",
      "Bảo hành lỗi 12 tháng",
      "Hỗ trợ cập nhật nhỏ 6 tháng",
      "Tích hợp Google Analytics & Search Console",
    ],
    accent: "border-primary/50",
    accentHover: "hover:border-primary",
    iconBg: "bg-primary/15",
    iconColor: "text-primary-light",
    btnClass:
      "bg-primary text-background hover:bg-primary-light hover:shadow-lg hover:shadow-primary/25",
  },
  {
    name: "Gói Nâng Cao",
    icon: Crown,
    price: "10.000.000+",
    priceNote: "VNĐ",
    popular: false,
    delivery: "15-21 ngày",
    description:
      "Web tùy chỉnh full-stack, tích hợp AI/Chatbot/N8N, API phức tạp, bảo mật cao cấp.",
    features: [
      "Web tùy chỉnh full-stack (Next.js / React)",
      "Tích hợp AI Chatbot thông minh",
      "N8N Automation workflows",
      "API phức tạp & hệ thống backend",
      "Bảo mật cao cấp (2FA, encryption)",
      "UI/UX Design premium từ Figma",
      "Tặng tên miền .com/.vn năm đầu",
      "Cloud hosting premium 1 năm",
      "SSL miễn phí (HTTPS)",
      "Bảo hành lỗi 12 tháng",
      "Hỗ trợ cập nhật & bảo trì 6 tháng",
      "Training sử dụng hệ thống",
      "Source code bàn giao 100%",
    ],
    accent: "border-amber-500/20",
    accentHover: "hover:border-amber-500/40",
    iconBg: "bg-amber-500/10",
    iconColor: "text-amber-400",
    btnClass: "bg-surface-lighter text-foreground hover:bg-surface-bright",
  },
];

const highlights = [
  { icon: Globe, text: "Tên miền + Hosting miễn phí năm đầu" },
  { icon: Shield, text: "Bảo hành lỗi 12 tháng" },
  { icon: Clock, text: "Giao hàng nhanh 7-21 ngày" },
  { icon: Headphones, text: "Hỗ trợ 24/7 qua Zalo / SĐT" },
  { icon: Bot, text: "Tích hợp Chatbot AI nếu yêu cầu" },
  { icon: Zap, text: "Tư vấn miễn phí trước khi làm" },
];

export default function PricingSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="pricing"
      className="relative py-4 sm:py-6 flex flex-col justify-center min-h-full"
      ref={ref}
    >
      <div className="absolute top-0 left-0 right-0 divider" />

      {/* Background glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-primary/4 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-4"
        >
          <span className="pill mb-4">
            <Sparkles className="w-3 h-3 text-primary" />
            BẢNG GIÁ WEBSITE
          </span>
          <h2
            className="text-2xl sm:text-3xl lg:text-4xl font-extrabold mt-3 mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Nhận Code Website{" "}
            <span className="text-gradient">Theo Yêu Cầu</span>
          </h2>
          <p className="text-muted text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Bạn cần website chuyên nghiệp nhưng ngân sách hạn chế?{" "}
            <span className="text-foreground font-semibold">
              DuoTechCompany
            </span>{" "}
            nhận code web trọn gói giá tốt nhất —{" "}
            <span className="text-primary-light font-semibold">từ 2 triệu</span>{" "}
            đã có web đẹp, nhanh, chuẩn SEO!
          </p>
        </motion.div>

        {/* Highlight banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="rounded-xl bg-gradient-to-r from-primary/10 via-primary/5 to-accent/10 border border-primary/15 p-4 sm:p-5 mb-8 text-center"
        >
          <p
            className="text-base sm:text-lg font-bold"
            style={{ fontFamily: "var(--font-display)" }}
          >
            🔥 Nhận code web thuê{" "}
            <span className="text-primary-light">giá từ 2 TRIỆU</span> — Hosting
            + Tên miền + Bảo hành 12 tháng + Tích hợp{" "}
            <span className="text-accent-light">Chatbot AI</span> nếu yêu cầu
          </p>
          <p className="text-muted text-[0.65rem] mt-1.5 hidden sm:block">
            Hơn <span className="text-foreground font-semibold">10+ dự án</span>{" "}
            đã hoàn thành thành công — Xem portfolio bên trên ↑
          </p>
        </motion.div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
          {plans.map((plan, i) => (
            <ScrollElement
              key={plan.name}
              direction="up"
              viewport={{ amount: 0.1, once: true }}
              delay={0.2 + i * 0.1}
            >
              <div
                className={`group relative rounded-2xl bg-surface border ${plan.accent} ${plan.accentHover} card-lift p-4 flex flex-col h-full ${
                  plan.popular ? "ring-1 ring-primary/30" : ""
                }`}
              >
                {/* Popular badge */}
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="px-4 py-1.5 text-[0.6rem] font-extrabold tracking-[0.15em] uppercase bg-primary text-background rounded-full shadow-lg shadow-primary/30">
                      PHỔ BIẾN NHẤT
                    </span>
                  </div>
                )}

                {/* Icon + Name */}
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className={`w-8 h-8 rounded-xl ${plan.iconBg} flex items-center justify-center`}
                  >
                    <plan.icon className={`w-4 h-4 ${plan.iconColor}`} />
                  </div>
                  <div>
                    <h3
                      className="text-xl font-bold leading-tight mb-1"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {plan.name}
                    </h3>
                    <p className="text-[0.65rem] font-semibold text-muted tracking-wider uppercase">
                      Giao trong {plan.delivery}
                    </p>
                  </div>
                </div>

                {/* Price */}
                <div className="mb-4">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-[0.65rem] text-muted font-medium">
                      Từ
                    </span>
                    <span
                      className="text-2xl sm:text-3xl font-extrabold text-gradient"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {plan.price}
                    </span>
                  </div>
                  <span className="text-xs text-muted font-semibold">
                    {plan.priceNote}
                  </span>
                </div>

                {/* Description */}
                <p className="text-muted text-[0.8rem] leading-snug mb-3">
                  {plan.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-4 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-accent-light shrink-0 mt-0.5" />
                      <span className="text-sm text-muted-light leading-snug">
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA button */}
                <a
                  href="tel:0335111783"
                  className={`w-full py-3 px-4 text-[0.65rem] font-bold tracking-[0.1em] uppercase rounded-full text-center transition-all duration-300 ${plan.btnClass} flex items-center justify-center gap-2`}
                >
                  <Phone className="w-3.5 h-3.5" />
                  LIÊN HỆ NGAY
                </a>
              </div>
            </ScrollElement>
          ))}
        </div>

        {/* Tech Stack Animated Beam */}
        <ScrollElement
          direction="up"
          viewport={{ amount: 0.1, once: true }}
          delay={0.2}
        >
          <TechStack />
        </ScrollElement>

        {/* Highlights grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-4"
        >
          {highlights.map((h) => (
            <div
              key={h.text}
              className="rounded-xl bg-surface border border-border p-4 text-center hover:border-primary/20 transition-all"
            >
              <h.icon className="w-5 h-5 text-primary mx-auto mb-2" />
              <p className="text-[0.65rem] font-semibold text-muted-light leading-snug">
                {h.text}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Big CTA row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="rounded-2xl bg-gradient-to-br from-primary/12 to-accent/8 border border-primary/15 p-8 sm:p-10 text-center"
        >
          <h3
            className="text-xl sm:text-2xl font-extrabold mb-3"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Bạn chưa chắc cần gói nào?{" "}
            <span className="text-gradient">Tư vấn miễn phí!</span>
          </h3>
          <p className="text-muted text-sm max-w-lg mx-auto mb-7 leading-relaxed">
            Gọi ngay hoặc nhắn Zalo để được tư vấn gói phù hợp nhất với nhu cầu
            và ngân sách. Không mất phí, không cam kết.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            {/* Phone CTA */}
            <a
              href="tel:0335111783"
              className="flex items-center gap-2.5 px-8 py-4 bg-primary text-background text-[0.7rem] font-bold tracking-[0.1em] uppercase rounded-full hover:bg-primary-light hover:shadow-lg hover:shadow-primary/25 transition-all duration-300 group"
            >
              <Phone className="w-4 h-4" />
              GỌI NGAY: 0335 111 783
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>

            {/* Zalo CTA */}
            <a
              href="https://zalo.me/0335111783"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 px-8 py-4 bg-foreground text-background text-[0.7rem] font-bold tracking-[0.1em] uppercase rounded-full hover:opacity-90 transition-opacity group"
            >
              <MessageCircle className="w-4 h-4" />
              GỬI YÊU CẦU QUA ZALO
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
