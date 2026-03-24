"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  ExternalLink, Globe, Bot, GraduationCap, Gamepad2, Search,
  BookOpen, Languages, Building2, Sparkles, MapPin, HeartPulse,
} from "lucide-react";
import { useI18n } from "@/lib/i18n";

type ProjectKey =
  | "eztravel" | "unibuddy" | "finder" | "ezluyenthi" | "fptgame"
  | "courses" | "language" | "corporate" | "aitools" | "hexaland" | "medical";

const projectsMeta: { key: ProjectKey; url: string; tags: string[]; icon: typeof Globe; }[] = [
  { key: "eztravel", url: "https://prj301-java-web.onrender.com/", tags: ["AI Chatbot", "Booking", "Java"], icon: Globe },
  { key: "unibuddy", url: "https://uni-buddy-campus.vercel.app/", tags: ["AI", "Education"], icon: GraduationCap },
  { key: "finder", url: "https://finder-campus.lovable.app/", tags: ["Maps", "Search"], icon: Search },
  { key: "ezluyenthi", url: "https://ezluyenthi.id.vn", tags: ["AI Tutor", "EdTech"], icon: Bot },
  { key: "fptgame", url: "https://fpt-game.vercel.app/", tags: ["Gamification"], icon: Gamepad2 },
  { key: "courses", url: "https://thuanlailaptrinh.lovable.app/", tags: ["E-Learning"], icon: BookOpen },
  { key: "language", url: "https://jpd.lovable.app/", tags: ["Language"], icon: Languages },
  { key: "corporate", url: "https://duotechcompany.vercel.app/", tags: ["Corporate"], icon: Building2 },
  { key: "aitools", url: "https://fpt-tool-pro-prf-csd-r8xn.vercel.app/", tags: ["AI Tools"], icon: Sparkles },
  { key: "hexaland", url: "https://hexa-land.onrender.com", tags: ["Real Estate"], icon: MapPin },
  { key: "medical", url: "https://medical-sell.vercel.app/", tags: ["Healthcare"], icon: HeartPulse },
];

export default function Portfolio() {
  const { t } = useI18n();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="portfolio" className="relative py-16 lg:py-20 bg-[#f5f7fa]" ref={ref}>
      <div className="max-w-[1200px] mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} className="text-center mb-12">
          <p className="text-xs font-semibold tracking-[0.2em] text-primary uppercase mb-3">PORTFOLIO</p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
            {t.portfolio.title}<span className="text-primary">{t.portfolio.titleHighlight}</span>
          </h2>
          <p className="text-gray-500 text-base max-w-xl mx-auto">{t.portfolio.subtitle}</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projectsMeta.map((p, i) => {
            const projectT = t.portfolio.projects[p.key];
            return (
              <motion.a
                key={p.key}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="group halovi-card p-6 flex flex-col h-full"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/5 flex items-center justify-center">
                    <p.icon className="w-6 h-6 text-primary" strokeWidth={1.5} />
                  </div>
                  <ExternalLink className="w-4 h-4 text-gray-300 group-hover:text-primary transition-all" />
                </div>
                <h3 className="text-base font-bold text-gray-800 mb-1.5 group-hover:text-primary transition-colors">{projectT.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4 flex-1">{projectT.description}</p>
                <div className="flex flex-wrap gap-2">
                  {p.tags.map((tag) => (
                    <span key={tag} className="px-2.5 py-1 text-[0.65rem] font-semibold rounded bg-gray-100 text-gray-500">{tag}</span>
                  ))}
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
