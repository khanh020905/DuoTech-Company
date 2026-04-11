"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { ArrowUpRight, Globe } from "lucide-react";

interface Project {
    title: string;
    url: string;
    category?: string;
    [key: string]: any;
}

interface ProjectCarousel3DProps {
    projects: Project[];
    isLight?: boolean;
}

export default function ProjectCarousel3D({ projects, isLight = false }: ProjectCarousel3DProps) {
    const [index, setIndex] = useState(0);

    // Auto rotate carousel
    useEffect(() => {
        const timer = setInterval(() => {
            setIndex((prev) => (prev + 1) % projects.length);
        }, 4000); // Faster auto-rotate
        return () => clearInterval(timer);
    }, [projects.length]);

    const handleCardClick = (i: number, url: string) => {
        if (i === index) {
            window.open(url, "_blank");
        } else {
            setIndex(i);
        }
    };

    return (
        <div className="relative w-full overflow-hidden flex flex-col items-center">
            {/* 3D Carousel Section */}
            <div className="relative z-10 w-full max-w-[1400px]">
                <div className="flex items-center justify-center h-[420px] md:h-[550px] perspective-[2000px]">
                    <AnimatePresence mode="popLayout" initial={false}>
                        {projects.map((project, i) => {
                            const offset = (i - index + projects.length) % projects.length;
                            // Show center plus 2 on each side for depth
                            const isVisible = offset <= 2 || offset >= projects.length - 2;

                            if (!isVisible) return null;

                            // Calculate position and scale
                            let x = 0;
                            let z = 0;
                            let rotateY = 0;
                            let opacity = 0;
                            let scale = 0.8;
                            let zIndex = 0;

                            if (offset === 0) {
                                z = 180; opacity = 1; scale = 1; zIndex = 30;
                            } else if (offset === 1) {
                                x = 320; z = -200; rotateY = -30; opacity = 0.6; scale = 0.8; zIndex = 20;
                            } else if (offset === projects.length - 1) {
                                x = -320; z = -200; rotateY = 30; opacity = 0.6; scale = 0.8; zIndex = 20;
                            } else if (offset === 2) {
                                x = 550; z = -450; rotateY = -45; opacity = 0.3; scale = 0.6; zIndex = 10;
                            } else if (offset === projects.length - 2) {
                                x = -550; z = -450; rotateY = 45; opacity = 0.3; scale = 0.6; zIndex = 10;
                            }

                            // Responsive adjustments
                            if (typeof window !== 'undefined' && window.innerWidth < 768) {
                                if (offset !== 0) {
                                    opacity = 0;
                                }
                            }

                            return (
                                <motion.div
                                    key={project.title}
                                    initial={{ opacity: 0, scale: 0.5 }}
                                    animate={{
                                        x,
                                        z,
                                        rotateY,
                                        opacity,
                                        scale,
                                        zIndex,
                                        transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
                                    }}
                                    exit={{ opacity: 0, scale: 0.5 }}
                                    className="absolute w-[260px] md:w-[350px] cursor-pointer group"
                                    onClick={() => handleCardClick(i, project.url)}
                                >
                                    <div className={`rounded-[2rem] p-3 border overflow-hidden transition-all duration-500 hover:border-blue-500/50
                                        ${isLight
                                            ? "bg-white border-gray-100 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.08)]"
                                            : "bg-[#16161D] border-white/10 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)]"}`}>
                                        {/* Image Header */}
                                        <div className="relative aspect-square rounded-[1.5rem] overflow-hidden mb-5">
                                            <img
                                                src={`https://wsrv.nl/?url=${encodeURIComponent(`s.wordpress.com/mshots/v1/${encodeURIComponent(project.url)}?w=800&h=800`)}`}
                                                alt={project.title}
                                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                                            />

                                            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/40 transition-colors duration-500"></div>

                                            {/* Centered Icon on Hover (For center card) */}
                                            {offset === 0 && (
                                                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                                    <div className="w-16 h-16 bg-[#DFFF1A] rounded-full flex items-center justify-center shadow-2xl scale-75 group-hover:scale-100 transition-transform duration-300">
                                                        <ArrowUpRight className="w-8 h-8 text-black" />
                                                    </div>
                                                </div>
                                            )}

                                            <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/80 to-transparent text-center">
                                                <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 backdrop-blur-md text-white text-[10px] font-bold rounded-full border border-white/10">
                                                    <Globe className="w-3 h-3 text-blue-400" />
                                                    Live Preview
                                                </div>
                                            </div>
                                        </div>

                                        {/* Card Content */}
                                        <div className="px-4 pb-4">
                                            <h3 className={`text-2xl font-black tracking-tight group-hover:text-blue-500 transition-colors
                                                ${isLight ? "text-gray-900" : "text-white"}`}>
                                                {project.title}
                                            </h3>
                                        </div>
                                    </div>

                                    {/* Reflection Effect for active card */}
                                    {offset === 0 && (
                                        <div className="absolute -bottom-12 left-0 right-0 h-10 bg-gradient-to-t from-transparent to-blue-500/10 blur-xl opacity-50"></div>
                                    )}
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>
                </div>

                {/* Progress Dots */}
                <div className="flex justify-center flex-wrap gap-2 mt-8 max-w-2xl mx-auto px-6">
                    {projects.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setIndex(i)}
                            className={`h-1 rounded-full transition-all duration-500 ${i === index
                                ? "bg-blue-500 w-8"
                                : (isLight ? "bg-gray-200 w-2 hover:bg-gray-300" : "bg-white/10 w-2 hover:bg-white/30")
                                }`}
                        />
                    ))}
                </div>
            </div>

            <div className={`mt-8 text-[10px] font-black uppercase tracking-[0.5em] animate-pulse
                ${isLight ? "text-blue-600/40" : "text-blue-400/40"}`}>
                Click Center Card to open Website
            </div>
        </div>
    );
}
