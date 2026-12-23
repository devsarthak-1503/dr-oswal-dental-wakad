import React from "react";

const PROOF_ITEMS = [
  {
    metric: "5.0 ★",
    label: "273+ Verified Google Reviews",
  },
  {
    metric: "AIR-1",
    label: "PGIMER Chandigarh MDS Entrance",
  },
  {
    metric: "1st Order",
    label: "PGIMER Medallist & Best Graduating Student",
  },
  {
    metric: "ABMH",
    label: "Honorary Consultant & ABMSS Cleft Empaneled",
  },
];

export function ProofStrip() {
  return (
    <section
      aria-label="Clinical Credentials and Patient Proof"
      className="border-y border-[#E3DFD6] bg-white"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 divide-x divide-y divide-[#E3DFD6] lg:grid-cols-4 lg:divide-y-0">
          {PROOF_ITEMS.map((item) => (
            <div key={item.metric} className="px-4 py-5 sm:px-6 sm:py-6">
              <p className="font-display text-[24px] font-medium leading-none tracking-[-0.02em] text-[#112233] sm:text-[28px]">
                {item.metric}
              </p>
              <p className="mt-2 text-[13px] leading-snug text-[#4B5865]">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
