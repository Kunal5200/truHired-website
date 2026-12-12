"use client";

import React from "react";
import TechHeader from "./tech/TechHeader";
import TechHeroSection from "./tech/TechHeroSection";
import TechServicesSection from "./tech/TechServicesSection";
import TechWorkflowSection from "./tech/TechWorkflowSection";
import TechMetricsSection from "./tech/TechMetricsSection";
import TechContactSection from "./tech/TechContactSection";
import TechFooter from "./tech/TechFooter";

export default function TechContent() {
  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <TechHeader onScrollToSection={scrollToSection} />

      <main id="main-content">
        <TechHeroSection
          onScrollToContact={() => scrollToSection("tech-contact")}
          onScrollToServices={() => scrollToSection("tech-services")}
        />

        <TechServicesSection onSelectService={() => scrollToSection("tech-contact")} />

        <TechWorkflowSection />

        <TechMetricsSection />

        <TechContactSection />
      </main>

      <TechFooter onScrollToSection={scrollToSection} />
    </>
  );
}
