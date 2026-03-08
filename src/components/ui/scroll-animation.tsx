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
  // Default to running once so it doesn't constantly re-animate when scrolling up/down
  const isInView = useInView(ref, {
    once: viewport.once !== false,
    amount: viewport.amount ?? 0.2,
    margin: viewport.margin ?? "0px",
  });

  const variants: Variants = {
    hidden: {
      opacity: 0,
      x: direction === "left" ? -50 : direction === "right" ? 50 : 0,
      y: direction === "up" ? 50 : direction === "down" ? -50 : 0,
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1], // Custom smooth easing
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
    >
      {children}
    </motion.div>
  );
}
