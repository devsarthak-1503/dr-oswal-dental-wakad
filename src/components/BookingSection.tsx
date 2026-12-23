"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Check,
  ChevronDown,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import {
  CLINIC_INFO,
  FAQ_ITEMS,
  TREATMENTS,
  buildWhatsAppUrl,
} from "@/data/clinicData";
import {
  CLINIC_TIME_SLOTS,
  TimeSlotId,
  getNextOpenDays,
  getRecommendedDayAndSlot,
  isSlotPastForDay,
} from "@/lib/clinicTime";
import { useClinicMinuteBucket } from "@/lib/useClinicClock";
import { EditorialHeading, FadeIn } from "./MotionPrimitives";

interface BookingSectionProps {
  selectedTreatment: string;
  onChangeTreatment: (treatment: string) => void;
}

const VISIT_TYPES = ["First Visit", "Second Opinion", "Follow-Up"] as const;

export function BookingSection({
  selectedTreatment,
  onChangeTreatment,
}: BookingSectionProps) {
  const minuteBucket = useClinicMinuteBucket();
  const nowDate = useMemo(
    () => (minuteBucket !== null ? new Date(minuteBucket * 60_000) : null),
    [minuteBucket]
  );

  const openDays = useMemo(
    () => (nowDate ? getNextOpenDays(nowDate, 6) : []),
    [nowDate]
  );
  const recommended = useMemo(
    () =>
      nowDate
        ? getRecommendedDayAndSlot(nowDate)
        : { dayIso: "", slotId: "morning" as TimeSlotId },
    [nowDate]
  );

  const [patientName, setPatientName] = useState("");
  const [phoneInput, setPhoneInput] = useState("");
  const [visitType, setVisitType] =
    useState<(typeof VISIT_TYPES)[number]>("First Visit");
  const [selectedDayIso, setSelectedDayIso] = useState<string>("");
  const [selectedSlotId, setSelectedSlotId] = useState<TimeSlotId>("morning");
  const [nameError, setNameError] = useState(false);
  const [copied, setCopied] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const nameInputRef = useRef<HTMLInputElement | null>(null);

  // Sync default day & slot when client clock resolves or current selection becomes past
  const effectiveDayIso = useMemo(() => {
    if (!nowDate) return "";
    const found = openDays.find((d) => d.isoDate === selectedDayIso);
    if (found) {
      const hasAnyAvailable = CLINIC_TIME_SLOTS.some(
        (slot) => !isSlotPastForDay(found, slot, nowDate)
      );
      if (hasAnyAvailable) return found.isoDate;
    }
    return recommended.dayIso;
  }, [openDays, selectedDayIso, nowDate, recommended.dayIso]);

  const activeDay = useMemo(
    () => openDays.find((d) => d.isoDate === effectiveDayIso) ?? openDays[0],
    [openDays, effectiveDayIso]
  );

  const effectiveSlotId = useMemo<TimeSlotId>(() => {
    if (!nowDate) return selectedSlotId;
    const currentSlot = CLINIC_TIME_SLOTS.find((s) => s.id === selectedSlotId);
    if (currentSlot && !isSlotPastForDay(activeDay, currentSlot, nowDate)) {
      return currentSlot.id;
    }
    const firstAvailable = CLINIC_TIME_SLOTS.find(
      (s) => !isSlotPastForDay(activeDay, s, nowDate)
    );
    return firstAvailable?.id ?? "morning";
  }, [activeDay, selectedSlotId, nowDate]);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2500);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const activeSlotObj =
    CLINIC_TIME_SLOTS.find((s) => s.id === effectiveSlotId) ??
    CLINIC_TIME_SLOTS[0];

  const normalizedPhone = useMemo(() => {
    const cleaned = phoneInput.replace(/[^\d+]/g, "").trim();
    return cleaned;
  }, [phoneInput]);

  const formattedMessage = useMemo(() => {
    const lines = [
      "Hello Dr. Oswal's Orthodontic & Multispeciality Dental Care (Wakad),",
      "I would like to request an appointment:",
      `• Patient Name: ${patientName.trim() || "(To be shared)"}`,
    ];
    if (normalizedPhone) {
      lines.push(`• Contact Number: ${normalizedPhone}`);
    }
    lines.push(
      `• Treatment / Concern: ${selectedTreatment}`,
      `• Visit Type: ${visitType}`,
      `• Preferred Day: ${activeDay ? activeDay.fullLabel : "Next open working day"}`,
      `• Preferred Session: ${activeSlotObj.label}`
    );
    return lines.join("\n");
  }, [
    patientName,
    normalizedPhone,
    selectedTreatment,
    visitType,
    activeDay,
    activeSlotObj.label,
  ]);

  const handleConfirmWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim()) {
      setNameError(true);
      nameInputRef.current?.focus();
      return;
    }
    setNameError(false);
    window.open(
      buildWhatsAppUrl(formattedMessage),
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleCopyDetails = async () => {
    if (!patientName.trim()) {
      setNameError(true);
      nameInputRef.current?.focus();
      return;
    }
    setNameError(false);

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(formattedMessage);
        setCopied(true);
        return;
      }
    } catch {
      // Fallback below
    }

    const textarea = document.createElement("textarea");
    textarea.value = formattedMessage;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand("copy");
      setCopied(true);
    } finally {
      document.body.removeChild(textarea);
    }
  };

  return (
    <section
      id="booking"
      className="scroll-mt-28 bg-[#F9F8F5] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <EditorialHeading
          eyebrow="APPOINTMENT SCHEDULER · WAKAD, PUNE"
          title={
            <>
              Book your{" "}
              <em className="italic text-[#9A7442]">session</em> in seconds.
            </>
          }
          description="Select a working day and preferred Morning or Evening session. Our Wakad front desk confirms directly on WhatsApp."
        />

        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left 7 columns: Split-Shift Scheduler Card */}
          <FadeIn className="lg:col-span-7">
            <form
              onSubmit={handleConfirmWhatsApp}
              noValidate
              className="border border-[#E3DFD6] bg-white p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="patient-name"
                    className="font-mono-meta block text-[11px] uppercase tracking-[0.12em] text-[#57636E]"
                  >
                    PATIENT NAME <span className="text-[#9A7442]">*</span>
                  </label>
                  <input
                    ref={nameInputRef}
                    id="patient-name"
                    type="text"
                    value={patientName}
                    onChange={(e) => {
                      setPatientName(e.target.value);
                      if (nameError && e.target.value.trim()) {
                        setNameError(false);
                      }
                    }}
                    placeholder="e.g., Aarav Deshmukh"
                    className={`mt-2 w-full border px-3.5 py-2.5 text-[14.5px] text-[#121E2A] placeholder:text-[#57636E]/60 focus:outline-none ${
                      nameError
                        ? "border-[#B45309] bg-[#FFFBEB]"
                        : "border-[#E3DFD6] bg-[#F9F8F5] focus:border-[#9A7442]"
                    }`}
                  />
                  {nameError && (
                    <p
                      role="alert"
                      className="mt-1.5 text-[12.5px] font-medium text-[#B45309]"
                    >
                      Please enter the patient&apos;s name to prepare your
                      request.
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="patient-phone"
                    className="font-mono-meta block text-[11px] uppercase tracking-[0.12em] text-[#57636E]"
                  >
                    PHONE NUMBER (OPTIONAL)
                  </label>
                  <input
                    id="patient-phone"
                    type="tel"
                    inputMode="tel"
                    value={phoneInput}
                    onChange={(e) => setPhoneInput(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="mt-2 w-full border border-[#E3DFD6] bg-[#F9F8F5] px-3.5 py-2.5 text-[14.5px] text-[#121E2A] placeholder:text-[#57636E]/60 focus:border-[#9A7442] focus:outline-none"
                  />
                </div>
              </div>

              {/* Treatment Dropdown */}
              <div className="mt-5">
                <label
                  htmlFor="treatment-select"
                  className="font-mono-meta block text-[11px] uppercase tracking-[0.12em] text-[#57636E]"
                >
                  PRIMARY TREATMENT OR CONCERN
                </label>
                <select
                  id="treatment-select"
                  value={selectedTreatment}
                  onChange={(e) => onChangeTreatment(e.target.value)}
                  className="mt-2 w-full border border-[#E3DFD6] bg-[#F9F8F5] px-3.5 py-2.5 text-[14.5px] text-[#121E2A] focus:border-[#9A7442] focus:outline-none"
                >
                  {TREATMENTS.map((item) => (
                    <option key={item.id} value={item.title}>
                      {item.index} · {item.title}
                    </option>
                  ))}
                </select>
              </div>

              {/* Visit Type Toggle */}
              <div className="mt-5">
                <span className="font-mono-meta block text-[11px] uppercase tracking-[0.12em] text-[#57636E]">
                  VISIT TYPE
                </span>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {VISIT_TYPES.map((type) => {
                    const isSelected = visitType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setVisitType(type)}
                        className={`min-h-[42px] border px-2.5 py-2 text-[13px] font-medium transition-colors ${
                          isSelected
                            ? "border-[#112233] bg-[#112233] text-[#F5F3EE]"
                            : "border-[#E3DFD6] bg-[#F9F8F5] text-[#4B5865] hover:border-[#112233]/40 hover:text-[#121E2A]"
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 6-Day Working Date Picker (Skips Sundays) */}
              <div className="mt-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-meta text-[11px] uppercase tracking-[0.12em] text-[#57636E]">
                    SELECT WORKING DAY (MON–SAT)
                  </span>
                  <span className="font-mono-meta text-[11px] text-[#57636E]">
                    Sundays skipped
                  </span>
                </div>

                <div className="mt-2.5 grid grid-cols-3 gap-2 sm:grid-cols-6">
                  {openDays.length === 0
                    ? Array.from({ length: 6 }).map((_, idx) => (
                        <div
                          key={idx}
                          aria-hidden="true"
                          className="min-h-[76px] border border-[#E3DFD6] bg-[#F9F8F5]"
                        />
                      ))
                    : openDays.map((day) => {
                        const isSelected = day.isoDate === activeDay?.isoDate;
                        const allPastForDay = nowDate
                          ? CLINIC_TIME_SLOTS.every((slot) =>
                              isSlotPastForDay(day, slot, nowDate)
                            )
                          : false;

                        return (
                          <button
                            key={day.isoDate}
                            type="button"
                            disabled={allPastForDay}
                            onClick={() => setSelectedDayIso(day.isoDate)}
                            className={`flex min-h-[76px] flex-col items-center justify-center border px-2 py-2.5 text-center transition-colors ${
                              allPastForDay
                                ? "cursor-not-allowed border-[#E3DFD6] bg-[#EFECE5]/60 text-[#57636E]/55"
                                : isSelected
                                  ? "border-[#112233] bg-[#112233] text-[#F5F3EE]"
                                  : "border-[#E3DFD6] bg-[#F9F8F5] text-[#121E2A] hover:border-[#9A7442]"
                            }`}
                          >
                            <span
                              className={`font-mono-meta text-[11px] uppercase ${
                                isSelected ? "text-[#C7A97C]" : "text-[#57636E]"
                              }`}
                            >
                              {day.weekdayShort}
                            </span>
                            <span className="font-display mt-0.5 text-[20px] font-medium leading-none">
                              {day.dayNumber}
                            </span>
                            <span className="mt-1 text-[11px] opacity-80">
                              {day.isToday
                                ? "Today"
                                : day.isTomorrow
                                  ? "Tmrw"
                                  : day.monthShort}
                            </span>
                          </button>
                        );
                      })}
                </div>
              </div>

              {/* 2 Split-Shift Session Buttons */}
              <div className="mt-6">
                <span className="font-mono-meta block text-[11px] uppercase tracking-[0.12em] text-[#57636E]">
                  SELECT CLINIC SESSION (IST)
                </span>
                <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {CLINIC_TIME_SLOTS.map((slot) => {
                    const isPast = nowDate
                      ? isSlotPastForDay(activeDay, slot, nowDate)
                      : false;
                    const isSelected = effectiveSlotId === slot.id && !isPast;

                    return (
                      <button
                        key={slot.id}
                        type="button"
                        disabled={isPast}
                        onClick={() => setSelectedSlotId(slot.id)}
                        className={`flex min-h-[56px] flex-col items-start justify-center border px-4 py-2.5 text-left transition-colors ${
                          isPast
                            ? "cursor-not-allowed border-[#E3DFD6] bg-[#EFECE5]/60 text-[#57636E]/60 line-through"
                            : isSelected
                              ? "border-[#9A7442] bg-[#EFECE5] text-[#112233]"
                              : "border-[#E3DFD6] bg-[#F9F8F5] text-[#121E2A] hover:border-[#9A7442]"
                        }`}
                      >
                        <span className="font-mono-meta text-[11px] uppercase tracking-[0.1em] text-[#9A7442]">
                          {slot.period} Session
                        </span>
                        <span className="mt-0.5 text-[14px] font-medium">
                          {slot.shortLabel}
                          {isPast ? " · Passed" : ""}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <button
                  type="submit"
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center bg-[#166534] px-5 py-3 text-[14.5px] font-medium text-white transition-colors hover:bg-[#14532D]"
                >
                  Confirm Slot on WhatsApp
                </button>

                <button
                  type="button"
                  onClick={handleCopyDetails}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-[#112233] bg-white px-5 py-3 text-[14px] font-medium text-[#112233] transition-colors hover:bg-[#EFECE5]"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#166534]" aria-hidden="true" />
                      <span>Copied ✓</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copy Details</span>
                    </>
                  )}
                </button>
              </div>

              <p className="mt-4 text-[12.5px] leading-relaxed text-[#57636E]">
                Appointment requests are confirmed directly by our Wakad front
                desk on WhatsApp — zero clash with ongoing clinic schedules.
              </p>
            </form>
          </FadeIn>

          {/* Right 5 columns: Embedded Google Map & Clinic Info */}
          <FadeIn className="lg:col-span-5">
            <div className="border border-[#E3DFD6] bg-white">
              <div className="border-b border-[#E3DFD6] bg-[#EFECE5]">
                <iframe
                  title="Dr. Oswal's Orthodontic and Multispeciality Dental Care, Wakad, Pune"
                  src={CLINIC_INFO.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-[240px] w-full border-0 sm:h-[260px]"
                />
              </div>

              <div className="p-6">
                <p className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[#9A7442]">
                  WAKAD CLINIC ADDRESS
                </p>

                <div className="mt-3 flex items-start gap-2.5 text-[14.5px] leading-[1.6] text-[#121E2A]">
                  <MapPin
                    className="mt-1 h-4 w-4 shrink-0 text-[#9A7442]"
                    aria-hidden="true"
                  />
                  <span>{CLINIC_INFO.fullAddress}</span>
                </div>

                <dl className="mt-5 divide-y divide-[#E3DFD6] border-y border-[#E3DFD6]">
                  <div className="py-3">
                    <dt className="font-mono-meta text-[11px] uppercase tracking-[0.1em] text-[#57636E]">
                      CLINIC HOURS (MON–SAT)
                    </dt>
                    <dd className="mt-1 text-[13.5px] font-medium text-[#121E2A]">
                      Morning: {CLINIC_INFO.hoursMorning} · Evening:{" "}
                      {CLINIC_INFO.hoursEvening}
                    </dd>
                    <dd className="mt-0.5 text-[12.5px] text-[#57636E]">
                      {CLINIC_INFO.sundayNote}
                    </dd>
                  </div>

                  <div className="flex items-center justify-between gap-2 py-3">
                    <dt className="font-mono-meta text-[11px] uppercase tracking-[0.1em] text-[#57636E]">
                      PHONE &amp; WHATSAPP
                    </dt>
                    <dd>
                      <a
                        href={CLINIC_INFO.phoneHref}
                        className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#112233] hover:text-[#9A7442]"
                      >
                        <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                        {CLINIC_INFO.phoneDisplay}
                      </a>
                    </dd>
                  </div>

                  <div className="flex items-center justify-between gap-2 py-3">
                    <dt className="font-mono-meta text-[11px] uppercase tracking-[0.1em] text-[#57636E]">
                      EMAIL
                    </dt>
                    <dd>
                      <a
                        href={CLINIC_INFO.emailHref}
                        className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#121E2A] hover:text-[#9A7442]"
                      >
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        {CLINIC_INFO.email}
                      </a>
                    </dd>
                  </div>
                </dl>

                <div className="mt-4">
                  <a
                    href={CLINIC_INFO.mapsQueryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#112233] underline decoration-[#9A7442]/60 underline-offset-4 hover:text-[#9A7442]"
                  >
                    <span>Get Directions</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Clean 5-question FAQ Accordion directly below */}
        <FadeIn className="mt-14 border-t border-[#E3DFD6] pt-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[#9A7442]">
                FREQUENT QUESTIONS
              </p>
              <h3 className="font-display mt-2.5 text-[28px] font-normal leading-tight text-[#112233]">
                Before your appointment.
              </h3>
            </div>

            <div className="divide-y divide-[#E3DFD6] border-y border-[#E3DFD6] bg-white lg:col-span-8">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div key={item.question}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() =>
                        setOpenFaqIdx((prev) => (prev === idx ? null : idx))
                      }
                      className="flex min-h-[54px] w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    >
                      <span className="text-[15px] font-medium text-[#121E2A]">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#57636E] transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-[#E3DFD6]/70 px-5 pb-5 pt-3.5">
                        <p className="text-[14.5px] leading-[1.68] text-[#4B5865]">
                          {item.answer}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
