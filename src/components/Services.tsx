"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Brain, Workflow, KeyRound, Code2, ArrowRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";

const servicesMeta = [
  { icon: Brain, color: "text-primary" },
  { icon: Workflow, color: "text-primary" },
  { icon: KeyRound, color: "text-primary" },
  { icon: Code2, color: "text-primary" },
];

export default function Services() {
  const { t, locale } = useI18n();
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: "-80px" });

  return (
    <section id="services" className="relative py-16 lg:py-20 bg-white">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Header - Halovi style */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <p className="text-xs font-semibold tracking-[0.2em] text-primary uppercase mb-3">
            {t.services.badge}
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
            {t.services.title1}<span className="text-primary">{t.services.titleHighlight}</span>{t.services.title2}
          </h2>
          <p className="text-gray-500 text-base max-w-2xl mx-auto">
            {t.services.subtitle}
          </p>
        </motion.div>

        {/* 4 Cards - Halovi white card style */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {servicesMeta.map((s, i) => {
            const tItem = t.services.items[i];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="halovi-card p-7 text-center"
              >
                {/* Large icon */}
                <div className="flex justify-center mb-5">
                  <s.icon className={`w-14 h-14 ${s.color}`} strokeWidth={1.3} />
                </div>

                <h3 className="text-lg font-bold text-gray-800 mb-1.5">{tItem.title}</h3>
                <p className="text-xs text-primary font-semibold uppercase tracking-wider mb-3">{tItem.subtitle}</p>
                <p className="text-gray-500 text-sm leading-relaxed mb-5">{tItem.description}</p>

                {/* Feature dots */}
                <div className="space-y-2 text-left">
                  {tItem.features.map((f) => (
                    <div key={f} className="flex items-center gap-2 text-sm text-gray-600">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                      {f}
                    </div>
                  ))}
                </div>

                <a href="#contact" className="inline-flex items-center gap-1 text-primary text-sm font-semibold mt-5 hover:gap-2 transition-all">
                  {locale === "vi" ? "Xem thêm" : "Learn more"} <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
