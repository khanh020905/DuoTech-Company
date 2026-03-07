"use client";

import { HTMLAttributes } from "react";
import useSpotlightEffect from "@/hooks/use-spotlight";

interface SpotlightConfig {
  radius?: number;
  brightness?: number;
  color?: string;
  smoothing?: number;
}

interface SpotlightCursorProps extends HTMLAttributes<HTMLCanvasElement> {
  config?: SpotlightConfig;
  visible?: boolean;
}

const SpotlightCursor = ({
  config = {},
  className,
  visible = true,
  ...rest
}: SpotlightCursorProps) => {
  const spotlightConfig = {
    radius: 200,
    brightness: 0.15,
    color: "#ffffff",
    smoothing: 0.35,
    ...config,
  };

  const canvasRef = useSpotlightEffect(spotlightConfig);

  return (
    <canvas
      ref={canvasRef}
      className={`fixed top-0 left-0 pointer-events-none z-[9999] w-full h-full ${className ?? ""}`}
      style={{
        opacity: visible ? 1 : 0,
        transition: "opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1)",
      }}
      {...rest}
    />
  );
};

export default SpotlightCursor;
