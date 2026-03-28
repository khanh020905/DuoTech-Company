"use client";

import { useRef, useState, useEffect } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";

/* ──────────────────────────────────────────────
   Constants
   ────────────────────────────────────────────── */
const FLOATING_TAGS = [
  {
    label: "Next.js",
    icon: "{ }",
    bg: "bg-blue-600",
    shadow: "shadow-blue-600/30",
    pos: "top-[8%] -right-10",
    speed: 3,
  },
  {
    label: "AI Powered",
    icon: "🤖",
    bg: "bg-violet-600",
    shadow: "shadow-violet-600/30",
    pos: "bottom-[30%] -left-12",
    speed: 4,
  },
  {
    label: "100+ Projects",
    icon: "✓",
    bg: "bg-emerald-500",
    shadow: "shadow-emerald-500/30",
    pos: "bottom-[12%] -right-8",
    speed: 2.5,
  },
  {
    label: "⭐",
    icon: "",
    bg: "bg-amber-400",
    shadow: "shadow-amber-400/40",
    pos: "top-[-4%] left-[22%]",
    speed: 5,
    isCircle: true,
  },
];

/* ──────────────────────────────────────────────
   Floating Badge
   ────────────────────────────────────────────── */
function FloatingBadge({
  tag,
  mouseX,
  mouseY,
  index,
}: {
  tag: (typeof FLOATING_TAGS)[number];
  mouseX: ReturnType<typeof useMotionValue<number>>;
  mouseY: ReturnType<typeof useMotionValue<number>>;
  index: number;
}) {
  const x = useTransform(mouseX, [-1, 1], [-tag.speed * 15, tag.speed * 15]);
  const y = useTransform(mouseY, [-1, 1], [-tag.speed * 10, tag.speed * 10]);
  const springX = useSpring(x, { stiffness: 150, damping: 20 });
  const springY = useSpring(y, { stiffness: 150, damping: 20 });

  if (tag.isCircle) {
    return (
      <motion.div
        className={`absolute ${tag.pos} w-12 h-12 ${tag.bg} rounded-full flex items-center justify-center text-xl shadow-lg ${tag.shadow} pointer-events-none z-20`}
        style={{ x: springX, y: springY }}
        initial={{ opacity: 0, scale: 0 }}
        animate={{
          opacity: 1,
          scale: 1,
          y: [0, -8, 0],
        }}
        transition={{
          opacity: { delay: 1.5 + index * 0.1, duration: 0.5 },
          scale: { delay: 1.5 + index * 0.1, duration: 0.5, type: "spring" },
          y: {
            delay: 2 + index * 0.2,
            duration: 2.5 + index * 0.3,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut",
          },
        }}
      >
        {tag.label}
      </motion.div>
    );
  }

  return (
    <motion.div
      className={`absolute ${tag.pos} ${tag.bg} text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow-lg ${tag.shadow} flex items-center gap-2 pointer-events-none z-20`}
      style={{ x: springX, y: springY }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{
        opacity: 1,
        scale: 1,
        y: [0, -(6 + index * 2), 0],
      }}
      transition={{
        opacity: { delay: 1.5 + index * 0.1, duration: 0.5 },
        scale: { delay: 1.5 + index * 0.1, duration: 0.5, type: "spring" },
        y: {
          delay: 2 + index * 0.2,
          duration: 2 + index * 0.3,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut",
        },
      }}
    >
      {tag.icon && <span>{tag.icon}</span>}
      <span className="tracking-wider uppercase">{tag.label}</span>
    </motion.div>
  );
}

/* ──────────────────────────────────────────────
   Main Hero Component
   ────────────────────────────────────────────── */
export default function HeroInteractive() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [isMuted, setIsMuted] = useState(true);
  const [isLoaded, setIsLoaded] = useState(false);

  /* Smooth springs for the 3D tilt */
  const rotateX = useSpring(useTransform(mouseY, [-1, 1], [8, -8]), {
    stiffness: 100,
    damping: 30,
  });
  const rotateY = useSpring(useTransform(mouseX, [-1, 1], [-12, 12]), {
    stiffness: 100,
    damping: 30,
  });

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!sceneRef.current) return;
    const rect = sceneRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    mouseX.set((e.clientX - cx) / (rect.width / 2));
    mouseY.set((e.clientY - cy) / (rect.height / 2));
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  /* Animation variants */
  const titleLine = {
    hidden: { y: "100%" },
    visible: (i: number) => ({
      y: "0%",
      transition: { delay: 0.8 + i * 0.15, duration: 1, ease: [0.22, 1, 0.36, 1] as any },
    }),
  };

  return (
    <section className="relative min-h-screen overflow-hidden" style={{ background: "#EDE8E0" }}>
      {/* ─── Navigation ─── */}
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50 flex justify-center items-center px-6 py-5"
        initial={{ opacity: 0, y: -20 }}
        animate={isLoaded ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 1.8, duration: 0.6 }}
      >
        <div className="flex items-center gap-1 bg-white/70 backdrop-blur-xl px-2 py-1.5 rounded-full border border-black/5 shadow-sm">
          {["About", "Projects", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="px-5 py-2.5 rounded-full text-[13px] font-semibold uppercase tracking-[0.08em] text-gray-800 hover:bg-black/5 transition-colors"
            >
              {item}
            </a>
          ))}
        </div>
      </motion.nav>

      {/* ─── Right Side Buttons ─── */}
      <motion.div
        className="fixed top-5 right-6 md:right-12 z-50 flex items-center gap-3"
        initial={{ opacity: 0, x: 20 }}
        animate={isLoaded ? { opacity: 1, x: 0 } : {}}
        transition={{ delay: 2, duration: 0.6 }}
      >
        <a
          href="#contact"
          className="px-6 py-3 bg-amber-400 text-white text-xs font-extrabold uppercase tracking-wider rounded-full shadow-lg shadow-amber-400/30 hover:scale-105 hover:shadow-xl hover:shadow-amber-400/40 transition-all"
        >
          Get in Touch
        </a>
        <button
          onClick={() => setIsMuted(!isMuted)}
          className="w-11 h-11 rounded-full bg-gray-900 text-white flex items-center justify-center hover:scale-110 transition-transform"
        >
          {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </button>
      </motion.div>

      {/* ─── Hero Content ─── */}
      <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 items-center px-6 md:px-12 lg:px-16 pt-28 lg:pt-0">
        {/* Left: Title */}
        <div className="relative z-10 lg:pb-0 pb-8">
          <h1 className="text-[clamp(64px,10vw,140px)] font-black leading-[0.88] tracking-[-0.04em] text-gray-900">
            <span className="block overflow-hidden">
              <motion.span
                className="block"
                variants={titleLine}
                initial="hidden"
                animate={isLoaded ? "visible" : "hidden"}
                custom={0}
              >
                Duo
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                className="block"
                variants={titleLine}
                initial="hidden"
                animate={isLoaded ? "visible" : "hidden"}
                custom={1}
              >
                Tech
              </motion.span>
            </span>
          </h1>

          <motion.div
            className="mt-4 inline-block"
            initial={{ opacity: 0, y: 20, rotate: 0 }}
            animate={isLoaded ? { opacity: 1, y: 0, rotate: -2 } : {}}
            transition={{ delay: 1.2, duration: 0.8, type: "spring", bounce: 0.4 }}
          >
            <span className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg text-sm font-extrabold uppercase tracking-[0.2em]">
              Tech Studio
            </span>
          </motion.div>
        </div>

        {/* Right: Interactive 3D Illustration */}
        <motion.div
          ref={sceneRef}
          className="relative flex items-end justify-center"
          style={{ perspective: 1200 }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          initial={{ opacity: 0, y: 80, scale: 0.9 }}
          animate={isLoaded ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ delay: 1, duration: 1.2, ease: [0.22, 1, 0.36, 1] as any }}
        >
          <motion.div
            className="relative"
            style={{
              rotateX,
              rotateY,
              transformStyle: "preserve-3d",
            }}
          >
            {/* Main Image */}
            <img
              src="/hero-3d-desk.png"
              alt="DUO TECH 3D Developer Workspace"
              className="w-full max-w-[700px] h-auto rounded-2xl"
              style={{
                filter: "drop-shadow(0 30px 60px rgba(0,0,0,0.15))",
              }}
              draggable={false}
            />

            {/* Floating Elements */}
            {FLOATING_TAGS.map((tag, i) => (
              <FloatingBadge
                key={tag.label}
                tag={tag}
                mouseX={mouseX}
                mouseY={mouseY}
                index={i}
              />
            ))}

            {/* Decorative circle */}
            <motion.div
              className="absolute top-[40%] -right-16 w-20 h-20 rounded-full border-2 border-blue-600/10 pointer-events-none"
              style={{
                x: useSpring(useTransform(mouseX, [-1, 1], [-8, 8]), {
                  stiffness: 80,
                  damping: 20,
                }),
                y: useSpring(useTransform(mouseY, [-1, 1], [-5, 5]), {
                  stiffness: 80,
                  damping: 20,
                }),
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.2 }}
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
