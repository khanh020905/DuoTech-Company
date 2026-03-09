"use client";

import { motion, useInView, Variants } from "framer-motion";
import { useRef } from "react";

type Direction = "up" | "down" | "left" | "right" | "none";

interface ScrollElementProps {
  children: React.ReactNode;
  className?: string;
  direction?: Direction;
  viewport?: {
    amount?: "some" | "all" | number;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    margin?: any;
    once?: boolean;
  };
  delay?: number;
}

export default function ScrollElement({
  children,
  className = "",
  direction = "up",
  viewport = { amount: 0.2, once: true },
  delay = 0,
}: ScrollElementProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, {
    once: viewport.once !== false,
    amount: viewport.amount ?? 0.2,
    margin: viewport.margin ?? "0px",
  });

  const offset = 30; // Reduced from 50 for subtler, faster reveals

  const variants: Variants = {
    hidden: {
      opacity: 0,
      x: direction === "left" ? -offset : direction === "right" ? offset : 0,
      y: direction === "up" ? offset : direction === "down" ? -offset : 0,
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        duration: 0.6, // Reduced from 0.8 for snappier feel
        ease: [0.25, 0.1, 0.25, 1], // Smoother cubic-bezier
        delay: delay,
      },
    },
  };

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={variants}
      className={className}
      style={{
        willChange: "transform, opacity",
        transform: "translateZ(0)", // Force GPU layer
      }}
    >
      {children}
    </motion.div>
  );
}
