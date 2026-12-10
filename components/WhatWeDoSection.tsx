"use client";

import { useEffect, useRef, useState } from "react";
import { Box, Container, Typography } from "@mui/material";

interface WhatWeDoProps {
  onOpenWaitlist?: () => void;
  onOpenAuth?: (mode: "login" | "register") => void;
}

interface ServiceItem {
  number: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  background: string;
  titleColor: string;
  descriptionColor: string;
  badgeBg: string;
  badgeBorder: string;
  badgeText: string;
  cardBorder: string;
}

const SERVICES: ServiceItem[] = [
  {
    number: "01",
    title: "ATS-Friendly Structure",
    description:
      "Hiring software reads clean hierarchy before any recruiter sees your name. We format headings, single-column flows, and section metadata so your background parses accurately across Workday, Greenhouse, and Lever without getting scrambled.",
    image: "/images/services/service-01-purple.jpg",
    imageAlt: "Deep purple 3D sculptural monolith representing structured ATS precision",
    background: "#32145F",
    titleColor: "#FFFFFF",
    descriptionColor: "rgba(255, 255, 255, 0.78)",
    badgeBg: "rgba(255, 255, 255, 0.04)",
    badgeBorder: "rgba(255, 255, 255, 0.16)",
    badgeText: "#FFFFFF",
    cardBorder: "1px solid rgba(255, 255, 255, 0.08)",
  },
  {
    number: "02",
    title: "Role & JD Alignment",
    description:
      "Every job description prioritizes different competencies and outcomes. Paste any target posting to surface missing domain signals, sharpen role terminology, and align your experience with what hiring managers actually screen for.",
    image: "/images/services/service-02-violet.jpg",
    imageAlt: "Electric violet 3D geometric sculpture representing targeted role alignment",
    background: "#8054F6",
    titleColor: "#FFFFFF",
    descriptionColor: "rgba(255, 255, 255, 0.88)",
    badgeBg: "rgba(50, 20, 95, 0.22)",
    badgeBorder: "rgba(255, 255, 255, 0.28)",
    badgeText: "#FFFFFF",
    cardBorder: "1px solid rgba(255, 255, 255, 0.16)",
  },
  {
    number: "03",
    title: "Quantified Impact",
    description:
      "Recruiters spend seconds scanning bullet points for measurable proof instead of generic duties. Turn vague responsibilities into sharp, outcome-driven statements grounded in metrics, scope, and verifiable execution.",
    image: "/images/services/service-03-cyan.jpg",
    imageAlt: "Bright cyan 3D minimalist block sculpture representing measurable impact",
    background: "#36D9E8",
    titleColor: "#32145F",
    descriptionColor: "rgba(50, 20, 95, 0.84)",
    badgeBg: "rgba(50, 20, 95, 0.08)",
    badgeBorder: "rgba(50, 20, 95, 0.2)",
    badgeText: "#32145F",
    cardBorder: "1px solid rgba(50, 20, 95, 0.12)",
  },
  {
    number: "04",
    title: "Honest Career Clarity",
    description:
      "No buzzword stuffing, invented metrics, or synthetic templates that collapse in technical interviews. Present your real career progression in crisp executive prose so recruiters understand your exact fit at first glance.",
    image: "/images/services/service-04-white.jpg",
    imageAlt: "Pure white architectural 3D sculpture representing calm career clarity",
    background: "#FFFFFF",
    titleColor: "#32145F",
    descriptionColor: "#5B4B7A",
    badgeBg: "rgba(128, 84, 246, 0.08)",
    badgeBorder: "rgba(50, 20, 95, 0.16)",
    badgeText: "#32145F",
    cardBorder: "1px solid rgba(50, 20, 95, 0.14)",
  },
];

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

export default function WhatWeDoSection(_props: WhatWeDoProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [scaledProgress, setScaledProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      if (scrollable <= 0) {
        setScaledProgress(0);
        return;
      }
      const raw = clamp(-rect.top / scrollable, 0, 1);
      setScaledProgress(raw * (SERVICES.length - 1));
    };

    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const activeIndex = clamp(
    Math.round(scaledProgress),
    0,
    SERVICES.length - 1
  );

  return (
    <Box
      id="what-we-do"
      component="section"
      sx={{
        position: "relative",
        bgcolor: "#F7F5FF",
      }}
    >
      <Box
        ref={trackRef}
        sx={{
          display: { xs: "none", md: "block" },
          position: "relative",
          height: "340vh",
        }}
      >
        <Box
          sx={{
            position: "sticky",
            top: 0,
            height: "100vh",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            overflow: "hidden",
            pt: { md: 9.5, lg: 10.5 },
            pb: { md: 3, lg: 4 },
          }}
        >
          <Container maxWidth="lg" sx={{ position: "relative" }}>
            <Box sx={{ textAlign: "center", mb: { md: 5.5, lg: 6.5 } }}>
              <Typography
                variant="h2"
                sx={{
                  fontFamily: "var(--font-heading)",
                  fontWeight: 800,
                  fontSize: { md: "2.4rem", lg: "2.8rem" },
                  letterSpacing: "-0.03em",
                  lineHeight: 1.12,
                  color: "#32145F",
                }}
              >
                Built for structure, fit, and proof.
              </Typography>
            </Box>

            <Box
              sx={{
                position: "relative",
                width: "100%",
                height: { md: 435, lg: 470 },
              }}
            >
              {SERVICES.map((service, index) => {
                const delta = scaledProgress - index;
                const enterRaw = index === 0 ? 1 : clamp(1 + delta, 0, 1);
                const enterEased = easeOutCubic(enterRaw);
                const exitRaw = clamp(delta, 0, 1);

                const cardTranslatePct =
                  index === 0 ? 0 : (1 - enterEased) * 108;
                const cardRecedeY = exitRaw * -10;
                const cardScale = 1 - exitRaw * 0.055;
                const cardOpacity =
                  enterRaw <= 0.001 ? 0 : 1 - exitRaw * 0.22;

                const textParallaxY =
                  index === 0
                    ? exitRaw * -26
                    : (1 - enterEased) * 46 + exitRaw * -26;
                const mediaParallaxY =
                  index === 0
                    ? exitRaw * -48
                    : (1 - enterEased) * 92 + exitRaw * -48;
                const mediaScale =
                  index === 0
                    ? 1 - exitRaw * 0.04
                    : 0.92 + enterEased * 0.08 - exitRaw * 0.04;

                return (
                  <Box
                    key={service.number}
                    sx={{
                      position: "absolute",
                      inset: 0,
                      zIndex: index + 1,
                      borderRadius: "24px",
                      bgcolor: service.background,
                      border: service.cardBorder,
                      boxShadow: "0 24px 64px rgba(50, 20, 95, 0.14)",
                      overflow: "hidden",
                      px: { md: 5.5, lg: 7 },
                      py: { md: 5, lg: 6 },
                      display: "grid",
                      gridTemplateColumns: "1.08fr 0.92fr",
                      alignItems: "center",
                      gap: { md: 5, lg: 7 },
                      transform: `translate3d(0, calc(${cardTranslatePct}% + ${cardRecedeY}px), 0) scale(${cardScale})`,
                      transformOrigin: "center top",
                      opacity: cardOpacity,
                      willChange: "transform, opacity",
                      pointerEvents:
                        index === activeIndex ? "auto" : "none",
                    }}
                  >
                    <Box
                      sx={{
                        height: "100%",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "flex-start",
                        py: 1,
                        transform: `translate3d(0, ${textParallaxY}px, 0)`,
                        willChange: "transform",
                      }}
                    >
                      <Box
                        sx={{
                          width: 56,
                          height: 56,
                          borderRadius: "10px",
                          bgcolor: service.badgeBg,
                          border: `1px solid ${service.badgeBorder}`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          mb: { md: 4.5, lg: 5.5 },
                        }}
                      >
                        <Typography
                          sx={{
                            fontFamily: "var(--font-heading)",
                            fontSize: "0.95rem",
                            fontWeight: 600,
                            letterSpacing: "0.02em",
                            color: service.badgeText,
                          }}
                        >
                          {service.number}
                        </Typography>
                      </Box>

                      <Box>
                        <Typography
                          component="h3"
                          sx={{
                            fontFamily: "var(--font-heading)",
                            fontSize: { md: "2.3rem", lg: "2.85rem" },
                            fontWeight: 700,
                            lineHeight: 1.08,
                            letterSpacing: "-0.03em",
                            color: service.titleColor,
                            mb: 2.5,
                          }}
                        >
                          {service.title}
                        </Typography>

                        <Typography
                          sx={{
                            fontFamily: "var(--font-body)",
                            fontSize: { md: "0.98rem", lg: "1.04rem" },
                            lineHeight: 1.66,
                            color: service.descriptionColor,
                            maxWidth: 480,
                          }}
                        >
                          {service.description}
                        </Typography>
                      </Box>
                    </Box>

                    <Box
                      sx={{
                        width: "100%",
                        maxWidth: { md: 345, lg: 385 },
                        aspectRatio: "1 / 1",
                        justifySelf: "end",
                        borderRadius: "18px",
                        overflow: "hidden",
                        transform: `translate3d(0, ${mediaParallaxY}px, 0) scale(${mediaScale})`,
                        willChange: "transform",
                      }}
                    >
                      <Box
                        component="img"
                        src={service.image}
                        alt={service.imageAlt}
                        sx={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          display: "block",
                        }}
                      />
                    </Box>
                  </Box>
                );
              })}
            </Box>
          </Container>
        </Box>
      </Box>

      <Container
        maxWidth="lg"
        sx={{
          display: { xs: "flex", md: "none" },
          flexDirection: "column",
          gap: 3,
          py: 6,
        }}
      >
        <Box sx={{ textAlign: "center", mb: 3 }}>
          <Typography
            variant="h2"
            sx={{
              fontFamily: "var(--font-heading)",
              fontWeight: 800,
              fontSize: { xs: "1.95rem", sm: "2.35rem" },
              letterSpacing: "-0.03em",
              lineHeight: 1.15,
              color: "#32145F",
            }}
          >
            Built for structure, fit, and proof.
          </Typography>
        </Box>

        {SERVICES.map((service) => (
          <Box
            key={service.number}
            sx={{
              borderRadius: "20px",
              bgcolor: service.background,
              border: service.cardBorder,
              boxShadow: "0 16px 40px rgba(50, 20, 95, 0.1)",
              p: 3,
              display: "flex",
              flexDirection: "column",
              gap: 3,
            }}
          >
            <Box
              sx={{
                width: 48,
                height: 48,
                borderRadius: "10px",
                bgcolor: service.badgeBg,
                border: `1px solid ${service.badgeBorder}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Typography
                sx={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "0.9rem",
                  fontWeight: 600,
                  color: service.badgeText,
                }}
              >
                {service.number}
              </Typography>
            </Box>

            <Box>
              <Typography
                component="h3"
                sx={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "1.75rem",
                  fontWeight: 700,
                  lineHeight: 1.12,
                  letterSpacing: "-0.025em",
                  color: service.titleColor,
                  mb: 1.5,
                }}
              >
                {service.title}
              </Typography>

              <Typography
                sx={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.95rem",
                  lineHeight: 1.62,
                  color: service.descriptionColor,
                }}
              >
                {service.description}
              </Typography>
            </Box>

            <Box
              sx={{
                width: "100%",
                aspectRatio: "1 / 1",
                borderRadius: "14px",
                overflow: "hidden",
              }}
            >
              <Box
                component="img"
                src={service.image}
                alt={service.imageAlt}
                sx={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                }}
              />
            </Box>
          </Box>
        ))}
      </Container>
    </Box>
  );
}
