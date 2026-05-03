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
import HorizontalServices from "@/components/HorizontalServices";
import StackedProjects from '@/components/StackedProjects';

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

/* ═══════════════════════════════════════════════
   STATS BAR — with count-up animation
   ═══════════════════════════════════════════════ */

/* ═══════════════════════════════════════════════
   TEAM SECTION
   ═══════════════════════════════════════════════ */
const TEAM = [
  {
    name: "TRẦN VĂN THUẦN",
    role: "CEO & Founder",
    bio: "Sinh viên giỏi tại ĐH FPT Đà Nẵng, Nhà vô địch cuộc thi Web Design Innovation 2026. Founder cộng đồng hơn 1.000 sinh viên IT và nền tảng EzLuyenThi. Thuần là người định hướng chiến lược và trực tiếp dẫn dắt các dự án trọng điểm tại DUO TECH.",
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
    image: "/quockhanh-image-removbg.png",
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
                    className={`absolute inset-0 ${i === 0 ? 'bg-[#7B61FF]' : 'bg-[#E8F5E9] shadow-xl'} opacity-90 shadow-2xl`}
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
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    solution: 'Ứng dụng Web',
    description: ''
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    setStatus('loading');
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (res.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', solution: 'Ứng dụng Web', description: '' });
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        console.error('Server Error:', data.error);
        setStatus('error');
      }
    } catch (err) {
      console.error('Fetch Error:', err);
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16">
          {/* Form */}
          <div>
            <h2 className="text-2xl md:text-[32px] font-bold text-gray-900 mb-2">Bạn cần tư vấn giải pháp?</h2>
            <p className="text-sm text-gray-500 mb-8">Tiếp cận với các dịch vụ công nghệ đáng tin cậy nhất.</p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="text-xs text-gray-400 font-medium mb-1 block">Tên người gửi</label>
                <input 
                  type="text" 
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Họ và tên *" 
                  className="w-full border-b-2 border-gray-200 focus:border-[#2563EB] outline-none py-2.5 text-sm text-gray-700 transition-colors bg-transparent" 
                />
              </div>
              <div>
                <label className="text-xs text-gray-400 font-medium mb-1 block">Địa chỉ email</label>
                <input 
                  type="email" 
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="Email *" 
                  className="w-full border-b-2 border-gray-200 focus:border-[#2563EB] outline-none py-2.5 text-sm text-gray-700 transition-colors bg-transparent" 
                />
              </div>
              <div>
                <label className="text-xs text-gray-400 font-medium mb-1 block">Giải pháp yêu cầu</label>
                <select 
                  value={formData.solution}
                  onChange={(e) => setFormData({ ...formData, solution: e.target.value })}
                  className="w-full border-b-2 border-gray-200 focus:border-[#2563EB] outline-none py-2.5 text-sm text-gray-700 transition-colors bg-transparent appearance-none"
                >
                  <option>Ứng dụng Web</option>
                  <option>Ứng dụng Mobile</option>
                  <option>Giải pháp AI</option>
                  <option>Tư vấn công nghệ</option>
                </select>
              </div>
              <div>
                <label className="text-xs text-gray-400 font-medium mb-1 block">Mô Tả</label>
                <textarea 
                  rows={4} 
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Hãy mô tả những gì bạn cần." 
                  className="w-full border-2 border-gray-200 focus:border-[#2563EB] outline-none p-3 text-sm text-gray-700 rounded-lg transition-colors bg-transparent resize-none" 
                />
              </div>
              
              <div className="flex items-center gap-4">
                <button 
                  type="submit"
                  disabled={status === 'loading'}
                  className="px-8 py-3 bg-[#2563EB] text-white text-sm font-bold rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50"
                >
                  {status === 'loading' ? 'Đang gửi...' : 'Gửi'}
                </button>
                
                {status === 'success' && (
                  <p className="text-sm text-green-600 font-medium animate-in fade-in slide-in-from-left-2">
                    ✓ Đã gửi thành công! Chúng tôi sẽ liên hệ sớm.
                  </p>
                )}
                {status === 'error' && (
                  <p className="text-sm text-red-600 font-medium animate-in fade-in slide-in-from-left-2">
                    ✕ Có lỗi xảy ra. Vui lòng thử lại.
                  </p>
                )}
              </div>
            </form>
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
      <HorizontalServices />
      <AboutSection />
      <StackedProjects />
      <TeamSection />
      <ContactSection />
      <Footer />
      <FloatingContact />
      <ScrollToTop />
    </main>
  );
}
