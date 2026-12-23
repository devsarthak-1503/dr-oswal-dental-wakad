"use client";

import React, { useMemo, useState } from "react";
import {
  CLINIC_INFO,
  PATIENT_REVIEWS,
  REVIEW_CATEGORIES,
  ReviewCategory,
} from "@/data/clinicData";
import { EditorialHeading, FadeIn } from "./MotionPrimitives";

export function PatientStories() {
  const [activeCategory, setActiveCategory] = useState<ReviewCategory>("All");

  const filteredReviews = useMemo(() => {
    if (activeCategory === "All") return PATIENT_REVIEWS;
    return PATIENT_REVIEWS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <section className="border-b border-[#E3DFD6] py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <EditorialHeading
          eyebrow={`VERIFIED PATIENT VOICES · ${CLINIC_INFO.ratings.googleRating}★ (${CLINIC_INFO.ratings.googleReviews} REVIEWS)`}
          title={
            <span className="text-balance">
              What patients say long after{" "}
              <em className="italic text-[#9A7442]">treatment</em>.
            </span>
          }
        />

        {/* Filter underline tabs */}
        <div
          role="tablist"
          aria-label="Filter patient review themes"
          className="mt-8 flex items-center gap-6 overflow-x-auto border-b border-[#E3DFD6] no-scrollbar"
        >
          {REVIEW_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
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

        <FadeIn className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          {filteredReviews.map((review) => (
            <blockquote
              key={review.id}
              className="flex flex-col justify-between border border-[#E3DFD6] bg-white p-6 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-2 border-b border-[#E3DFD6] pb-3.5">
                  <span className="font-mono-meta text-[11px] uppercase tracking-[0.12em] text-[#9A7442]">
                    {review.label}
                  </span>
                  <span
                    className="font-mono-meta text-[11px] text-[#9A7442]"
                    aria-label="5 out of 5 stars"
                  >
                    ★★★★★
                  </span>
                </div>
                <p className="font-display mt-4 text-[18px] font-normal leading-[1.55] text-[#121E2A] sm:text-[19px]">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <footer className="mt-5 border-t border-[#E3DFD6] pt-3.5">
                <span className="font-mono-meta text-[11px] text-[#57636E]">
                  Theme: {review.focus}
                </span>
              </footer>
            </blockquote>
          ))}
        </FadeIn>

        <p className="mt-6 text-[13px] italic text-[#57636E]">
          Representative themes from verified public patient reviews on Google (
          {CLINIC_INFO.ratings.googleRating}★ ·{" "}
          {CLINIC_INFO.ratings.googleReviews} reviews).
        </p>
      </div>
    </section>
  );
}
