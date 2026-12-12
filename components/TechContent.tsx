"use client";

import React, { useEffect, useRef, useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import gsap from "gsap";
import Header from "./Header";
import Footer from "./Footer";
import AuthModal from "./AuthModal";
import ContactModal from "./ContactModal";
import EmployerWaitlistModal from "./EmployerWaitlistModal";

interface TechService {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

interface DeliveryStep {
  id: string;
  step: string;
  title: string;
  description: string;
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

const DELIVERY_STEPS: DeliveryStep[] = [
  {
    id: "research",
    step: "01",
    title: "Research and Strategy",
    description:
      "Audit system bottlenecks, align architecture choices, and define crisp product milestones before writing code.",
  },
  {
    id: "customization",
    step: "02",
    title: "Plan Customization",
    description:
      "Architect tailored APIs, responsive frontends, and automated AI workflows built in focused weekly sprints.",
  },
  {
    id: "testing",
    step: "03",
    title: "Finished & User Testing",
    description:
      "Verify performance, reliability, and user flows end-to-end before smooth cloud rollout and full IP handoff.",
  },
];

function WorkflowStepIcon({ id, active }: { id: string; active: boolean }) {
  const stroke = active ? "#8054F6" : "#32145F";
  if (id === "research") {
    return (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
        <path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
        <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
        <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
      </svg>
    );
  }
  if (id === "customization") {
    return (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 19l7-7 3 3-7 7-3-3z" />
        <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
        <path d="M2 2l7.586 7.586" />
        <circle cx="11" cy="11" r="2" />
      </svg>
    );
  }
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 4 23 10 17 10" />
      <polyline points="1 20 1 14 7 14" />
      <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
    </svg>
  );
}

const OUTCOME_METRICS = [
  { target: 99, suffix: ".9%", label: "Target Uptime SLAs" },
  { target: 14, suffix: "d", label: "First Shipped Increment" },
  { target: 40, suffix: "%", label: "Leaner Cloud Footprint" },
  { target: 100, suffix: "%", label: "Source & IP Ownership" },
];

function MetricCounter({ target, suffix, active }: { target: number; suffix: string; active: boolean }) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!active) return;
    let rafId = 0;
    const duration = 1100;
    const start = performance.now();

    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(target * eased));
      if (p < 1) rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [active, target]);

  return (
    <>
      {val}
      {suffix}
    </>
  );
}

export default function TechContent() {
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "register">("register");
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [waitlistModalOpen, setWaitlistModalOpen] = useState(false);

  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [hoverPos, setHoverPos] = useState<{ xPct: number; yPx: number }>({ xPct: 50, yPx: 80 });
  const [servicesVisible, setServicesVisible] = useState(false);
  const [deliveryVisible, setDeliveryVisible] = useState(false);
  const [hoveredStepIdx, setHoveredStepIdx] = useState<number | null>(null);
  const heroInnerRef = useRef<HTMLDivElement>(null);
  const servicesSectionRef = useRef<HTMLDivElement>(null);
  const deliverySectionRef = useRef<HTMLDivElement>(null);
  const listWrapRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const metricsRef = useRef<HTMLDivElement>(null);
  const [metricsVisible, setMetricsVisible] = useState(false);

  const handleOpenAuth = (mode: "login" | "register") => {
    setAuthMode(mode);
    setAuthModalOpen(true);
  };

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches && heroInnerRef.current) {
      gsap.fromTo(
        heroInnerRef.current.children,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.72, stagger: 0.1, ease: "power2.out" }
      );
    }

    const metricsObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setMetricsVisible(true);
          metricsObserver.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    const servicesObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setServicesVisible(true);
          servicesObserver.disconnect();
        }
      },
      { threshold: 0.16 }
    );

    const deliveryObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setDeliveryVisible(true);
          deliveryObserver.disconnect();
        }
      },
      { threshold: 0.18 }
    );

    if (metricsRef.current) {
      metricsObserver.observe(metricsRef.current);
    }
    if (servicesSectionRef.current) {
      servicesObserver.observe(servicesSectionRef.current);
    }
    if (deliverySectionRef.current) {
      deliveryObserver.observe(deliverySectionRef.current);
    }

    return () => {
      metricsObserver.disconnect();
      servicesObserver.disconnect();
      deliveryObserver.disconnect();
    };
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

  const scrollToServices = () => {
    const el = document.getElementById("tech-services");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <Header
        onOpenAuth={handleOpenAuth}
        onOpenContact={() => setContactModalOpen(true)}
        onOpenWaitlist={() => setWaitlistModalOpen(true)}
      />

      <main id="main-content">
        <Box
          component="section"
          sx={{
            bgcolor: "#F7F5FF",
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
                    color: "#32145F",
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
                      stroke="#32145F"
                      strokeWidth="2.4"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M54 27L56.8 34.2L64 37L56.8 39.8L54 47L51.2 39.8L44 37L51.2 34.2L54 27Z"
                      fill="#36D9E8"
                      stroke="#32145F"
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
                  color: "#5B4B7A",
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
                      stroke="#32145F"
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
                      stroke="#32145F"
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
                  onClick={() => setContactModalOpen(true)}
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
                      bgcolor: "#32145F",
                      boxShadow: "none",
                      transform: "translateY(-2px)",
                    },
                  }}
                >
                  Get In Touch
                </Button>

                <Button
                  variant="outlined"
                  onClick={scrollToServices}
                  sx={{
                    px: { xs: 3.2, sm: 4.2 },
                    py: 1.5,
                    borderRadius: "4px",
                    fontFamily: "var(--font-heading)",
                    fontSize: "0.9rem",
                    fontWeight: 700,
                    textTransform: "none",
                    bgcolor: "#FFFFFF",
                    color: "#32145F",
                    border: "1.5px solid #32145F",
                    transition: "all 0.22s ease",
                    "&:hover": {
                      bgcolor: "#36D9E8",
                      color: "#32145F",
                      borderColor: "#32145F",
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
          sx={{
            bgcolor: "#32145F",
            py: 2.25,
            overflow: "hidden",
            borderTop: "2px solid #32145F",
            borderBottom: "2px solid #32145F",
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

        <Box
          id="tech-services"
          ref={servicesSectionRef}
          component="section"
          sx={{
            bgcolor: "#FFFFFF",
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
                    stroke="#32145F"
                    strokeWidth="2.4"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M52 29L54.8 36.2L62 39L54.8 41.8L52 49L49.2 41.8L42 39L49.2 36.2L52 29Z"
                    fill="#36D9E8"
                    stroke="#32145F"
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
                  color: "#32145F",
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
                    onClick={() => setContactModalOpen(true)}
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
                        bgcolor: "#32145F",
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
                          bgcolor: isHovered ? "transparent" : "rgba(50, 20, 95, 0.24)",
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
                          color: isHovered ? "#FFFFFF" : "#32145F",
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
                          color: isHovered ? "rgba(255, 255, 255, 0.88)" : "#5B4B7A",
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
                            color: isHovered ? "#36D9E8" : "#32145F",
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
                  border: "4px solid #FFFFFF",
                  bgcolor: "#FFFFFF",
                  boxShadow: "0 22px 48px rgba(50, 20, 95, 0.28)",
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

        <Box
          ref={deliverySectionRef}
          component="section"
          sx={{
            bgcolor: "#F7F5FF",
            py: { xs: 9, sm: 11, md: 13 },
            position: "relative",
          }}
        >
          <Container maxWidth="lg" sx={{ px: { xs: 2.5, sm: 3 } }}>
            <Box
              sx={{
                textAlign: "center",
                maxWidth: 640,
                mx: "auto",
                mb: { xs: 6, md: 9 },
                opacity: deliveryVisible ? 1 : 0,
                transform: deliveryVisible ? "translateY(0)" : "translateY(18px)",
                transition:
                  "opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1), transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              <Box
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 1.25,
                  mb: 1.5,
                }}
              >
                <svg width="24" height="14" viewBox="0 0 24 14" fill="none" aria-hidden="true">
                  <circle cx="7" cy="7" r="6" fill="#32145F" />
                  <circle cx="15" cy="7" r="5.25" stroke="#8054F6" strokeWidth="1.5" />
                </svg>
                <Typography
                  sx={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    color: "#5B4B7A",
                  }}
                >
                  WORKFLOW
                </Typography>
              </Box>

              <Typography
                variant="h2"
                sx={{
                  fontFamily: "var(--font-heading)",
                  fontWeight: 700,
                  fontSize: { xs: "2.25rem", sm: "2.95rem", md: "3.45rem" },
                  letterSpacing: "-0.03em",
                  lineHeight: 1.1,
                  color: "#32145F",
                }}
              >
                How We Deliver
              </Typography>
            </Box>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
                gap: { xs: 5, md: 5 },
              }}
            >
              {DELIVERY_STEPS.map((item, idx) => {
                const isHovered = hoveredStepIdx === idx;
                return (
                  <Box
                    key={item.id}
                    onMouseEnter={() => setHoveredStepIdx(idx)}
                    onMouseLeave={() => setHoveredStepIdx(null)}
                    sx={{
                      opacity: deliveryVisible ? 1 : 0,
                      transform: deliveryVisible ? "translateY(0)" : "translateY(22px)",
                      transition: `opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1) ${idx * 0.14}s, transform 0.6s cubic-bezier(0.22, 1, 0.36, 1) ${idx * 0.14}s`,
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1.25,
                        mb: 3.5,
                      }}
                    >
                      <Box
                        sx={{
                          width: 72,
                          height: 72,
                          borderRadius: "50%",
                          bgcolor: isHovered ? "#FFFFFF" : "#FFFFFF",
                          border: isHovered
                            ? "1.5px solid #8054F6"
                            : "1.5px solid rgba(50, 20, 95, 0.55)",
                          boxShadow: isHovered
                            ? "0 10px 26px rgba(128, 84, 246, 0.18)"
                            : "none",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                          transform: isHovered ? "scale(1.06)" : "scale(1)",
                          transition:
                            "transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.25s ease, box-shadow 0.25s ease",
                        }}
                      >
                        <WorkflowStepIcon id={item.id} active={isHovered} />
                      </Box>

                      <Box
                        sx={{
                          flex: 1,
                          position: "relative",
                          height: 16,
                          display: "flex",
                          alignItems: "center",
                        }}
                      >
                        <Box
                          sx={{
                            height: "1.5px",
                            width: deliveryVisible ? "100%" : "0%",
                            bgcolor: isHovered ? "#8054F6" : "rgba(50, 20, 95, 0.65)",
                            transition: `width 0.75s cubic-bezier(0.22, 1, 0.36, 1) ${0.22 + idx * 0.16}s, background-color 0.25s ease`,
                          }}
                        />
                        <Box
                          sx={{
                            ml: -1,
                            display: "flex",
                            alignItems: "center",
                            opacity: deliveryVisible ? 1 : 0,
                            transform: isHovered ? "translateX(3px)" : "translateX(0px)",
                            transition: `opacity 0.3s ease ${0.7 + idx * 0.16}s, transform 0.25s ease`,
                          }}
                        >
                          <svg width="10" height="14" viewBox="0 0 10 14" fill="none" aria-hidden="true">
                            <path
                              d="M2 2L8 7L2 12"
                              stroke={isHovered ? "#8054F6" : "#32145F"}
                              strokeWidth="1.75"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </Box>
                      </Box>

                      <Typography
                        sx={{
                          fontFamily: "var(--font-heading)",
                          fontSize: { xs: "1.85rem", md: "2.25rem" },
                          fontWeight: 700,
                          lineHeight: 1,
                          letterSpacing: "-0.02em",
                          color: isHovered ? "#36D9E8" : "rgba(50, 20, 95, 0.16)",
                          transition: "color 0.25s ease",
                          flexShrink: 0,
                        }}
                      >
                        {item.step}
                      </Typography>
                    </Box>

                    <Typography
                      component="h3"
                      sx={{
                        fontFamily: "var(--font-heading)",
                        fontWeight: 700,
                        fontSize: { xs: "1.3rem", md: "1.5rem" },
                        letterSpacing: "-0.02em",
                        color: isHovered ? "#8054F6" : "#32145F",
                        mb: 1.5,
                        transition: "color 0.25s ease",
                      }}
                    >
                      {item.title}
                    </Typography>

                    <Typography
                      sx={{
                        fontFamily: "var(--font-body)",
                        fontSize: "0.92rem",
                        lineHeight: 1.65,
                        color: "#5B4B7A",
                        maxWidth: 320,
                      }}
                    >
                      {item.description}
                    </Typography>
                  </Box>
                );
              })}
            </Box>
          </Container>
        </Box>

        <Box
          ref={metricsRef}
          component="section"
          sx={{
            bgcolor: "#32145F",
            color: "#FFFFFF",
            py: { xs: 7, sm: 9 },
          }}
        >
          <Container maxWidth="lg" sx={{ px: { xs: 2.5, sm: 3 } }}>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "repeat(2, 1fr)", md: "repeat(4, 1fr)" },
                gap: 4,
                textAlign: "center",
              }}
            >
              {OUTCOME_METRICS.map((m) => (
                <Box key={m.label}>
                  <Typography
                    sx={{
                      fontFamily: "var(--font-heading)",
                      fontWeight: 800,
                      fontSize: { xs: "2.25rem", sm: "2.85rem", md: "3.25rem" },
                      letterSpacing: "-0.03em",
                      lineHeight: 1,
                      color: "#36D9E8",
                      mb: 1,
                    }}
                  >
                    <MetricCounter target={m.target} suffix={m.suffix} active={metricsVisible} />
                  </Typography>
                  <Typography
                    sx={{
                      fontFamily: "var(--font-body)",
                      fontSize: "0.88rem",
                      fontWeight: 600,
                      color: "rgba(255, 255, 255, 0.82)",
                    }}
                  >
                    {m.label}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Container>
        </Box>

        <Box
          component="section"
          sx={{
            bgcolor: "#FFFFFF",
            py: { xs: 8, sm: 10 },
          }}
        >
          <Container maxWidth="md" sx={{ px: { xs: 2.5, sm: 3 } }}>
            <Box
              sx={{
                position: "relative",
                p: { xs: 4, sm: 6 },
                borderRadius: "8px",
                bgcolor: "#F7F5FF",
                border: "2px solid #32145F",
                textAlign: "center",
              }}
            >
              <Typography
                variant="h2"
                sx={{
                  fontFamily: "var(--font-heading)",
                  fontWeight: 800,
                  fontSize: { xs: "1.85rem", sm: "2.45rem" },
                  letterSpacing: "-0.03em",
                  lineHeight: 1.15,
                  color: "#32145F",
                  mb: 2,
                }}
              >
                Ready to build your next technical milestone?
              </Typography>

              <Typography
                sx={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.98rem",
                  lineHeight: 1.6,
                  color: "#5B4B7A",
                  maxWidth: 520,
                  mx: "auto",
                  mb: 3.5,
                }}
              >
                Tell us what you are shipping—from new SaaS architectures to AI workflow automation—and
                get a concrete engineering plan.
              </Typography>

              <Box sx={{ display: "flex", justifyContent: "center", gap: 2, flexWrap: "wrap" }}>
                <Button
                  variant="contained"
                  onClick={() => setContactModalOpen(true)}
                  sx={{
                    px: 3.8,
                    py: 1.4,
                    borderRadius: "4px",
                    fontFamily: "var(--font-heading)",
                    fontSize: "0.9rem",
                    fontWeight: 700,
                    textTransform: "none",
                    bgcolor: "#8054F6",
                    color: "#FFFFFF",
                    boxShadow: "none",
                    "&:hover": { bgcolor: "#32145F", boxShadow: "none" },
                  }}
                >
                  Get In Touch
                </Button>

                <Button
                  variant="outlined"
                  onClick={() => handleOpenAuth("register")}
                  sx={{
                    px: 3.4,
                    py: 1.35,
                    borderRadius: "4px",
                    fontFamily: "var(--font-heading)",
                    fontSize: "0.9rem",
                    fontWeight: 700,
                    textTransform: "none",
                    bgcolor: "#FFFFFF",
                    color: "#32145F",
                    border: "1.5px solid #32145F",
                    "&:hover": { bgcolor: "#36D9E8", borderColor: "#32145F" },
                  }}
                >
                  Explore Platform
                </Button>
              </Box>
            </Box>
          </Container>
        </Box>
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
