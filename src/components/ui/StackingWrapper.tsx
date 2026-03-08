"use client";

import { useScroll, useTransform, motion } from "framer-motion";

import React, { useRef, ReactNode } from "react";

interface StackingWrapperProps {
  children: ReactNode[];
}

export default function StackingWrapper({ children }: StackingWrapperProps) {
  const container = useRef<HTMLDivElement>(null);

  // Track scroll progress across the entire wrapper of sections
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  });

  return (
    <div ref={container} className="relative w-full bg-background">
      {React.Children.map(children, (child, i) => {
        // Calculate scale per snippet: 1 - (total - index) * 0.05
        const totalChildren = React.Children.count(children);
        const targetScale = 1 - (totalChildren - i) * 0.05;
        const rangeStart = i * (1 / totalChildren);
        const rangeEnd = 1;

        return (
          <StackCard
            key={`stacking-section-${i}`}
            i={i}
            progress={scrollYProgress}
            range={[rangeStart, rangeEnd]}
            targetScale={targetScale}
            isLast={i === totalChildren - 1}
          >
            {child}
          </StackCard>
        );
      })}
    </div>
  );
}

interface StackCardProps {
  i: number;
  children: ReactNode;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  progress: any;
  range: [number, number];
  targetScale: number;
}

function StackCard({
  i,
  children,
  progress,
  range,
  targetScale,
  isLast,
}: StackCardProps & { isLast?: boolean }) {
  // Compute the scale based on the parent's scroll progress over this section's range
  const scale = useTransform(progress, range, [1, targetScale]);

  return (
    <div
      className={`h-[100vh] w-full flex items-start justify-center pt-8 ${
        isLast ? "relative mb-[15vh]" : "sticky top-0"
      }`}
    >
      <motion.div
        style={{
          scale,
          top: `calc(10vh + ${i * 30}px)`,
        }}
        className="relative w-[95vw] sm:w-[calc(100vw-4rem)] lg:w-[calc(100vw-6rem)] xl:max-w-[1400px] h-[85vh] mx-auto origin-top bg-[#0a0f1c] border border-white/10 shadow-[0_-20px_60px_rgba(0,0,0,0.8)] rounded-[30px] sm:rounded-[40px] overflow-hidden z-10"
      >
        <div className="w-full h-full overflow-y-auto custom-scrollbar relative">
          {children}
        </div>
      </motion.div>
    </div>
  );
}
