"use client";

/**
 * DuoTechLogo — HALOVI-style geometric tech logo with animated spotlight effect
 *
 * Features:
 * - Custom SVG "D" letterform with geometric angular cuts (like HALOVI's "H")
 * - Light-to-dark blue gradient across the text
 * - Animated spotlight/shine sweep effect
 * - Configurable size for header vs footer usage
 */
export default function DuoTechLogo({
  size = "md",
  className = "",
}: {
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const sizeMap = {
    sm: { text: "text-xl", icon: 28, gap: "gap-1.5" },
    md: { text: "text-[28px]", icon: 34, gap: "gap-2" },
    lg: { text: "text-5xl md:text-6xl", icon: 56, gap: "gap-3" },
  };
  const s = sizeMap[size];

  return (
    <a
      href="#"
      className={`group inline-flex items-center ${s.gap} select-none relative ${className}`}
    >
      {/* Geometric "D" icon — HALOVI-H inspired */}
      <svg
        width={s.icon}
        height={s.icon}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="flex-shrink-0"
      >
        <defs>
          <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#60A5FA" />
            <stop offset="50%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#1E40AF" />
          </linearGradient>
        </defs>
        {/* Left vertical bar of "D" */}
        <rect x="4" y="4" width="7" height="32" rx="1" fill="url(#logoGrad)" />
        {/* Top horizontal of "D" */}
        <rect x="11" y="4" width="16" height="6" rx="1" fill="url(#logoGrad)" />
        {/* Bottom horizontal of "D" */}
        <rect x="11" y="30" width="16" height="6" rx="1" fill="url(#logoGrad)" />
        {/* Right vertical bar — shifted in like tech style */}
        <rect x="27" y="10" width="7" height="20" rx="1" fill="url(#logoGrad)" />
        {/* Small accent square — like HALOVI's bracket detail */}
        <rect x="34" y="4" width="4" height="4" rx="0.5" fill="#60A5FA" opacity="0.6" />
        <rect x="34" y="32" width="4" height="4" rx="0.5" fill="#1E40AF" opacity="0.6" />
      </svg>

      {/* Text with gradient + spotlight */}
      <span className="relative overflow-hidden">
        {/* Main text */}
        <span
          className={`${s.text} font-black tracking-tight inline-block`}
          style={{
            background: "linear-gradient(135deg, #60A5FA 0%, #2563EB 40%, #1E40AF 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          DUO
          <span
            style={{
              background: "linear-gradient(135deg, #2563EB 0%, #1E40AF 60%, #1e293b 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            TECH
          </span>
        </span>

        {/* Spotlight / Shine sweep */}
        <span className="logo-shine" />
      </span>
    </a>
  );
}
