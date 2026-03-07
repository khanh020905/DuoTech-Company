"use client";

import { useRef, useEffect, useCallback } from "react";

interface SpotlightConfig {
  radius?: number;
  brightness?: number;
  color?: string;
  smoothing?: number;
}

export default function useSpotlightEffect(config: SpotlightConfig = {}) {
  const {
    radius = 200,
    brightness = 0.15,
    color = "#ffffff",
    smoothing = 0.35,
  } = config;

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
  const positionRef = useRef({ x: 0, y: 0 });
  const targetRef = useRef({ x: 0, y: 0 });
  const animFrameRef = useRef<number>(0);

  const hexToRgb = useCallback((hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result
      ? {
          r: parseInt(result[1], 16),
          g: parseInt(result[2], 16),
          b: parseInt(result[3], 16),
        }
      : { r: 255, g: 255, b: 255 };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctxRef.current = ctx;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      targetRef.current = { x: e.clientX, y: e.clientY };
    };

    const rgb = hexToRgb(color);

    const render = () => {
      if (!ctxRef.current || !canvas) return;

      // Smooth interpolation
      positionRef.current.x +=
        (targetRef.current.x - positionRef.current.x) * smoothing;
      positionRef.current.y +=
        (targetRef.current.y - positionRef.current.y) * smoothing;

      const { x, y } = positionRef.current;

      // Clear canvas
      ctxRef.current.clearRect(0, 0, canvas.width, canvas.height);

      // Draw dark overlay
      ctxRef.current.fillStyle = `rgba(0, 0, 0, ${1 - brightness})`;
      ctxRef.current.fillRect(0, 0, canvas.width, canvas.height);

      // Cut out spotlight circle using compositing
      ctxRef.current.save();
      ctxRef.current.globalCompositeOperation = "destination-out";

      const gradient = ctxRef.current.createRadialGradient(
        x,
        y,
        0,
        x,
        y,
        radius,
      );
      gradient.addColorStop(0, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 1)`);
      gradient.addColorStop(0.5, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.8)`);
      gradient.addColorStop(1, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0)`);

      ctxRef.current.fillStyle = gradient;
      ctxRef.current.beginPath();
      ctxRef.current.arc(x, y, radius, 0, Math.PI * 2);
      ctxRef.current.fill();
      ctxRef.current.restore();

      animFrameRef.current = requestAnimationFrame(render);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMouseMove);
    animFrameRef.current = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [radius, brightness, color, smoothing, hexToRgb]);

  return canvasRef;
}
