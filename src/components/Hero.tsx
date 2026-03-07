"use client";

import { motion } from "framer-motion";

const tags = [
  "AI AGENTS", "N8N AUTOMATION", "CHATBOT", "CLOUD VPS",
  "API PREMIUM", "WEB & APP", "OPENAI", "COMPUTER VISION",
  "NLP", "WORKFLOW"
];

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen overflow-hidden bg-background">
      {/* Dot pattern */}
      <div className="absolute inset-0 dots-pattern opacity-40" />

      {/* Glow orbs */}
      <div className="absolute top-[10%] left-[5%] w-[500px] h-[500px] bg-primary/8 rounded-full blur-[120px] animate-orb" />
      <div className="absolute bottom-[10%] right-[10%] w-[400px] h-[400px] bg-accent/6 rounded-full blur-[100px] animate-orb" style={{ animationDelay: "3s" }} />

      <div className="relative z-10 max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 pt-28 sm:pt-32 pb-20">
        {/* Top row: Subtitle + Social proof */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6 sm:mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-[0.7rem] sm:text-xs font-bold tracking-[0.2em] text-primary-light uppercase mb-3">
              AI • AUTOMATION • DIGITAL ACCOUNTS
            </p>
            <h2 className="text-base sm:text-lg md:text-xl font-bold text-foreground max-w-md leading-snug" style={{ fontFamily: "var(--font-display)" }}>
              ĐƯA DOANH NGHIỆP VIỆT<br />
              VƯƠN TẦM QUỐC TẾ
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 lg:mt-0 flex items-center gap-4"
          >
            {/* Avatar stack */}
            <div className="flex -space-x-3">
              {["#0ea5e9", "#06d6a0", "#f59e0b", "#ec4899"].map((c, i) => (
                <div
                  key={i}
                  className="w-10 h-10 rounded-full border-2 border-background flex items-center justify-center text-[0.55rem] font-bold text-white"
                  style={{ background: c, zIndex: 4 - i }}
                >
                  {["KH", "VN", "US", "JP"][i]}
                </div>
              ))}
            </div>
            <div>
              <p className="text-[0.65rem] font-bold tracking-[0.1em] text-foreground uppercase">
                TRUSTED BY 50+ CLIENTS
              </p>
              <p className="text-[0.6rem] tracking-[0.08em] text-muted uppercase">
                —NO PROJECT TOO BIG OR SMALL
              </p>
            </div>
          </motion.div>
        </div>

        {/* GIANT TEXT */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <h1 className="hero-display text-foreground select-none" aria-label="EZGROUP">
            <span className="text-gradient-hero">EZ</span>GROUP
          </h1>
        </motion.div>

        {/* Bottom row: CTA + Waveform + Tags */}
        <div className="relative z-30 mt-8 sm:mt-10 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          {/* Left: CTA + Waveform */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex items-center gap-5"
          >
            <div className="flex items-center gap-3">
              <svg className="w-5 h-5 text-muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M7 17l-4-4 4-4M17 7l4 4-4 4" />
              </svg>
            </div>

            {/* Waveform visualization */}
            <div className="flex items-center gap-1 h-8">
              {[...Array(16)].map((_, i) => (
                <div
                  key={i}
                  className="wave-bar"
                  style={{
                    animationDelay: `${i * 0.08}s`,
                    height: `${8 + Math.random() * 16}px`,
                  }}
                />
              ))}
            </div>

            <a
              href="#contact"
              className="flex items-center gap-3 px-6 py-3.5 bg-primary text-background text-[0.7rem] font-bold tracking-[0.12em] uppercase rounded-full hover:bg-primary-light hover:shadow-lg hover:shadow-primary/30 transition-all duration-300 group"
            >
              LIÊN HỆ TƯ VẤN MIỄN PHÍ
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </motion.div>

          {/* Right: Tags */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-wrap gap-2 max-w-md justify-start lg:justify-end"
          >
            {tags.map((tag) => (
              <span key={tag} className="tag">{tag}</span>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom line */}
      <div className="absolute bottom-0 left-0 right-0 divider" />
    </section>
  );
}
