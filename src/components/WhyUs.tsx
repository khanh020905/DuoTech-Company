"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Zap, DollarSign, HeadphonesIcon, ShieldCheck, Phone, ArrowRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";

const featuresMeta = [
  { icon: Zap, color: "text-amber-500" },
  { icon: DollarSign, color: "text-green-500" },
  { icon: HeadphonesIcon, color: "text-primary" },
  { icon: ShieldCheck, color: "text-purple-500" },
];

export default function WhyUs() {
  const { t } = useI18n();
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: "-80px" });

  return (
    <section id="why-us" className="relative py-24 lg:py-40 bg-[#16191e]">
      <div className="max-w-[1240px] mx-auto px-6">
        {/* Founders Achievement Section - Modernized */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-40">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10 rounded-[32px] overflow-hidden shadow-[0_40px_80px_rgba(0,0,0,0.5)] border border-white/5">
              <img 
                src="/achievement.jpg" 
                alt="DuoTech FPT Achievement" 
                className="w-full h-auto object-cover grayscale hover:grayscale-0 transition-all duration-700" 
              />
            </div>
            {/* Decoration - Yellow Glow */}
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-[#f5c542]/10 rounded-full blur-[80px] -z-0"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-[#f5c542] text-black text-[11px] font-black uppercase tracking-[0.3em] px-4 py-1.5 rounded-full inline-block mb-8">
              {t.whyUs.founders.achievement}
            </div>
            <h2 className="text-4xl lg:text-6xl font-black text-white mb-10 leading-[1.05] tracking-tighter uppercase">
              {t.whyUs.founders.title}
            </h2>
            
            <div className="space-y-8 mb-12">
              {t.whyUs.founders.foundersList.map((founder, i) => (
                <div key={i} className="group border-b border-white/5 pb-8 last:border-0 hover:border-[#f5c542]/30 transition-all">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-2xl font-black text-white group-hover:text-[#f5c542] transition-colors tracking-tight">
                      {founder.name}
                    </h3>
                    <p className="text-[#f5c542] text-[10px] font-black uppercase tracking-[0.3em]">
                      {founder.role}
                    </p>
                  </div>
                  <p className="text-white/50 text-base leading-relaxed max-w-md">
                    {founder.bio}
                  </p>
                </div>
              ))}
            </div>

            <div className="bg-[#1a1d23] p-8 rounded-3xl border border-white/5 shadow-2xl mb-12 relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-[#f5c542]"></div>
              <h4 className="text-[10px] font-black text-[#f5c542] uppercase tracking-[0.4em] mb-4">
                {t.whyUs.founders.missionTitle}
              </h4>
              <p className="text-white font-medium italic text-xl leading-relaxed opacity-80 group-hover:opacity-100 transition-opacity">
                &quot;{t.whyUs.founders.missionDesc}&quot;
              </p>
            </div>

            <a 
              href="https://www.facebook.com/share/p/1Au2FSm7KE/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-4 text-white/50 font-black hover:text-[#f5c542] transition-all text-xs uppercase tracking-widest"
            >
              <span>{t.whyUs.founders.articleLink}</span>
              <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center group-hover:border-[#f5c542] transition-colors">
                <ArrowRight className="w-4 h-4" />
              </div>
            </a>
          </motion.div>
        </div>

        {/* Features Minimalist Overhaul */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <div className="text-[11px] font-black uppercase tracking-[0.5em] text-[#f5c542] mb-6">
            {t.whyUs.badge}
          </div>
          <h2 className="text-4xl md:text-7xl font-black text-white mb-8 tracking-tighter uppercase leading-[0.95]">
            {t.whyUs.title} <br className="hidden md:block" />
            <span className="text-[#f5c542]">{t.whyUs.titleHighlight}</span>
          </h2>
          <p className="text-white/40 text-xl max-w-2xl mx-auto font-medium tracking-tight">
            {t.whyUs.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {t.whyUs.features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ scale: 1.02, y: -5 }}
              className="bg-[#1a1d23] border border-white/5 p-10 rounded-[40px] flex flex-col items-center text-center group hover:border-[#f5c542]/20 transition-all hover:shadow-[0_40px_80px_rgba(0,0,0,0.4)]"
            >
              <div className="text-[#f5c542] font-black text-5xl mb-8 opacity-10 group-hover:opacity-40 transition-opacity">0{i + 1}</div>
              <h3 className="text-2xl font-black text-white mb-4 tracking-tighter uppercase">{f.title}</h3>
              <p className="text-white/40 text-[14px] leading-relaxed mb-8 flex-1">{f.description}</p>
              <div className="bg-white/5 text-[#f5c542] text-[10px] font-black uppercase tracking-[0.3em] px-5 py-2 rounded-full border border-white/5 group-hover:bg-[#f5c542] group-hover:text-black transition-all">
                {f.badge}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-32 text-center">
          <a href="tel:0335111783" className="bg-white text-black px-12 py-5 rounded-full text-lg font-black tracking-tighter hover:bg-[#f5c542] transition-all transform hover:-translate-y-2 shadow-[0_20px_50px_rgba(255,255,255,0.05)]">
            {t.whyUs.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
