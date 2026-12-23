import React from "react";

interface BrandLogoProps {
  tone?: "light" | "dark";
}

export function BrandLogo({ tone = "light" }: BrandLogoProps) {
  const isDark = tone === "dark";

  return (
    <span className="inline-flex items-center gap-3">
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="0.75"
          y="0.75"
          width="30.5"
          height="30.5"
          fill={isDark ? "#1C3248" : "#112233"}
          stroke="#9A7442"
          strokeWidth="1"
        />
        <path
          d="M6.5 22.5C6.5 13 10.7 7.5 16 7.5C21.3 7.5 25.5 13 25.5 22.5"
          stroke="#F5F3EE"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <path
          d="M9.5 23C11.5 24.9 13.7 25.7 16 25.7C18.3 25.7 20.5 24.9 22.5 23"
          stroke="#9A7442"
          strokeWidth="1.65"
          strokeLinecap="round"
        />
        <line
          x1="16"
          y1="4.5"
          x2="16"
          y2="10.5"
          stroke="#9A7442"
          strokeWidth="1.35"
          strokeLinecap="round"
        />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[19px] font-medium tracking-[-0.02em] sm:text-[20px] ${
            isDark ? "text-[#F5F3EE]" : "text-[#112233]"
          }`}
        >
          Dr. Oswal&apos;s
        </span>
        <span
          className={`font-mono-meta mt-1 text-[10px] uppercase tracking-[0.12em] ${
            isDark ? "text-[#C7A97C]" : "text-[#57636E]"
          }`}
        >
          ORTHODONTICS &amp; DENTAL CARE · WAKAD
        </span>
      </span>
    </span>
  );
}
