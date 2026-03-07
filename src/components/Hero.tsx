"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export default function Hero() {
  const cubeRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<number>(0);

  // Rotation state
  const rotation = useRef({ x: 0, y: 0, z: 0 });
  const isHovering = useRef(false);
  const previousMousePosition = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const animate = () => {
      if (!isHovering.current) {
        // Auto rotate slowly
        rotation.current.x += 0.2;
        rotation.current.y += 0.3;
        rotation.current.z += 0.1;
      }

      if (cubeRef.current) {
        cubeRef.current.style.transform = `rotateX(${rotation.current.x}deg) rotateY(${rotation.current.y}deg) rotateZ(${rotation.current.z}deg)`;
      }

      requestRef.current = requestAnimationFrame(animate);
    };

    requestRef.current = requestAnimationFrame(animate);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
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

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full bg-[#020b14] overflow-hidden flex flex-col justify-end"
    >
      {/* --- BACKGROUND METEORS / STARS --- */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-white rounded-full opacity-60"
            style={{
              width: Math.random() * 3 + 1 + "px",
              height: Math.random() * 3 + 1 + "px",
              top: Math.random() * 100 + "%",
              left: Math.random() * 100 + "%",
              boxShadow: "0 0 10px 2px rgba(14, 165, 233, 0.4)",
              animation: `float-star ${Math.random() * 10 + 10}s linear infinite`,
            }}
          />
        ))}
      </div>

      {/* --- 3D ROTATING CUBE --- */}
      {/* Added pointer events to make the scene interactive, and z-30 so it renders in front of the bottom mask if it overlaps */}
      <div className="absolute inset-0 flex items-center justify-center z-30 pb-16 lg:pb-24 pointer-events-none perspective-[1000px]">
        {/* Solid Ground Plane for Reflection */}
        <div
          className="absolute bottom-[20%] w-[150vw] h-[150vw] max-w-[1200px] max-h-[1200px] rounded-full"
          style={{
            background:
              "radial-gradient(circle at center, rgba(14, 165, 233, 0.15) 0%, rgba(14, 165, 233, 0.05) 30%, transparent 60%)",
            transform: "translateY(50%) rotateX(80deg)",
            pointerEvents: "none",
            zIndex: 0,
          }}
        />

        <div
          className="scene"
          style={{ pointerEvents: "auto", zIndex: 10 }}
          onPointerEnter={handlePointerEnter}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
        >
          <div
            ref={cubeRef}
            className="cube text-white font-bold tracking-widest uppercase text-sm"
            style={{ fontFamily: "var(--font-display)" }}
          >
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
                <div
                  className="holo-ring"
                  style={{ animationDuration: "7s" }}
                ></div>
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
              className="text-white tracking-wide mb-3 leading-tight font-extralight whitespace-nowrap"
              style={{
                fontSize: "clamp(1.5rem, 4.5vw, 4.5rem)",
                fontFamily: "Arial, sans-serif",
              }}
            >
              GO BEYOND LIMITS
            </h1>
            <p className="text-gray-400 max-w-lg text-xs md:text-sm leading-relaxed font-light">
              Đột phá công nghệ cùng DuoTech Company
            </p>
          </motion.div>

          {/* Right: Discover Area */}
          <div className="relative z-10 flex justify-start lg:justify-end">
            <motion.a
              href="#services"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="group relative flex flex-col items-center justify-center w-32 h-32 md:w-40 md:h-40 bg-[#0ea5e9] hover:bg-[#0284c7] transition-colors duration-300"
            >
              <svg
                className="w-12 h-12 text-white mb-3 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform duration-300"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="square"
                strokeLinejoin="miter"
              >
                <path d="M7 17l9.2-9.2M17 17V7H7" />
                {/* Add standard arrow head thick style */}
                <path d="M8 7h9v9" />
              </svg>
              <span className="text-white text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase">
                Discover
              </span>
            </motion.a>
          </div>
        </div>
      </div>

      {/* Base strip to ensure connection to next section */}
      <div className="absolute -bottom-[2px] left-0 w-full h-[3px] bg-[#010609] z-20" />
    </section>
  );
}
