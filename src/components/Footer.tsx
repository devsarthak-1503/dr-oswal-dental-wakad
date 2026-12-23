import React from "react";
import { ArrowRight, Phone } from "lucide-react";
import { CLINIC_INFO, buildWhatsAppUrl } from "@/data/clinicData";
import { BrandLogo } from "./BrandLogo";

export function Footer() {
  const quickWhatsAppUrl = buildWhatsAppUrl(
    "Hello Dr. Oswal's Dental Care, I would like to book an appointment at your Wakad clinic."
  );

  return (
    <>
      <footer className="border-t border-[#E3DFD6] bg-[#112233] pb-24 pt-14 text-[#F5F3EE] md:pb-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 border-b border-[#F5F3EE]/15 pb-10 md:grid-cols-3">
            {/* Col 1: Brand & Address */}
            <div>
              <BrandLogo tone="dark" />
              <p className="mt-4 text-[14px] leading-[1.65] text-[#F5F3EE]/75">
                {CLINIC_INFO.fullAddress}
              </p>
            </div>

            {/* Col 2: Split-Shift Hours & Navigation */}
            <div>
              <p className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[#C7A97C]">
                CLINIC HOURS · WAKAD
              </p>
              <p className="mt-3 text-[14px] text-[#F5F3EE]">
                Mon – Sat: {CLINIC_INFO.hoursMorning}
              </p>
              <p className="mt-1 text-[14px] text-[#F5F3EE]">
                Mon – Sat: {CLINIC_INFO.hoursEvening}
              </p>
              <p className="mt-1 text-[13.5px] text-[#F5F3EE]/65">
                {CLINIC_INFO.sundayNote}
              </p>
            </div>

            {/* Col 3: Direct Contact */}
            <div>
              <p className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[#C7A97C]">
                DIRECT CONTACT
              </p>
              <div className="mt-3 flex flex-col items-start gap-2.5">
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="inline-flex items-center gap-2 text-[15px] font-medium text-[#F5F3EE] hover:text-[#C7A97C]"
                >
                  <Phone className="h-4 w-4 text-[#C7A97C]" aria-hidden="true" />
                  <span>{CLINIC_INFO.phoneDisplay}</span>
                </a>

                <a
                  href={CLINIC_INFO.emailHref}
                  className="text-[14px] text-[#F5F3EE]/80 hover:text-[#F5F3EE]"
                >
                  {CLINIC_INFO.email}
                </a>

                <a
                  href={quickWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1.5 text-[14px] font-medium text-[#C7A97C] underline decoration-[#C7A97C]/50 underline-offset-4 hover:text-white"
                >
                  <span>WhatsApp Clinic</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col items-start justify-between gap-3 text-[12.5px] text-[#F5F3EE]/60 sm:flex-row sm:items-center">
            <p>{CLINIC_INFO.name} · Wakad, Pune</p>
            <p>
              Led by Dr. Shrenik Vijay Oswal (MDS, PGIMER Chandigarh — AIR-1)
            </p>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Bottom Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E3DFD6] bg-[#F9F8F5]/95 px-3 py-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] backdrop-blur-md md:hidden">
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={CLINIC_INFO.phoneHref}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#112233] bg-white px-3 text-[13.5px] font-medium text-[#112233]"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>Call Clinic</span>
          </a>
          <a
            href={quickWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center bg-[#166534] px-3 text-[13.5px] font-medium text-white"
          >
            Book WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}
