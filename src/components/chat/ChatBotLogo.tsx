"use client";

import { motion } from "framer-motion";

export default function ChatBotLogo({ size = 40 }: { size?: number }) {
  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10"
      >
        <defs>
          <linearGradient id="botGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#BFDBFE" />
          </linearGradient>
        </defs>

        {/* Brain/Core Hexagon Shape */}
        <motion.path
          d="M50 10 L85 30 L85 70 L50 90 L15 70 L15 30 Z"
          stroke="url(#botGrad)"
          strokeWidth="6"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        />

        {/* Internal Neural Lines */}
        <motion.path
          d="M30 40 L50 55 L70 40 M50 55 V85 M50 20 V40"
          stroke="white"
          strokeWidth="4"
          strokeLinecap="round"
          animate={{
            opacity: [0.6, 1, 0.6],
          }}
          transition={{ duration: 3, repeat: Infinity }}
        />

        {/* Logic Nodes */}
        <motion.circle
          cx="30" cy="40" r="5"
          fill="white"
          animate={{ scale: [1, 1.4, 1] }}
          transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
        />
        <motion.circle
          cx="70" cy="40" r="5"
          fill="white"
          animate={{ scale: [1, 1.4, 1] }}
          transition={{ duration: 2, repeat: Infinity, delay: 1 }}
        />
        <motion.circle
          cx="50" cy="55" r="7"
          fill="white"
          animate={{ 
            scale: [1, 1.3, 1],
            boxShadow: ["0 0 0px #fff", "0 0 10px #fff", "0 0 0px #fff"] 
          }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
        <motion.circle
          cx="50" cy="85" r="5"
          fill="#BFDBFE"
        />

        {/* Data Pulse Effect */}
        <motion.circle
          cx="50" cy="55" r="20"
          stroke="white"
          strokeWidth="2"
          opacity="0"
          animate={{
            scale: [0.5, 2.5],
            opacity: [0.3, 0],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: "easeOut",
          }}
        />
      </svg>
    </div>
  );
}
