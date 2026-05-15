"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight } from "lucide-react";
import Link from "next/link";
import DuoTechLogo from "@/components/DuoTechLogo";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
    { label: "Trang chủ", href: "/" },
    { label: "Dịch vụ", href: "/#services" },
    { label: "Sản phẩm", href: "/#portfolio" },
    { label: "Đội ngũ", href: "/#team" },
    { label: "Liên hệ", href: "/#contact" },
];

export default function ModernNavbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [visible, setVisible] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);
    const pathname = usePathname();

    // Hide navbar on store and management portals
    if (pathname.startsWith('/store') || pathname.startsWith('/admin') || pathname.startsWith('/client')) {
        return null;
    }

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;

            // Background blur toggle
            setScrolled(currentScrollY > 20);

            // Hide/Show on scroll
            if (currentScrollY > lastScrollY && currentScrollY > 100) {
                setVisible(false);
            } else {
                setVisible(true);
            }

            setLastScrollY(currentScrollY);
        };
        window.addEventListener("scroll", handleScroll, { passive: true });

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, [lastScrollY]);

    const navBg = scrolled
        ? "bg-black/40 border-white/5"
        : "bg-transparent border-transparent";

    return (
        <motion.header
            initial={{ y: 0 }}
            animate={{ y: visible ? 0 : -100 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className={`fixed top-0 left-0 right-0 z-[100] transition-colors duration-500 border-b backdrop-blur-2xl ${scrolled ? "border-b pb-0" : "border-b-0"} ${navBg}`}
        >
            <div className={`max-w-[1400px] mx-auto px-6 md:px-12 transition-all duration-500 flex items-center justify-between ${scrolled ? "h-16" : "h-20"}`}>
                {/* Logo */}
                <Link href="/" className="relative z-10">
                    <DuoTechLogo size={scrolled ? "xs" : "sm"} />
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden lg:flex items-center gap-10">
                    {NAV_LINKS.map((link) => (
                        <Link
                            key={link.label}
                            href={link.href}
                            className={`text-[11px] font-black uppercase tracking-[0.2em] transition-all hover:scale-105 text-white/60 hover:text-white`}

                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>

                {/* Actions */}
                <div className="flex items-center gap-6">
                    <Link
                        href="#contact"
                        className={`hidden sm:flex items-center gap-2 px-6 py-2.5 rounded-full font-black text-xs uppercase tracking-widest transition-all bg-white/10 text-white border border-white/20 hover:bg-[#DFFF1A] hover:text-black hover:border-[#DFFF1A]`}

                    >
                        Contact Us
                    </Link>

                    {/* Mobile Toggle */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className={`lg:hidden p-2 rounded-xl transition-colors text-white hover:bg-white/10`}

                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className={`absolute top-full left-0 right-0 border-t lg:hidden p-6 shadow-2xl bg-[#0B0B0F] border-white/5`}
                    >
                        <div className="flex flex-col gap-6">
                            {NAV_LINKS.map((link) => (
                                <Link
                                    key={link.label}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className={`text-lg font-black uppercase tracking-tighter text-white`}

                                >
                                    {link.label}
                                </Link>
                            ))}
                            <Link
                                href="#contact"
                                onClick={() => setIsOpen(false)}
                                className="w-full py-4 bg-blue-600 text-white rounded-2xl font-black text-center flex items-center justify-center gap-2"
                            >
                                Contact Us <ArrowRight size={18} />
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    );
}
