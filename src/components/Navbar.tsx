"use client";

import React, { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { CLINIC_INFO, buildWhatsAppUrl } from "@/data/clinicData";
import { getClinicLiveStatus } from "@/lib/clinicTime";
import { useClinicMinuteBucket } from "@/lib/useClinicClock";
import { BrandLogo } from "./BrandLogo";

interface NavbarProps {
  onBookClick: () => void;
}

const NAV_LINKS = [
  { label: "Treatments", href: "#treatments" },
  { label: "Dr. Oswal", href: "#doctors" },
  { label: "Visit Guide", href: "#visit-guide" },
  { label: "Book Visit", href: "#booking" },
];

export function Navbar({ onBookClick }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const minuteBucket = useClinicMinuteBucket();

  const liveStatus =
    minuteBucket !== null
      ? getClinicLiveStatus(new Date(minuteBucket * 60_000))
      : null;

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const dotColor = !liveStatus
    ? "bg-[#9A7442]"
    : liveStatus.tone === "open"
      ? "bg-[#166534]"
      : liveStatus.tone === "closing-soon"
        ? "bg-[#9A7442]"
        : "bg-[#57636E]";

  return (
    <header className="sticky top-0 z-40 border-b border-[#E3DFD6] bg-[#F9F8F5]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#"
          aria-label={CLINIC_INFO.name}
          className="focus-visible:outline-[#9A7442]"
        >
          <BrandLogo tone="light" />
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[14px] font-medium text-[#4B5865] transition-colors hover:text-[#112233]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <div
            className="flex items-center gap-2 border border-[#E3DFD6] bg-white px-3 py-1.5"
            title={liveStatus?.label ?? CLINIC_INFO.hoursDisplay}
          >
            <span
              className={`h-2 w-2 shrink-0 rounded-full ${dotColor}`}
              aria-hidden="true"
            />
            <span className="font-mono-meta text-[11px] text-[#121E2A]">
              {liveStatus ? liveStatus.compactLabel : "Mon–Sat · Split Shift"}
            </span>
          </div>

          <button
            type="button"
            onClick={onBookClick}
            className="bg-[#112233] px-4 py-2.5 text-[13.5px] font-medium text-[#F5F3EE] transition-colors hover:bg-[#1C3248]"
          >
            Book Appointment
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className="inline-flex h-10 w-10 items-center justify-center border border-[#E3DFD6] bg-white text-[#112233] lg:hidden"
        >
          {menuOpen ? (
            <X className="h-4.5 w-4.5" aria-hidden="true" />
          ) : (
            <Menu className="h-4.5 w-4.5" aria-hidden="true" />
          )}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-[#E3DFD6] bg-[#F9F8F5] px-4 pb-5 pt-4 sm:px-6 lg:hidden">
          <div className="mb-4 flex items-center gap-2 border border-[#E3DFD6] bg-white px-3 py-2">
            <span
              className={`h-2 w-2 shrink-0 rounded-full ${dotColor}`}
              aria-hidden="true"
            />
            <span className="font-mono-meta text-[11px] text-[#121E2A]">
              {liveStatus ? liveStatus.label : CLINIC_INFO.hoursDisplay}
            </span>
          </div>

          <nav className="flex flex-col divide-y divide-[#E3DFD6] border-y border-[#E3DFD6]">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="py-3 text-[15px] font-medium text-[#121E2A]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <a
              href={CLINIC_INFO.phoneHref}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#112233] bg-white px-3 text-[13.5px] font-medium text-[#112233]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call Clinic
            </a>
            <a
              href={buildWhatsAppUrl(
                "Hello Dr. Oswal's Dental Care, I would like to book an appointment at your Wakad clinic."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center bg-[#166534] px-3 text-[13.5px] font-medium text-white"
            >
              WhatsApp Clinic
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
