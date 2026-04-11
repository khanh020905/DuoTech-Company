"use client";

import { motion, AnimatePresence } from "framer-motion";
import { User, Settings, Shield, Bell, LogOut, Camera, Mail, MapPin, Calendar, ExternalLink, Loader2, Save } from "lucide-react";
import Link from "next/link";
import DuoTechLogo from "@/components/DuoTechLogo";
import { useState, useEffect, useRef } from "react";
import { supabase } from "@/utils/supabase/client";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
    const [activeTab, setActiveTab] = useState("overview");
    const [user, setUser] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(false);
    const [fullName, setFullName] = useState("");
    const [statusMsg, setStatusMsg] = useState<{ type: 'success' | 'error', text: string } | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const router = useRouter();

    useEffect(() => {
        const fetchUser = async () => {
            const { data: { session } } = await supabase.auth.getSession();
            if (!session) {
                router.push("/auth/login");
                return;
            }
            setUser(session.user);
            setFullName(session.user.user_metadata?.full_name || "");
            setLoading(false);
        };

        fetchUser();
    }, [router]);

    const handleLogout = async () => {
        await supabase.auth.signOut();
        router.push("/");
        router.refresh();
    };

    const handleUpdateProfile = async () => {
        setUpdating(true);
        try {
            const { error } = await supabase.auth.updateUser({
                data: { full_name: fullName }
            });
            if (error) throw error;
            setStatusMsg({ type: 'success', text: "Profile updated successfully!" });
            setTimeout(() => setStatusMsg(null), 3000);
        } catch (err: any) {
            setStatusMsg({ type: 'error', text: err.message });
            setTimeout(() => setStatusMsg(null), 5000);
        } finally {
            setUpdating(false);
        }
    };

    const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        try {
            setUpdating(true);
            const fileExt = file.name.split('.').pop();
            const fileName = `${user.id}-${Math.random()}.${fileExt}`;
            const filePath = `${fileName}`;

            let { error: uploadError } = await supabase.storage
                .from('avatars')
                .upload(filePath, file);

            if (uploadError) throw uploadError;

            const { data: { publicUrl } } = supabase.storage
                .from('avatars')
                .getPublicUrl(filePath);

            const { error: updateError } = await supabase.auth.updateUser({
                data: { avatar_url: publicUrl }
            });

            if (updateError) throw updateError;

            setUser({ ...user, user_metadata: { ...user.user_metadata, avatar_url: publicUrl } });
            setStatusMsg({ type: 'success', text: "Avatar updated!" });
            setTimeout(() => setStatusMsg(null), 3000);
        } catch (err: any) {
            setStatusMsg({ type: 'error', text: err.message });
            setTimeout(() => setStatusMsg(null), 6000);
        } finally {
            setUpdating(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#F8F9FC]">
                <Loader2 className="animate-spin text-blue-600" size={40} />
            </div>
        );
    }

    const TABS = [
        { id: "overview", label: "Overview", icon: User },
        { id: "security", label: "Security", icon: Shield },
        { id: "settings", label: "Settings", icon: Settings },
        { id: "notifications", label: "Alerts", icon: Bell },
    ];

    const ActiveIcon = TABS.find(t => t.id === activeTab)?.icon;

    return (
        <main className="min-h-screen w-full bg-[#F8F9FC] text-slate-900 font-sans">
            <div className="max-w-[1200px] mx-auto px-6 py-12 md:py-20 lg:pt-32">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

                    {/* Sidebar */}
                    <div className="lg:col-span-3 space-y-8">
                        <div className="space-y-2">
                            <h2 className="text-xs font-black uppercase tracking-[0.3em] text-slate-400 ml-2">Account</h2>
                            <div className="flex flex-col gap-1">
                                {TABS.map((tab) => (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`flex items-center gap-3 px-4 py-3 rounded-2xl font-bold transition-all ${activeTab === tab.id
                                            ? "bg-blue-600 text-white shadow-[0_10px_20px_-5px_rgba(37,99,235,0.4)]"
                                            : "text-slate-500 hover:bg-white hover:text-slate-900"
                                            }`}
                                    >
                                        <tab.icon size={18} />
                                        <span>{tab.label}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="pt-8 border-t border-slate-100">
                            <button
                                onClick={handleLogout}
                                className="flex items-center gap-3 px-4 py-3 rounded-2xl font-bold text-red-500 hover:bg-red-50 transition-all w-full"
                            >
                                <LogOut size={18} />
                                <span>Logout</span>
                            </button>
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="lg:col-span-9 space-y-8">
                        {/* Profile Header Card */}
                        <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.03)] border border-slate-100">
                            <div className="flex flex-col md:flex-row items-center gap-8">
                                <div className="relative group">
                                    <div className="w-32 h-32 md:w-40 md:h-40 bg-slate-100 rounded-full border-4 border-white shadow-xl overflow-hidden flex items-center justify-center text-slate-300">
                                        {user.user_metadata?.avatar_url ? (
                                            <img src={user.user_metadata.avatar_url} alt="Profile" className="w-full h-full object-cover" />
                                        ) : (
                                            <User size={60} />
                                        )}
                                    </div>
                                    <button
                                        onClick={() => fileInputRef.current?.click()}
                                        className="absolute bottom-2 right-2 w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform cursor-pointer"
                                    >
                                        <Camera size={18} />
                                    </button>
                                    <input
                                        type="file"
                                        ref={fileInputRef}
                                        hidden
                                        accept="image/*"
                                        onChange={handleAvatarUpload}
                                    />
                                </div>

                                <div className="text-center md:text-left space-y-4">
                                    <div>
                                        <h1 className="text-4xl font-black text-slate-900 tracking-tight">{user.user_metadata?.full_name || "User"}</h1>
                                        <p className="text-slate-500 font-bold">Standard Member • DuoTech Ecosystem</p>
                                    </div>

                                    <div className="flex flex-wrap justify-center md:justify-start gap-4">
                                        <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 rounded-full text-xs font-bold text-slate-500">
                                            <Mail size={14} /> {user.email}
                                        </div>
                                        <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 rounded-full text-xs font-bold text-slate-500">
                                            <Calendar size={14} /> Joined {new Date(user.created_at).toLocaleDateString()}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Content Tabs */}
                        <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.03)] border border-slate-100 min-h-[400px]">
                            <div className="mb-10 flex items-center gap-4">
                                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center shadow-inner">
                                    {ActiveIcon && <ActiveIcon size={24} />}
                                </div>
                                <div>
                                    <h3 className="text-xl font-black text-slate-900">{TABS.find(t => t.id === activeTab)?.label}</h3>
                                    <p className="text-sm text-slate-400 font-bold uppercase tracking-widest">Manage your personal information</p>
                                </div>
                            </div>

                            {activeTab === "overview" && (
                                <div className="space-y-8">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-4">
                                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-4">Full Name</label>
                                            <input
                                                type="text"
                                                value={fullName}
                                                onChange={(e) => setFullName(e.target.value)}
                                                className="w-full p-4 bg-slate-50 border-2 border-transparent focus:border-blue-500/20 focus:bg-white outline-none rounded-2xl font-bold text-slate-900 transition-all"
                                                placeholder="Your name"
                                            />
                                        </div>
                                        <div className="space-y-4">
                                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-4">Email Address</label>
                                            <input
                                                type="email"
                                                disabled
                                                value={user.email}
                                                className="w-full p-4 bg-slate-100 border-transparent rounded-2xl font-bold text-slate-400 cursor-not-allowed"
                                            />
                                        </div>
                                    </div>

                                    <div className="pt-8 border-t border-slate-100">
                                        <button
                                            onClick={handleUpdateProfile}
                                            disabled={updating}
                                            className="px-8 py-3.5 bg-slate-900 text-white font-black rounded-2xl hover:scale-105 transition-all shadow-xl flex items-center gap-2 disabled:bg-slate-300"
                                        >
                                            {updating ? <Loader2 className="animate-spin" size={18} /> : <Save size={18} />}
                                            Save Changes
                                        </button>
                                    </div>
                                </div>
                            )}

                            {activeTab !== "overview" && (
                                <div className="flex flex-col items-center justify-center py-20 text-slate-400 gap-4">
                                    <Settings size={48} className="opacity-20" />
                                    <p className="font-bold uppercase tracking-widest text-xs">Section coming soon</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Premium Toast Notification */}
            <AnimatePresence>
                {statusMsg && (
                    <motion.div
                        initial={{ opacity: 0, y: 50, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                        className={`fixed bottom-8 right-8 z-[200] px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3 font-black text-sm ${statusMsg.type === 'success'
                            ? "bg-slate-900 text-white"
                            : "bg-red-500 text-white"
                            }`}
                    >
                        {statusMsg.type === 'success' ? <Shield size={18} className="text-blue-400" /> : <Settings size={18} />}
                        {statusMsg.text}
                    </motion.div>
                )}
            </AnimatePresence>

            <footer className="py-12 text-center border-t border-slate-100">
                <p className="text-slate-400 text-xs font-bold tracking-[0.3em] uppercase opacity-50">
                    Powered by DuoTech Engineering System • 2026
                </p>
            </footer>
        </main>
    );
}
