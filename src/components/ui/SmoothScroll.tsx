"use client";

import { useEffect, useRef, ReactNode } from "react";
import Lenis from "lenis";

interface SmoothScrollProps {
  children: ReactNode;
}

export default function SmoothScroll({ children }: SmoothScrollProps) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      touchMultiplier: 1.5,
      infinite: false,
      // Smart prevent: only give native scroll to elements that actually have
      // scrollable content. This way:
      // - Cards with overflow content → inner scroll works
      // - Cards without overflow → Lenis handles page scroll (no dead zone)
      prevent: (node: HTMLElement) => {
        // Walk up the DOM to find a scrollable stacking card container
        let el: HTMLElement | null = node;
        while (el && el !== document.documentElement) {
          if (el.hasAttribute("data-scroll-container")) {
            // Only prevent Lenis (allow native scroll) if this container
            // actually has content to scroll
            return el.scrollHeight > el.clientHeight + 1;
          }
          el = el.parentElement as HTMLElement | null;
        }
        return false;
      },
    });

    lenisRef.current = lenis;

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
