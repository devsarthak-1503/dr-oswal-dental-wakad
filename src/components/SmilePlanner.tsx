"use client";

import React, { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";
import {
  PLANNER_CONCERNS,
  buildWhatsAppUrl,
} from "@/data/clinicData";
import { EditorialHeading } from "./MotionPrimitives";

interface SmilePlannerProps {
  onSelectForBooking: (treatmentTitle: string) => void;
}

const AGE_GROUPS = ["Child 6–12", "Teen 13–19", "Adult 20+"] as const;
const VISIT_PREFS = [
  "New Consultation",
  "Continuing / Transfer Case",
] as const;

export function SmilePlanner({ onSelectForBooking }: SmilePlannerProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [concernId, setConcernId] = useState<string | null>(null);
  const [ageGroup, setAgeGroup] =
    useState<(typeof AGE_GROUPS)[number]>("Adult 20+");
  const [visitPref, setVisitPref] =
    useState<(typeof VISIT_PREFS)[number]>("New Consultation");

  const activeConcern = useMemo(
    () =>
      PLANNER_CONCERNS.find((item) => item.id === concernId) ??
      PLANNER_CONCERNS[0],
    [concernId]
  );

  const handleSelectConcern = (id: string) => {
    setConcernId(id);
    setStep(2);
  };

  const handleReset = () => {
    setConcernId(null);
    setAgeGroup("Adult 20+");
    setVisitPref("New Consultation");
    setStep(1);
  };

  const whatsappText = useMemo(() => {
    return [
      "Hello Dr. Oswal's Orthodontic & Multispeciality Dental Care (Wakad),",
      "I prepared my first-visit note on your website:",
      `• Primary Concern: ${activeConcern.label}`,
      `• Age Group: ${ageGroup}`,
      `• Visit Type: ${visitPref}`,
      "Please share available Morning (11 AM–2 PM) or Evening (5 PM–8 PM) slots.",
    ].join("\n");
  }, [activeConcern.label, ageGroup, visitPref]);

  return (
    <section
      id="planner"
      className="scroll-mt-28 bg-[#112233] py-16 text-[#F5F3EE] lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#F5F3EE]/15 pb-8 lg:flex-row lg:items-end">
          <EditorialHeading
            tone="dark"
            eyebrow="FIRST-VISIT CASE NAVIGATOR · 30 SECONDS"
            title={
              <>
                Prepare your first visit{" "}
                <em className="italic text-[#C7A97C]">before</em> you arrive.
              </>
            }
            description="Select your concern and age group to preview what happens during your first consultation in Wakad."
          />

          <div className="flex items-center gap-3 self-start lg:self-end">
            <span className="font-mono-meta border border-[#F5F3EE]/25 px-3 py-1.5 text-[11px] uppercase tracking-[0.12em] text-[#C7A97C]">
              STEP {step} OF 3
            </span>
            {step > 1 && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex min-h-[34px] items-center gap-1.5 border border-[#F5F3EE]/20 px-3 py-1.5 text-[12px] text-[#F5F3EE]/80 transition-colors hover:border-[#F5F3EE]/45 hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Step 1: Choose Primary Concern */}
        {step === 1 && (
          <div className="mt-8">
            <p className="font-mono-meta mb-4 text-[11px] uppercase tracking-[0.14em] text-[#C7A97C]">
              01 · CHOOSE PRIMARY CONCERN
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {PLANNER_CONCERNS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectConcern(item.id)}
                  className="group flex min-h-[112px] flex-col justify-between border border-[#F5F3EE]/20 bg-[#1C3248]/55 p-5 text-left transition-colors hover:border-[#9A7442] hover:bg-[#1C3248]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-meta text-[11px] text-[#C7A97C]">
                      0{idx + 1}
                    </span>
                    <ArrowRight
                      className="h-4 w-4 text-[#F5F3EE]/45 transition-transform group-hover:translate-x-0.5 group-hover:text-[#C7A97C]"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="mt-3">
                    <p className="text-[16px] font-medium text-[#F5F3EE]">
                      {item.label}
                    </p>
                    <p className="mt-1 text-[13px] leading-snug text-[#F5F3EE]/70">
                      {item.shortDesc}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Patient Age Group & Visit Preference */}
        {step === 2 && (
          <div className="mt-8 border border-[#F5F3EE]/20 bg-[#1C3248]/45 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F5F3EE]/15 pb-4">
              <div>
                <p className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[#C7A97C]">
                  02 · PATIENT DETAILS
                </p>
                <p className="mt-1 text-[16px] font-medium text-[#F5F3EE]">
                  Selected: {activeConcern.label}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-1.5 text-[13px] text-[#F5F3EE]/80 hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Change concern
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-7 lg:grid-cols-2">
              <div>
                <p className="font-mono-meta text-[11px] uppercase tracking-[0.12em] text-[#F5F3EE]/70">
                  PATIENT AGE GROUP
                </p>
                <div className="mt-3 grid grid-cols-3 gap-2.5">
                  {AGE_GROUPS.map((group) => {
                    const selected = ageGroup === group;
                    return (
                      <button
                        key={group}
                        type="button"
                        onClick={() => setAgeGroup(group)}
                        className={`min-h-[46px] border px-3 py-2.5 text-[13.5px] font-medium transition-colors ${
                          selected
                            ? "border-[#9A7442] bg-[#9A7442] text-[#112233]"
                            : "border-[#F5F3EE]/25 bg-transparent text-[#F5F3EE] hover:border-[#F5F3EE]/55"
                        }`}
                      >
                        {group}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="font-mono-meta text-[11px] uppercase tracking-[0.12em] text-[#F5F3EE]/70">
                  VISIT PREFERENCE
                </p>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {VISIT_PREFS.map((pref) => {
                    const selected = visitPref === pref;
                    return (
                      <button
                        key={pref}
                        type="button"
                        onClick={() => setVisitPref(pref)}
                        className={`min-h-[46px] border px-3.5 py-2.5 text-[13.5px] font-medium transition-colors ${
                          selected
                            ? "border-[#9A7442] bg-[#9A7442] text-[#112233]"
                            : "border-[#F5F3EE]/25 bg-transparent text-[#F5F3EE] hover:border-[#F5F3EE]/55"
                        }`}
                      >
                        {pref}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-8 flex justify-end border-t border-[#F5F3EE]/15 pt-5">
              <button
                type="button"
                onClick={() => setStep(3)}
                className="inline-flex min-h-[46px] items-center gap-2 bg-[#F5F3EE] px-6 py-3 text-[14px] font-medium text-[#112233] transition-colors hover:bg-white"
              >
                <span>View Visit-1 Preparation Sheet</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Clean Crisp Visit-1 Preparation Sheet */}
        {step === 3 && (
          <div className="mt-8 border border-[#E3DFD6] bg-[#F9F8F5] p-6 text-[#121E2A] sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E3DFD6] pb-5">
              <div>
                <p className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[#9A7442]">
                  VISIT-1 PREPARATION SHEET
                </p>
                <h3 className="font-display mt-1.5 text-[26px] font-normal leading-tight text-[#112233] sm:text-[30px]">
                  {activeConcern.label}
                </h3>
                <p className="mt-1 text-[13.5px] text-[#4B5865]">
                  Profile: <span className="font-medium text-[#121E2A]">{ageGroup}</span> ·{" "}
                  <span className="font-medium text-[#121E2A]">{visitPref}</span>
                </p>
              </div>

              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex items-center gap-1.5 border border-[#E3DFD6] bg-white px-3.5 py-2 text-[13px] font-medium text-[#121E2A] hover:bg-[#EFECE5]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Edit details
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="font-mono-meta text-[11px] uppercase tracking-[0.12em] text-[#57636E]">
                  EXPECTED VISIT-1 CLINICAL SEQUENCE
                </p>
                <ol className="mt-3 divide-y divide-[#E3DFD6] border-y border-[#E3DFD6] bg-white">
                  {activeConcern.steps.map((text, index) => (
                    <li
                      key={text}
                      className="flex items-start gap-3.5 px-4 py-3.5"
                    >
                      <span className="font-mono-meta mt-0.5 text-[12px] font-medium text-[#9A7442]">
                        0{index + 1}
                      </span>
                      <span className="text-[14.5px] leading-[1.6] text-[#121E2A]">
                        {text}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="flex flex-col justify-between border border-[#E3DFD6] bg-white p-5 lg:col-span-5">
                <div>
                  <p className="font-mono-meta text-[11px] uppercase tracking-[0.12em] text-[#57636E]">
                    WAKAD CLINIC LOGISTICS
                  </p>
                  <p className="mt-2 text-[14px] leading-[1.65] text-[#4B5865]">
                    Located at{" "}
                    <span className="font-medium text-[#121E2A]">
                      Shop No. 1, Western Avenue
                    </span>{" "}
                    (Opposite Phoenix Mall of the Millennium, Wakad). Open{" "}
                    <span className="font-medium text-[#121E2A]">
                      Mon–Sat: 11:00 AM – 2:00 PM &amp; 5:00 PM – 8:00 PM
                    </span>
                    . Please bring any previous dental X-rays or braces records
                    if applicable.
                  </p>
                </div>

                <div className="mt-6 flex flex-col gap-2.5">
                  <a
                    href={buildWhatsAppUrl(whatsappText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center justify-center bg-[#166534] px-5 py-3 text-[14px] font-medium text-white transition-colors hover:bg-[#14532D]"
                  >
                    Send Visit Note on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() =>
                      onSelectForBooking(activeConcern.mappedTreatment)
                    }
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 border border-[#112233] bg-white px-5 py-3 text-[14px] font-medium text-[#112233] transition-colors hover:bg-[#EFECE5]"
                  >
                    <span>Choose Date &amp; Time</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
