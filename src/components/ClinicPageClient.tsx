"use client";

import React, { useCallback, useState } from "react";
import { MotionConfig } from "framer-motion";
import { TREATMENTS } from "@/data/clinicData";
import { PreviewRibbon } from "./PreviewRibbon";
import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { ProofStrip } from "./ProofStrip";
import { Treatments } from "./Treatments";
import { SmilePlanner } from "./SmilePlanner";
import { Doctors } from "./Doctors";
import { VisitGuide } from "./VisitGuide";
import { PatientStories } from "./PatientStories";
import { BookingSection } from "./BookingSection";
import { Footer } from "./Footer";

export function ClinicPageClient() {
  const [selectedTreatment, setSelectedTreatment] = useState<string>(
    TREATMENTS[0].title
  );

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const handleSelectTreatmentAndBook = useCallback(
    (treatmentTitle: string) => {
      setSelectedTreatment(treatmentTitle);
      scrollToSection("booking");
    },
    [scrollToSection]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col overflow-x-clip bg-[#F9F8F5]">
        <PreviewRibbon />
        <Navbar onBookClick={() => scrollToSection("booking")} />

        <main className="flex-1">
          <Hero
            onBookAppointment={() => scrollToSection("booking")}
            onStartVisitGuide={() => scrollToSection("planner")}
          />

          <ProofStrip />

          <Treatments onRequestTreatment={handleSelectTreatmentAndBook} />

          <SmilePlanner onSelectForBooking={handleSelectTreatmentAndBook} />

          <Doctors />

          <VisitGuide />

          <PatientStories />

          <BookingSection
            selectedTreatment={selectedTreatment}
            onChangeTreatment={setSelectedTreatment}
          />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
