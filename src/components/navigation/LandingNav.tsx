"use client";

import { useState, useEffect } from "react";
import {
    MapPin, Clock, Phone, Mail, Zap, Users, Award,
    ExternalLink, Globe, CheckCircle2, Search, ChevronDown
} from "lucide-react";
import DuoTechLogo from "@/components/DuoTechLogo";

const INFO_ITEMS = [
    { icon: MapPin, title: "Khu đô thị FPT", sub: "Ngũ Hành Sơn, Đà Nẵng" },
    { icon: Clock, title: "8:00AM - 5:00PM", sub: "Thứ Hai đến Thứ Bảy" },
    { icon: Phone, title: "Online 24/7", sub: "+84 335 111 783" },
    { icon: Mail, title: "Email liên hệ", sub: "duotechcompany.hr@gmail.com" },
    { icon: Zap, title: "Zalo hỗ trợ", sub: "0335 111 783" },
    { icon: Users, title: "Đội ngũ chuyên gia", sub: "23+ kỹ sư & designer" },
    { icon: Award, title: "Kinh nghiệm", sub: "5+ năm phát triển phần mềm" },
    { icon: ExternalLink, title: "Website", sub: "duotechcompany.vercel.app" },
    { icon: Globe, title: "Thị trường", sub: "Việt Nam & Quốc tế" },
    { icon: CheckCircle2, title: "Dự án hoàn thành", sub: "100+ sản phẩm" },
];

export function HeaderTop() {
    const [current, setCurrent] = useState(0);
    const [isSliding, setIsSliding] = useState(false);

    useEffect(() => {
        const timer = setInterval(() => {
            setIsSliding(true);
            setTimeout(() => {
                setCurrent((prev) => (prev + 1) % INFO_ITEMS.length);
                setIsSliding(false);
            }, 400);
        }, 3000);
        return () => clearInterval(timer);
    }, []);

    const visible = [
        INFO_ITEMS[current % INFO_ITEMS.length],
        INFO_ITEMS[(current + 1) % INFO_ITEMS.length],
        INFO_ITEMS[(current + 2) % INFO_ITEMS.length],
    ];

    return (
        <div className="bg-white border-b border-gray-100 hidden md:block">
            <div className="max-w-[1200px] mx-auto px-6 py-3 flex items-center justify-between">
                <DuoTechLogo size="md" />

                <div className="hidden lg:flex items-center gap-8 overflow-hidden">
                    {visible.map((item, i) => {
                        const Icon = item.icon;
                        return (
                            <div
                                key={`${item.title}-${current}-${i}`}
                                className={`flex items-center gap-2.5 text-sm text-gray-600 transition-all duration-400 ${isSliding
                                    ? "-translate-x-full opacity-0"
                                    : "translate-x-0 opacity-100"
                                    }`}
                                style={{ transitionDelay: `${i * 60}ms` }}
                            >
                                <div className="w-9 h-9 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0">
                                    <Icon size={16} className="text-[#2563EB]" />
                                </div>
                                <div className="min-w-0">
                                    <div className="font-semibold text-gray-800 text-[13px] whitespace-nowrap">{item.title}</div>
                                    <div className="text-xs text-gray-400 whitespace-nowrap">{item.sub}</div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div className="hidden lg:flex items-center gap-2.5">
                    <a href="https://www.facebook.com/profile.php?id=61576532903836" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center hover:bg-[#1877F2] group transition-colors" title="Facebook">
                        <svg className="w-4 h-4 fill-gray-500 group-hover:fill-white transition-colors" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
                    </a>
                    <a href="https://zalo.me/0335111783" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center hover:bg-[#0068FF] group transition-colors" title="Zalo">
                        <svg className="w-4 h-4 fill-gray-500 group-hover:fill-white transition-colors" viewBox="0 0 48 48"><path d="M24 4C12.954 4 4 12.954 4 24s8.954 20 20 20 20-8.954 20-20S35.046 4 24 4zm-3.2 28.4H17.2V20h3.6v12.4zm7.2 0H24.4V24h3.6v8.4zm7.2 0H31.6V15.6h3.6v16.8z" /></svg>
                    </a>
                </div>
            </div>
        </div>
    );
}

export function MainNav() {
    const links = [
        { label: "Trang chủ", href: "#" },
        { label: "Sản phẩm", href: "#portfolio", hasSub: true },
        { label: "Dịch vụ", href: "#services", hasSub: true },
        { label: "Giới thiệu", href: "#about" },
        { label: "Đội ngũ", href: "/team" },
        { label: "Tin tức", href: "#" },
        { label: "Liên hệ", href: "#contact" },
    ];

    return (
        <nav className="bg-[#2563EB] z-50">
            <div className="max-w-[1240px] mx-auto px-6 flex items-center justify-between h-[64px]">
                <div className="flex items-center gap-8">
                    {/* Integrated Logo */}
                    <div className="bg-white px-4 py-1.5 rounded-lg mr-4">
                        <DuoTechLogo size="sm" />
                    </div>

                    <ul className="hidden md:flex items-center gap-0">
                        {links.map((l) => (
                            <li key={l.label}>
                                <a
                                    href={l.href}
                                    className="flex items-center gap-1 px-5 h-[64px] text-white/90 hover:text-white hover:bg-white/10 transition-colors text-[14px] font-medium"
                                >
                                    {l.label}
                                    {l.hasSub && <ChevronDown size={14} className="opacity-60" />}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="flex items-center gap-3">
                    <div className="hidden sm:flex items-center bg-white/10 rounded-md overflow-hidden border border-white/20">
                        <input
                            type="text"
                            placeholder="Tìm kiếm..."
                            className="bg-transparent text-white placeholder-white/40 px-3 py-1.5 text-sm w-[180px] outline-none"
                        />
                        <button className="px-3 py-1.5 text-white/70 hover:text-white transition-colors">
                            <Search size={16} />
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
}
