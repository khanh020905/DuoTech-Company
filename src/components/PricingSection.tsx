"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Check, Rocket, Star, Crown, Phone, MessageCircle, ArrowRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";

const planIcons = [Rocket, Star, Crown];

export default function PricingSection() {
  const { t } = useI18n();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="pricing" className="relative py-16 lg:py-20 bg-white" ref={ref}>
      <div className="max-w-[1200px] mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} className="text-center mb-8">
          <p className="text-xs font-semibold tracking-[0.2em] text-primary uppercase mb-3">{t.pricing.badge}</p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
            {t.pricing.title}<span className="text-primary">{t.pricing.titleHighlight}</span>
          </h2>
        </motion.div>

        {/* Banner */}
        <div className="rounded-lg bg-primary/5 border border-primary/10 p-5 mb-10 text-center">
          <p className="text-base font-bold text-gray-800">
            {t.pricing.banner.main} <span className="text-primary">{t.pricing.banner.price}</span> {t.pricing.banner.mid}{" "}
            <span className="text-primary">{t.pricing.banner.ai}</span> {t.pricing.banner.end}
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {t.pricing.plans.map((plan, i) => {
            const Icon = planIcons[i];
            const isPopular = i === 1;
            return (
              <motion.div key={plan.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className={`halovi-card p-7 flex flex-col h-full ${isPopular ? "ring-2 ring-primary/20 relative" : ""}`}>
                {isPopular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="px-4 py-1.5 text-[0.6rem] font-bold tracking-[0.1em] uppercase bg-primary text-white rounded-full">{t.pricing.popularBadge}</span>
                  </div>
                )}
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-lg bg-primary/8 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-800">{plan.name}</h3>
                    <p className="text-xs text-gray-500">{plan.delivery}</p>
                  </div>
                </div>
                <div className="mb-5">
                  <span className="text-xs text-gray-400">{plan.from} </span>
                  <span className="text-3xl font-extrabold text-primary">{plan.price}</span>
                  <span className="text-sm text-gray-400 ml-1">{plan.priceNote}</span>
                </div>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">{plan.description}</p>
                <ul className="space-y-2.5 mb-6 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-600">{f}</span>
                    </li>
                  ))}
                </ul>
                <a href="tel:0335111783"
                  className={`w-full py-3 text-sm font-bold rounded-lg text-center transition-all ${isPopular ? "bg-primary text-white hover:bg-primary-dark" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}>
                  <Phone className="w-4 h-4 inline mr-2" />{plan.cta}
                </a>
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="rounded-xl p-8 sm:p-12 text-center text-white" style={{ background: "linear-gradient(135deg, #2b6cb0 0%, #2c5282 100%)" }}>
          <h3 className="text-2xl sm:text-3xl font-extrabold mb-3">{t.pricing.ctaSection.title}{t.pricing.ctaSection.titleHighlight}</h3>
          <p className="text-white/70 text-sm max-w-lg mx-auto mb-8">{t.pricing.ctaSection.subtitle}</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="tel:0335111783" className="inline-flex items-center gap-2 px-8 py-3.5 bg-white text-primary font-bold text-sm rounded-lg hover:bg-gray-100 transition-all">
              <Phone className="w-4 h-4" />{t.pricing.ctaSection.phoneCta}
            </a>
            <a href="https://zalo.me/0335111783" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-white/15 text-white font-bold text-sm rounded-lg hover:bg-white/25 transition-all border border-white/20">
              <MessageCircle className="w-4 h-4" />{t.pricing.ctaSection.zaloCta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
