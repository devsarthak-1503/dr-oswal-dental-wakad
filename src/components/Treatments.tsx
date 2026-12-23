"use client";

import React, { useMemo, useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import {
  TREATMENT_CATEGORIES,
  TREATMENTS,
  TreatmentCategory,
  TreatmentItem,
} from "@/data/clinicData";
import { EditorialHeading, FadeIn } from "./MotionPrimitives";

interface TreatmentsProps {
  onRequestTreatment: (treatmentTitle: string) => void;
}

export function Treatments({ onRequestTreatment }: TreatmentsProps) {
  const [activeCategory, setActiveCategory] =
    useState<TreatmentCategory>("All");
  const [selectedId, setSelectedId] = useState<string>(TREATMENTS[0].id);
  const [mobileOpenId, setMobileOpenId] = useState<string | null>(
    TREATMENTS[0].id
  );

  const filteredTreatments = useMemo(() => {
    if (activeCategory === "All") return TREATMENTS;
    return TREATMENTS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const activeTreatment: TreatmentItem = useMemo(() => {
    return (
      filteredTreatments.find((item) => item.id === selectedId) ??
      filteredTreatments[0] ??
      TREATMENTS[0]
    );
  }, [filteredTreatments, selectedId]);

  const handleCategoryChange = (category: TreatmentCategory) => {
    setActiveCategory(category);
    const nextList =
      category === "All"
        ? TREATMENTS
        : TREATMENTS.filter((item) => item.category === category);
    if (nextList[0]) {
      setSelectedId(nextList[0].id);
      setMobileOpenId(nextList[0].id);
    }
  };

  return (
    <section
      id="treatments"
      className="scroll-mt-28 border-b border-[#E3DFD6] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <EditorialHeading
          eyebrow="CLINICAL SERVICES · 01–08"
          title={
            <>
              Specialist care, explained{" "}
              <em className="italic text-[#9A7442]">clearly</em>.
            </>
          }
          description="Focused orthodontic expertise alongside multispeciality dental support in Wakad—each treatment begins with an unhurried diagnosis."
        />

        {/* Minimal underline filter tabs */}
        <div
          role="tablist"
          aria-label="Filter treatments by clinical category"
          className="mt-8 flex items-center gap-6 overflow-x-auto border-b border-[#E3DFD6] no-scrollbar"
        >
          {TREATMENT_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => handleCategoryChange(category)}
                className={`relative shrink-0 pb-3.5 text-[14px] font-medium transition-colors ${
                  isActive
                    ? "text-[#112233]"
                    : "text-[#57636E] hover:text-[#121E2A]"
                }`}
              >
                {category}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#9A7442]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Desktop 12-col Editorial Split Index */}
        <div className="mt-8 hidden grid-cols-12 items-start gap-8 lg:grid">
          <div className="col-span-5 divide-y divide-[#E3DFD6] border-y border-[#E3DFD6]">
            {filteredTreatments.map((item) => {
              const isSelected = item.id === activeTreatment.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`group flex w-full items-start gap-4 px-4 py-4 text-left transition-colors ${
                    isSelected
                      ? "border-l-2 border-l-[#9A7442] bg-white"
                      : "border-l-2 border-l-transparent hover:bg-white/60"
                  }`}
                >
                  <span
                    className={`font-mono-meta mt-0.5 text-[12px] ${
                      isSelected ? "text-[#9A7442]" : "text-[#57636E]"
                    }`}
                  >
                    {item.index}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p
                      className={`text-[15.5px] font-medium leading-snug ${
                        isSelected ? "text-[#112233]" : "text-[#121E2A]"
                      }`}
                    >
                      {item.title}
                    </p>
                    <p className="mt-1 text-[13px] leading-snug text-[#4B5865]">
                      {item.summary}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <FadeIn className="col-span-7 lg:sticky lg:top-24">
            <div className="border border-[#E3DFD6] bg-white p-8">
              <div className="flex items-center justify-between gap-4 border-b border-[#E3DFD6] pb-4">
                <span className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[#9A7442]">
                  {activeTreatment.index} · {activeTreatment.category}
                </span>
                <span className="font-mono-meta text-[11px] text-[#57636E]">
                  WAKAD CLINIC
                </span>
              </div>

              <h3 className="font-display mt-5 text-[28px] font-normal leading-[1.18] tracking-[-0.02em] text-[#112233]">
                {activeTreatment.title}
              </h3>

              <p className="mt-3.5 text-[15.5px] leading-[1.7] text-[#4B5865]">
                {activeTreatment.description}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-5 border-t border-[#E3DFD6] pt-6 sm:grid-cols-2">
                <div>
                  <p className="font-mono-meta text-[11px] uppercase tracking-[0.12em] text-[#57636E]">
                    WHO IT HELPS
                  </p>
                  <p className="mt-2 text-[14px] leading-[1.65] text-[#121E2A]">
                    {activeTreatment.whoItHelps}
                  </p>
                </div>

                <div>
                  <p className="font-mono-meta text-[11px] uppercase tracking-[0.12em] text-[#57636E]">
                    WHAT HAPPENS ON VISIT 1
                  </p>
                  <p className="mt-2 text-[14px] leading-[1.65] text-[#121E2A]">
                    {activeTreatment.visitOne}
                  </p>
                </div>
              </div>

              <div className="mt-7 border-t border-[#E3DFD6] pt-6">
                <button
                  type="button"
                  onClick={() => onRequestTreatment(activeTreatment.title)}
                  className="inline-flex min-h-[46px] items-center gap-2 bg-[#112233] px-5 py-3 text-[14px] font-medium text-[#F5F3EE] transition-colors hover:bg-[#1C3248]"
                >
                  <span>Request Slot for This Treatment</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Mobile Expandable Accordion Rows (44px+ tap targets) */}
        <div className="mt-6 divide-y divide-[#E3DFD6] border-y border-[#E3DFD6] lg:hidden">
          {filteredTreatments.map((item) => {
            const isOpen = mobileOpenId === item.id;
            return (
              <div key={item.id} className="bg-white/70">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() =>
                    setMobileOpenId((prev) =>
                      prev === item.id ? null : item.id
                    )
                  }
                  className="flex min-h-[56px] w-full items-center justify-between gap-3 px-3.5 py-3.5 text-left"
                >
                  <div className="flex items-start gap-3">
                    <span className="font-mono-meta mt-0.5 text-[11.5px] text-[#9A7442]">
                      {item.index}
                    </span>
                    <div>
                      <p className="text-[15px] font-medium leading-snug text-[#121E2A]">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-[12.5px] text-[#4B5865]">
                        {item.summary}
                      </p>
                    </div>
                  </div>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#57636E] transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div className="border-t border-[#E3DFD6] bg-white px-4 pb-5 pt-4">
                    <p className="text-[14.5px] leading-[1.65] text-[#4B5865]">
                      {item.description}
                    </p>

                    <div className="mt-4 space-y-3 border-t border-[#E3DFD6] pt-4">
                      <div>
                        <p className="font-mono-meta text-[11px] uppercase tracking-[0.12em] text-[#57636E]">
                          WHO IT HELPS
                        </p>
                        <p className="mt-1 text-[13.5px] leading-[1.6] text-[#121E2A]">
                          {item.whoItHelps}
                        </p>
                      </div>
                      <div>
                        <p className="font-mono-meta text-[11px] uppercase tracking-[0.12em] text-[#57636E]">
                          WHAT HAPPENS ON VISIT 1
                        </p>
                        <p className="mt-1 text-[13.5px] leading-[1.6] text-[#121E2A]">
                          {item.visitOne}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onRequestTreatment(item.title)}
                      className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 bg-[#112233] px-4 py-2.5 text-[13.5px] font-medium text-[#F5F3EE]"
                    >
                      <span>Request Slot for This Treatment</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
