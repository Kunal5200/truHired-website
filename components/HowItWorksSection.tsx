"use client";

import { useState } from "react";
import { Box, ButtonBase, Container, Typography } from "@mui/material";

interface HowItWorksProps {
  onOpenAuth?: (mode: "login" | "register") => void;
}

interface WorkflowStep {
  id: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
}

const STEPS: WorkflowStep[] = [
  {
    id: "build",
    title: "Build",
    description:
      "Add your experience or start with a structured resume framework engineered for clean parsing and readability.",
    imageSrc: "/images/how-it-works/step-1-build-3d.svg",
    imageAlt: "Isometric 3D resume assembly platform showing modular blocks snapping into structure",
  },
  {
    id: "tailor",
    title: "Tailor",
    description:
      "Choose a target role and align your bullets directly with job description signals in seconds.",
    imageSrc: "/images/how-it-works/step-2-tailor-3d.svg",
    imageAlt: "Isometric 3D precision prism aligning job description signals onto a tailored resume card",
  },
  {
    id: "improve",
    title: "Improve",
    description:
      "Use practical ATS and recruiter-grade feedback to turn everyday duties into verifiable impact.",
    imageSrc: "/images/how-it-works/step-3-improve-3d.svg",
    imageAlt: "Isometric 3D verification hub elevating an ATS-checked resume card with progress bars",
  },
];

function StepIcon({
  stepId,
  active,
}: {
  stepId: string;
  active: boolean;
}) {
  const strokeColor = active ? "rgba(255, 255, 255, 0.72)" : "rgba(255, 255, 255, 0.34)";
  const accentColor = active ? "#36D9E8" : "rgba(255, 255, 255, 0.34)";

  if (stepId === "build") {
    return (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <rect
          x="5.5"
          y="9.5"
          width="10"
          height="10"
          rx="2.5"
          transform="rotate(-45 5.5 9.5)"
          stroke={strokeColor}
          strokeWidth="1.75"
        />
        <rect
          x="12.5"
          y="9.5"
          width="10"
          height="10"
          rx="2.5"
          transform="rotate(-45 12.5 9.5)"
          fill={active ? accentColor : "none"}
          stroke={accentColor}
          strokeWidth="1.75"
        />
      </svg>
    );
  }

  if (stepId === "tailor") {
    return (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <path
          d="M7 8.5L13.5 14L7 19.5V8.5Z"
          stroke={strokeColor}
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <path
          d="M14.5 8.5L21 14L14.5 19.5V8.5Z"
          fill={active ? accentColor : "none"}
          stroke={accentColor}
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <path
        d="M14 5.5L22 10L14 14.5L6 10L14 5.5Z"
        fill={active ? accentColor : "none"}
        stroke={accentColor}
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M6 15.5L14 20L22 15.5"
        stroke={strokeColor}
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6 19.5L14 24L22 19.5"
        stroke={strokeColor}
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function HowItWorksSection(_props: HowItWorksProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <Box
      component="section"
      id="how-it-works"
      sx={{
        py: { xs: 8, sm: 10, md: 12 },
        bgcolor: "#32145F",
        color: "#FFFFFF",
        position: "relative",
        boxSizing: "border-box",
      }}
    >
      <Container maxWidth="lg" sx={{ px: { xs: 2.5, sm: 3 } }}>
        <Box sx={{ maxWidth: 1120, mx: "auto" }}>
          <Typography
            variant="h2"
            sx={{
              fontFamily: "var(--font-heading)",
              fontWeight: 700,
              fontSize: { xs: "2rem", sm: "2.5rem", md: "2.95rem" },
              letterSpacing: "-0.025em",
              lineHeight: 1.15,
              color: "#FFFFFF",
              textAlign: "center",
              mb: { xs: 5, md: 7 },
            }}
          >
            Get started in 3 simple steps
          </Typography>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "0.86fr 1.14fr" },
              gap: { xs: 4, md: 5 },
              alignItems: "center",
            }}
          >
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 1.25,
              }}
            >
              {STEPS.map((step, index) => {
                const isActive = index === activeIndex;
                return (
                  <ButtonBase
                    key={step.id}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-pressed={isActive}
                    sx={{
                      width: "100%",
                      textAlign: "left",
                      display: "flex",
                      alignItems: isActive ? "flex-start" : "center",
                      gap: 2.25,
                      px: { xs: 2.5, sm: 3 },
                      py: isActive ? { xs: 2.75, sm: 3.25 } : { xs: 2, sm: 2.5 },
                      borderRadius: "14px",
                      bgcolor: isActive
                        ? "rgba(128, 84, 246, 0.14)"
                        : "transparent",
                      border: isActive
                        ? "1px solid rgba(128, 84, 246, 0.45)"
                        : "1px solid transparent",
                      transition:
                        "background-color 0.25s ease, border-color 0.25s ease, padding 0.25s ease",
                      "&:hover": {
                        bgcolor: isActive
                          ? "rgba(128, 84, 246, 0.18)"
                          : "rgba(255, 255, 255, 0.04)",
                      },
                    }}
                  >
                    <Box
                      sx={{
                        flexShrink: 0,
                        mt: isActive ? 0.25 : 0,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <StepIcon stepId={step.id} active={isActive} />
                    </Box>

                    <Box sx={{ flex: 1 }}>
                      <Typography
                        variant="h5"
                        sx={{
                          fontFamily: "var(--font-heading)",
                          fontWeight: isActive ? 700 : 500,
                          fontSize: { xs: "1.12rem", sm: "1.22rem" },
                          letterSpacing: "-0.01em",
                          color: isActive
                            ? "#FFFFFF"
                            : "rgba(255, 255, 255, 0.42)",
                          transition: "color 0.25s ease",
                        }}
                      >
                        {step.title}
                      </Typography>

                      {isActive && (
                        <Typography
                          variant="body2"
                          sx={{
                            fontFamily: "var(--font-body)",
                            mt: 1,
                            color: "rgba(255, 255, 255, 0.78)",
                            fontSize: { xs: "0.9rem", sm: "0.94rem" },
                            lineHeight: 1.55,
                            maxWidth: 360,
                          }}
                        >
                          {step.description}
                        </Typography>
                      )}
                    </Box>
                  </ButtonBase>
                );
              })}
            </Box>

            <Box
              sx={{
                position: "relative",
                width: "100%",
                aspectRatio: "4 / 3",
                borderRadius: "18px",
                overflow: "hidden",
                bgcolor: "#1B0938",
                border: "1px solid rgba(128, 84, 246, 0.28)",
              }}
            >
              {STEPS.map((step, index) => {
                const isActive = index === activeIndex;
                return (
                  <Box
                    key={step.id}
                    component="img"
                    src={step.imageSrc}
                    alt={step.imageAlt}
                    sx={{
                      position: "absolute",
                      inset: 0,
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                      opacity: isActive ? 1 : 0,
                      transform: isActive
                        ? "scale(1) translateY(0px)"
                        : "scale(1.04) translateY(10px)",
                      transition:
                        "opacity 0.48s cubic-bezier(0.22, 1, 0.36, 1), transform 0.58s cubic-bezier(0.22, 1, 0.36, 1)",
                      pointerEvents: isActive ? "auto" : "none",
                      zIndex: isActive ? 2 : 1,
                    }}
                  />
                );
              })}
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
