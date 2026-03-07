"use client";

import { Heart } from "lucide-react";

const footerLinks = {
  services: [
    { label: "AI Solutions", href: "#services" },
    { label: "N8N Automation", href: "#services" },
    { label: "Tài khoản số", href: "#services" },
    { label: "Custom Development", href: "#services" },
  ],
  company: [
    { label: "Về chúng tôi", href: "#why-us" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "Đánh giá", href: "#testimonials" },
    { label: "Liên hệ", href: "#contact" },
  ],
  social: [
    { label: "Zalo: 0335 111 783", href: "https://zalo.me/0335111783" },
    {
      label: "Email: duotechcompany@gmail.com",
      href: "mailto:duotechcompany@gmail.com",
    },
    { label: "Facebook", href: "https://facebook.com/duotechcompany" },
    { label: "SĐT: 0335 111 783", href: "tel:0335111783" },
  ],
};

export default function Footer() {
  return (
    <footer className="relative pt-16 pb-8 border-t border-border">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="#" className="flex items-center gap-2.5 mb-4">
              <img
                src="/duotech-logo.png"
                alt="DuoTech Logo"
                className="w-8 h-8 rounded-lg object-cover"
              />
              <span
                className="text-base font-extrabold tracking-tight"
                style={{ fontFamily: "var(--font-display)" }}
              >
                DuoTech
              </span>
            </a>
            <p className="text-sm text-muted leading-relaxed max-w-xs">
              Đối tác công nghệ tin cậy cho doanh nghiệp Việt Nam. Chuyên AI,
              Automation và giải pháp số.
            </p>
            <p className="text-xs text-muted mt-2">
              📍 Khu đô thị FPT, Đà Nẵng
            </p>
          </div>

          {/* Links */}
          {[
            { title: "DỊCH VỤ", links: footerLinks.services },
            { title: "CÔNG TY", links: footerLinks.company },
            { title: "KẾT NỐI", links: footerLinks.social },
          ].map((group) => (
            <div key={group.title}>
              <h4 className="text-[0.65rem] font-bold tracking-[0.15em] text-muted-light uppercase mb-4">
                {group.title}
              </h4>
              <ul className="space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={
                        link.href.startsWith("http") ? "_blank" : undefined
                      }
                      rel={
                        link.href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="text-sm text-muted hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="divider mb-6" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[0.65rem] font-semibold text-muted tracking-wider uppercase">
            © 2026 DuoTechCompany. All rights reserved.
          </p>
          <p className="text-[0.65rem] text-muted flex items-center gap-1 tracking-wider uppercase">
            Made with <Heart className="w-3 h-3 text-primary fill-primary" />{" "}
            tại Khu đô thị FPT, Đà Nẵng
          </p>
        </div>
      </div>
    </footer>
  );
}
