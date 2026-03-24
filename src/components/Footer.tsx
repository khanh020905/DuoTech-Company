"use client";

import { Facebook, MessageCircle, Github, ArrowUp, Phone, Mail, MapPin } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export default function Footer() {
  const { t, locale } = useI18n();
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer>
      {/* Upper footer */}
      <div className="bg-gray-800 text-white">
        <div className="max-w-[1200px] mx-auto px-6 py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Company */}
            <div>
              <div className="flex items-center gap-3 mb-5">
                <img src="/duotech-logo.png" alt="DuoTech" className="w-12 h-12 rounded-xl object-cover" />
                <div className="flex flex-col">
                  <span className="text-2xl font-black tracking-tight leading-tight text-primary-lighter">
                    DUO TECH
                  </span>
                  <span className="text-[0.5rem] font-semibold tracking-[0.15em] text-gray-500 uppercase leading-tight">
                    IT & AI SOLUTIONS
                  </span>
                </div>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed mb-5">
                {locale === "vi" 
                  ? "DUO TECH cung cấp giải pháp công nghệ thông tin và trí tuệ nhân tạo. Đối tác đáng tin cậy cho doanh nghiệp của bạn."
                  : "DUO TECH provides IT and AI solutions. A reliable technology partner for your business."}
              </p>
              <div className="flex items-center gap-2">
                <a href="https://www.facebook.com/profile.php?id=61576532903836" target="_blank" rel="noopener noreferrer"
                  className="w-9 h-9 rounded bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                  <Facebook className="w-4 h-4" />
                </a>
                <a href="https://zalo.me/0335111783" target="_blank" rel="noopener noreferrer"
                  className="w-9 h-9 rounded bg-white/10 flex items-center justify-center hover:bg-primary transition-colors text-xs font-bold">
                  Z
                </a>
                <a href="https://github.com/Tranvanthuan1805" target="_blank" rel="noopener noreferrer"
                  className="w-9 h-9 rounded bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                  <Github className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider mb-5 text-white">{locale === "vi" ? "Dịch vụ" : "Services"}</h4>
              <ul className="space-y-3">
                <li><a href="#services" className="text-gray-400 text-sm hover:text-white transition-colors">AI Solutions & Chatbot</a></li>
                <li><a href="#services" className="text-gray-400 text-sm hover:text-white transition-colors">N8N Automation</a></li>
                <li><a href="#services" className="text-gray-400 text-sm hover:text-white transition-colors">{locale === "vi" ? "Tài khoản số" : "Digital Accounts"}</a></li>
                <li><a href="#services" className="text-gray-400 text-sm hover:text-white transition-colors">Web/App Development</a></li>
              </ul>
            </div>

            {/* Links */}
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider mb-5 text-white">{locale === "vi" ? "Liên kết" : "Quick Links"}</h4>
              <ul className="space-y-3">
                <li><a href="#portfolio" className="text-gray-400 text-sm hover:text-white transition-colors">{t.nav.portfolio}</a></li>
                <li><a href="#pricing" className="text-gray-400 text-sm hover:text-white transition-colors">{t.nav.pricing}</a></li>
                <li><a href="#why-us" className="text-gray-400 text-sm hover:text-white transition-colors">{t.nav.about}</a></li>
                <li><a href="#testimonials" className="text-gray-400 text-sm hover:text-white transition-colors">{locale === "vi" ? "Đánh giá" : "Reviews"}</a></li>
                <li><a href="#contact" className="text-gray-400 text-sm hover:text-white transition-colors">{t.nav.contact}</a></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider mb-5 text-white">{locale === "vi" ? "Liên hệ" : "Contact"}</h4>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-primary-lighter shrink-0 mt-1" />
                  <span className="text-gray-400 text-sm">{t.contact.info.addressValue}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-primary-lighter shrink-0" />
                  <a href="tel:0335111783" className="text-gray-400 text-sm hover:text-white transition-colors">+84 335 111 783</a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-primary-lighter shrink-0" />
                  <a href="mailto:duotechcompany@gmail.com" className="text-gray-400 text-sm hover:text-white transition-colors">duotechcompany@gmail.com</a>
                </div>
                <div className="flex items-center gap-3">
                  <MessageCircle className="w-4 h-4 text-primary-lighter shrink-0" />
                  <a href="https://zalo.me/0335111783" target="_blank" rel="noopener noreferrer" className="text-gray-400 text-sm hover:text-white transition-colors">Zalo: 0335 111 783</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="bg-gray-900">
        <div className="max-w-[1200px] mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-sm text-gray-500">{t.footer.copyright} {t.footer.rights}</p>
          <button onClick={scrollToTop} className="w-9 h-9 rounded bg-primary flex items-center justify-center hover:bg-primary-dark transition-colors text-white" aria-label="Top">
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
