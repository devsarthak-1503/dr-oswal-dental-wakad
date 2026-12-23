import React from "react";
import Image from "next/image";
import { LEAD_SPECIALIST } from "@/data/clinicData";
import { EditorialHeading, FadeIn } from "./MotionPrimitives";

export function Doctors() {
  return (
    <section
      id="doctors"
      className="scroll-mt-28 border-b border-[#E3DFD6] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <EditorialHeading
          eyebrow="LEAD SPECIALIST PROFILE"
          title={
            <>
              Academic rigor, applied with{" "}
              <em className="italic text-[#9A7442]">calm</em> clarity.
            </>
          }
        />

        <FadeIn className="mt-10 border border-[#E3DFD6] bg-white p-6 sm:p-9">
          {/* Top balanced spread: framed specialist portrait + intro */}
          <div className="flex flex-col items-start gap-6 border-b border-[#E3DFD6] pb-8 sm:flex-row sm:items-center sm:gap-8">
            <div className="relative h-[148px] w-[132px] shrink-0 overflow-hidden border border-[#CFC9BC] bg-[#ECE8DF] sm:h-[164px] sm:w-[144px]">
              <Image
                src={LEAD_SPECIALIST.image}
                alt={`${LEAD_SPECIALIST.name} — ${LEAD_SPECIALIST.qualification}`}
                fill
                sizes="(max-width: 640px) 132px, 144px"
                className="object-cover object-top"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-1.5 top-1.5 h-2 w-2 border-l border-t border-[#9A7442]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-1.5 top-1.5 h-2 w-2 border-r border-t border-[#9A7442]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-1.5 left-1.5 h-2 w-2 border-b border-l border-[#9A7442]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-1.5 right-1.5 h-2 w-2 border-b border-r border-[#9A7442]"
              />
            </div>

            <div className="min-w-0 flex-1">
              <p className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[#9A7442]">
                {LEAD_SPECIALIST.role}
              </p>
              <h3 className="font-display mt-1.5 text-[28px] font-normal leading-tight tracking-[-0.02em] text-[#112233] sm:text-[34px]">
                {LEAD_SPECIALIST.name}
              </h3>
              <p className="mt-1.5 text-[15px] font-medium text-[#121E2A]">
                {LEAD_SPECIALIST.qualification}
              </p>
              <p className="mt-3 max-w-3xl text-[15px] leading-[1.68] text-[#4B5865]">
                {LEAD_SPECIALIST.bio}
              </p>
            </div>
          </div>

          {/* Clean 2-column credentials & affiliations table */}
          <dl className="divide-y divide-[#E3DFD6]">
            {LEAD_SPECIALIST.credentialsTable.map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-1 gap-1.5 py-4 sm:grid-cols-12 sm:gap-6"
              >
                <dt className="font-mono-meta text-[11px] uppercase tracking-[0.12em] text-[#57636E] sm:col-span-4 sm:pt-0.5">
                  {row.label}
                </dt>
                <dd className="text-[14.5px] leading-[1.6] text-[#121E2A] sm:col-span-8">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </FadeIn>
      </div>
    </section>
  );
}
