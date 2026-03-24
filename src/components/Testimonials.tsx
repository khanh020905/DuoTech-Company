"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { useI18n } from "@/lib/i18n";

const testimonials = [
  { name: "Nguyễn Minh Tuấn", role: "CEO, TravelTech Startup", content: { vi: "DuoTechCompany đã giúp chúng tôi xây dựng hệ thống booking tích hợp AI chatbot trong vòng 3 tuần. Chất lượng vượt kỳ vọng!", en: "DuoTechCompany helped us build an AI chatbot booking system in 3 weeks. Quality exceeded expectations!" }, avatar: "NMT" },
  { name: "Trần Thị Hương", role: "Founder, EdTech Platform", content: { vi: "Hệ thống N8N automation giúp tiết kiệm hơn 15 giờ/tuần cho team marketing. ROI thấy rõ sau 1 tháng.", en: "N8N automation saves 15+ hours/week for our marketing team. Clear ROI after 1 month." }, avatar: "TTH" },
  { name: "David Chen", role: "CTO, SaaS Company", content: { vi: "Professional team with deep AI expertise. Outstanding quality.", en: "Professional team with deep AI expertise. Outstanding quality, highly recommend." }, avatar: "DC" },
  { name: "Lê Văn Hải", role: "Director, E-Commerce", content: { vi: "Dịch vụ tài khoản số ổn định, giá tốt, hỗ trợ 24/7. Giúp chúng tôi scale nhanh.", en: "Stable digital accounts, great pricing, 24/7 support. Helped us scale quickly." }, avatar: "LVH" },
  { name: "Sophia Lee", role: "Marketing Lead, Agency", content: { vi: "Custom AI workflow saved us thousands monthly. Reliable team.", en: "Custom AI workflow saved us thousands monthly. Reliable and responsive." }, avatar: "SL" },
  { name: "Phạm Quốc Anh", role: "Founder, Fintech", content: { vi: "Website trọn gói từ 5 triệu, giao nhanh 2 tuần, bảo hành 12 tháng. Rất hài lòng!", en: "Complete website from $200, delivered in 2 weeks, 12-month warranty. Very satisfied!" }, avatar: "PQA" },
];

export default function Testimonials() {
  const { locale, t } = useI18n();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="testimonials" className="relative py-16 lg:py-20 bg-white" ref={ref}>
      <div className="max-w-[1200px] mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} className="text-center mb-12">
          <p className="text-xs font-semibold tracking-[0.2em] text-primary uppercase mb-3">{t.testimonials.badge}</p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
            {t.testimonials.title}<span className="text-primary">{t.testimonials.titleHighlight}</span>
          </h2>
          <p className="text-gray-500 text-base max-w-md mx-auto">
            {t.testimonials.subtitle1}<span className="font-semibold text-gray-800">{t.testimonials.subtitleHighlight}</span>{t.testimonials.subtitle2}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.08 }} className="halovi-card p-6 flex flex-col">
              <Quote className="w-8 h-8 text-primary/15 mb-3" />
              <div className="flex gap-0.5 mb-3">
                {[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 text-amber-400 fill-amber-400" />)}
              </div>
              <p className="text-gray-500 text-sm leading-relaxed mb-5 flex-1 italic">
                &quot;{testimonial.content[locale]}&quot;
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                <div className="w-11 h-11 rounded-full bg-primary flex items-center justify-center text-xs font-bold text-white">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="text-sm font-bold text-gray-800">{testimonial.name}</div>
                  <div className="text-xs text-gray-500">{testimonial.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
