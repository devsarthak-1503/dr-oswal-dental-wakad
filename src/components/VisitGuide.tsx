import React from "react";
import { CLINIC_SPECS, VISIT_STEPS } from "@/data/clinicData";
import { EditorialHeading, FadeIn } from "./MotionPrimitives";

export function VisitGuide() {
  return (
    <section
      id="visit-guide"
      className="scroll-mt-28 border-b border-[#E3DFD6] bg-white py-16 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <EditorialHeading
          eyebrow="HOW YOUR VISIT WORKS & CLINIC COMFORT"
          title={
            <>
              A calm, structured visit from{" "}
              <em className="italic text-[#9A7442]">diagnosis</em> to follow-up.
            </>
          }
        />

        {/* Part A: 4-step clean horizontal timeline */}
        <FadeIn className="mt-10 grid grid-cols-1 divide-y divide-[#E3DFD6] border border-[#E3DFD6] sm:grid-cols-2 sm:divide-x sm:divide-y lg:grid-cols-4 lg:divide-y-0">
          {VISIT_STEPS.map((item) => (
            <div key={item.step} className="bg-[#F9F8F5] p-6">
              <span className="font-mono-meta text-[12px] font-medium text-[#9A7442]">
                {item.step}
              </span>
              <h3 className="font-display mt-3 text-[20px] font-normal leading-snug text-[#112233]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-[14px] leading-[1.65] text-[#4B5865]">
                {item.detail}
              </p>
            </div>
          ))}
        </FadeIn>

        {/* Part B: 2-column hairline clinic specification list */}
        <FadeIn className="mt-10 border-t border-[#E3DFD6] pt-8">
          <p className="font-mono-meta mb-4 text-[11px] uppercase tracking-[0.14em] text-[#57636E]">
            CLINIC FACILITIES &amp; ACCESSIBILITY
          </p>
          <dl className="grid grid-cols-1 divide-y divide-[#E3DFD6] border-y border-[#E3DFD6] md:grid-cols-2 md:divide-x">
            {CLINIC_SPECS.map((spec) => (
              <div
                key={spec.label}
                className="flex flex-col justify-between gap-1 px-4 py-4 sm:flex-row sm:items-baseline sm:gap-4"
              >
                <dt className="font-mono-meta shrink-0 text-[11px] uppercase tracking-[0.12em] text-[#57636E]">
                  {spec.label}
                </dt>
                <dd className="text-[14px] font-medium text-[#121E2A] sm:text-right">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>
        </FadeIn>
      </div>
    </section>
  );
}
