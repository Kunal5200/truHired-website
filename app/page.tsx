"use client";

import React, { useState } from "react";
import Header from "../components/Header";
import Hero from "../components/Hero";
import ToolsSection from "../components/ToolsSection";
import WhatWeDoSection from "../components/WhatWeDoSection";
import HowItWorksSection from "../components/HowItWorksSection";
import PricingSection from "../components/PricingSection";
import FAQSection from "../components/FAQSection";
import SubfooterCTA from "../components/SubfooterCTA";
import Footer from "../components/Footer";
import AuthModal from "../components/AuthModal";
import ContactModal from "../components/ContactModal";
import EmployerWaitlistModal from "../components/EmployerWaitlistModal";
import MotionController from "../components/MotionController";

export default function Home() {
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "register">("register");
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [waitlistModalOpen, setWaitlistModalOpen] = useState(false);

  const handleOpenAuth = (mode: "login" | "register") => {
    setAuthMode(mode);
    setAuthModalOpen(true);
  };

  const handleExploreTools = () => {
    const toolsElement = document.getElementById("tools");
    if (toolsElement) {
      toolsElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <MotionController />

      <Header
        onOpenAuth={handleOpenAuth}
        onOpenContact={() => setContactModalOpen(true)}
        onOpenWaitlist={() => setWaitlistModalOpen(true)}
      />

      <main id="main-content">
        <Hero
          onOpenAuth={handleOpenAuth}
          onExploreTools={handleExploreTools}
        />

        <ToolsSection onOpenAuth={handleOpenAuth} />

        <WhatWeDoSection
          onOpenWaitlist={() => setWaitlistModalOpen(true)}
          onOpenAuth={handleOpenAuth}
        />

        <HowItWorksSection onOpenAuth={handleOpenAuth} />

        <PricingSection onOpenAuth={handleOpenAuth} />

        <FAQSection />

        <SubfooterCTA
          onOpenAuth={handleOpenAuth}
          onOpenWaitlist={() => setWaitlistModalOpen(true)}
        />
      </main>

      <Footer
        onOpenAuth={handleOpenAuth}
        onOpenContact={() => setContactModalOpen(true)}
        onOpenWaitlist={() => setWaitlistModalOpen(true)}
      />

      <AuthModal
        isOpen={authModalOpen}
        initialMode={authMode}
        onClose={() => setAuthModalOpen(false)}
      />

      <ContactModal
        isOpen={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
      />

      <EmployerWaitlistModal
        isOpen={waitlistModalOpen}
        onClose={() => setWaitlistModalOpen(false)}
      />
    </>
  );
}
