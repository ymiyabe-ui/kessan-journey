import { useId } from "react";
import type { CharacterId, Mood } from "@/data/types";
import { AvatarFace } from "./AvatarFace";

interface AvatarProps {
  who: Exclude<CharacterId, "narrator">;
  mood?: Mood;
  size?: number;
  className?: string;
}

const SKIN: Record<AvatarProps["who"], string> = {
  mentor: "#f7d6bd",
  you: "#f4d0b2",
  owner: "#e8b896",
};

const BG: Record<AvatarProps["who"], [string, string]> = {
  mentor: ["#ffe1d8", "#ff9d8d"],
  you: ["#d3e9ff", "#74b3ff"],
  owner: ["#e3ecf5", "#9fb4cc"],
};

const LABEL: Record<AvatarProps["who"], string> = { mentor: "千秋さん", you: "あなた", owner: "川瀬社長" };

export function Avatar({ who, mood = "normal", size = 56, className }: AvatarProps) {
  const uid = useId().replace(/:/g, "");
  const skin = SKIN[who];
  const [bg1, bg2] = BG[who];

  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={`shrink-0 ${className ?? ""}`}
      role="img"
      aria-label={LABEL[who]}
    >
      <defs>
        <clipPath id={`clip-${uid}`}>
          <circle cx={50} cy={50} r={50} />
        </clipPath>
        <linearGradient id={`bg-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={bg1} />
          <stop offset="1" stopColor={bg2} />
        </linearGradient>
      </defs>

      <g clipPath={`url(#clip-${uid})`}>
        <rect width={100} height={100} fill={`url(#bg-${uid})`} />

        {/* 千秋さん：紺のジャケット・コーラルのスカーフ・耳にかけた短い髪 */}
        {who === "mentor" && (
          <g>
            <path d="M25 50 C21 25 37 14 51 14 C66 14 79 25 75 50 L74 60 C70 58 69 52 69 46 L31 46 C31 52 30 58 26 60 Z" fill="#2b2230" />
            <path d="M10 100 Q12 74 50 71 Q88 74 90 100 Z" fill="#26385e" />
            <path d="M37 71 Q50 84 63 71 L60 79 Q50 88 40 79 Z" fill="#f2695a" />
            <path d="M44 84 L50 92 L56 84 Z" fill="#f2695a" opacity={0.85} />
            <rect x={44} y={60} width={12} height={14} rx={4} fill="#e9b99c" />
            <ellipse cx={50} cy={46} rx={22} ry={25} fill={skin} />
            <ellipse cx={28.5} cy={49} rx={3} ry={5} fill={skin} />
            <ellipse cx={71.5} cy={49} rx={3} ry={5} fill={skin} />
            <circle cx={71.5} cy={55} r={1.6} fill="#ffc247" />
            <path d="M27 44 C26 25 40 18 53 19 C66 20 75 29 73 42 C66 33 56 29 44 33 C37 35 31 39 27 44 Z" fill="#2b2230" />
            <AvatarFace mood={mood} brow="#2b2230" />
          </g>
        )}

        {/* あなた：紺のスーツ・金色のネクタイ・短い髪 */}
        {who === "you" && (
          <g>
            <path d="M10 100 Q12 74 50 71 Q88 74 90 100 Z" fill="#223270" />
            <path d="M40 71 L50 84 L60 71 Z" fill="#fffbf1" />
            <path d="M47.5 74 L52.5 74 L54.5 90 L50 95 L45.5 90 Z" fill="#ffc247" />
            <rect x={44} y={60} width={12} height={14} rx={4} fill="#e6b999" />
            <ellipse cx={50} cy={46} rx={22} ry={25} fill={skin} />
            <ellipse cx={28.5} cy={49} rx={3} ry={5} fill={skin} />
            <ellipse cx={71.5} cy={49} rx={3} ry={5} fill={skin} />
            <path
              d="M27 46 C24 24 40 15 52 16 C68 17 77 29 73 47 C69 38 63 31 50 31 C40 31 33 37 27 46 Z"
              fill="#2a2233"
            />
            <AvatarFace mood={mood} brow="#2a2233" />
          </g>
        )}

        {/* 川瀬社長：白髪まじり・作業帽・グレーの作業着・細いメガネ */}
        {who === "owner" && (
          <g>
            <path d="M10 100 Q12 74 50 71 Q88 74 90 100 Z" fill="#7d8a9c" />
            <path d="M41 71 L50 83 L59 71 Z" fill="#fbf4e2" />
            <path d="M50 76 L50 100" stroke="#5f6b7c" strokeWidth={1.4} />
            <rect x={60} y={84} width={13} height={7} rx={1.5} fill="#fbf4e2" />
            <rect x={44} y={60} width={12} height={14} rx={4} fill="#d9a882" />
            <ellipse cx={50} cy={47} rx={22.5} ry={25} fill={skin} />
            <ellipse cx={28} cy={50} rx={3} ry={5} fill={skin} />
            <ellipse cx={72} cy={50} rx={3} ry={5} fill={skin} />
            <path d="M28 46 C28 40 30 37 33 36 L33 47 Z M72 46 C72 40 70 37 67 36 L67 47 Z" fill="#c9c6cf" />
            <g transform="translate(0 -3.5)">
              <path d="M27 37 C27 22 39 17 50 17 C61 17 73 22 73 37 Z" fill="#2e4390" />
              <path d="M24 37 Q50 31 80 38 L79 41 Q50 35 25 40 Z" fill="#213270" />
              <circle cx={50} cy={27} r={3.2} fill="#ffc247" />
            </g>
            <AvatarFace mood={mood} brow="#8d8a96" />
            <g fill="none" stroke="#5a5560" strokeWidth={1.3}>
              <rect x={34.5} y={44} width={12.5} height={8.5} rx={3} />
              <rect x={53} y={44} width={12.5} height={8.5} rx={3} />
              <path d="M47 47.5 L53 47.5" />
            </g>
          </g>
        )}
      </g>
    </svg>
  );
}
