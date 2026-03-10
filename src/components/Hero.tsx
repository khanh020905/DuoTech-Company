"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { RandomizedTextEffect } from "@/components/ui/text-randomized";
import { LiquidDiscoverButton } from "@/components/ui/liquid-button";
import FloatingLines from "./FloatingLines";

const CubeFaces = () => (
  <>
    {/* FRONT - Web Developer */}
    <div className="cube__face cube__face--front flex items-center justify-center">
      <div className="holo-panel">
        <div className="holo-ring"></div>
        <svg
          className="w-10 h-10 text-primary-light mb-3"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
          />
        </svg>
        <span>Web Dev</span>
      </div>
    </div>

    {/* BACK - AI */}
    <div className="cube__face cube__face--back flex items-center justify-center">
      <div className="holo-panel">
        <div
          className="holo-ring"
          style={{
            animationDirection: "reverse",
            borderColor: "rgba(16, 185, 129, 0.4)",
            borderTopColor: "#10b981",
          }}
        ></div>
        <svg
          className="w-10 h-10 text-emerald-400 mb-3"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5"
          />
        </svg>
        <span>AI Core</span>
      </div>
    </div>

    {/* RIGHT - Automation */}
    <div className="cube__face cube__face--right flex items-center justify-center">
      <div className="holo-panel">
        <div
          className="holo-ring"
          style={{
            animationDuration: "4s",
            borderColor: "rgba(245, 158, 11, 0.4)",
            borderTopColor: "#f59e0b",
          }}
        ></div>
        <svg
          className="w-10 h-10 text-amber-400 mb-3"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99"
          />
        </svg>
        <span>Automation</span>
      </div>
    </div>

    {/* LEFT - AI Solutions */}
    <div className="cube__face cube__face--left flex items-center justify-center">
      <div className="holo-panel">
        <div
          className="holo-ring"
          style={{
            animationDirection: "reverse",
            animationDuration: "6s",
            borderColor: "rgba(236, 72, 153, 0.4)",
            borderTopColor: "#ec4899",
          }}
        ></div>
        <svg
          className="w-10 h-10 text-pink-400 mb-3"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
          />
        </svg>
        <span>AI Solutions</span>
      </div>
    </div>

    {/* TOP - Tài khoản số */}
    <div className="cube__face cube__face--top flex items-center justify-center">
      <div className="holo-panel">
        <div className="holo-ring" style={{ animationDuration: "7s" }}></div>
        <svg
          className="w-10 h-10 text-primary-light mb-3"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
          />
        </svg>
        <span>Tài khoản số</span>
      </div>
    </div>

    {/* BOTTOM - Clean Tool */}
    <div className="cube__face cube__face--bottom flex items-center justify-center">
      <div className="holo-panel">
        <div
          className="holo-ring"
          style={{
            animationDirection: "reverse",
            animationDuration: "4.5s",
            borderColor: "rgba(168, 85, 247, 0.4)",
            borderTopColor: "#a855f7",
          }}
        ></div>
        <svg
          className="w-10 h-10 text-purple-400 mb-3"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5"
          />
        </svg>
        <span>Clean Tool</span>
      </div>
    </div>
  </>
);

export default function Hero() {
  const cubeRef = useRef<HTMLDivElement>(null);
  const reflectionRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const requestRef = useRef<number>(0);
  const isVisible = useRef(true);
  const lastTimeRef = useRef<number>(0);

  // Rotation state
  const rotation = useRef({ x: 0, y: 0, z: 0 });
  const isHovering = useRef(false);
  const previousMousePosition = useRef({ x: 0, y: 0 });

  const [mounted, setMounted] = useState(false);
  const [stars, setStars] = useState<
    {
      width: number;
      height: number;
      top: number;
      left: number;
      duration: number;
    }[]
  >([]);

  useEffect(() => {
    setMounted(true);
    // Fewer stars on mobile for better performance
    const isMobile = window.innerWidth < 1024;
    const starCount = isMobile ? 8 : 20;
    setStars(
      [...Array(starCount)].map(() => ({
        width: Math.random() * 3 + 1,
        height: Math.random() * 3 + 1,
        top: Math.random() * 100,
        left: Math.random() * 100,
        duration: Math.random() * 10 + 10,
      })),
    );

    const animate = (time: DOMHighResTimeStamp) => {
      if (!isVisible.current) {
        // Stop requesting frames if not visible
        return;
      }

      if (!lastTimeRef.current) lastTimeRef.current = time;
      const deltaTime = time - lastTimeRef.current;
      lastTimeRef.current = time;

      // Calculate how many 60fps frames this time spans (16.666ms per frame)
      // Cap at 3 frames max to avoid huge single jumps
      const timeScale = Math.min(deltaTime / 16.666, 3);

      if (!isHovering.current) {
        // Auto rotate based on consistent time intervals
        rotation.current.x += 0.2 * timeScale;
        rotation.current.y += 0.3 * timeScale;
        rotation.current.z += 0.1 * timeScale;
      }

      if (cubeRef.current) {
        cubeRef.current.style.transform = `rotateX(${rotation.current.x}deg) rotateY(${rotation.current.y}deg) rotateZ(${rotation.current.z}deg)`;
      }

      if (reflectionRef.current) {
        reflectionRef.current.style.transform = `rotateX(${rotation.current.x}deg) rotateY(${rotation.current.y}deg) rotateZ(${rotation.current.z}deg)`;
      }

      requestRef.current = requestAnimationFrame(animate);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisible.current = entry.isIntersecting;
          if (entry.isIntersecting) {
            // Resume animation if not running
            if (!requestRef.current) {
              lastTimeRef.current = 0; // Reset time to avoid jump on resume
              requestRef.current = requestAnimationFrame(animate);
            }
          } else {
            // Pause animation
            if (requestRef.current) {
              cancelAnimationFrame(requestRef.current);
              requestRef.current = 0;
            }
          }
        });
      },
      { threshold: 0 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    } else {
      // Fallback if ref is not attached for some reason
      requestRef.current = requestAnimationFrame(animate);
    }

    return () => {
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
        requestRef.current = 0;
      }
      observer.disconnect();
    };
  }, []);

  const handlePointerEnter = (e: React.PointerEvent) => {
    isHovering.current = true;
    previousMousePosition.current = { x: e.clientX, y: e.clientY };
    if (cubeRef.current) {
      cubeRef.current.style.transition = "none"; // Ensure instantly responsive hover tracking
    }
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isHovering.current) return;

    const deltaX = e.clientX - previousMousePosition.current.x;
    const deltaY = e.clientY - previousMousePosition.current.y;

    rotation.current.y += deltaX * 0.5; // Rotate around Y axis when moving mouse horizontally
    rotation.current.x -= deltaY * 0.5; // Rotate around X axis when moving mouse vertically

    previousMousePosition.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerLeave = () => {
    isHovering.current = false;
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    // Prevent interfering with multi-touch
    if (e.touches.length > 1) return;

    isHovering.current = true;
    previousMousePosition.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
    if (cubeRef.current) {
      cubeRef.current.style.transition = "none";
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isHovering.current || e.touches.length > 1) return;

    const deltaX = e.touches[0].clientX - previousMousePosition.current.x;
    const deltaY = e.touches[0].clientY - previousMousePosition.current.y;

    rotation.current.y += deltaX * 0.6;
    rotation.current.x -= deltaY * 0.6;

    previousMousePosition.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleTouchEnd = () => {
    isHovering.current = false;
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen w-full bg-[#020b14] overflow-hidden flex flex-col justify-end"
    >
      {/* --- FLOATING LINES BACKGROUND --- */}
      <div className="absolute inset-0 z-0">
        <FloatingLines
          linesGradient={["#47b2f5", "#2F4BC0", "#4764f5"]}
          animationSpeed={1.2}
          interactive={false}
          bendRadius={5}
          bendStrength={-0.5}
          mouseDamping={0.05}
          parallax={true}
          parallaxStrength={0.2}
          mixBlendMode="normal"
        />
      </div>

      {/* --- BACKGROUND METEORS / STARS --- */}
      <div className="absolute inset-0 z-[1] pointer-events-none overflow-hidden">
        {mounted &&
          stars.map((star, i) => (
            <div
              key={i}
              className="absolute bg-white rounded-full opacity-60"
              style={{
                width: star.width + "px",
                height: star.height + "px",
                top: star.top + "%",
                left: star.left + "%",
                boxShadow: "0 0 10px 2px rgba(14, 165, 233, 0.4)",
                animation: `float-star ${star.duration}s linear infinite`,
              }}
            />
          ))}
      </div>

      {/* --- 3D ROTATING CUBE --- */}
      {/* Added pointer events to make the scene interactive, and z-30 so it renders in front of the bottom mask if it overlaps */}
      <div className="absolute inset-0 flex items-center justify-center z-10 lg:z-30 pb-[25vh] sm:pb-48 lg:pb-24 pointer-events-none perspective-[1000px]">

        <div
          className="scene shrink-0 scale-[0.45] min-[400px]:scale-50 sm:scale-75 lg:scale-100"
          style={{ pointerEvents: "auto", zIndex: 10, touchAction: "none" }}
          onPointerEnter={handlePointerEnter}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={handleTouchEnd}
        >
          <div
            ref={cubeRef}
            className="cube text-white font-bold tracking-widest uppercase text-sm"
            style={{ fontFamily: "var(--font-display)" }}
          >
            <CubeFaces />
          </div>

          {/* True 3D Reflection - rendered upside down and translated to act as a mirror */}
          <div
            className="absolute -left-[50%] -right-[50%] -top-[50%] -bottom-[50%] flex items-center justify-center pointer-events-none"
            style={{
              transform: "translateY(330px) scaleY(-1)",
              WebkitMaskImage:
                "linear-gradient(to top, rgba(0,0,0,0) 0%, rgba(0,0,0,0.4) 30%, rgba(0,0,0,0.8) 100%)",
              maskImage:
                "linear-gradient(to top, rgba(0,0,0,0) 0%, rgba(0,0,0,0.4) 30%, rgba(0,0,0,0.8) 100%)",
              opacity: 0.2, // Lowered opacity to look more like a reflection
            }}
          >
            <div
              ref={reflectionRef}
              className="cube reflection-cube text-white font-bold tracking-widest uppercase text-sm"
              style={{ fontFamily: "var(--font-display)" }}
            >
              <CubeFaces />
            </div>
          </div>
        </div>
      </div>

      {/* --- BOTTOM SECTION (Solid BG, Grid, Pixel Top) --- */}
      <div className="relative z-20 w-full mt-auto pointer-events-none">
        {/* Pixel Mask Top Border */}
        <div className="w-full flex items-end" style={{ height: "40px" }}>
          {[...Array(60)].map((_, i) => {
            // Jagged 8-bit style skyline pattern
            const offsets = [
              40, 20, 30, 10, 40, 20, 40, 10, 30, 20, 10, 40, 30,
            ];
            const h = offsets[i % offsets.length];
            return (
              <div
                key={i}
                className="flex-1 bg-[#010609]"
                style={{ height: `${h}px` }}
              />
            );
          })}
        </div>

        {/* Black Grid Block */}
        <div className="relative w-full bg-[#010609] px-8 pb-12 pt-8 lg:px-16 lg:pb-16 grid lg:grid-cols-2 gap-8 items-end overflow-hidden pointer-events-auto">
          {/* Subtle Grid Background */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255, 255, 255, 1) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 1) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
              backgroundPosition: "center bottom",
            }}
          />

          {/* Left: Text Area */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative z-10"
          >
            <h1
              className="text-white tracking-wide mb-3 leading-tight font-extralight whitespace-normal sm:whitespace-nowrap"
              style={{
                fontSize: "clamp(2rem, 6vw, 4.5rem)",
                fontFamily: "Arial, sans-serif",
              }}
            >
              <RandomizedTextEffect text="GO BEYOND LIMITS" />
            </h1>
            <p className="text-gray-400 max-w-lg text-xs md:text-sm leading-relaxed font-light">
              <RandomizedTextEffect text="Đột phá công nghệ cùng DUO TECH Company" />
            </p>
          </motion.div>

          {/* Right: Discover Area */}
          <div className="relative z-10 flex flex-col items-center lg:items-end justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <LiquidDiscoverButton />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Base strip to ensure connection to next section */}
      <div className="absolute -bottom-[2px] left-0 w-full h-[3px] bg-[#010609] z-20" />
    </section>
  );
}
