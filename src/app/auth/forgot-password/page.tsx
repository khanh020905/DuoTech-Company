"use client";

import { motion } from "framer-motion";
import { Mail, ArrowLeft, Send, Loader2 } from "lucide-react";
import Link from "next/link";
import DuoTechLogo from "@/components/DuoTechLogo";
import { useState } from "react";
import { supabase } from "@/utils/supabase/client";

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [message, setMessage] = useState({ type: "", text: "" });

    const handleReset = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setMessage({ type: "", text: "" });

        try {
            const { error } = await supabase.auth.resetPasswordForEmail(email, {
                redirectTo: `${window.location.origin}/auth/reset-password`,
            });

            if (error) throw error;

            setMessage({ type: "success", text: "Password reset link sent! Please check your email." });
        } catch (err: any) {
            setMessage({ type: "error", text: err.message || "Something went wrong." });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <main className="min-h-screen w-full bg-[#F8F9FC] flex items-center justify-center p-6 relative overflow-hidden">
            {/* Decorative background elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[10%] left-[10%] w-[30%] h-[30%] bg-blue-500/5 blur-[80px] rounded-full"></div>
            </div>

            {/* Back Button */}
            <Link
                href="/"
                className="absolute top-8 left-8 z-20 flex items-center gap-2 px-4 py-2 bg-white/50 backdrop-blur-md border border-slate-200/50 rounded-full font-bold text-xs text-slate-600 hover:bg-white hover:text-blue-600 transition-all shadow-sm"
            >
                <ArrowLeft size={16} />
                <span>Back</span>
            </Link>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="relative z-10 w-full max-w-[420px]"
            >
                <div className="bg-white shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] border border-slate-100 rounded-[2.5rem] p-10 md:p-12">

                    <div className="text-center mb-8">
                        <Link href="/" className="inline-block mb-6">
                            <DuoTechLogo size="lg" />
                        </Link>
                        <h1 className="text-2xl font-black text-slate-900 tracking-tight mb-3">Forgot Password?</h1>
                        <p className="text-slate-500 font-medium text-sm">
                            No worries, we'll send you reset instructions.
                        </p>
                    </div>

                    {message.text && (
                        <div className={`mb-6 p-4 rounded-2xl text-sm font-bold ${message.type === "success" ? "bg-green-50 text-green-600" : "bg-red-50 text-red-600"
                            }`}>
                            {message.text}
                        </div>
                    )}

                    <form className="space-y-6" onSubmit={handleReset}>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-4">Email Address</label>
                            <div className="relative group">
                                <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors">
                                    <Mail size={18} />
                                </div>
                                <input
                                    required
                                    type="email"
                                    placeholder="name@company.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full bg-slate-50 border-2 border-transparent focus:border-blue-500/20 focus:bg-white outline-none rounded-2xl py-4 pl-14 pr-6 text-slate-900 font-semibold transition-all"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white font-black py-4 rounded-2xl shadow-[0_10px_20px_-5px_rgba(37,99,235,0.3)] transition-all flex items-center justify-center gap-2 group"
                        >
                            {isLoading ? (
                                <Loader2 className="animate-spin" size={20} />
                            ) : (
                                <>Reset Password <Send size={18} className="group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" /></>
                            )}
                        </button>
                    </form>

                    <div className="mt-8 text-center">
                        <Link href="/auth/login" className="inline-flex items-center gap-2 text-slate-500 font-bold hover:text-blue-600 transition-colors py-2 px-4 rounded-xl hover:bg-slate-50">
                            <ArrowLeft size={16} />
                            <span>Back to Login</span>
                        </Link>
                    </div>
                </div>
            </motion.div>
        </main>
    );
}
