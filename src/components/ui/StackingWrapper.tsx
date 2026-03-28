"use client";

import React, { useRef, useEffect, useState, ReactNode } from "react";
import {
  useScroll,
  useTransform,
  motion,
  useSpring,
  MotionValue,
} from "framer-motion";

interface StackingWrapperProps {
  children: ReactNode[];
}

export default function StackingWrapper({ children }: StackingWrapperProps) {
  const container = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  });

  const totalChildren = React.Children.count(children);

  return (
    <div ref={container} className="relative w-full bg-background">
      {React.Children.map(children, (child, i) => {
        const targetScale = 1 - (totalChildren - i) * 0.04;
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
  progress: MotionValue<number>;
  range: [number, number];
  targetScale: number;
  isLast?: boolean;
}

function StackCard({
  i,
  children,
  progress,
  range,
  targetScale,
  isLast,
}: StackCardProps) {
  const rawScale = useTransform(progress, range, [1, targetScale]);
  const innerRef = useRef<HTMLDivElement>(null);
  const [hasOverflow, setHasOverflow] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true); // Assume desktop initially

  // Detect screen size for responsive behavior
  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    
    // Use an effect to sync state only after mount
    if (media.matches !== isDesktop) {
      setTimeout(() => setIsDesktop(media.matches), 0);
    }

    const listener = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    media.addEventListener("change", listener);
    return () => media.removeEventListener("change", listener);
  }, [isDesktop]);

  // Spring-smoothed scale for buttery stacking transitions
  const scale = useSpring(rawScale, {
    stiffness: 200,
    damping: 40,
    mass: 0.5,
    restDelta: 0.0001,
  });

  // Detect if content overflows the card container (only relevant on desktop)
  useEffect(() => {
    if (!isDesktop) return; // Not needed on mobile since it's normal flow

    const el = innerRef.current;
    if (!el) return;

    const check = () => {
      setHasOverflow(el.scrollHeight > el.clientHeight + 5);
    };

    check();
    const observer = new ResizeObserver(check);
    observer.observe(el);
    return () => observer.disconnect();
  }, [isDesktop]);

  if (!isDesktop) {
    // Mobile/Tablet Layout: Normal document flow, no sticky, no expensive stacking shadows
    return (
      <div className="w-full flex items-start justify-center pt-6 pb-6 px-4">
        <div className="w-full relative mx-auto bg-[#0a0f1c] border border-white/5 rounded-[24px] overflow-hidden z-10">
          <div className="w-full h-full relative overflow-visible">
            {children}
          </div>
        </div>
      </div>
    );
  }

  // Desktop Layout: Stacking cards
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
        className="relative w-[calc(100vw-6rem)] xl:max-w-[1400px] h-[85vh] mx-auto origin-top bg-[#0a0f1c] border border-white/10 shadow-[0_-20px_60px_rgba(0,0,0,0.8)] rounded-[40px] overflow-hidden z-10 will-change-transform"
        initial={false}
      >
        <div
          ref={innerRef}
          className={`w-full h-full relative ${
            hasOverflow ? "overflow-y-auto custom-scrollbar" : "overflow-clip"
          }`}
        >
          {children}
        </div>
      </motion.div>
    </div>
  );
}
