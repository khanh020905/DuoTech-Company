"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin, Clock, Phone, Search, ChevronDown, ArrowRight,
  Monitor, Smartphone, Brain, Globe, ShoppingCart, Box,
  CheckCircle2, Play, ChevronLeft, ChevronRight,
  Mail, Users, Award, Zap, ExternalLink,
  Facebook, Linkedin, Github,
} from "lucide-react";
import DuoTechLogo from "@/components/DuoTechLogo";
import CircularGallery from "@/components/ui/CircularGallery";
import { HeaderTop, MainNav } from "@/components/navigation/LandingNav";
import HeroMain from "@/components/HeroMain";
import ProjectCarousel3D from "@/components/ProjectCarousel3D";

/* ═══════════════════════════════════════════════
   INFO TICKER DATA
   ═══════════════════════════════════════════════ */
const INFO_ITEMS = [
  { icon: MapPin, title: "Khu đô thị FPT", sub: "Ngũ Hành Sơn, Đà Nẵng" },
  { icon: Clock, title: "8:00AM - 5:00PM", sub: "Thứ Hai đến Thứ Bảy" },
  { icon: Phone, title: "Online 24/7", sub: "+84 335 111 783" },
  { icon: Mail, title: "Email liên hệ", sub: "duotechcompany.hr@gmail.com" },
  { icon: Zap, title: "Zalo hỗ trợ", sub: "0335 111 783" },
  { icon: Users, title: "Đội ngũ chuyên gia", sub: "23+ kỹ sư & designer" },
  { icon: Award, title: "Kinh nghiệm", sub: "5+ năm phát triển phần mềm" },
  { icon: ExternalLink, title: "Website", sub: "duotechcompany.vercel.app" },
  { icon: Globe, title: "Thị trường", sub: "Việt Nam & Quốc tế" },
  { icon: CheckCircle2, title: "Dự án hoàn thành", sub: "100+ sản phẩm" },
];

/* ═══════════════════════════════════════════════
   HEADER TOP BAR — with ticker
   ═══════════════════════════════════════════════ */

/* ═══════════════════════════════════════════════
   MAIN NAVIGATION
   ═══════════════════════════════════════════════ */

/* ═══════════════════════════════════════════════
   SERVICES SECTION — Halovi-style with illustrations
   ═══════════════════════════════════════════════ */
const SERVICES = [
  {
    title: "Ứng dụng Web",
    desc: "Bạn có ý tưởng, chúng tôi có các nguồn lực. DUO TECH cung cấp đội ngũ kỹ sư gia công phần mềm kinh nghiệm với các công nghệ phù hợp với dự án của bạn.",
    detail: "Chúng tôi phát triển website từ Landing Page đến hệ thống ERP phức tạp. Sử dụng Next.js, React, Node.js và các framework hiện đại nhất. Tối ưu SEO, responsive trên mọi thiết bị, tốc độ tải trang nhanh chóng. Hỗ trợ bảo trì và nâng cấp liên tục.",
    features: ["Next.js / React", "Node.js / Express", "PostgreSQL / MongoDB", "CI/CD & Cloud Deploy"],
    img: "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=400&q=80",
    svg: (
      <svg viewBox="0 0 80 80" fill="none" className="w-full h-full">
        <rect x="8" y="12" width="48" height="36" rx="3" stroke="#2563EB" strokeWidth="2" fill="#EFF6FF" />
        <rect x="12" y="16" width="40" height="26" rx="1" fill="#DBEAFE" />
        <rect x="16" y="20" width="14" height="3" rx="1" fill="#2563EB" opacity="0.6" />
        <rect x="16" y="26" width="20" height="2" rx="1" fill="#93C5FD" />
        <rect x="16" y="31" width="16" height="2" rx="1" fill="#93C5FD" />
        <rect x="16" y="36" width="10" height="2" rx="1" fill="#93C5FD" />
        <rect x="26" y="50" width="12" height="3" rx="1" fill="#2563EB" opacity="0.4" />
        <path d="M56 20L72 28L56 36" stroke="#C4B5A0" strokeWidth="2" fill="none" strokeLinecap="round" />
        <circle cx="64" cy="56" r="12" stroke="#C4B5A0" strokeWidth="1.5" fill="#FEF3C7" opacity="0.5" />
        <rect x="58" y="52" width="12" height="8" rx="1" fill="none" stroke="#C4B5A0" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    title: "Ứng dụng Mobile",
    desc: "Đội ngũ kỹ sư thiết kế ứng dụng di động ấn tượng và chất lượng tại Việt Nam. Quý khách hàng có thể dễ dàng lựa chọn đa phù hợp với yêu cầu của bạn.",
    detail: "Phát triển ứng dụng iOS & Android bằng React Native và Flutter. Tích hợp push notification, thanh toán, bản đồ, camera AI. UI/UX được thiết kế riêng cho từng dự án, đảm bảo trải nghiệm người dùng mượt mà.",
    features: ["React Native / Flutter", "Push Notifications", "Thanh toán tích hợp", "UI/UX tùy chỉnh"],
    img: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=400&q=80",
    svg: (
      <svg viewBox="0 0 80 80" fill="none" className="w-full h-full">
        <rect x="22" y="8" width="36" height="64" rx="6" stroke="#2563EB" strokeWidth="2" fill="#EFF6FF" />
        <rect x="26" y="16" width="28" height="44" rx="2" fill="#DBEAFE" />
        <circle cx="40" cy="66" r="3" fill="#2563EB" opacity="0.4" />
        <rect x="34" y="10" width="12" height="3" rx="1.5" fill="#93C5FD" />
        <rect x="30" y="22" width="20" height="10" rx="2" fill="#2563EB" opacity="0.15" />
        <rect x="30" y="36" width="12" height="3" rx="1" fill="#93C5FD" />
        <rect x="30" y="42" width="18" height="2" rx="1" fill="#93C5FD" opacity="0.5" />
        <rect x="30" y="47" width="14" height="2" rx="1" fill="#93C5FD" opacity="0.5" />
        <path d="M62 30L68 36L74 24" stroke="#C4B5A0" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        <circle cx="14" cy="44" r="6" stroke="#C4B5A0" strokeWidth="1.5" fill="none" />
        <path d="M12 42L14 46L18 40" stroke="#C4B5A0" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Trí tuệ nhân tạo",
    desc: "Chúng tôi cung cấp giải pháp trí tuệ nhân tạo trong mọi lĩnh vực góp phần mang đến những trải nghiệm mới mẻ hơn và tốt hơn cho quý khách hàng.",
    detail: "Xây dựng AI Chatbot, hệ thống dự đoán, phân tích dữ liệu thông minh, computer vision. Tích hợp OpenAI, Gemini, Claude API. Phát triển AI Agent tùy chỉnh cho từng lĩnh vực kinh doanh cụ thể.",
    features: ["AI Chatbot thông minh", "Machine Learning", "Computer Vision", "Natural Language Processing"],
    img: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=400&q=80",
    svg: (
      <svg viewBox="0 0 80 80" fill="none" className="w-full h-full">
        <circle cx="40" cy="32" r="18" stroke="#2563EB" strokeWidth="2" fill="#EFF6FF" />
        <circle cx="34" cy="28" r="3" fill="#2563EB" opacity="0.5" />
        <circle cx="46" cy="28" r="3" fill="#2563EB" opacity="0.5" />
        <path d="M32 36C32 36 36 42 40 42C44 42 48 36 48 36" stroke="#2563EB" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="58" cy="18" r="5" fill="#DBEAFE" stroke="#93C5FD" strokeWidth="1.5" />
        <circle cx="58" cy="18" r="2" fill="#2563EB" opacity="0.6" />
        <path d="M30 52L40 56L50 52" stroke="#C4B5A0" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M24 58L40 64L56 58" stroke="#C4B5A0" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M20 64L40 72L60 64" stroke="#C4B5A0" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
      </svg>
    ),
  },
  {
    title: "Automation",
    desc: "Tự động hóa các quy trình kinh doanh lặp đi lặp lại. Tiết kiệm tối đa thời gian và chi phí vận hành với sức mạnh của N8N và AI.",
    detail: "Tích hợp liền mạch hệ sinh thái đa nền tảng, thiết kế luồng công việc (workflows) phức tạp từ Sale, Marketing đến quản lý và vận hành nội bộ. Xây dựng hệ thống Chatbot AI có khả năng tự động phản hồi và phân loại khách hàng dựa trên N8N.",
    features: ["Quy trình tự động hóa", "Tích hợp nền tảng N8N", "Tối ưu hóa vận hành", "Tiết kiệm 80% thời gian"],
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=400&q=80",
    svg: (
      <svg viewBox="0 0 80 80" fill="none" className="w-full h-full">
        {/* Main triggering node */}
        <rect x="16" y="32" width="16" height="16" rx="4" stroke="#2563EB" strokeWidth="2" fill="#EFF6FF" />
        <circle cx="24" cy="40" r="3" fill="#2563EB" opacity="0.5" />

        {/* Branching nodes */}
        <rect x="48" y="14" width="16" height="16" rx="4" stroke="#93C5FD" strokeWidth="1.5" fill="none" />
        <circle cx="56" cy="22" r="2" fill="#2563EB" opacity="0.5" />

        <rect x="48" y="50" width="16" height="16" rx="4" stroke="#93C5FD" strokeWidth="1.5" fill="none" />
        <circle cx="56" cy="58" r="2" fill="#2563EB" opacity="0.5" />

        {/* Connecting lines */}
        <path d="M32 40H40V22H48" stroke="#2563EB" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M32 40H40V58H48" stroke="#2563EB" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />

        {/* Decorative elements */}
        <path d="M68 18L74 12" stroke="#C4B5A0" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M66 50L72 56" stroke="#C4B5A0" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
        <circle cx="12" cy="18" r="4" fill="none" stroke="#C4B5A0" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    title: "Thương mại điện tử",
    desc: "DUO TECH giúp bạn trở thành doanh nhân thương mại điện tử thực sự với các chức năng tùy biến mạnh mẽ phù hợp với mô hình B2B, B2C và C2C.",
    detail: "Xây dựng sàn TMĐT đa vendor, quản lý kho hàng, đơn hàng, vận chuyển tự động. Tích hợp cổng thanh toán VNPay, MoMo, ZaloPay. Dashboard phân tích doanh thu real-time, hệ thống khuyến mãi thông minh.",
    features: ["Multi-vendor Platform", "Thanh toán đa kênh", "Quản lý kho & vận chuyển", "Analytics Dashboard"],
    img: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=400&q=80",
    svg: (
      <svg viewBox="0 0 80 80" fill="none" className="w-full h-full">
        <rect x="16" y="16" width="32" height="40" rx="3" stroke="#2563EB" strokeWidth="2" fill="#EFF6FF" />
        <rect x="20" y="24" width="24" height="16" rx="2" fill="#DBEAFE" />
        <path d="M26 32L32 32" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" />
        <path d="M26 36L38 36" stroke="#93C5FD" strokeWidth="1.5" strokeLinecap="round" />
        <rect x="20" y="44" width="10" height="6" rx="1" fill="#2563EB" opacity="0.2" />
        <rect x="34" y="44" width="10" height="6" rx="1" fill="#2563EB" opacity="0.2" />
        <path d="M52 28H64C66 28 68 30 68 32V52C68 54 66 56 64 56H52" stroke="#C4B5A0" strokeWidth="1.5" fill="none" />
        <path d="M56 36L62 36" stroke="#C4B5A0" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M56 42L60 42" stroke="#C4B5A0" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="60" cy="20" r="5" fill="#FEF3C7" stroke="#C4B5A0" strokeWidth="1.5" />
        <path d="M58 20L60 22L64 18" stroke="#C4B5A0" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Công nghệ 3D",
    desc: "Chúng tôi cung cấp giải pháp chuyển đổi số không gian 3 chiều trong các lĩnh vực bất động sản, du lịch, nhà hàng, khách sạn, ăn uống.",
    detail: "Tạo mô hình 3D chuyên nghiệp cho bất động sản, showroom ảo, tour 360° cho nhà hàng khách sạn. Tích hợp Three.js, WebGL để hiển thị 3D trực tiếp trên trình duyệt. Quảng bá và truyền thông mãn nhãn.",
    features: ["Mô hình 3D / BIM", "WebGL / Three.js", "Virtual Tour 360°", "AR/VR Experience"],
    img: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=400&q=80",
    svg: (
      <svg viewBox="0 0 80 80" fill="none" className="w-full h-full">
        <path d="M40 10L68 26V58L40 74L12 58V26L40 10Z" stroke="#2563EB" strokeWidth="2" fill="#EFF6FF" />
        <path d="M40 10V42M40 42L68 26M40 42L12 26" stroke="#93C5FD" strokeWidth="1.5" />
        <path d="M40 42V74" stroke="#2563EB" strokeWidth="1.5" opacity="0.4" />
        <circle cx="40" cy="42" r="4" fill="#2563EB" opacity="0.3" />
        <circle cx="40" cy="10" r="3" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1" />
        <circle cx="68" cy="26" r="3" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1" />
        <circle cx="12" cy="26" r="3" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1" />
        <path d="M70 60L76 56" stroke="#C4B5A0" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M72 64L76 62" stroke="#C4B5A0" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
      </svg>
    ),
  },
];

function ServicesSection() {
  const [selected, setSelected] = useState<number | null>(null);
  const service = selected !== null ? SERVICES[selected] : null;

  return (
    <section id="services" className="pt-0 pb-20 bg-white">
      <style>{`
        @keyframes float-icon {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }
        .group:hover .hover-float {
          animation: float-icon 2s ease-in-out infinite;
        }
      `}</style>
      {/* Hero Branding */}
      <div className="bg-gradient-to-b from-[#f0f4ff] to-white pt-8 pb-8 mb-6">
        <div className="max-w-[1200px] mx-auto px-6 text-center">
          <div className="mb-2"><DuoTechLogo size="lg" /></div>
          <p className="text-sm md:text-base text-gray-500 max-w-[600px] mx-auto leading-relaxed">
            Gia công phần mềm & cung cấp giải pháp công nghệ cho doanh nghiệp Việt
          </p>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 text-center">

        <div className="grid md:grid-cols-3 gap-6">
          {SERVICES.map((s, i) => (
            <div
              key={s.title}
              onClick={() => setSelected(i)}
              className="group bg-white rounded-xl border border-gray-100 p-8 text-center hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] hover:-translate-y-2 transition-all duration-300 flex flex-col items-center cursor-pointer"
            >
              <div className="w-20 h-20 mb-4 hover-float transition-transform duration-300">
                {s.svg}
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{s.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed mb-6 flex-1">{s.desc}</p>
              <button className="w-11 h-11 rounded-full bg-gray-100 group-hover:bg-[#2563EB] flex items-center justify-center transition-colors">
                <ArrowRight size={18} className="text-gray-400 group-hover:text-white transition-colors" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Detail Modal */}
      {service && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" onClick={() => setSelected(null)}>
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
          <div
            className="relative bg-white rounded-2xl shadow-2xl max-w-[800px] w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header image */}
            <div className="relative h-[200px] overflow-hidden rounded-t-2xl">
              <img src={service.img} alt={service.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-6 left-8">
                <h3 className="text-2xl font-bold text-white">{service.title}</h3>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center text-gray-600 hover:bg-white transition-colors text-lg"
              >
                ✕
              </button>
            </div>

            {/* Content */}
            <div className="p-8">
              <p className="text-[15px] text-gray-600 leading-relaxed mb-6">{service.detail}</p>

              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-4">Công nghệ & Tính năng</h4>
              <div className="grid grid-cols-2 gap-3 mb-8">
                {service.features.map((f) => (
                  <div key={f} className="flex items-center gap-2.5 bg-blue-50 rounded-lg px-4 py-3">
                    <CheckCircle2 size={16} className="text-[#2563EB] flex-shrink-0" />
                    <span className="text-sm font-medium text-gray-700">{f}</span>
                  </div>
                ))}
              </div>

              <div className="flex gap-3">
                <a href="#contact" className="px-10 py-5 bg-[#DFFF1A] text-black font-black uppercase tracking-widest rounded-full flex items-center gap-3 hover:scale-110 hover:shadow-[0_0_30px_rgba(223,255,26,0.5)] transition-all">
                  Bắt đầu ngay <ArrowRight size={20} />
                </a>
                <a href="#portfolio" className="px-10 py-5 bg-white/5 backdrop-blur-md text-white border border-white/20 font-black uppercase tracking-widest rounded-full flex items-center gap-3 hover:bg-white/10 hover:scale-110 transition-all">
                  Xem dự án <ArrowRight size={20} className="rotate-45" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

/* ═══════════════════════════════════════════════
   ABOUT SECTION (TABS)
   ═══════════════════════════════════════════════ */
const TABS = ["Câu chuyện", "Thành tựu", "Giá trị", "Đối tác"];
const TAB_CONTENT: Record<string, { text: string; checks: string[] }> = {
  "Câu chuyện": {
    text: "DUO TECH được sáng lập bởi hai sinh viên tại Đại học FPT Đà Nẵng — những người vừa vô địch cuộc thi Web Design Innovation 2026, vượt qua hơn 80 đội thi trên toàn trường. Với kỹ năng thực chiến từ hàng chục dự án thật cho khách hàng, đội ngũ DUO TECH cam kết mang đến sản phẩm chất lượng, có trách nhiệm và tạo ra giá trị thực cho xã hội.",
    checks: ["🏆 Vô địch Web Design Innovation 2026 — ĐH FPT", "Vượt qua 80+ đội thi toàn trường", "Kỹ năng thực chiến với nhiều dự án thật cho khách hàng"],
  },
  "Thành tựu": {
    text: "Founder Trần Văn Thuần hiện là chủ cộng đồng hơn 1.000 sinh viên IT tại ĐH FPT và gần 300 học sinh cấp 3 thông qua nền tảng EzLuyenThi. Đội ngũ DUO TECH đã phát triển hơn 100+ sản phẩm phần mềm, từ hệ thống AI Tutor cho đến nền tảng du lịch thông minh.",
    checks: ["1.000+ sinh viên trong cộng đồng IT", "300+ học sinh cấp 3 trên nền tảng EzLuyenThi", "100+ sản phẩm phần mềm đã phát triển"],
  },
  "Giá trị": {
    text: "DUO TECH tin rằng công nghệ phải phục vụ con người. Mọi sản phẩm đều hướng đến sự đơn giản, hiệu quả và bền vững — tạo ra các sản phẩm có ích cho người Việt và mang lại giá trị thực cho xã hội. Chúng tôi làm việc với tinh thần trách nhiệm cao nhất với từng khách hàng.",
    checks: ["Sản phẩm có ích cho người Việt", "Trách nhiệm tối đa với khách hàng", "Đổi mới công nghệ không ngừng"],
  },
  "Đối tác": {
    text: "DUO TECH tự hào hợp tác với nhiều doanh nghiệp, startup và tổ chức giáo dục. Từ Đại học FPT đến các doanh nghiệp tại Đà Nẵng, chúng tôi luôn sẵn sàng đồng hành cùng bạn trên hành trình chuyển đổi số.",
    checks: ["Đại học FPT Đà Nẵng", "Startup & doanh nghiệp vừa và nhỏ", "Cộng đồng sinh viên IT toàn quốc"],
  },
};

function AboutSection() {
  const [activeTab, setActiveTab] = useState("Câu chuyện");
  const data = TAB_CONTENT[activeTab];

  return (
    <section id="about" className="py-20 bg-[#f8f9fb]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gray-400 mb-3">Giới thiệu công ty</p>
          <h2 className="text-3xl md:text-[38px] font-bold text-gray-900 leading-tight">
            {"Sinh viên FPT — "}<em className="not-italic text-[#2563EB] font-bold italic">Nhà vô địch</em>{" tạo nên DUO TECH"}
          </h2>
        </div>

        {/* Tabs */}
        <div className="flex justify-center gap-3 mb-12 flex-wrap">
          {TABS.map((t) => (
            <button
              key={t}
              onClick={() => setActiveTab(t)}
              className={`px-8 py-3 rounded-md text-sm font-semibold uppercase tracking-wider border-2 transition-all
                ${activeTab === t
                  ? "border-[#2563EB] text-[#2563EB] bg-white shadow-sm"
                  : "border-gray-200 text-gray-500 hover:border-gray-300 bg-white"
                }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Real competition photo */}
          <div className="relative rounded-2xl overflow-hidden shadow-xl min-h-[300px]">
            <img
              src="/duotech-champion.jpg"
              alt="DUO TECH — Vô địch Web Design Innovation 2026 tại ĐH FPT Đà Nẵng"
              className="w-full h-full object-cover block"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6">
              <div className="flex items-center gap-2 mb-1">
                <span className="bg-yellow-400 text-yellow-900 text-[10px] font-black px-2.5 py-1 rounded uppercase tracking-wide">🏆 Giải Nhất</span>
                <span className="text-white/80 text-xs font-medium">Web Design Innovation 2026</span>
              </div>
              <p className="text-white text-sm font-semibold">Vòng Chung Kết — Trường ĐH FPT Đà Nẵng</p>
            </div>
          </div>

          {/* Text */}
          <div>
            <p className="text-[15px] text-gray-600 leading-relaxed mb-6">{data.text}</p>
            <div className="space-y-3 mb-8">
              {data.checks.map((c) => (
                <div key={c} className="flex items-center gap-3">
                  <CheckCircle2 size={18} className="text-[#2563EB] flex-shrink-0" />
                  <span className="text-sm text-gray-700">{c}</span>
                </div>
              ))}
            </div>
            <a href="#contact" className="text-[#2563EB] text-sm font-semibold hover:underline inline-flex items-center gap-1">
              Hãy cùng chúng tôi tạo nên sản phẩm tuyệt vời! <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   PORTFOLIO SECTION — Infinite Horizontal Scroll
   ═══════════════════════════════════════════════ */
const PROJECTS = [
  { title: "Học Kỳ Quân Đội", desc: "Landing page trại hè quân đội cho trẻ 6-16 tuổi", url: "https://camping-website-ecru.vercel.app/", color: "from-[#2d5016] to-[#4a7c23]" },
  { title: "Cờ Tướng Pro", desc: "Nền tảng học tập & thi đấu cờ tướng chuyên nghiệp", url: "https://chinese-chess-eight.vercel.app/", color: "from-[#4a3728] to-[#7c5a3c]" },
  { title: "MGC Asia", desc: "Hệ sinh thái Media Commerce doanh nghiệp", url: "https://mgc-asia-company.vercel.app/", color: "from-[#1a2744] to-[#c13f3f]" },
  { title: "EZ Travel", desc: "Đặt tour du lịch thông minh, AI Chatbot", url: "https://prj301-java-web.onrender.com/", color: "from-blue-500 to-cyan-400" },
  { title: "Uni Buddy Campus", desc: "Nền tảng hỗ trợ sinh viên đại học", url: "https://uni-buddy-campus.vercel.app/", color: "from-violet-500 to-purple-400" },
  { title: "Finder Campus", desc: "Tìm kiếm tài nguyên campus thông minh", url: "https://finder-campus.lovable.app/", color: "from-emerald-500 to-teal-400" },
  { title: "EZ Luyện Thi", desc: "AI Tutor 6 công cụ cho sinh viên FPT", url: "https://ezluyenthi.id.vn", color: "from-orange-500 to-amber-400" },
  { title: "FPT Game", desc: "Nền tảng game giải trí sinh viên FPT", url: "https://fpt-game.vercel.app/", color: "from-pink-500 to-rose-400" },
  { title: "Thuận Lại Lập Trình", desc: "Học lập trình dễ dàng cho người mới", url: "https://thuanlailaptrinh.lovable.app/", color: "from-sky-500 to-blue-400" },
  { title: "JPD Learning", desc: "Học tiếng Nhật trực tuyến hiệu quả", url: "https://jpd.lovable.app/", color: "from-red-500 to-orange-400" },
  { title: "DUO TECH Corp", desc: "Website công ty DUO TECH chính thức", url: "https://duotechcompany.vercel.app/", color: "from-blue-600 to-indigo-500" },
  { title: "FPT Tool Pro", desc: "Bộ công cụ hỗ trợ sinh viên FPT", url: "https://fpt-tool-pro-prf-csd-r8xn.vercel.app/", color: "from-lime-500 to-green-400" },
  { title: "Hexa Land", desc: "Nền tảng bất động sản thông minh", url: "https://hexa-land.onrender.com", color: "from-amber-500 to-yellow-400" },
  { title: "Medical Sell", desc: "Hệ thống bán dược phẩm trực tuyến", url: "https://medical-sell.vercel.app/", color: "from-teal-500 to-cyan-400" },
  { title: "Travel Website", desc: "Website du lịch đặt phòng & tour", url: "https://website-travel-kappa.vercel.app/login", color: "from-indigo-500 to-blue-400" },
  { title: "Furniture Shop", desc: "Cửa hàng nội thất trực tuyến", url: "https://website-furniture-plum.vercel.app/", color: "from-stone-500 to-neutral-400" },
];

function PortfolioSection() {
  return (
    <section id="portfolio" className="relative min-h-screen w-full bg-white text-gray-900 overflow-hidden flex flex-col items-center justify-center py-24 md:py-32">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-blue-600/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-[1200px] mx-auto px-6 text-center mb-16 relative z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[100px] md:text-[180px] font-black text-gray-900/[0.03] tracking-widest select-none pointer-events-none uppercase">
          Projects
        </div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-[11px] font-black uppercase tracking-[0.6em] text-blue-600/60 mb-6 ml-2">Sản phẩm tiêu biểu</p>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-black text-gray-900 leading-[1.1] tracking-tighter mb-8">
            CÁC DỰ ÁN <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-[#2563EB] to-blue-600 bg-[length:200%_auto] animate-gradient-x">
              ĐỘT PHÁ
            </span>
          </h2>
          <div className="w-24 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent mx-auto"></div>
        </motion.div>
      </div>

      {/* 3D Carousel Implementation */}
      <div className="relative z-10 w-full">
        <ProjectCarousel3D
          isLight={true}
          projects={PROJECTS.map(p => ({
            ...p,
            category: p.desc?.split(' ')[0] || "Website"
          }))}
        />
      </div>

      <div className="max-w-[1200px] mx-auto px-6 text-center mt-8 relative z-10">
        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
          Scroll down for more details
        </p>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   STATS BAR — with count-up animation
   ═══════════════════════════════════════════════ */
const STATS = [
  { number: 120, suffix: "+", label: "Khách hàng yêu thích" },
  { number: 32, suffix: "+", label: "Dự án hoàn thành" },
  { number: 23, suffix: "+", label: "Chuyên gia có kỹ năng" },
  { number: 18, suffix: "", label: "Bài đăng công nghệ" },
];

function CountUp({ target, suffix }: { target: number; suffix: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const duration = 2000;
          const start = performance.now();

          const animate = (now: number) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            // easeOutQuart
            const eased = 1 - Math.pow(1 - progress, 4);
            setCount(Math.floor(eased * target));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, hasAnimated]);

  return (
    <div ref={ref} className="text-4xl md:text-5xl font-black text-white mb-2 tabular-nums">
      {count}{suffix}
    </div>
  );
}

function StatsBar() {
  return (
    <div className="bg-[#2563EB]">
      <div className="max-w-[1200px] mx-auto px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-8">
        {STATS.map((s) => (
          <div key={s.label} className="text-center">
            <CountUp target={s.number} suffix={s.suffix} />
            <div className="text-xs font-semibold text-white/70 uppercase tracking-[0.15em]">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   TEAM SECTION
   ═══════════════════════════════════════════════ */
const TEAM = [
  {
    name: "TRẦN VĂN THUẦN",
    role: "CEO & Founder",
    bio: "Sinh viên xuất sắc tại ĐH FPT Đà Nẵng, Nhà vô địch cuộc thi Web Design Innovation 2026. Founder cộng đồng hơn 1.000 sinh viên IT và nền tảng EzLuyenThi. Thuần là người định hướng chiến lược và trực tiếp dẫn dắt các dự án trọng điểm tại DUO TECH.",
    image: "/thuan.jpg",
    social: {
      fb: "https://www.facebook.com/tran.van.thuan.499718",
      gh: "https://github.com/Tranvanthuan1805"
    }
  },
  {
    name: "LÊ NGUYÊN QUỐC KHÁNH",
    role: "CTO & Co-founder",
    bio: "Chuyên gia kiến trúc hệ thống và giải pháp công nghệ. Đồng sáng lập DUO TECH với đam mê tạo ra các sản phẩm phần mềm đột phá. Khánh chịu trách nhiệm về hạ tầng kỹ thuật, bảo mật và tối ưu hóa hiệu năng cho mọi giải pháp mà DUO TECH cung cấp.",
    image: "/Khanh-removebg-preview.png",
    social: {
      fb: "https://www.facebook.com/khanh.kevin.144181",
      gh: "https://github.com/khanh020905"
    }
  }
];

function TeamSection() {
  return (
    <section id="team" className="pt-12 pb-32 bg-[#FDFBF6] overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="mb-16 flex flex-col items-center">
          <div className="w-px h-12 bg-gray-200 mb-6"></div>
          <p className="text-[11px] font-black uppercase tracking-[0.5em] text-blue-600/60 mb-4">The Founders</p>
          <h2 className="text-4xl md:text-6xl font-black text-gray-900 tracking-tighter text-center leading-[1.1]">
            ĐỘI NGŨ <br />
            <span className="text-blue-600 uppercase">CHÚNG TÔI</span>
          </h2>
        </div>

        <div className="space-y-32 md:space-y-48">
          {TEAM.map((member, i) => (
            <div
              key={member.name}
              className={`flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-16 md:gap-24`}
            >
              {/* Text Content */}
              <motion.div
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="flex-1 text-center md:text-left"
              >
                <h3 className="text-3xl md:text-5xl font-black text-gray-900 mb-6 leading-tight tracking-tighter">
                  {member.name.split(' ').map((word, idx) => (
                    <span key={idx} className={idx === member.name.split(' ').length - 1 ? "text-blue-600" : ""}>{word} </span>
                  ))}
                </h3>
                <div className="flex flex-col md:flex-row md:items-center gap-4 mb-8">
                  <span className="px-5 py-2 rounded-full border border-gray-200 text-xs font-bold uppercase tracking-widest text-gray-500 bg-white shadow-sm inline-block">
                    {member.role}
                  </span>
                  <div className="flex gap-4 justify-center md:justify-start">
                    <a href={member.social.fb} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white border border-gray-100 flex items-center justify-center text-gray-400 hover:bg-[#1877F2] hover:text-white transition-all shadow-sm">
                      <Facebook size={16} />
                    </a>
                    <a href={member.social.gh} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white border border-gray-100 flex items-center justify-center text-gray-400 hover:bg-gray-900 hover:text-white transition-all shadow-sm">
                      <Github size={16} />
                    </a>
                  </div>
                </div>
                <p className="text-lg md:text-xl text-gray-400 leading-relaxed font-medium italic">
                  "{member.bio}"
                </p>
              </motion.div>

              {/* Portrait with Blob */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8, rotate: i % 2 === 0 ? 5 : -5 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                className="flex-1 relative"
              >
                <div className="relative w-72 h-72 md:w-[480px] md:h-[480px] mx-auto">
                  {/* Liquid Blob Background */}
                  <motion.div
                    animate={{
                      borderRadius: ["60% 40% 30% 70%/60% 30% 70% 40%", "45% 55% 50% 50%/50% 50% 50% 50%", "60% 40% 30% 70%/60% 30% 70% 40%"],
                      rotate: [0, 5, 0]
                    }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                    className={`absolute inset-0 ${i === 0 ? 'bg-[#7B61FF]' : 'bg-white shadow-xl'} opacity-90 shadow-2xl`}
                  ></motion.div>

                  {/* Portrait cutout (Image) */}
                  <div className="absolute inset-4 overflow-hidden rounded-[40%_60%_70%_30%/40%_40%_60%_60%] group">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-all duration-1000"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                  </div>

                  {/* Accent Circle */}
                  <div className="absolute -top-4 -right-4 w-12 h-12 bg-yellow-400 rounded-full animate-bounce-slow shadow-lg border-4 border-white"></div>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   CONTACT SECTION
   ═══════════════════════════════════════════════ */
function ContactSection() {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16">
          {/* Form */}
          <div>
            <h2 className="text-2xl md:text-[32px] font-bold text-gray-900 mb-2">Bạn cần tư vấn giải pháp?</h2>
            <p className="text-sm text-gray-500 mb-8">Tiếp cận với các dịch vụ công nghệ đáng tin cậy nhất.</p>

            <div className="space-y-5">
              <div>
                <label className="text-xs text-gray-400 font-medium mb-1 block">Tên người gửi</label>
                <input type="text" placeholder="Họ và tên *" className="w-full border-b-2 border-gray-200 focus:border-[#2563EB] outline-none py-2.5 text-sm text-gray-700 transition-colors bg-transparent" />
              </div>
              <div>
                <label className="text-xs text-gray-400 font-medium mb-1 block">Địa chỉ email</label>
                <input type="email" placeholder="Email *" className="w-full border-b-2 border-gray-200 focus:border-[#2563EB] outline-none py-2.5 text-sm text-gray-700 transition-colors bg-transparent" />
              </div>
              <div>
                <label className="text-xs text-gray-400 font-medium mb-1 block">Giải pháp yêu cầu</label>
                <select className="w-full border-b-2 border-gray-200 focus:border-[#2563EB] outline-none py-2.5 text-sm text-gray-700 transition-colors bg-transparent appearance-none">
                  <option>Ứng dụng Web</option>
                  <option>Ứng dụng Mobile</option>
                  <option>Giải pháp AI</option>
                  <option>Tư vấn công nghệ</option>
                </select>
              </div>
              <div>
                <label className="text-xs text-gray-400 font-medium mb-1 block">Mô Tả</label>
                <textarea rows={4} placeholder="Hãy mô tả những gì bạn cần." className="w-full border-2 border-gray-200 focus:border-[#2563EB] outline-none p-3 text-sm text-gray-700 rounded-lg transition-colors bg-transparent resize-none" />
              </div>
              <button className="px-8 py-3 bg-[#2563EB] text-white text-sm font-bold rounded-md hover:bg-blue-700 transition-colors">
                Gửi
              </button>
            </div>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col justify-center">
            <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider mb-2">Tiếp cận ngay</p>
            <div className="text-3xl md:text-4xl font-black text-[#2563EB] mb-1">0335 111 783</div>
            <p className="text-sm font-semibold text-gray-700 mb-4">MR THUẦN</p>
            <p className="text-sm text-gray-500 leading-relaxed mb-4">
              Khu đô thị FPT, Ngũ Hành Sơn, Đà Nẵng
            </p>
            <p className="text-sm text-gray-500 leading-relaxed mb-8">
              Bắt đầu hợp tác với chúng tôi trong khi tìm ra giải pháp tốt nhất dựa trên nhu cầu của bạn.
            </p>
            <a href="https://maps.google.com/?q=Khu+do+thi+FPT+Da+Nang" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 text-[#2563EB] text-sm font-semibold hover:underline bg-blue-50 px-5 py-3 rounded-lg w-fit">
              <MapPin size={18} />
              Xem trên bản đồ Google
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   FOOTER
   ═══════════════════════════════════════════════ */
function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          <div>
            <div className="mb-4">
              <DuoTechLogo size="md" />
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Kiến tạo giải pháp công nghệ đột phá cho doanh nghiệp Việt Nam. Chuyên Web, AI, và phần mềm quản trị.
            </p>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-4">Dịch vụ</h4>
            <ul className="space-y-2.5">
              {["Lập trình Web", "Giải pháp AI", "Ứng dụng Mobile", "Tư vấn công nghệ"].map((l) => (
                <li key={l}><a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-4">Công ty</h4>
            <ul className="space-y-2.5">
              {["Giới thiệu", "Dự án", "Blog", "Tuyển dụng"].map((l) => (
                <li key={l}><a href={l === "Giới thiệu" ? "#about" : (l === "Dự án" ? "#portfolio" : "#")} className="text-sm text-gray-400 hover:text-white transition-colors">{l}</a></li>
              ))}
              <li><a href="/team" className="text-sm text-gray-400 hover:text-white transition-colors">Đội ngũ lãnh đạo</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-4">Liên hệ</h4>
            <ul className="space-y-2.5">
              <li><a href="mailto:duotechcompany.hr@gmail.com" className="text-sm text-gray-400 hover:text-white transition-colors">duotechcompany.hr@gmail.com</a></li>
              <li><a href="tel:0335111783" className="text-sm text-gray-400 hover:text-white transition-colors">0335 111 783 — MR Thuần</a></li>
              <li><span className="text-sm text-gray-400">Khu đô thị FPT, Đà Nẵng</span></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <span>© 2026 DUO TECH. All rights reserved.</span>
          <span>Crafted with 💙 in Vietnam</span>
        </div>
      </div>
    </footer>
  );
}

/* ═══════════════════════════════════════════════
   SCROLL TO TOP BUTTON
   ═══════════════════════════════════════════════ */
function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  if (!isVisible) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-6 right-6 w-12 h-12 rounded-full bg-[#2563EB] text-white flex items-center justify-center shadow-lg hover:bg-blue-700 transition-all z-50 animate-in fade-in zoom-in duration-300"
      aria-label="Scroll to top"
    >
      <ArrowRight size={18} className="-rotate-90" />
    </button>
  );
}

/* ═══════════════════════════════════════════════
   MAIN PAGE
   ═══════════════════════════════════════════════ */
/* ═══════════════════════════════════════════════
   FLOATING CONTACT SIDEBAR
   ═══════════════════════════════════════════════ */
function FloatingContact() {
  return (
    <div className="fixed right-4 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-3">
      {/* Phone */}
      <a
        href="tel:0335111783"
        className="group relative w-12 h-12 rounded-full bg-[#2563EB] text-white flex items-center justify-center shadow-lg hover:scale-110 transition-transform animate-bounce-slow"
        title="Gọi: 0335 111 783"
      >
        <Phone size={20} />
        <span className="absolute right-14 bg-gray-900 text-white text-xs font-semibold px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          0335 111 783
        </span>
        <span className="absolute inset-0 rounded-full bg-[#2563EB] animate-ping opacity-30" />
      </a>

      {/* Zalo */}
      <a
        href="https://zalo.me/0335111783"
        target="_blank"
        rel="noopener noreferrer"
        className="group relative w-12 h-12 rounded-full bg-[#0068FF] text-white flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
        title="Chat Zalo"
      >
        <svg className="w-5 h-5 fill-white" viewBox="0 0 48 48"><path d="M24 4C12.954 4 4 12.954 4 24s8.954 20 20 20 20-8.954 20-20S35.046 4 24 4zm-3.2 28.4H17.2V20h3.6v12.4zm7.2 0H24.4V24h3.6v8.4zm7.2 0H31.6V15.6h3.6v16.8z" /></svg>
        <span className="absolute right-14 bg-gray-900 text-white text-xs font-semibold px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          Chat Zalo
        </span>
      </a>

      {/* Gmail */}
      <a
        href="mailto:duotechcompany.hr@gmail.com"
        className="group relative w-12 h-12 rounded-full bg-[#EA4335] text-white flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
        title="Email"
      >
        <Mail size={20} />
        <span className="absolute right-14 bg-gray-900 text-white text-xs font-semibold px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          duotechcompany.hr@gmail.com
        </span>
      </a>
    </div>
  );
}

export default function Home() {
  return (
    <main className="w-full bg-white">
      <HeroMain />
      <ServicesSection />
      <AboutSection />
      <PortfolioSection />
      <StatsBar />
      <TeamSection />
      <ContactSection />
      <Footer />
      <FloatingContact />
      <ScrollToTop />
    </main>
  );
}
