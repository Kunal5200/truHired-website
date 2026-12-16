"use client";

import React, { useEffect, useRef } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import gsap from "gsap";

interface TechHeroSectionProps {
  onScrollToContact: () => void;
  onScrollToServices: () => void;
}

const TECH_STACK_MARQUEE = [
  "Next.js & React",
  "TypeScript Systems",
  "Go Microservices",
  "PostgreSQL & Redis",
  "Kubernetes & Terraform",
  "Applied AI Workflows",
  "AWS & Cloud Native",
  "Design Systems",
];

export default function TechHeroSection({
  onScrollToContact,
  onScrollToServices,
}: TechHeroSectionProps) {
  const heroInnerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !heroInnerRef.current
    ) {
      return;
    }

    gsap.fromTo(
      heroInnerRef.current.children,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.72, stagger: 0.1, ease: "power2.out" }
    );
  }, []);

  return (
    <>
      <Box
        id="tech-hero"
        component="section"
        sx={{
          bgcolor: "var(--bg-subtle)",
          pt: { xs: 16, sm: 20, md: 22 },
          pb: { xs: 10, sm: 13, md: 16 },
          position: "relative",
          overflow: "hidden",
        }}
        aria-labelledby="tech-hero-heading"
      >
        <Container maxWidth="lg" sx={{ px: { xs: 2.5, sm: 3 }, position: "relative" }}>
          <Box
            ref={heroInnerRef}
            sx={{
              position: "relative",
              maxWidth: 960,
              mx: "auto",
              textAlign: "center",
            }}
          >
            <Box
              sx={{
                position: "relative",
                display: "inline-block",
                mb: { xs: 2.5, sm: 3 },
              }}
            >
              <Typography
                id="tech-hero-heading"
                variant="h1"
                sx={{
                  fontFamily: "var(--font-heading)",
                  fontSize: { xs: "2.35rem", sm: "3.65rem", md: "4.65rem" },
                  fontWeight: 800,
                  lineHeight: 1.05,
                  letterSpacing: "-0.035em",
                  color: "var(--text-primary)",
                }}
              >
                Start your software
                <br />
                growth journey with us
              </Typography>

              <Box
                aria-hidden="true"
                sx={{
                  position: "absolute",
                  top: { xs: -22, sm: -26, md: -28 },
                  right: { xs: -14, sm: -42, md: -56 },
                  pointerEvents: "none",
                  animation: "techSparkleFloat 3.6s ease-in-out infinite",
                  "@keyframes techSparkleFloat": {
                    "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
                    "50%": { transform: "translateY(-6px) rotate(5deg)" },
                  },
                }}
              >
                <svg width="68" height="58" viewBox="0 0 68 58" fill="none">
                  <path
                    d="M28 4L33.5 19.5L49 25L33.5 30.5L28 46L22.5 30.5L7 25L22.5 19.5L28 4Z"
                    fill="#36D9E8"
                    stroke="var(--tech-sparkle-stroke)"
                    strokeWidth="2.4"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M54 27L56.8 34.2L64 37L56.8 39.8L54 47L51.2 39.8L44 37L51.2 34.2L54 27Z"
                    fill="#36D9E8"
                    stroke="var(--tech-sparkle-stroke)"
                    strokeWidth="2.2"
                    strokeLinejoin="round"
                  />
                </svg>
              </Box>
            </Box>

            <Typography
                sx={{
                  fontFamily: "var(--font-body)",
                  fontSize: { xs: "0.95rem", sm: "1.03rem" },
                  lineHeight: 1.62,
                  color: "var(--text-secondary)",
                  maxWidth: 740,
                  mx: "auto",
                  mb: { xs: 4.5, sm: 5.5 },
                }}
            >
              We believe in the power of engineering craft and are passionate about helping
              growing businesses ship reliable software. As a full-cycle tech studio, we
              provide hands-on product architecture, AI systems, and scalable delivery.
            </Typography>

            <Box
              sx={{
                position: "relative",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 2,
              }}
            >
              <Box
                aria-hidden="true"
                sx={{
                  display: { xs: "none", md: "block" },
                  position: "absolute",
                  left: 0,
                  bottom: -26,
                  pointerEvents: "none",
                }}
              >
                <svg width="165" height="110" viewBox="0 0 165 110" fill="none">
                  <path
                    d="M16 10C10 42 18 76 42 78C58 79 62 56 46 53C31 50 28 74 52 88C78 102 115 96 142 86"
                    stroke="var(--tech-arrow-stroke)"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    strokeDasharray="280"
                    strokeDashoffset="0"
                    style={{
                      animation: "arrowLoopDraw 1.4s cubic-bezier(0.22, 1, 0.36, 1) forwards",
                    }}
                  />
                  <path
                    d="M134 79L154 83L138 97L142 87L134 79Z"
                    fill="#36D9E8"
                    stroke="var(--tech-arrow-stroke)"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  <style>
                    {`@keyframes arrowLoopDraw { from { stroke-dashoffset: 280; } to { stroke-dashoffset: 0; } }`}
                  </style>
                </svg>
              </Box>

              <Button
                variant="contained"
                onClick={onScrollToContact}
                sx={{
                  px: { xs: 3.4, sm: 4.4 },
                  py: 1.55,
                  borderRadius: "4px",
                  fontFamily: "var(--font-heading)",
                  fontSize: "0.9rem",
                  fontWeight: 700,
                  textTransform: "none",
                  bgcolor: "#8054F6",
                  color: "#FFFFFF",
                  boxShadow: "none",
                  transition: "all 0.22s ease",
                  "&:hover": {
                    bgcolor: "var(--btn-contained-hover)",
                    boxShadow: "none",
                    transform: "translateY(-2px)",
                  },
                }}
              >
                Get In Touch
              </Button>

              <Button
                variant="outlined"
                onClick={onScrollToServices}
                sx={{
                  px: { xs: 3.2, sm: 4.2 },
                  py: 1.5,
                  borderRadius: "4px",
                  fontFamily: "var(--font-heading)",
                  fontSize: "0.9rem",
                  fontWeight: 700,
                  textTransform: "none",
                  bgcolor: "var(--btn-outline-bg)",
                  color: "var(--btn-outline-text)",
                  border: "1.5px solid var(--btn-outline-border)",
                  transition: "all 0.22s ease",
                  "&:hover": {
                    bgcolor: "#36D9E8",
                    color: "#32145F",
                    borderColor: "#36D9E8",
                    transform: "translateY(-2px)",
                  },
                }}
              >
                Explore Our Services
              </Button>
            </Box>
          </Box>
        </Container>
      </Box>

      <Box
        id="tech-stack"
        sx={{
          bgcolor: "var(--marquee-bg)",
          py: 2.25,
          overflow: "hidden",
          borderTop: "2px solid var(--marquee-border)",
          borderBottom: "2px solid var(--marquee-border)",
        }}
      >
        <Box
          sx={{
            display: "flex",
            width: "max-content",
            gap: 4,
            alignItems: "center",
            animation: "techMarqueeRun 26s linear infinite",
            "@keyframes techMarqueeRun": {
              "0%": { transform: "translateX(0%)" },
              "100%": { transform: "translateX(-50%)" },
            },
          }}
        >
          {[...TECH_STACK_MARQUEE, ...TECH_STACK_MARQUEE].map((item, idx) => (
            <Box key={idx} sx={{ display: "flex", alignItems: "center", gap: 4 }}>
              <Typography
                sx={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "0.95rem",
                  fontWeight: 700,
                  letterSpacing: "0.02em",
                  color: "#FFFFFF",
                  whiteSpace: "nowrap",
                }}
              >
                {item}
              </Typography>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="#36D9E8" aria-hidden="true">
                <path d="M12 1L14.8 9.2L23 12L14.8 14.8L12 23L9.2 14.8L1 12L9.2 9.2L12 1Z" />
              </svg>
            </Box>
          ))}
        </Box>
      </Box>
    </>
  );
}
