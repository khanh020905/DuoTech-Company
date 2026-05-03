"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronRight } from "lucide-react";
import FooterSunMascot from "./ui/FooterSunMascot";
import ChatInterface from "./chat/ChatInterface";
import SunMascotSVG from "./ui/SunMascotSVG";

export default function HeroMain() {
    const [isChatMode, setIsChatMode] = useState(false);

    return (
        <section className="relative h-screen w-full bg-[#0B0B0F] text-white overflow-hidden flex flex-col items-center justify-center">
            {/* Background Decorations */}
            <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-blue-600/10 blur-[150px] rounded-full"></div>
                <div className="absolute top-[20%] right-[10%] w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                <div className="absolute bottom-[30%] left-[15%] w-3 h-3 bg-purple-500 rounded-full animate-bounce-slow"></div>

                {/* Grid Pattern */}
                <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:60px_60px]"></div>
            </div>

            {/* Content Top */}
            <div className="relative z-10 container mx-auto px-6 text-center max-w-5xl flex flex-col items-center justify-center min-h-[500px] -mt-100">
                <AnimatePresence mode="wait">
                    {!isChatMode ? (
                        <motion.div
                            key="logo"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
                            transition={{ duration: 0.8, ease: "easeInOut" }}
                            className="flex flex-col items-center"
                        >
                            <div className="flex items-center justify-center gap-4 text-7xl md:text-9xl font-black tracking-tighter select-none mb-6">
                                <motion.span
                                    initial={{ x: -50, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    exit={{ x: -200, opacity: 0 }}
                                    transition={{ duration: 0.8 }}
                                >
                                    DUO
                                </motion.span>
                                <motion.span
                                    initial={{ x: 50, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    exit={{ x: 200, opacity: 0 }}
                                    className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-white to-blue-400"
                                    transition={{ duration: 0.8 }}
                                >
                                    TECH
                                </motion.span>
                            </div>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="chat"
                            initial={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
                            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                            exit={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
                            transition={{ duration: 0.6, ease: "easeOut" }}
                            className="w-full flex justify-center mt-140 relative"
                        >
                            {/* Sun Mascot positioned behind ChatInterface */}
                            <div className="absolute -top-[50%] left-0 right-0 aspect-square z-0 pointer-events-none flex justify-center overflow-hidden">
                                <div className="w-[40%] h-[40%] -translate-y-[10%] translate-y-[80px]">
                                    <SunMascotSVG isHovered={false} />
                                </div>
                            </div>

                            <div className="relative z-10 w-full flex justify-center">
                                <ChatInterface onClose={() => setIsChatMode(false)} />
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Mascot Integration */}
            <AnimatePresence>
                {!isChatMode && (
                    <motion.div 
                        initial={{ y: 100, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 200, opacity: 0 }}
                        transition={{ duration: 0.5 }}
                        className="absolute bottom-0 left-0 right-0 z-30 pointer-events-auto"
                    >
                        <FooterSunMascot onChatOpen={() => setIsChatMode(true)} />
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
