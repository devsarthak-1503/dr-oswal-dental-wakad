"use client";

import React, { useState } from "react";
import { X } from "lucide-react";

export function PreviewRibbon() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="relative z-50 flex min-h-[36px] items-center justify-center border-b border-[#E3DFD6] bg-[#EFECE5] px-9 py-1.5 text-center">
      <p className="text-[11.5px] leading-snug text-[#4B5865]">
        Upgraded website concept prepared for{" "}
        <span className="font-medium text-[#121E2A]">Dr. Shrenik Oswal</span> ·{" "}
        <span className="font-mono-meta text-[11px] text-[#57636E]">
          droswalsdentalcare.in
        </span>{" "}
        — real clinic photography to be added before launch.
      </p>
      <button
        type="button"
        onClick={() => setVisible(false)}
        aria-label="Dismiss concept notice"
        className="absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center text-[#57636E] transition-colors hover:text-[#121E2A]"
      >
        <X className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}
