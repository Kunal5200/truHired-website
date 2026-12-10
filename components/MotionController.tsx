"use client";

import { useEffect } from "react";
import gsap from "gsap";

export default function MotionController() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    try {
      const tl = gsap.timeline({ defaults: { ease: "power2.out" } });

      tl.fromTo(
        ".hero-title-bkw, .hero-title",
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.6, delay: 0.1 }
      )
        .fromTo(
          ".hero-subtitle-bkw, .hero-description",
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.55 },
          "-=0.35"
        )
        .fromTo(
          ".hero-buttons-row, .hero-actions",
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.5 },
          "-=0.3"
        )
        .fromTo(
          ".hero-badges-row, .hero-reassurance-minimal",
          { opacity: 0 },
          { opacity: 1, duration: 0.5 },
          "-=0.2"
        )
        .fromTo(
          ".product-showcase-window, .hero-3d-scene",
          { opacity: 0, y: 22, scale: 0.99 },
          { opacity: 1, y: 0, scale: 1, duration: 0.7 },
          "-=0.4"
        );

      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const el = entry.target as HTMLElement;
              gsap.fromTo(
                el,
                { opacity: 0, y: 20 },
                { opacity: 1, y: 0, duration: 0.55, ease: "power2.out" }
              );
              revealObserver.unobserve(el);
            }
          });
        },
        { threshold: 0.1 }
      );

      const revealElements = document.querySelectorAll(
        ".tool-card, .value-card, .step-nav-card, .pricing-card, .faq-item"
      );
      revealElements.forEach((elem) => {
        revealObserver.observe(elem);
      });

      return () => {
        revealObserver.disconnect();
      };
    } catch (err) {
      console.warn("GSAP motion error", err);
    }
  }, []);

  return null;
}
