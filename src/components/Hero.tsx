"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { CLINIC_INFO, buildWhatsAppUrl } from "@/data/clinicData";
import { EDITORIAL_EASE } from "./MotionPrimitives";

interface HeroProps {
  onBookAppointment: () => void;
  onStartVisitGuide: () => void;
}

const LEDGER_ROWS = [
  {
    label: "Lead Specialist",
    value: "Dr. Shrenik Vijay Oswal · MDS, PGIMER Chandigarh",
  },
  {
    label: "Hospital Role",
    value: "Honorary Consultant, Aditya Birla Memorial Hospital",
  },
  {
    label: "Morning & Evening",
    value: "Mon–Sat: 11 AM–2 PM & 5 PM–8 PM (Sun Closed)",
  },
  {
    label: "Landmark",
    value: "Shop 1, Western Avenue, Opp. Phoenix Mall, Wakad",
  },
];

export function Hero({ onBookAppointment, onStartVisitGuide }: HeroProps) {
  return (
    <section className="pt-10 pb-12 lg:pt-14 lg:pb-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left 7 columns */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
            className="lg:col-span-7"
          >
            <p className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[#57636E]">
              OPPOSITE PHOENIX MALL OF THE MILLENNIUM · WAKAD, PUNE
            </p>

            <h1 className="font-display mt-4 text-4xl font-normal leading-[1.06] tracking-tight text-[#121E2A] sm:text-6xl">
              Specialist orthodontics, grounded in{" "}
              <em className="italic text-[#9A7442]">clinical</em> precision.
            </h1>

            <p className="mt-5 max-w-2xl text-[16px] leading-[1.68] text-[#4B5865] sm:text-[17px]">
              Led by Dr. Shrenik Vijay Oswal (MDS, PGIMER Chandigarh — All India
              Rank 1) for braces, clear aligners, cleft orthodontics, and calm
              multispeciality dental care in Wakad.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onBookAppointment}
                className="min-h-[46px] bg-[#112233] px-6 py-3 text-[14.5px] font-medium text-[#F5F3EE] transition-colors hover:bg-[#1C3248]"
              >
                Book Appointment
              </button>

              <button
                type="button"
                onClick={onStartVisitGuide}
                className="min-h-[46px] border border-[#112233] bg-transparent px-5 py-3 text-[14.5px] font-medium text-[#112233] transition-colors hover:bg-[#EFECE5]"
              >
                30-Sec Visit Guide
              </button>
            </div>

            <div className="mt-4">
              <a
                href={buildWhatsAppUrl(
                  "Hello Dr. Oswal's Dental Care, I would like to enquire about an appointment in Wakad."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#166534] underline decoration-[#166534]/40 underline-offset-4 transition-colors hover:text-[#14532D] hover:decoration-[#14532D]"
              >
                <span>Direct WhatsApp ({CLINIC_INFO.phoneDisplay})</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Right 5 columns — Architectural Clinic Ledger Card */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: EDITORIAL_EASE }}
            className="lg:col-span-5"
          >
            <div className="border border-[#E3DFD6] bg-white p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E3DFD6] pb-4">
                <span className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[#57636E]">
                  CLINIC SNAPSHOT
                </span>
                <span className="font-mono-meta border border-[#9A7442]/45 bg-[#F9F8F5] px-2.5 py-1 text-[11px] font-medium text-[#9A7442]">
                  ★ {CLINIC_INFO.ratings.googleRating} ·{" "}
                  {CLINIC_INFO.ratings.googleReviews} Google Reviews
                </span>
              </div>

              <dl className="divide-y divide-[#E3DFD6]">
                {LEDGER_ROWS.map((row) => (
                  <div key={row.label} className="py-3.5">
                    <dt className="font-mono-meta text-[11px] uppercase tracking-[0.1em] text-[#57636E]">
                      {row.label}
                    </dt>
                    <dd className="mt-1 text-[14px] font-medium leading-snug text-[#121E2A]">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-2 border-t border-[#E3DFD6] pt-4">
                <button
                  type="button"
                  onClick={onBookAppointment}
                  className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#112233] transition-colors hover:text-[#9A7442]"
                >
                  <span>Check Next Open Session</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
