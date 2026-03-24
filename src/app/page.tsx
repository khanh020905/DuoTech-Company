"use client";

import { useState, useEffect, useRef } from "react";
import {
  MapPin, Clock, Phone, Search, ChevronDown, ArrowRight,
  Monitor, Smartphone, Brain, Globe, ShoppingCart, Box,
  CheckCircle2, Play, ChevronLeft, ChevronRight,
  Mail, Users, Award, Zap, ExternalLink,
} from "lucide-react";
import DuoTechLogo from "@/components/DuoTechLogo";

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
function HeaderTop() {
  const [current, setCurrent] = useState(0);
  const [isSliding, setIsSliding] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setIsSliding(true);
      setTimeout(() => {
        setCurrent((prev) => (prev + 1) % INFO_ITEMS.length);
        setIsSliding(false);
      }, 400);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  // Show 3 items at a time
  const visible = [
    INFO_ITEMS[current % INFO_ITEMS.length],
    INFO_ITEMS[(current + 1) % INFO_ITEMS.length],
    INFO_ITEMS[(current + 2) % INFO_ITEMS.length],
  ];

  return (
    <div className="bg-white border-b border-gray-100">
      <div className="max-w-[1200px] mx-auto px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <DuoTechLogo size="md" />

        {/* Info Ticker — shows 3 at a time, slides horizontally */}
        <div className="hidden lg:flex items-center gap-8 overflow-hidden">
          {visible.map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={`${item.title}-${current}-${i}`}
                className={`flex items-center gap-2.5 text-sm text-gray-600 transition-all duration-400 ${
                  isSliding
                    ? "-translate-x-full opacity-0"
                    : "translate-x-0 opacity-100"
                }`}
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <div className="w-9 h-9 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0">
                  <Icon size={16} className="text-[#2563EB]" />
                </div>
                <div className="min-w-0">
                  <div className="font-semibold text-gray-800 text-[13px] whitespace-nowrap">{item.title}</div>
                  <div className="text-xs text-gray-400 whitespace-nowrap">{item.sub}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Social — Real Platform Icons */}
        <div className="hidden lg:flex items-center gap-2.5">
          {/* Facebook */}
          <a href="https://www.facebook.com/profile.php?id=61576532903836" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center hover:bg-[#1877F2] group transition-colors" title="Facebook">
            <svg className="w-4 h-4 fill-gray-500 group-hover:fill-white transition-colors" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
          </a>
          {/* Zalo */}
          <a href="https://zalo.me/0335111783" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center hover:bg-[#0068FF] group transition-colors" title="Zalo">
            <svg className="w-4 h-4 fill-gray-500 group-hover:fill-white transition-colors" viewBox="0 0 48 48"><path d="M24 4C12.954 4 4 12.954 4 24s8.954 20 20 20 20-8.954 20-20S35.046 4 24 4zm7.2 28.4h-3.6v-5.2h-7.2v5.2h-3.6V15.6h3.6v8h7.2v-8h3.6v16.8z"/></svg>
          </a>
          {/* Instagram */}
          <a href="https://www.instagram.com/duotech.vn" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gradient-to-br hover:from-[#f09433] hover:via-[#e6683c] hover:to-[#bc1888] group transition-all" title="Instagram">
            <svg className="w-4 h-4 fill-gray-500 group-hover:fill-white transition-colors" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
          </a>
          {/* LinkedIn */}
          <a href="https://www.linkedin.com/company/duotech" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center hover:bg-[#0A66C2] group transition-colors" title="LinkedIn">
            <svg className="w-4 h-4 fill-gray-500 group-hover:fill-white transition-colors" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
          </a>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   MAIN NAVIGATION
   ═══════════════════════════════════════════════ */
function MainNav() {
  const links = [
    { label: "Trang chủ", href: "#" },
    { label: "Sản phẩm", href: "#portfolio", hasSub: true },
    { label: "Dịch vụ", href: "#services", hasSub: true },
    { label: "Giới thiệu", href: "#about" },
    { label: "Tin tức", href: "#" },
    { label: "Liên hệ", href: "#contact" },
  ];

  return (
    <nav className="bg-[#2563EB] sticky top-0 z-50">
      <div className="max-w-[1200px] mx-auto px-6 flex items-center justify-between h-[52px]">
        <ul className="hidden md:flex items-center gap-0">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                className="flex items-center gap-1 px-5 h-[52px] text-white/90 hover:text-white hover:bg-white/10 transition-colors text-[14px] font-medium"
              >
                {l.label}
                {l.hasSub && <ChevronDown size={14} className="opacity-60" />}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center bg-white/10 rounded-md overflow-hidden">
            <input
              type="text"
              placeholder="Tìm kiếm..."
              className="bg-transparent text-white placeholder-white/40 px-3 py-1.5 text-sm w-[140px] outline-none"
            />
            <button className="px-3 py-1.5 text-white/70 hover:text-white transition-colors">
              <Search size={16} />
            </button>
          </div>
          <div className="flex items-center gap-1 bg-white/10 rounded-md px-2 py-1">
            <button className="flex items-center gap-1 px-2 py-1 rounded hover:bg-white/15 transition-colors" title="Tiếng Việt">
              <img src="https://flagcdn.com/w40/vn.png" alt="Tiếng Việt" className="w-5 h-3.5 object-cover rounded-sm" />
            </button>
            <button className="flex items-center gap-1 px-2 py-1 rounded hover:bg-white/15 transition-colors" title="English">
              <img src="https://flagcdn.com/w40/gb.png" alt="English" className="w-5 h-3.5 object-cover rounded-sm" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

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
        <rect x="8" y="12" width="48" height="36" rx="3" stroke="#2563EB" strokeWidth="2" fill="#EFF6FF"/>
        <rect x="12" y="16" width="40" height="26" rx="1" fill="#DBEAFE"/>
        <rect x="16" y="20" width="14" height="3" rx="1" fill="#2563EB" opacity="0.6"/>
        <rect x="16" y="26" width="20" height="2" rx="1" fill="#93C5FD"/>
        <rect x="16" y="31" width="16" height="2" rx="1" fill="#93C5FD"/>
        <rect x="16" y="36" width="10" height="2" rx="1" fill="#93C5FD"/>
        <rect x="26" y="50" width="12" height="3" rx="1" fill="#2563EB" opacity="0.4"/>
        <path d="M56 20L72 28L56 36" stroke="#C4B5A0" strokeWidth="2" fill="none" strokeLinecap="round"/>
        <circle cx="64" cy="56" r="12" stroke="#C4B5A0" strokeWidth="1.5" fill="#FEF3C7" opacity="0.5"/>
        <rect x="58" y="52" width="12" height="8" rx="1" fill="none" stroke="#C4B5A0" strokeWidth="1.5"/>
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
        <rect x="22" y="8" width="36" height="64" rx="6" stroke="#2563EB" strokeWidth="2" fill="#EFF6FF"/>
        <rect x="26" y="16" width="28" height="44" rx="2" fill="#DBEAFE"/>
        <circle cx="40" cy="66" r="3" fill="#2563EB" opacity="0.4"/>
        <rect x="34" y="10" width="12" height="3" rx="1.5" fill="#93C5FD"/>
        <rect x="30" y="22" width="20" height="10" rx="2" fill="#2563EB" opacity="0.15"/>
        <rect x="30" y="36" width="12" height="3" rx="1" fill="#93C5FD"/>
        <rect x="30" y="42" width="18" height="2" rx="1" fill="#93C5FD" opacity="0.5"/>
        <rect x="30" y="47" width="14" height="2" rx="1" fill="#93C5FD" opacity="0.5"/>
        <path d="M62 30L68 36L74 24" stroke="#C4B5A0" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
        <circle cx="14" cy="44" r="6" stroke="#C4B5A0" strokeWidth="1.5" fill="none"/>
        <path d="M12 42L14 46L18 40" stroke="#C4B5A0" strokeWidth="1.5" strokeLinecap="round"/>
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
        <circle cx="40" cy="32" r="18" stroke="#2563EB" strokeWidth="2" fill="#EFF6FF"/>
        <circle cx="34" cy="28" r="3" fill="#2563EB" opacity="0.5"/>
        <circle cx="46" cy="28" r="3" fill="#2563EB" opacity="0.5"/>
        <path d="M32 36C32 36 36 42 40 42C44 42 48 36 48 36" stroke="#2563EB" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="58" cy="18" r="5" fill="#DBEAFE" stroke="#93C5FD" strokeWidth="1.5"/>
        <circle cx="58" cy="18" r="2" fill="#2563EB" opacity="0.6"/>
        <path d="M30 52L40 56L50 52" stroke="#C4B5A0" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M24 58L40 64L56 58" stroke="#C4B5A0" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M20 64L40 72L60 64" stroke="#C4B5A0" strokeWidth="1.5" strokeLinecap="round" opacity="0.5"/>
      </svg>
    ),
  },
  {
    title: "Du lịch thông minh",
    desc: "Triển khai hệ thống du lịch thông minh nhanh chóng và hiệu quả dựa trên các nền tảng công nghệ mạnh mẽ: thực tế ảo(VR), chatbot, AI agent.",
    detail: "Hệ thống đặt tour trực tuyến, quản lý booking, tích hợp bản đồ thông minh, thanh toán đa kênh. Hỗ trợ VR tour 360°, chatbot tư vấn tự động, hệ thống gợi ý AI dựa trên sở thích người dùng.",
    features: ["Đặt tour trực tuyến", "VR Tour 360°", "AI Recommendation", "Chatbot tư vấn"],
    img: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=400&q=80",
    svg: (
      <svg viewBox="0 0 80 80" fill="none" className="w-full h-full">
        <circle cx="40" cy="40" r="24" stroke="#2563EB" strokeWidth="2" fill="#EFF6FF"/>
        <ellipse cx="40" cy="40" rx="24" ry="10" stroke="#93C5FD" strokeWidth="1.5" fill="none"/>
        <ellipse cx="40" cy="40" rx="10" ry="24" stroke="#93C5FD" strokeWidth="1.5" fill="none"/>
        <circle cx="40" cy="40" r="4" fill="#2563EB" opacity="0.5"/>
        <circle cx="54" cy="28" r="3" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1"/>
        <circle cx="26" cy="52" r="3" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1"/>
        <path d="M62 18L72 12" stroke="#C4B5A0" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M66 14L70 16" stroke="#C4B5A0" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="12" cy="24" r="4" fill="none" stroke="#C4B5A0" strokeWidth="1.5"/>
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
        <rect x="16" y="16" width="32" height="40" rx="3" stroke="#2563EB" strokeWidth="2" fill="#EFF6FF"/>
        <rect x="20" y="24" width="24" height="16" rx="2" fill="#DBEAFE"/>
        <path d="M26 32L32 32" stroke="#2563EB" strokeWidth="2" strokeLinecap="round"/>
        <path d="M26 36L38 36" stroke="#93C5FD" strokeWidth="1.5" strokeLinecap="round"/>
        <rect x="20" y="44" width="10" height="6" rx="1" fill="#2563EB" opacity="0.2"/>
        <rect x="34" y="44" width="10" height="6" rx="1" fill="#2563EB" opacity="0.2"/>
        <path d="M52 28H64C66 28 68 30 68 32V52C68 54 66 56 64 56H52" stroke="#C4B5A0" strokeWidth="1.5" fill="none"/>
        <path d="M56 36L62 36" stroke="#C4B5A0" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M56 42L60 42" stroke="#C4B5A0" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="60" cy="20" r="5" fill="#FEF3C7" stroke="#C4B5A0" strokeWidth="1.5"/>
        <path d="M58 20L60 22L64 18" stroke="#C4B5A0" strokeWidth="1.5" strokeLinecap="round"/>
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
        <path d="M40 10L68 26V58L40 74L12 58V26L40 10Z" stroke="#2563EB" strokeWidth="2" fill="#EFF6FF"/>
        <path d="M40 10V42M40 42L68 26M40 42L12 26" stroke="#93C5FD" strokeWidth="1.5"/>
        <path d="M40 42V74" stroke="#2563EB" strokeWidth="1.5" opacity="0.4"/>
        <circle cx="40" cy="42" r="4" fill="#2563EB" opacity="0.3"/>
        <circle cx="40" cy="10" r="3" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1"/>
        <circle cx="68" cy="26" r="3" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1"/>
        <circle cx="12" cy="26" r="3" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1"/>
        <path d="M70 60L76 56" stroke="#C4B5A0" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M72 64L76 62" stroke="#C4B5A0" strokeWidth="1.5" strokeLinecap="round" opacity="0.5"/>
      </svg>
    ),
  },
];

function ServicesSection() {
  const [selected, setSelected] = useState<number | null>(null);
  const service = selected !== null ? SERVICES[selected] : null;

  return (
    <section id="services" className="pt-0 pb-20 bg-white">
      {/* Hero Branding */}
      <div className="bg-gradient-to-b from-[#f0f4ff] to-white pt-10 pb-16 mb-10">
        <div className="max-w-[1200px] mx-auto px-6 text-center">
          <div className="mb-4"><DuoTechLogo size="lg" /></div>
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
              className="group bg-white rounded-xl border border-gray-100 p-8 text-center hover:shadow-lg transition-all duration-300 flex flex-col items-center cursor-pointer"
            >
              <div className="w-24 h-24 mb-6">
                {s.svg}
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">{s.title}</h3>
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
                <a href="#contact" onClick={() => setSelected(null)} className="px-6 py-3 bg-[#2563EB] text-white text-sm font-bold rounded-lg hover:bg-blue-700 transition-colors">
                  Liên hệ tư vấn
                </a>
                <button onClick={() => setSelected(null)} className="px-6 py-3 border-2 border-gray-200 text-gray-600 text-sm font-semibold rounded-lg hover:border-gray-300 transition-colors">
                  Đóng
                </button>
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
            Sinh viên FPT — <em className="not-italic text-[#2563EB] font-bold italic">Nhà vô địch</em> tạo nên DUO TECH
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
    <section id="portfolio" className="py-20 bg-white overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6 text-center mb-12">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gray-400 mb-3">Sản phẩm</p>
        <h2 className="text-3xl md:text-[38px] font-bold text-gray-900 leading-tight">
          Phần mềm <em className="not-italic text-[#2563EB] font-bold italic">nổi bật</em>
        </h2>
      </div>

      {/* Infinite Marquee */}
      <div className="relative">
        {/* Gradient fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        {/* Track */}
        <div className="flex gap-6 animate-marquee hover:[animation-play-state:paused]">
          {[...PROJECTS, ...PROJECTS].map((p, idx) => (
            <a
              key={`${p.title}-${idx}`}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-shrink-0 w-[340px] bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
            >
              {/* Real screenshot thumbnail */}
              <div className={`aspect-[16/10] relative overflow-hidden bg-gradient-to-br ${p.color}`}>
                <img
                  src={`https://s.wordpress.com/mshots/v1/${encodeURIComponent(p.url)}?w=680&h=425`}
                  alt={p.title}
                  loading="lazy"
                  onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                  className="w-full h-full object-cover object-top relative z-[1] group-hover:scale-105 transition-transform duration-500"
                />
                {/* Fallback gradient overlay with title */}
                <div className="absolute inset-0 flex items-center justify-center z-0">
                  <div className="text-white text-center px-4">
                    <div className="w-10 h-10 mx-auto mb-2 rounded-lg bg-white/20 backdrop-blur-sm flex items-center justify-center text-xl">🌐</div>
                    <p className="text-xs font-medium text-white/80">{new URL(p.url).hostname}</p>
                  </div>
                </div>
              </div>

              <div className="p-5 text-left">
                <h3 className="text-base font-bold text-gray-900 mb-1 group-hover:text-[#2563EB] transition-colors">{p.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed mb-3">{p.desc}</p>
                <span className="text-[#2563EB] text-xs font-semibold inline-flex items-center gap-1">
                  Xem dự án <ArrowRight size={12} />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 text-center mt-12">
        <p className="text-sm text-gray-500">
          Bạn muốn các sản phẩm tương tự ?{" "}
          <a href="#contact" className="text-[#2563EB] font-semibold hover:underline">Liên hệ ngay!</a>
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
                <li key={l}><a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">{l}</a></li>
              ))}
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
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-6 right-6 w-12 h-12 rounded-full bg-[#2563EB] text-white flex items-center justify-center shadow-lg hover:bg-blue-700 transition-colors z-50"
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
        <svg className="w-5 h-5 fill-white" viewBox="0 0 48 48"><path d="M24 4C12.954 4 4 12.954 4 24s8.954 20 20 20 20-8.954 20-20S35.046 4 24 4zm-3.2 28.4H17.2V20h3.6v12.4zm7.2 0H24.4V24h3.6v8.4zm7.2 0H31.6V15.6h3.6v16.8z"/></svg>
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
      <ServicesSection />
      <AboutSection />
      <PortfolioSection />
      <StatsBar />
      <ContactSection />
      <Footer />
      <FloatingContact />
      <ScrollToTop />
    </main>
  );
}
