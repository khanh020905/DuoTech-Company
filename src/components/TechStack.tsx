"use client";

import React, { useRef } from "react";

import { AnimatedBeam, Circle } from "@/components/ui/animated-beam";
import { Icons } from "@/components/ui/animated-beam";

export default function TechStack() {
  const containerRef = useRef<HTMLDivElement>(null);
  const div1Ref = useRef<HTMLDivElement>(null);
  const div2Ref = useRef<HTMLDivElement>(null);
  const div3Ref = useRef<HTMLDivElement>(null);
  const div4Ref = useRef<HTMLDivElement>(null);
  const div5Ref = useRef<HTMLDivElement>(null);
  const div6Ref = useRef<HTMLDivElement>(null);
  const div7Ref = useRef<HTMLDivElement>(null);

  return (
    <div className="w-full max-w-4xl mx-auto mt-12 mb-8">
      <div className="text-center mb-8">
        <h3 className="text-3xl font-extrabold text-white mb-2">
          Our Tech Stack
        </h3>
        <p className="text-gray-400">
          Những công nghệ hiện đại được chúng tôi sử dụng
        </p>
      </div>
      <div
        className="relative flex w-full max-w-[500px] mx-auto items-center justify-center overflow-hidden rounded-lg border border-white/10 dark:bg-neutral-800 bg-[#0a0a0a] p-8 sm:p-10 lg:p-12 md:shadow-xl"
        ref={containerRef}
      >
        <div className="flex h-full w-full flex-col items-stretch justify-between gap-10">
          <div className="flex flex-row items-center justify-between">
            <Circle ref={div1Ref}>
              <Icons.typescript />
            </Circle>
            <Circle ref={div5Ref} className="p-2">
              <Icons.tailwindcss />
            </Circle>
          </div>
          <div className="flex flex-row items-center justify-between">
            <Circle ref={div2Ref} className="p-2">
              <Icons.framer />
            </Circle>
            <Circle ref={div4Ref} className="h-16 w-16 p-2">
              <Icons.logo />
            </Circle>
            <Circle ref={div6Ref} className="p-2">
              <Icons.gsap />
            </Circle>
          </div>
          <div className="flex flex-row items-center justify-between">
            <Circle ref={div3Ref} className="p-2">
              <Icons.nextjs />
            </Circle>
            <Circle ref={div7Ref} className="p-2">
              <Icons.reactjs />
            </Circle>
          </div>
        </div>

        <AnimatedBeam
          containerRef={containerRef}
          fromRef={div1Ref}
          toRef={div4Ref}
          curvature={-75}
          endYOffset={-10}
          dotted
          gradientStartColor="#00ac47"
          gradientStopColor="#ffba00"
        />
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={div2Ref}
          toRef={div4Ref}
          dotted
          gradientStartColor="#d948ae"
          gradientStopColor="#5b60ff"
        />
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={div3Ref}
          toRef={div4Ref}
          curvature={75}
          endYOffset={10}
          dotted
        />
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={div5Ref}
          toRef={div4Ref}
          curvature={-75}
          endYOffset={-10}
          reverse
          gradientStartColor="#48b0d9"
          gradientStopColor="#67aeff"
          dotted
        />
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={div6Ref}
          toRef={div4Ref}
          reverse
          dotted
          gradientStartColor="#00ac47"
          gradientStopColor="#4fcc5d"
        />
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={div7Ref}
          toRef={div4Ref}
          curvature={75}
          endYOffset={10}
          reverse
          dotted
          gradientStartColor="#48b0d9"
          gradientStopColor="#67aeff"
        />
      </div>
    </div>
  );
}
