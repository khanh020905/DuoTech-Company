"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight, User, LogOut } from "lucide-react";
import Link from "next/link";
import DuoTechLogo from "@/components/DuoTechLogo";
import { usePathname, useRouter } from "next/navigation";
import { supabase } from "@/utils/supabase/client";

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
    const [user, setUser] = useState<any>(null);
    const pathname = usePathname();
    const router = useRouter();

    useEffect(() => {
        // Check initial session
        supabase.auth.getSession().then(({ data: { session } }) => {
            setUser(session?.user ?? null);
        });

        // Listen for auth changes
        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            setUser(session?.user ?? null);
        });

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
            subscription.unsubscribe();
        };
    }, [lastScrollY]);

    const handleLogout = async () => {
        await supabase.auth.signOut();
        router.push("/");
        router.refresh();
    };

    if (pathname?.startsWith("/auth")) return null;

    const isAuthPage = pathname === "/profile";
    const navBg = scrolled
        ? (isAuthPage ? "bg-white/70 border-slate-200/50" : "bg-black/40 border-white/5")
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
                            className={`text-[11px] font-black uppercase tracking-[0.2em] transition-all hover:scale-105 ${isAuthPage ? "text-slate-500 hover:text-blue-600" : "text-white/60 hover:text-white"
                                }`}
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>

                {/* Actions */}
                <div className="flex items-center gap-6">
                    {user ? (
                        <div className="flex items-center gap-4">
                            <Link
                                href="/profile"
                                className={`flex items-center gap-3 px-3 py-1.5 rounded-full font-bold text-xs transition-all ${isAuthPage
                                    ? "bg-blue-600 text-white shadow-[0_10px_20px_-5px_rgba(37,99,235,0.4)]"
                                    : "bg-white/10 text-white hover:bg-white/20 border border-white/10"
                                    }`}
                            >
                                <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center text-[10px] overflow-hidden border border-white/20">
                                    {user.user_metadata?.avatar_url ? (
                                        <img src={user.user_metadata.avatar_url} alt="Avatar" className="w-full h-full object-cover" />
                                    ) : (
                                        <User size={12} />
                                    )}
                                </div>
                                <span className="hidden sm:inline">Chào {user.user_metadata?.full_name?.split(' ').pop() || "Bạn"}</span>
                            </Link>
                            <button
                                onClick={handleLogout}
                                className={`p-2 rounded-full transition-colors ${isAuthPage ? "text-slate-400 hover:text-red-500 hover:bg-red-50" : "text-white/40 hover:text-white hover:bg-white/10"
                                    }`}
                                title="Logout"
                            >
                                <LogOut size={18} />
                            </button>
                        </div>
                    ) : (
                        <Link
                            href="/auth/login"
                            className={`hidden sm:flex items-center gap-2 px-6 py-2.5 rounded-full font-black text-xs uppercase tracking-widest transition-all ${isAuthPage
                                ? "bg-slate-900 text-white hover:bg-blue-600"
                                : "bg-white/10 text-white border border-white/20 hover:bg-[#DFFF1A] hover:text-black hover:border-[#DFFF1A]"
                                }`}
                        >
                            <User size={14} />
                            Sign In
                        </Link>
                    )}

                    {/* Mobile Toggle */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className={`lg:hidden p-2 rounded-xl transition-colors ${isAuthPage ? "text-slate-900 hover:bg-slate-100" : "text-white hover:bg-white/10"
                            }`}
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
                        className={`absolute top-full left-0 right-0 border-t lg:hidden p-6 shadow-2xl ${isAuthPage ? "bg-white border-slate-100" : "bg-[#0B0B0F] border-white/5"
                            }`}
                    >
                        <div className="flex flex-col gap-6">
                            {NAV_LINKS.map((link) => (
                                <Link
                                    key={link.label}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className={`text-lg font-black uppercase tracking-tighter ${isAuthPage ? "text-slate-900" : "text-white"
                                        }`}
                                >
                                    {link.label}
                                </Link>
                            ))}
                            {user ? (
                                <Link
                                    href="/profile"
                                    onClick={() => setIsOpen(false)}
                                    className="w-full py-4 bg-blue-600 text-white rounded-2xl font-black text-center"
                                >
                                    Go to Profile
                                </Link>
                            ) : (
                                <Link
                                    href="/auth/login"
                                    onClick={() => setIsOpen(false)}
                                    className="w-full py-4 bg-blue-600 text-white rounded-2xl font-black text-center flex items-center justify-center gap-2"
                                >
                                    Sign In <ArrowRight size={18} />
                                </Link>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    );
}
