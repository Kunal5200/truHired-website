"use client";

import React, { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import ButtonBase from "@mui/material/ButtonBase";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

interface ToolsSectionProps {
  onOpenAuth: (mode: "login" | "register") => void;
}

export interface ToolDefinition {
  id: string;
  shortName: string;
  headline: string;
  subtitle: string;
  ctaText: string;
  imageSrc: string;
  imageAlt: string;
}

export const TOOLS_DATA: ToolDefinition[] = [
  {
    id: "ats-checker",
    shortName: "ATS Checker",
    headline: "Algorithmic Readability",
    subtitle:
      "See your resume through the scanner's eyes and catch hidden parsing traps before recruiters do.",
    ctaText: "Scan Your Resume Free",
    imageSrc: "/images/tools/ats-checker.jpg",
    imageAlt: "ATS Checker 3D editorial showcase",
  },
  {
    id: "ai-builder",
    shortName: "AI Builder",
    headline: "Quantified Impact",
    subtitle:
      "Turn passive task lists into metric-driven executive achievements that command hiring attention.",
    ctaText: "Build Your Resume Free",
    imageSrc: "/images/tools/ai-builder.jpg",
    imageAlt: "AI Builder 3D editorial showcase",
  },
  {
    id: "templates",
    shortName: "Templates",
    headline: "Zero Parse Dropouts",
    subtitle:
      "Recruiter-tested single-column layouts engineered for Workday, Greenhouse, and Lever.",
    ctaText: "Explore All Templates",
    imageSrc: "/images/tools/templates.jpg",
    imageAlt: "Resume Templates 3D editorial showcase",
  },
  {
    id: "tailor-jd",
    shortName: "Tailor with JD",
    headline: "Precision Role Alignment",
    subtitle:
      "Spot missing skill keywords and align your bullets directly with hiring manager rubrics.",
    ctaText: "Tailor with JD",
    imageSrc: "/images/tools/tailor-jd.jpg",
    imageAlt: "Tailor with JD 3D editorial showcase",
  },
  {
    id: "resume-roast",
    shortName: "Resume Roast",
    headline: "Shifting Perspectives",
    subtitle:
      "Get candid, practical feedback that cuts out vague fluff and turns every bullet into clear proof.",
    ctaText: "Try Resume Roast",
    imageSrc: "/images/tools/resume-roast.jpg",
    imageAlt: "Resume Roast 3D editorial showcase",
  },
];

export default function ToolsSection({ onOpenAuth }: ToolsSectionProps) {
  const [selectedToolId, setSelectedToolId] = useState<string>(TOOLS_DATA[0].id);

  useEffect(() => {
    const timer = setInterval(() => {
      setSelectedToolId((prevId) => {
        const currentIndex = TOOLS_DATA.findIndex((t) => t.id === prevId);
        const nextIndex = (currentIndex + 1) % TOOLS_DATA.length;
        return TOOLS_DATA[nextIndex].id;
      });
    }, 4000);

    return () => clearInterval(timer);
  }, [selectedToolId]);

  const currentTool =
    TOOLS_DATA.find((t) => t.id === selectedToolId) || TOOLS_DATA[0];

  return (
    <Box
      component="section"
      id="tools"
      sx={{
        py: { xs: 8, sm: 10, md: 12 },
        bgcolor: "#32145F",
        color: "#FFFFFF",
        position: "relative",
        boxSizing: "border-box",
      }}
    >
      <Container maxWidth="lg" sx={{ px: { xs: 2.5, sm: 3 } }}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1fr 1.08fr" },
            gap: { xs: 5, md: 7 },
            alignItems: "stretch",
            minHeight: { md: 540 },
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              py: { md: 1 },
            }}
          >
            <Box>
              <Typography
                variant="h2"
                sx={{
                  fontFamily:
                    "var(--font-stack-sans), var(--font-nunito), system-ui, sans-serif",
                  fontWeight: 800,
                  fontSize: { xs: "2.35rem", sm: "3rem", md: "3.5rem" },
                  letterSpacing: "-0.03em",
                  color: "#FFFFFF",
                  lineHeight: 1.06,
                  mb: { xs: 3, sm: 4 },
                }}
              >
                Explore Layers of
                <br />
                Smarter Resume
                <br />
                Engineering
              </Typography>

              <Box
                sx={{
                  display: "inline-flex",
                  flexWrap: "nowrap",
                  alignItems: "center",
                  p: 0.5,
                  borderRadius: 2,
                  border: "1px solid rgba(255, 255, 255, 0.16)",
                  bgcolor: "rgba(255, 255, 255, 0.04)",
                  gap: 0.25,
                  maxWidth: "100%",
                  overflowX: "auto",
                  scrollbarWidth: "none",
                  "&::-webkit-scrollbar": { display: "none" },
                }}
              >
                {TOOLS_DATA.map((tool) => {
                  const isSelected = tool.id === selectedToolId;
                  return (
                    <ButtonBase
                      key={tool.id}
                      onClick={() => setSelectedToolId(tool.id)}
                      sx={{
                        px: { xs: 1.05, sm: 1.35, md: 1.45 },
                        py: 0.85,
                        borderRadius: 1.4,
                        fontSize: { xs: "0.72rem", sm: "0.78rem" },
                        whiteSpace: "nowrap",
                        flexShrink: 0,
                        fontWeight: isSelected ? 700 : 500,
                        color: isSelected
                          ? "#FFFFFF"
                          : "rgba(255, 255, 255, 0.72)",
                        bgcolor: isSelected
                          ? "rgba(128, 84, 246, 0.28)"
                          : "transparent",
                        border: isSelected
                          ? "1px solid #36D9E8"
                          : "1px solid transparent",
                        transition: "all 0.25s ease",
                        "&:hover": {
                          color: "#FFFFFF",
                          bgcolor: isSelected
                            ? "rgba(128, 84, 246, 0.36)"
                            : "rgba(255, 255, 255, 0.08)",
                        },
                      }}
                    >
                      {tool.shortName}
                    </ButtonBase>
                  );
                })}
              </Box>
            </Box>

            <Box sx={{ mt: { xs: 5, md: 8 } }}>
              <Box
                key={currentTool.id}
                sx={{
                  animation: "toolTextReveal 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
                  "@keyframes toolTextReveal": {
                    "0%": { opacity: 0, transform: "translateY(8px)" },
                    "100%": { opacity: 1, transform: "translateY(0)" },
                  },
                }}
              >
                <Typography
                  variant="h5"
                  sx={{
                    fontWeight: 700,
                    color: "#FFFFFF",
                    fontSize: { xs: "1.3rem", sm: "1.5rem" },
                    letterSpacing: "-0.015em",
                    mb: 1.2,
                  }}
                >
                  {currentTool.headline}
                </Typography>

                <Typography
                  variant="body1"
                  sx={{
                    color: "rgba(255, 255, 255, 0.78)",
                    fontSize: { xs: "0.94rem", sm: "1rem" },
                    lineHeight: 1.55,
                    maxWidth: 410,
                    mb: 3.2,
                  }}
                >
                  {currentTool.subtitle}
                </Typography>
              </Box>

              <Button
                onClick={() => onOpenAuth("register")}
                endIcon={<ArrowForwardIcon sx={{ fontSize: "16px !important" }} />}
                sx={{
                  bgcolor: "#FFFFFF",
                  color: "#32145F",
                  borderRadius: 1.6,
                  px: 3.2,
                  py: 1.25,
                  fontSize: "0.9rem",
                  fontWeight: 700,
                  textTransform: "none",
                  transition: "all 0.25s ease",
                  "&:hover": {
                    bgcolor: "#36D9E8",
                    color: "#32145F",
                    transform: "translateY(-2px)",
                  },
                }}
              >
                {currentTool.ctaText}
              </Button>
            </Box>
          </Box>

          <Box
            sx={{
              position: "relative",
              borderRadius: { xs: 3, md: 3.5 },
              overflow: "hidden",
              minHeight: { xs: 340, sm: 440, md: 540 },
              bgcolor: "#8054F6",
            }}
          >
            {TOOLS_DATA.map((tool) => {
              const isActive = tool.id === selectedToolId;
              return (
                <Box
                  key={tool.id}
                  component="img"
                  src={tool.imageSrc}
                  alt={tool.imageAlt}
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
                      : "scale(1.06) translateY(10px)",
                    transition:
                      "opacity 0.55s cubic-bezier(0.22, 1, 0.36, 1), transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)",
                    pointerEvents: isActive ? "auto" : "none",
                    zIndex: isActive ? 2 : 1,
                  }}
                />
              );
            })}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
