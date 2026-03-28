"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export default function Navbar() {
  const { locale, t, setLocale } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);

  const navLinks = [
    { 
      href: "#hero", 
      label: locale === "vi" ? "Trang chủ" : "Home",
      hasSub: false
    },
    { 
      href: "#services", 
      label: locale === "vi" ? "Dịch vụ" : "Products", 
      hasSub: true,
      subItems: t.services.items.map((item) => ({
        label: item.title,
        subtitle: item.subtitle,
        href: "#services"
      }))
    },
    { 
      href: "#portfolio", 
      label: locale === "vi" ? "Dự án" : "Features",
      hasSub: true,
      subItems: [
        { label: "Web Apps", subtitle: "Next.js Solutions", href: "#portfolio" },
        { label: "AI Integration", subtitle: "Neural Models", href: "#portfolio" },
      ]
    },
    { 
      href: "#pricing", 
      label: locale === "vi" ? "Bảng giá" : "Plans",
      hasSub: true,
      subItems: t.pricing.plans.map(plan => ({
        label: plan.name,
        subtitle: plan.price,
        href: "#pricing"
      }))
    },
    { 
      href: "#why-us", 
      label: locale === "vi" ? "Giới thiệu" : "About",
      hasSub: true,
      subItems: [
        { label: "Our Story", subtitle: "The DuoTech Journey", href: "#why-us" },
        { label: "Team", subtitle: "Founders & Vision", href: "#why-us" },
      ]
    }
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "bg-[#0f1115]/95 backdrop-blur-xl border-b border-white/5 py-3 shadow-2xl" : "bg-transparent py-6"}`}>
        <div className="max-w-[1240px] mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-10">
            <a href="#" className="group flex items-center gap-3">
              <div className="w-12 h-12 bg-[#f5c542] rounded-[18px] flex items-center justify-center font-black text-2xl text-black shadow-[0_0_30px_rgba(245,197,66,0.3)] group-hover:scale-105 transition-transform">
                D
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-black text-white tracking-tighter leading-none">DuoTech</span>
                <span className="text-[10px] font-bold text-[#f5c542] tracking-[0.3em] uppercase mt-1 leading-none">AI SOLUTIONS</span>
              </div>
            </a>

            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <div 
                  key={link.label} 
                  className="relative group/nav py-2"
                  onMouseEnter={() => setHoveredLink(link.label)}
                  onMouseLeave={() => setHoveredLink(null)}
                >
                  <a
                    href={link.href}
                    className="flex items-center gap-1 text-[15px] font-bold text-white/70 hover:text-white transition-all tracking-tight"
                  >
                    {link.label}
                    {link.hasSub && (
                      <ChevronDown className="w-3.5 h-3.5 opacity-40 transition-transform group-hover/nav:rotate-180" />
                    )}
                  </a>

                  {link.hasSub && (
                    <div className="absolute top-full left-0 mt-2 opacity-0 invisible group-hover/nav:opacity-100 group-hover/nav:visible transition-all duration-300">
                      <div className="bg-[#1a1d23] border border-white/10 rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.5)] overflow-hidden p-3 min-w-[240px]">
                        {link.subItems?.map((sub, i) => (
                          <a key={i} href={sub.href} className="group/sub flex flex-col px-4 py-3 rounded-xl hover:bg-white/5 transition-all">
                            <span className="text-[14px] font-bold text-white group-hover/sub:text-[#f5c542] transition-colors">{sub.label}</span>
                            <span className="text-[11px] text-white/40 mt-0.5">{sub.subtitle}</span>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden lg:flex items-center gap-4 mr-2 text-white/40 text-[11px] font-black tracking-widest">
              <button onClick={() => setLocale("vi")} className={`hover:text-[#f5c542] transition-colors ${locale === "vi" ? "text-[#f5c542]" : ""}`}>VN</button>
              <span className="opacity-20">/</span>
              <button onClick={() => setLocale("en")} className={`hover:text-[#f5c542] transition-colors ${locale === "en" ? "text-[#f5c542]" : ""}`}>EN</button>
            </div>
            
            <a href="#contact" className="hidden sm:block text-[15px] font-bold text-white/80 hover:text-white transition-all mr-2">
              Login
            </a>
            
            <a href="#contact" className="bg-white text-black px-8 py-3.5 rounded-full text-[15px] font-black tracking-tight hover:bg-[#f5c542] transition-all transform hover:-translate-y-1 active:scale-95 shadow-[0_10px_30px_rgba(255,255,255,0.1)]">
              Start now
            </a>

            <button
              onClick={() => setOpen(!open)}
              className="lg:hidden p-2 text-white hover:bg-white/5 rounded-xl transition-colors"
            >
              {open ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            className="fixed inset-0 z-[60] bg-[#0f1115] lg:hidden"
          >
            <div className="flex flex-col h-full p-8">
              <div className="flex items-center justify-between mb-12">
                <div className="w-12 h-12 bg-[#f5c542] rounded-xl flex items-center justify-center font-black text-2xl text-black">D</div>
                <button onClick={() => setOpen(false)} className="p-2 text-white"><X className="w-10 h-10" /></button>
              </div>
              <div className="flex flex-col gap-8">
                {navLinks.map((link) => (
                  <a key={link.label} href={link.href} onClick={() => setOpen(false)} className="text-4xl font-black text-white hover:text-[#f5c542] tracking-tighter transition-colors">
                    {link.label}
                  </a>
                ))}
              </div>
              <div className="mt-auto pt-10 border-t border-white/10">
                <a href="#contact" onClick={() => setOpen(false)} className="bg-[#f5c542] text-black w-full py-6 rounded-full text-center font-black text-2xl shadow-xl">
                  Start now
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
