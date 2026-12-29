"use client";

import { motion, useReducedMotion } from "motion/react";
import { useId } from "react";
import { cn } from "@/lib/utils";

export type ClinicIconName =
  | "acupuncture"
  | "cupping"
  | "moxibustion"
  | "salt"
  | "flower"
  | "eft"
  | "yinyang"
  | "leaf"
  | "bottle"
  | "education"
  | "pulse"
  | "chakra";

interface ClinicIcon3DProps {
  name: ClinicIconName;
  size?: "sm" | "md" | "lg" | "xl";
  float?: boolean;
  floatDelay?: number;
  className?: string;
}

const sizeClasses: Record<NonNullable<ClinicIcon3DProps["size"]>, string> = {
  sm: "h-9 w-9 rounded-xl",
  md: "h-12 w-12 rounded-2xl",
  lg: "h-16 w-16 rounded-2xl",
  xl: "h-20 w-20 rounded-3xl",
};

const iconGlyphSize: Record<NonNullable<ClinicIcon3DProps["size"]>, string> = {
  sm: "h-5 w-5",
  md: "h-7 w-7",
  lg: "h-10 w-10",
  xl: "h-12 w-12",
};

function renderIconSvg(name: ClinicIconName, uid: string) {
  const sphere = `url(#${uid}-sphere)`;
  const accent = `url(#${uid}-accent)`;
  const glass = `url(#${uid}-glass)`;
  const glow = `url(#${uid}-glow)`;
  const petal = `url(#${uid}-petal)`;

  switch (name) {
    case "acupuncture":
      return (
        <>
          <circle cx="24" cy="30" r="9" fill={glow} opacity="0.6" />
          <circle cx="24" cy="30" r="4.5" fill={sphere} />
          <path
            d="M34 10L24 29"
            stroke="#35145e"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <rect
            x="31.5"
            y="7.5"
            width="5"
            height="10"
            rx="2.5"
            transform="rotate(28 34 12.5)"
            fill={accent}
          />
          <circle cx="22.5" cy="28.5" r="1.4" fill="#ffffff" opacity="0.9" />
        </>
      );
    case "cupping":
      return (
        <>
          <ellipse cx="24" cy="35" rx="13" ry="3.5" fill="#542580" opacity="0.22" />
          <path
            d="M12 31C12 19 16 12 24 12C32 12 36 19 36 31C36 33.5 31 35 24 35C17 35 12 33.5 12 31Z"
            fill={glass}
            stroke="#8055b5"
            strokeWidth="1.5"
          />
          <path
            d="M17.5 19.5C18.5 16.5 20.5 15 22.8 14.8"
            stroke="#ffffff"
            strokeWidth="2.4"
            strokeLinecap="round"
            opacity="0.85"
          />
          <ellipse cx="24" cy="31" rx="11.5" ry="2.6" fill={sphere} opacity="0.32" />
        </>
      );
    case "moxibustion":
      return (
        <>
          <circle cx="24" cy="22" r="11" fill={glow} opacity="0.65" />
          <path
            d="M24 10C28 16 32 19.5 32 25C32 29.4 28.4 33 24 33C19.6 33 16 29.4 16 25C16 19.5 20 16 24 10Z"
            fill={accent}
          />
          <path
            d="M24 18C26.5 21 28 23.2 28 26C28 28.2 26.2 30 24 30C21.8 30 20 28.2 20 26C20 23.2 21.5 21 24 18Z"
            fill="#f5effa"
            opacity="0.9"
          />
          <rect x="14" y="34" width="20" height="4" rx="2" fill={sphere} />
        </>
      );
    case "salt":
      return (
        <>
          <polygon
            points="24,8 32,16 30,36 18,36 16,16"
            fill={glass}
            stroke="#8055b5"
            strokeWidth="1.2"
          />
          <polygon points="24,8 32,16 24,22 16,16" fill="#ffffff" opacity="0.65" />
          <polygon points="10,22 17,19 20,36 12,36" fill={accent} opacity="0.88" />
          <polygon points="38,24 31,20 28,36 36,36" fill={sphere} opacity="0.82" />
          <circle cx="22" cy="15" r="1.4" fill="#ffffff" />
        </>
      );
    case "flower":
      return (
        <>
          <circle cx="24" cy="15" r="6" fill={petal} />
          <circle cx="32.5" cy="21" r="6" fill={petal} />
          <circle cx="29.5" cy="31" r="6" fill={petal} />
          <circle cx="18.5" cy="31" r="6" fill={petal} />
          <circle cx="15.5" cy="21" r="6" fill={petal} />
          <circle cx="24" cy="24" r="5.5" fill={accent} />
          <circle cx="22.5" cy="22.5" r="1.6" fill="#ffffff" opacity="0.9" />
        </>
      );
    case "eft":
      return (
        <>
          <circle cx="24" cy="24" r="15" fill="none" stroke="#8055b5" strokeWidth="1.5" opacity="0.35" />
          <circle cx="24" cy="24" r="10.5" fill="none" stroke="#8055b5" strokeWidth="1.8" opacity="0.6" />
          <circle cx="24" cy="24" r="6.5" fill={sphere} />
          <circle cx="22" cy="22" r="2" fill="#ffffff" opacity="0.85" />
        </>
      );
    case "yinyang":
      return (
        <>
          <circle cx="24" cy="24" r="15" fill="#f5effa" stroke="#542580" strokeWidth="1.8" />
          <path
            d="M24 9A15 15 0 0 1 24 39A7.5 7.5 0 0 1 24 24A7.5 7.5 0 0 0 24 9Z"
            fill={sphere}
          />
          <circle cx="24" cy="16.5" r="2.6" fill="#542580" />
          <circle cx="24" cy="31.5" r="2.6" fill="#f5effa" />
          <path
            d="M14 14.5A12 12 0 0 1 22 11.2"
            stroke="#ffffff"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.7"
          />
        </>
      );
    case "leaf":
      return (
        <>
          <path d="M36 11C21 11 12 19 12 34C27 34 36 26 36 11Z" fill={accent} />
          <path
            d="M12 34C18 26 26 19 35 12"
            stroke="#f5effa"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.9"
          />
          <circle cx="20" cy="21" r="2" fill="#ffffff" opacity="0.65" />
          <path
            d="M10 38L14 32"
            stroke="#35145e"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </>
      );
    case "bottle":
      return (
        <>
          <rect x="19" y="8" width="10" height="6" rx="2.5" fill="#35145e" />
          <path
            d="M18 14H30L34 21V34C34 36.8 31.8 39 29 39H19C16.2 39 14 36.8 14 34V21L18 14Z"
            fill={glass}
            stroke="#8055b5"
            strokeWidth="1.4"
          />
          <rect x="16" y="23" width="16" height="10" rx="3" fill={accent} opacity="0.88" />
          <path
            d="M19 18L17.5 21.5"
            stroke="#ffffff"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.85"
          />
        </>
      );
    case "education":
      return (
        <>
          <polygon points="24,10 40,18 24,26 8,18" fill={sphere} />
          <path
            d="M14 21.5V29C14 31.8 18.5 34.5 24 34.5C29.5 34.5 34 31.8 34 29V21.5L24 26.5L14 21.5Z"
            fill={accent}
          />
          <path d="M38 19V30" stroke="#35145e" strokeWidth="2" strokeLinecap="round" />
          <circle cx="38" cy="31.5" r="2.2" fill="#8055b5" />
          <polygon points="24,12.5 34,17.5 24,20 14,17.5" fill="#ffffff" opacity="0.3" />
        </>
      );
    case "pulse":
      return (
        <>
          <circle cx="24" cy="24" r="15" fill={glass} stroke="#cdb7e5" strokeWidth="1.5" />
          <path
            d="M10 24H16L19.5 16L24 32L28 20L31 24H38"
            fill="none"
            stroke="#542580"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="19.5" cy="16" r="1.8" fill="#8055b5" />
        </>
      );
    case "chakra":
      return (
        <>
          <circle cx="24" cy="24" r="15" fill={glow} opacity="0.55" />
          <path
            d="M24 9L28 19L39 24L28 29L24 39L20 29L9 24L20 19L24 9Z"
            fill={accent}
            opacity="0.9"
          />
          <circle cx="24" cy="24" r="5.5" fill="#ffffff" opacity="0.92" />
          <circle cx="24" cy="24" r="2.5" fill="#542580" />
        </>
      );
  }
}

export default function ClinicIcon3D({
  name,
  size = "md",
  float = false,
  floatDelay = 0,
  className,
}: ClinicIcon3DProps) {
  const prefersReducedMotion = useReducedMotion();
  const shouldFloat = float && !prefersReducedMotion;
  const uid = useId().replace(/:/g, "");

  return (
    <motion.div
      aria-hidden="true"
      animate={shouldFloat ? { y: [0, -6, 0], rotateZ: [0, 1.5, 0] } : undefined}
      transition={
        shouldFloat
          ? {
              duration: 5.5,
              delay: floatDelay,
              repeat: Infinity,
              ease: "easeInOut",
            }
          : undefined
      }
      whileHover={prefersReducedMotion ? undefined : { scale: 1.08, rotateY: 10 }}
      style={{ transformPerspective: 400 }}
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center border border-white/80 bg-gradient-to-br from-white via-[#f5effa] to-[#e6daf4] shadow-[0_8px_20px_-6px_rgba(84,37,128,0.28),inset_0_1px_1px_rgba(255,255,255,0.95)] backdrop-blur-sm",
        sizeClasses[size],
        className
      )}
    >
      <svg
        viewBox="0 0 48 48"
        className={iconGlyphSize[size]}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id={`${uid}-sphere`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#8055b5" />
            <stop offset="100%" stopColor="#35145e" />
          </linearGradient>
          <linearGradient id={`${uid}-accent`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#9f77d1" />
            <stop offset="100%" stopColor="#542580" />
          </linearGradient>
          <linearGradient id={`${uid}-glass`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#dfd0f2" stopOpacity="0.78" />
          </linearGradient>
          <radialGradient id={`${uid}-glow`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#c5a4eb" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#ede5f7" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`${uid}-petal`} cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="65%" stopColor="#dfd0f2" />
            <stop offset="100%" stopColor="#b996e0" />
          </radialGradient>
        </defs>
        {renderIconSvg(name, uid)}
      </svg>
    </motion.div>
  );
}
