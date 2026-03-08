"use client";
import React, { useState } from "react";
import { Colors, Liquid } from "@/components/ui/liquid-gradient";

const COLORS: Colors = {
  color1: "#FFFFFF",
  color2: "#1E10C5",
  color3: "#9089E2",
  color4: "#FCFCFE",
  color5: "#F9F9FD",
  color6: "#B2B8E7",
  color7: "#0E2DCB",
  color8: "#0017E9",
  color9: "#4743EF",
  color10: "#7D7BF4",
  color11: "#0B06FC",
  color12: "#C5C1EA",
  color13: "#1403DE",
  color14: "#B6BAF6",
  color15: "#C1BEEB",
  color16: "#290ECB",
  color17: "#3F4CC0",
};

export const LiquidDiscoverButton: React.FC = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="flex justify-center">
      <a
        href="#services"
        className="relative inline-block w-40 h-[3.5em] md:h-[4em] mx-auto group dark:bg-black bg-white dark:border-white border-black border-2 rounded-lg"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="absolute w-[112.81%] h-[128.57%] top-[8.57%] left-1/2 -translate-x-1/2 filter blur-[19px] opacity-70">
          <span className="absolute inset-0 rounded-lg bg-[#d9d9d9] filter blur-[6.5px]"></span>
          <div className="relative w-full h-full overflow-hidden rounded-lg">
            <Liquid isHovered={isHovered} colors={COLORS} />
          </div>
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[40%] w-[92.23%] h-[112.85%] rounded-lg bg-[#010128] filter blur-[7.3px]"></div>
        <div className="relative w-full h-full overflow-hidden rounded-lg">
          <span className="absolute inset-0 rounded-lg bg-[#d9d9d9]"></span>
          <span className="absolute inset-0 rounded-lg bg-black"></span>
          <Liquid isHovered={isHovered} colors={COLORS} />
          {[1, 2, 3, 4, 5].map((i) => (
            <span
              key={`spark-${i}`}
              className={`absolute inset-0 rounded-lg border-solid border-[3px] border-gradient-to-b from-transparent to-white mix-blend-overlay filter ${
                i <= 2 ? "blur-[3px]" : i === 3 ? "blur-[5px]" : "blur-xs"
              }`}
            ></span>
          ))}
          <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[40%] w-[70.8%] h-[42.85%] rounded-lg filter blur-[15px] bg-[#006]"></span>
        </div>
        <div className="absolute inset-0 rounded-lg bg-transparent flex items-center justify-center p-2">
          <span className="flex items-center justify-center gap-2 rounded-lg group-hover:text-primary-light text-white text-lg font-bold tracking-widest whitespace-nowrap uppercase">
            <svg
              className="w-5 h-5 shrink-0 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform duration-300"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <polygon points="8.25,5.75 18.25,5.75 18.25,15.75 14.25,11.75 14.25,9.75 12.25,9.75" />
              <polygon points="10.25,10.75 13.25,13.75 10.25,16.75 7.25,13.75" />
              <polygon points="5.75,15.25 8.75,18.25 5.75,18.25" />
            </svg>
            DISCOVER
          </span>
        </div>
      </a>
    </div>
  );
};
