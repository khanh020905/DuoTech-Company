"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Send, Mail, Phone, MessageCircle, MapPin, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export default function Contact() {
  const { t } = useI18n();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [form, setForm] = useState({ name: "", contact: "", service: "", message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("sending");
    await new Promise((r) => setTimeout(r, 1500));
    setState("sent");
    setTimeout(() => { setState("idle"); setForm({ name: "", contact: "", service: "", message: "" }); }, 3000);
  };

  return (
    <section id="contact" className="relative py-16 lg:py-20 bg-[#f5f7fa]" ref={ref}>
      <div className="max-w-[1200px] w-full mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} className="text-center mb-10">
          <p className="text-xs font-semibold tracking-[0.2em] text-primary uppercase mb-3">{t.nav.contact}</p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mb-3">
            {t.contact.title}<span className="text-primary">{t.contact.titleHighlight}</span>{t.contact.titleEnd}
          </h2>
          <p className="text-gray-500 text-base max-w-lg mx-auto">{t.contact.subtitle}</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Form */}
          <div className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="halovi-card p-6 sm:p-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">{t.contact.form.nameLabel} <span className="text-red-500">*</span></label>
                  <input id="name" type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder={t.contact.form.namePlaceholder}
                    className="w-full px-4 py-3 rounded-md bg-white border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 text-gray-800 placeholder:text-gray-400 transition-all outline-none text-sm" />
                </div>
                <div>
                  <label htmlFor="contact-info" className="block text-sm font-semibold text-gray-700 mb-2">{t.contact.form.contactLabel} <span className="text-red-500">*</span></label>
                  <input id="contact-info" type="text" required value={form.contact} onChange={(e) => setForm({ ...form, contact: e.target.value })} placeholder={t.contact.form.contactPlaceholder}
                    className="w-full px-4 py-3 rounded-md bg-white border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 text-gray-800 placeholder:text-gray-400 transition-all outline-none text-sm" />
                </div>
              </div>
              <div className="mb-5">
                <label htmlFor="service" className="block text-sm font-semibold text-gray-700 mb-2">{t.contact.form.serviceLabel}</label>
                <select id="service" value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })}
                  className="w-full px-4 py-3 rounded-md bg-white border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 text-gray-800 transition-all outline-none text-sm appearance-none cursor-pointer">
                  <option value="">{t.contact.form.serviceDefault}</option>
                  {t.contact.form.serviceOptions.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
              </div>
              <div className="mb-6">
                <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">{t.contact.form.messageLabel}</label>
                <textarea id="message" rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder={t.contact.form.messagePlaceholder}
                  className="w-full px-4 py-3 rounded-md bg-white border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 text-gray-800 placeholder:text-gray-400 transition-all outline-none text-sm resize-none" />
              </div>
              <button type="submit" disabled={state !== "idle"} className="btn-primary py-3 px-8 rounded-md w-full sm:w-auto disabled:opacity-60">
                {state === "idle" && <>{t.contact.form.submitIdle} <Send className="w-4 h-4" /></>}
                {state === "sending" && <>{t.contact.form.submitSending} <Loader2 className="w-4 h-4 animate-spin" /></>}
                {state === "sent" && <>{t.contact.form.submitSent} <CheckCircle2 className="w-4 h-4" /></>}
              </button>
            </form>
          </div>

          {/* Info */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            <div className="halovi-card p-6">
              <h3 className="text-base font-bold text-gray-800 mb-5">{t.contact.info.quickTitle}</h3>
              <div className="space-y-4">
                {[
                  { icon: Mail, label: t.contact.info.email, value: "duotechcompany@gmail.com", href: "mailto:duotechcompany@gmail.com" },
                  { icon: Phone, label: t.contact.info.hotline, value: "+84 335 111 783", href: "tel:0335111783" },
                  { icon: MessageCircle, label: t.contact.info.zalo, value: "0335 111 783", href: "https://zalo.me/0335111783" },
                  { icon: MapPin, label: t.contact.info.address, value: t.contact.info.addressValue, href: undefined as string | undefined },
                ].map((c) => (
                  <a key={c.label} href={c.href || "#"} target={c.href?.startsWith("http") ? "_blank" : undefined}
                    className="flex items-center gap-4 group p-2 rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <c.icon className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{c.label}</div>
                      <div className="text-sm font-semibold text-gray-800 group-hover:text-primary transition-colors">{c.value}</div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div className="rounded-lg p-6 text-white" style={{ background: "linear-gradient(135deg, #2b6cb0 0%, #2c5282 100%)" }}>
              <h3 className="text-base font-bold mb-2">{t.contact.info.needNow}</h3>
              <p className="text-sm text-white/70 leading-relaxed mb-5">{t.contact.info.needNowSub}</p>
              <div className="flex flex-col gap-2.5">
                <a href="tel:0335111783" className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-white text-primary font-bold text-sm rounded-md hover:bg-gray-100 transition-colors">
                  {t.contact.info.callCta}<Phone className="w-3.5 h-3.5" />
                </a>
                <a href="https://zalo.me/0335111783" target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-white/15 text-white font-bold text-sm rounded-md hover:bg-white/25 transition-colors border border-white/20">
                  {t.contact.info.zaloCta}<ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
