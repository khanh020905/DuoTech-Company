"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const techItems = [
  "Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js",
  "Python", "N8N", "OpenAI", "Claude AI", "Midjourney",
  "Vercel", "AWS", "Docker", "PostgreSQL", "MongoDB",
  "Supabase", "Firebase", "Figma", "GitHub", "Stripe",
];

export default function TechStack() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const row1 = techItems.slice(0, 10);
  const row2 = techItems.slice(10);

  return (
    <section id="tech-stack" className="relative py-24 sm:py-32 overflow-hidden" ref={ref}>
      <div className="absolute top-0 left-0 right-0 divider" />

      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4" style={{ fontFamily: "var(--font-display)" }}>
            Công nghệ{" "}
            <span className="text-gradient">chúng tôi sử dụng</span>
          </h2>
          <p className="text-muted text-sm max-w-lg mx-auto">
            Luôn cập nhật công nghệ mới nhất để mang lại giải pháp tối ưu cho khách hàng.
          </p>
        </motion.div>
      </div>

      {/* Marquee Row 1 */}
      <div className="relative mb-4">
        <div className="absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="absolute inset-y-0 right-0 w-40 bg-gradient-to-l from-background to-transparent z-10" />
        <div className="flex animate-marquee">
          {[...row1, ...row1].map((tech, i) => (
            <div
              key={`${tech}-${i}`}
              className="flex-shrink-0 mx-2.5 px-7 py-4 rounded-xl bg-surface border border-border hover:border-primary/25 transition-all group"
            >
              <div className="text-sm font-bold whitespace-nowrap group-hover:text-primary-light transition-colors" style={{ fontFamily: "var(--font-display)" }}>
                {tech}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Marquee Row 2 */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="absolute inset-y-0 right-0 w-40 bg-gradient-to-l from-background to-transparent z-10" />
        <div className="flex animate-marquee" style={{ animationDirection: "reverse", animationDuration: "30s" }}>
          {[...row2, ...row2].map((tech, i) => (
            <div
              key={`${tech}-${i}`}
              className="flex-shrink-0 mx-2.5 px-7 py-4 rounded-xl bg-surface border border-border hover:border-accent/25 transition-all group"
            >
              <div className="text-sm font-bold whitespace-nowrap group-hover:text-accent-light transition-colors" style={{ fontFamily: "var(--font-display)" }}>
                {tech}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
