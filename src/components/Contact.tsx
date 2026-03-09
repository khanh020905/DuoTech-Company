"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  Send,
  Mail,
  Phone,
  MessageCircle,
  MapPin,
  ArrowRight,
  CheckCircle2,
  Loader2,
} from "lucide-react";

const serviceOptions = [
  "AI Solutions & AI Agents",
  "N8N Automation",
  "Tài khoản số premium",
  "Custom Web/App Development",
  "Tư vấn chung",
];

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [form, setForm] = useState({
    name: "",
    contact: "",
    service: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("sending");
    await new Promise((r) => setTimeout(r, 1500));
    setState("sent");
    setTimeout(() => {
      setState("idle");
      setForm({ name: "", contact: "", service: "", message: "" });
    }, 3000);
  };

  return (
    <section
      id="contact"
      className="relative py-4 sm:py-6 overflow-hidden flex flex-col justify-center min-h-full"
      ref={ref}
    >
      <div className="absolute top-0 left-0 right-0 divider" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-primary/4 rounded-full blur-[160px]" />

      <div className="max-w-[1400px] w-full mx-auto px-5 sm:px-8 lg:px-12 relative z-10 flex-col flex justify-center">
        {/* Header — compact */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-4 sm:mb-6"
        >
          <h2
            className="text-2xl sm:text-3xl lg:text-4xl font-extrabold mb-1.5"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Sẵn sàng <span className="text-gradient">nâng tầm</span> doanh
            nghiệp?
          </h2>
          <p className="text-muted text-[0.8rem] max-w-lg mx-auto">
            Để lại thông tin, chúng tôi sẽ liên hệ tư vấn miễn phí trong vòng 24
            giờ.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 lg:gap-6">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl bg-surface border border-border p-5 sm:p-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-3 sm:mb-4">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-[0.65rem] font-bold tracking-wider text-muted-light uppercase mb-1.5"
                  >
                    Họ và tên <span className="text-primary">*</span>
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Nguyễn Văn A"
                    className="w-full px-3 py-2.5 rounded-xl bg-surface-light border border-border focus:border-primary focus:ring-1 focus:ring-primary/50 text-foreground placeholder:text-muted/40 transition-all outline-none text-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-info"
                    className="block text-[0.65rem] font-bold tracking-wider text-muted-light uppercase mb-1.5"
                  >
                    Email / Zalo / SĐT <span className="text-primary">*</span>
                  </label>
                  <input
                    id="contact-info"
                    type="text"
                    required
                    value={form.contact}
                    onChange={(e) =>
                      setForm({ ...form, contact: e.target.value })
                    }
                    placeholder="email@example.com"
                    className="w-full px-3 py-2.5 rounded-xl bg-surface-light border border-border focus:border-primary focus:ring-1 focus:ring-primary/50 text-foreground placeholder:text-muted/40 transition-all outline-none text-sm"
                  />
                </div>
              </div>

              <div className="mb-3 sm:mb-4">
                <label
                  htmlFor="service"
                  className="block text-[0.65rem] font-bold tracking-wider text-muted-light uppercase mb-1.5"
                >
                  Dịch vụ quan tâm
                </label>
                <select
                  id="service"
                  value={form.service}
                  onChange={(e) =>
                    setForm({ ...form, service: e.target.value })
                  }
                  className="w-full px-3 py-2.5 rounded-xl bg-surface-light border border-border focus:border-primary focus:ring-1 focus:ring-primary/50 text-foreground transition-all outline-none text-sm appearance-none cursor-pointer"
                >
                  <option value="">— Chọn dịch vụ —</option>
                  {serviceOptions.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mb-4 sm:mb-5">
                <label
                  htmlFor="message"
                  className="block text-[0.65rem] font-bold tracking-wider text-muted-light uppercase mb-1.5"
                >
                  Tin nhắn
                </label>
                <textarea
                  id="message"
                  rows={2}
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  placeholder="Mô tả ngắn về nhu cầu..."
                  className="w-full px-3 py-2.5 rounded-xl bg-surface-light border border-border focus:border-primary focus:ring-1 focus:ring-primary/50 text-foreground placeholder:text-muted/40 transition-all outline-none text-sm resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={state !== "idle"}
                className="w-full sm:w-auto px-6 py-3 bg-primary text-background text-[0.65rem] font-bold tracking-[0.1em] uppercase rounded-full hover:bg-primary-light hover:shadow-lg hover:shadow-primary/25 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed flex items-center gap-2 justify-center"
              >
                {state === "idle" && (
                  <>
                    GỬI YÊU CẦU TƯ VẤN <Send className="w-3.5 h-3.5" />
                  </>
                )}
                {state === "sending" && (
                  <>
                    ĐANG GỬI... <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  </>
                )}
                {state === "sent" && (
                  <>
                    ĐÃ GỬI THÀNH CÔNG <CheckCircle2 className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-2 flex flex-col gap-3 lg:gap-4"
          >
            <div className="rounded-2xl bg-surface border border-border p-5 sm:p-6">
              <h3
                className="text-sm font-bold mb-3 sm:mb-4"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Liên hệ nhanh — Trần Văn Thuần
              </h3>
              <div className="space-y-2.5 sm:space-y-3">
                {[
                  {
                    icon: Mail,
                    label: "Email",
                    value: "duotechcompany@gmail.com",
                    href: "mailto:duotechcompany@gmail.com",
                    color: "bg-primary/8 text-primary",
                  },
                  {
                    icon: Phone,
                    label: "Hotline",
                    value: "0335 111 783",
                    href: "tel:0335111783",
                    color: "bg-emerald-500/8 text-emerald-400",
                  },
                  {
                    icon: MessageCircle,
                    label: "Zalo",
                    value: "0335 111 783",
                    href: "https://zalo.me/0335111783",
                    color: "bg-blue-500/8 text-blue-400",
                  },
                  {
                    icon: MapPin,
                    label: "Địa chỉ",
                    value: "Khu đô thị FPT, Đà Nẵng",
                    href: undefined,
                    color: "bg-amber-500/8 text-amber-400",
                  },
                ].map((c) => (
                  <a
                    key={c.label}
                    href={c.href || "#"}
                    target={c.href?.startsWith("http") ? "_blank" : undefined}
                    rel={
                      c.href?.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="flex items-center gap-3 group"
                  >
                    <div
                      className={`w-8 h-8 rounded-lg ${c.color} flex items-center justify-center shrink-0`}
                    >
                      <c.icon className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <div className="text-[0.55rem] font-bold text-muted uppercase tracking-wider">
                        {c.label}
                      </div>
                      <div className="text-xs font-semibold group-hover:text-primary-light transition-colors">
                        {c.value}
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-primary/12 to-accent/8 border border-primary/15 p-5 sm:p-6">
              <h3
                className="text-sm font-bold mb-2"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Cần tư vấn ngay?
              </h3>
              <p className="text-xs text-muted leading-snug mb-3 sm:mb-4">
                Gọi hoặc nhắn Zalo trực tiếp — phản hồi trong 30 phút.
              </p>
              <div className="flex flex-col gap-2">
                <a
                  href="tel:0335111783"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-foreground text-background text-[0.65rem] font-bold tracking-[0.08em] uppercase rounded-full hover:opacity-90 transition-opacity"
                >
                  GỌI: 0335 111 783
                  <Phone className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://zalo.me/0335111783"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-primary/15 text-primary-light text-[0.65rem] font-bold tracking-[0.08em] uppercase rounded-full hover:bg-primary/25 transition-colors"
                >
                  CHAT QUA ZALO
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
