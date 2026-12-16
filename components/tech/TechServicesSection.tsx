"use client";

import React, { useEffect, useRef, useState } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

interface TechService {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

interface TechServicesSectionProps {
  onSelectService: () => void;
}

const TECH_SERVICES: TechService[] = [
  {
    id: "product-development",
    title: "Product Development:",
    description:
      "We focus on building resilient web, SaaS, and mobile software from zero to scale—combining clean architecture with disciplined engineering execution.",
    image: "/images/tools/ai-builder.jpg",
    imageAlt: "Product development software architecture showcase",
  },
  {
    id: "consulting-advisory",
    title: "Consulting & Advisory:",
    description:
      "Senior expertise across cloud infrastructure, database scaling, and technical architecture to help ambitious engineering teams solve complex bottlenecks.",
    image: "/images/tools/ats-checker.jpg",
    imageAlt: "Technical consulting and system auditing showcase",
  },
  {
    id: "applied-ai",
    title: "Applied AI Systems:",
    description:
      "We design deterministic AI pipelines, structured document parsers, and semantic workflows backed by evaluation harnesses and predictable latency.",
    image: "/images/tools/tailor-jd.jpg",
    imageAlt: "Applied AI workflows and structured data systems showcase",
  },
  {
    id: "ui-architecture",
    title: "Design & UI Systems:",
    description:
      "Cohesive component libraries, strict accessibility standards, and smooth responsive interfaces engineered to keep product velocity high across teams.",
    image: "/images/tools/templates.jpg",
    imageAlt: "Modular UI design systems showcase",
  },
];

export default function TechServicesSection({
  onSelectService,
}: TechServicesSectionProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [hoverPos, setHoverPos] = useState<{ xPct: number; yPx: number }>({
    xPct: 50,
    yPx: 80,
  });
  const [servicesVisible, setServicesVisible] = useState(false);

  const servicesSectionRef = useRef<HTMLDivElement>(null);
  const listWrapRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setServicesVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.16 }
    );

    if (servicesSectionRef.current) {
      observer.observe(servicesSectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const updateRowHover = (index: number, clientX: number) => {
    const rowEl = rowRefs.current[index];
    const wrapEl = listWrapRef.current;
    if (!rowEl || !wrapEl) return;
    const rowRect = rowEl.getBoundingClientRect();
    const wrapRect = wrapEl.getBoundingClientRect();
    const rawXPct = ((clientX - wrapRect.left) / wrapRect.width) * 100;
    const centerY = rowRect.top - wrapRect.top + rowRect.height * 0.5;
    setHoveredIndex(index);
    setHoverPos({
      xPct: Math.min(Math.max(rawXPct, 36), 64),
      yPx: centerY,
    });
  };

  return (
    <Box
      id="tech-services"
      ref={servicesSectionRef}
      component="section"
      sx={{
        bgcolor: "var(--bg-main)",
        py: { xs: 9, sm: 11, md: 13 },
        overflow: "visible",
      }}
    >
      <Container maxWidth="lg" sx={{ px: { xs: 2.5, sm: 3 } }}>
        <Box
          sx={{
            position: "relative",
            maxWidth: 740,
            mx: "auto",
            textAlign: "center",
            mb: { xs: 6, md: 8 },
            opacity: servicesVisible ? 1 : 0,
            transform: servicesVisible ? "translateY(0)" : "translateY(22px)",
            transition:
              "opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1), transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          <Box
            aria-hidden="true"
            sx={{
              display: { xs: "none", sm: "block" },
              position: "absolute",
              top: 6,
              left: { sm: -24, md: -68 },
              pointerEvents: "none",
              animation: "servicesSparkleFloat 3.8s ease-in-out infinite",
              "@keyframes servicesSparkleFloat": {
                "0%, 100%": { transform: "translateY(0px) rotate(-6deg)" },
                "50%": { transform: "translateY(-6px) rotate(0deg)" },
              },
            }}
          >
            <svg width="64" height="56" viewBox="0 0 68 58" fill="none">
              <path
                d="M26 4L31.5 19.5L47 25L31.5 30.5L26 46L20.5 30.5L5 25L20.5 19.5L26 4Z"
                fill="#36D9E8"
                stroke="var(--tech-sparkle-stroke)"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
              <path
                d="M52 29L54.8 36.2L62 39L54.8 41.8L52 49L49.2 41.8L42 39L49.2 36.2L52 29Z"
                fill="#36D9E8"
                stroke="var(--tech-sparkle-stroke)"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
            </svg>
          </Box>

          <Typography
            variant="h2"
            sx={{
              fontFamily: "var(--font-heading)",
              fontWeight: 800,
              fontSize: { xs: "2.15rem", sm: "2.95rem", md: "3.55rem" },
              letterSpacing: "-0.03em",
              lineHeight: 1.08,
              color: "var(--text-primary)",
            }}
          >
            Services to increase
            <br />
            chances of success
          </Typography>
        </Box>

        <Box
          ref={listWrapRef}
          onMouseLeave={() => setHoveredIndex(null)}
          sx={{ position: "relative", display: "flex", flexDirection: "column" }}
        >
          {TECH_SERVICES.map((service, index) => {
            const isHovered = hoveredIndex === index;
            const isLast = index === TECH_SERVICES.length - 1;

            return (
              <Box
                key={service.id}
                ref={(el: HTMLDivElement | null) => {
                  rowRefs.current[index] = el;
                }}
                onMouseEnter={(e) => updateRowHover(index, e.clientX)}
                onMouseMove={(e) => updateRowHover(index, e.clientX)}
                onClick={onSelectService}
                sx={{
                  position: "relative",
                  zIndex: isHovered ? 4 : 1,
                  cursor: "pointer",
                  px: { xs: 2.5, sm: 4 },
                  py: { xs: 4, sm: 5.5 },
                  borderRadius: "6px",
                  overflow: "hidden",
                  opacity: servicesVisible ? 1 : 0,
                  transform: servicesVisible ? "translateY(0)" : "translateY(24px)",
                  transition: `opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1) ${index * 0.09}s, transform 0.6s cubic-bezier(0.22, 1, 0.36, 1) ${index * 0.09}s`,
                }}
              >
                <Box
                  aria-hidden="true"
                  sx={{
                    position: "absolute",
                    inset: 0,
                    bgcolor: "var(--row-hover-bg)",
                    borderRadius: "6px",
                    transformOrigin: "center bottom",
                    transform: isHovered ? "scaleY(1)" : "scaleY(0)",
                    opacity: isHovered ? 1 : 0,
                    transition:
                      "transform 0.38s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.25s ease",
                    zIndex: 0,
                  }}
                />

                {!isLast && (
                  <Box
                    aria-hidden="true"
                    sx={{
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                      height: "1px",
                      width: servicesVisible ? "100%" : "0%",
                      bgcolor: isHovered ? "transparent" : "var(--border-divider)",
                      transition: `width 0.85s cubic-bezier(0.22, 1, 0.36, 1) ${0.15 + index * 0.1}s, background-color 0.2s ease`,
                      zIndex: 1,
                    }}
                  />
                )}

                <Box
                  sx={{
                    position: "relative",
                    zIndex: 2,
                    display: "grid",
                    gridTemplateColumns: { xs: "1fr", md: "0.34fr 0.56fr 0.1fr" },
                    gap: { xs: 2, md: 4 },
                    alignItems: "center",
                  }}
                >
                  <Typography
                    component="h3"
                    sx={{
                      fontFamily: "var(--font-heading)",
                      fontWeight: 700,
                      fontSize: { xs: "1.2rem", sm: "1.35rem" },
                      color: isHovered ? "#FFFFFF" : "var(--text-primary)",
                      transform: isHovered ? "translateX(10px)" : "translateX(0px)",
                      transition:
                        "color 0.28s ease, transform 0.36s cubic-bezier(0.22, 1, 0.36, 1)",
                    }}
                  >
                    {service.title}
                  </Typography>

                  <Typography
                    sx={{
                      fontFamily: "var(--font-body)",
                      fontSize: { xs: "0.92rem", sm: "0.96rem" },
                      lineHeight: 1.6,
                      color: isHovered ? "rgba(255, 255, 255, 0.88)" : "var(--text-secondary)",
                      maxWidth: 480,
                      transition: "color 0.28s ease",
                    }}
                  >
                    {service.description}
                  </Typography>

                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: { xs: "flex-start", md: "flex-end" },
                      alignItems: "center",
                    }}
                  >
                    <ArrowForwardIcon
                      sx={{
                        fontSize: 28,
                        color: isHovered ? "#36D9E8" : "var(--text-primary)",
                        transform: isHovered
                          ? "translateX(8px) scale(1.08)"
                          : "translateX(0px) scale(1)",
                        transition:
                          "color 0.28s ease, transform 0.34s cubic-bezier(0.22, 1, 0.36, 1)",
                      }}
                    />
                  </Box>
                </Box>
              </Box>
            );
          })}

          <Box
            sx={{
              display: { xs: "none", md: "block" },
              position: "absolute",
              top: 0,
              left: `${hoverPos.xPct}%`,
              width: 224,
              aspectRatio: "1.08 / 1",
              borderRadius: "8px",
              overflow: "hidden",
              border: "4px solid var(--card-border-frame)",
              bgcolor: "var(--bg-card)",
              boxShadow: "0 22px 48px rgba(0, 0, 0, 0.28)",
              pointerEvents: "none",
              zIndex: 20,
              opacity: hoveredIndex !== null ? 1 : 0,
              transform:
                hoveredIndex !== null
                  ? `translate(-50%, ${Math.round(hoverPos.yPx - 108)}px) scale(1) rotate(${((hoverPos.xPct - 50) * 0.14).toFixed(2)}deg)`
                  : `translate(-50%, ${Math.round(hoverPos.yPx - 92)}px) scale(0.84) rotate(-3deg)`,
              transition:
                "opacity 0.3s cubic-bezier(0.22, 1, 0.36, 1), transform 0.44s cubic-bezier(0.22, 1, 0.36, 1), left 0.32s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            {TECH_SERVICES.map((service, idx) => {
              const active = hoveredIndex === idx;
              return (
                <Box
                  key={service.id}
                  component="img"
                  src={service.image}
                  alt={service.imageAlt}
                  sx={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                    opacity: active ? 1 : 0,
                    transform: active ? "scale(1)" : "scale(1.08)",
                    transition:
                      "opacity 0.35s cubic-bezier(0.22, 1, 0.36, 1), transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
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
