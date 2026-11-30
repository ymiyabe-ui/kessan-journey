"use client";

import { motion } from "framer-motion";

/** タイトルの上に置く印。丸い金の縁の中に、P/Lの階段（上から下りていく棒）が順に伸びる */
export function LedgerMark({ size = 128 }: { size?: number }) {
  // 売上 → 粗利 → 営業利益 → 経常利益 → 純利益 の棒（長さは見た目の目安）
  const bars = [62, 50, 36, 30, 22];
  return (
    <div className="relative" style={{ width: size, height: size }} aria-hidden>
      <div className="absolute inset-[-18%] rounded-full bg-lantern-400/20 blur-2xl" />
      <svg viewBox="0 0 120 120" width={size} height={size} className="relative">
        <defs>
          <radialGradient id="lm-face" cx="50%" cy="40%" r="65%">
            <stop offset="0" stopColor="#1f2f66" />
            <stop offset="1" stopColor="#0b1226" />
          </radialGradient>
          <linearGradient id="lm-rim" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffe8b0" />
            <stop offset="0.5" stopColor="#f5a524" />
            <stop offset="1" stopColor="#b8730a" />
          </linearGradient>
          <linearGradient id="lm-bar" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#ffd67c" />
            <stop offset="1" stopColor="#f5a524" />
          </linearGradient>
        </defs>
        <circle cx={60} cy={60} r={57} fill="url(#lm-rim)" />
        <circle cx={60} cy={60} r={51} fill="url(#lm-face)" />
        {/* 罫線 */}
        <g stroke="rgba(255,232,176,0.18)" strokeWidth={1}>
          {[0, 1, 2, 3, 4].map((i) => (
            <line key={i} x1={26} x2={94} y1={36 + i * 12 + 9} y2={36 + i * 12 + 9} />
          ))}
        </g>
        {bars.map((w, i) => (
          <motion.rect
            key={i}
            x={29}
            y={32 + i * 12}
            height={7}
            rx={3.5}
            fill={i === 2 ? "url(#lm-bar)" : "rgba(255,232,176,0.55)"}
            initial={{ width: 0 }}
            animate={{ width: w }}
            transition={{ delay: 0.6 + i * 0.18, duration: 0.6, ease: "easeOut" }}
          />
        ))}
        {/* 営業利益の段にしるし */}
        <motion.circle
          cx={29 + bars[2] + 8}
          cy={32 + 2 * 12 + 3.5}
          r={3.2}
          fill="#ff8c7c"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.8, type: "spring", stiffness: 300, damping: 14 }}
        />
      </svg>
    </div>
  );
}
