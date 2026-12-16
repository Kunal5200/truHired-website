"use client";

import React, { useEffect, useRef, useState } from "react";
import Box from "@mui/material/Box";
import ButtonBase from "@mui/material/ButtonBase";
import Container from "@mui/material/Container";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CloseIcon from "@mui/icons-material/Close";
import Header from "./Header";
import Footer from "./Footer";
import AuthModal from "./AuthModal";
import ContactModal from "./ContactModal";
import EmployerWaitlistModal from "./EmployerWaitlistModal";

interface RingCard {
  id: string;
  kind: "image" | "brand";
  image?: string;
  title?: string;
  bg?: string;
  color?: string;
}

interface ValueRow {
  id: string;
  line1: string;
  line2: string;
  description: string;
}

interface CultureSlide {
  id: string;
  title: string;
  description: string;
  image: string;
}

interface RoleOpening {
  id: string;
  title: string;
  tags: string[];
  summary: string;
  overview: string;
  responsibilities: string[];
  requirements: string[];
}

interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  initials: string;
  quote: string;
  accent: string;
}

const HERO_WORDS = ["Clarity.", "Execution.", "Humanity."];

const RING_CARDS: RingCard[] = [
  { id: "r1", kind: "image", image: "/images/tools/ats-checker.jpg" },
  {
    id: "r2",
    kind: "brand",
    title: "Your career story, engineered.",
    bg: "#8054F6",
    color: "#FFFFFF",
  },
  { id: "r3", kind: "image", image: "/images/services/service-01-purple.jpg" },
  { id: "r4", kind: "image", image: "/images/tools/tailor-jd.jpg" },
  {
    id: "r5",
    kind: "brand",
    title: "Real proof over buzzwords.",
    bg: "#36D9E8",
    color: "#32145F",
  },
  { id: "r6", kind: "image", image: "/images/services/service-02-violet.jpg" },
  { id: "r7", kind: "image", image: "/images/tools/ai-builder.jpg" },
  {
    id: "r8",
    kind: "brand",
    title: "Built for real hiring.",
    bg: "#32145F",
    color: "#FFFFFF",
  },
  { id: "r9", kind: "image", image: "/images/tools/templates.jpg" },
];

const WELCOME_COLLAGE = [
  {
    image: "/images/tools/ats-checker.jpg",
    top: "14%",
    left: "8%",
    width: { xs: 155, sm: 210, md: 250 },
    speed: -120,
  },
  {
    image: "/images/services/service-02-violet.jpg",
    top: "26%",
    left: "56%",
    width: { xs: 145, sm: 195, md: 220 },
    speed: -180,
  },
  {
    image: "/images/tools/templates.jpg",
    top: "42%",
    left: "18%",
    width: { xs: 150, sm: 200, md: 230 },
    speed: -145,
  },
  {
    image: "/images/tools/tailor-jd.jpg",
    top: "58%",
    left: "68%",
    width: { xs: 165, sm: 225, md: 265 },
    speed: -210,
  },
  {
    image: "/images/services/service-03-cyan.jpg",
    top: "70%",
    left: "32%",
    width: { xs: 150, sm: 205, md: 235 },
    speed: -165,
  },
];

const VALUES_ROWS: ValueRow[] = [
  {
    id: "transparency",
    line1: "A commitment",
    line2: "to transparency",
    description:
      "We believe jobseekers deserve to see exactly how automated systems parse their work. Every check inside Truhired surfaces concrete structural diagnostics instead of vague black-box scores.",
  },
  {
    id: "craft",
    line1: "Precision &",
    line2: "human craft",
    description:
      "Hiring conversations are won on substance. We obsess over single-column hierarchy, outcome-first phrasing, and honest clarity—helping candidates spend less time formatting and more time building.",
  },
  {
    id: "improvement",
    line1: "Continuous skill",
    line2: "advancement",
    description:
      "We value ownership and measurable progress. Every application, role iteration, and honest critique is an opportunity to tighten your narrative and communicate stronger proof.",
  },
];

const CULTURE_SLIDES: CultureSlide[] = [
  {
    id: "parsers",
    title: "Built around real enterprise parsers",
    description:
      "We studied Workday, Greenhouse, Lever, and Taleo extraction behavior so Truhired users never get silently dropped by nested columns or unreadable headers.",
    image: "/images/services/service-01-purple.jpg",
  },
  {
    id: "honesty",
    title: "Honest framing that holds up live",
    description:
      "Rather than inflating job titles or generating synthetic buzzwords, our workflows sharpen verified metrics and real project ownership.",
    image: "/images/tools/ai-builder.jpg",
  },
  {
    id: "tailoring",
    title: "Tailoring without starting over",
    description:
      "Compare your baseline history against target job descriptions in seconds—surfacing genuine missing terminology without breaking document flow.",
    image: "/images/tools/tailor-jd.jpg",
  },
  {
    id: "roast",
    title: "Direct critique from recruiter lenses",
    description:
      "Resume Roast flags passive verbs, diluted summaries, and unquantified bullets before hiring panels ever scan line one.",
    image: "/images/tools/resume-roast.jpg",
  },
  {
    id: "privacy",
    title: "Strict ownership from upload to share",
    description:
      "Publish a custom link or export cleanly in multiple formats while retaining full deletion control—zero third-party data broker sharing.",
    image: "/images/services/service-03-cyan.jpg",
  },
];

const OPEN_ROLES: RoleOpening[] = [
  {
    id: "fullstack",
    title: "FullStack Product Engineer (Next.js + Go)",
    tags: ["HYBRID MODE", "CORE PLATFORM"],
    summary:
      "Own our interactive document builder, custom link publishing pipeline, and real-time ATS scoring interface from API design to smooth frontend motion.",
    overview:
      "We are building tools used every day by engineers, operators, and leaders navigating career transitions. As a FullStack Product Engineer, you will work directly on core builder workflows and parser feedback experiences.",
    responsibilities: [
      "Architect low-latency React/Next.js editors and deterministic export engines.",
      "Design clean Go backend APIs powering role-alignment scoring and link sharing.",
      "Collaborate directly with design on tactile, accessible UI transitions.",
    ],
    requirements: [
      "3+ years building production React/TypeScript web applications.",
      "Strong API design instincts in Go, Node, or Python with PostgreSQL.",
      "High bar for typography, latency, and maintainable modular code.",
    ],
  },
  {
    id: "parser-systems",
    title: "NLP & Document Systems Engineer",
    tags: ["REMOTE FLEXIBLE", "EXTRACTION ENGINE"],
    summary:
      "Improve our PDF/DOCX structural ingestion pipelines and semantic job-description alignment engine without falling back to shallow keyword matching.",
    overview:
      "Our parser team ensures candidate resumes read cleanly across legacy enterprise ATS platforms and modern recruiter workflows. You will shape deterministic text extraction and semantic gap evaluation.",
    responsibilities: [
      "Benchmark PDF/DOCX layout extraction across complex multi-section resumes.",
      "Build evaluation rubrics separating genuine skill proof from keyword stuffing.",
      "Continuously tighten accuracy across engineering, finance, product, and clinical roles.",
    ],
    requirements: [
      "Experience with document parsing, structured extraction, or applied NLP.",
      "Rigorous testing mindset with measurable precision/recall benchmarks.",
      "Clear written communication and product empathy for candidates.",
    ],
  },
];

const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t1",
    name: "Arjun Mehta",
    role: "Staff Infrastructure Engineer",
    initials: "AM",
    accent: "#8054F6",
    quote:
      "I always thought my old two-column PDF looked sharp until Truhired showed how half my Kubernetes metrics were getting clipped on parse. Three applications after switching, callbacks picked right up.",
  },
  {
    id: "t2",
    name: "Nadia Kapoor",
    role: "Senior Product Manager",
    initials: "NK",
    accent: "#36D9E8",
    quote:
      "Most AI tools rewrite resumes into robotic jargon. Truhired kept my exact product voice, pushed me to quantify funnel lifts clearly, and shaved hours off tailoring per role.",
  },
  {
    id: "t3",
    name: "Rohan Verma",
    role: "VP, Corporate Strategy",
    initials: "RV",
    accent: "#32145F",
    quote:
      "Publishing one crisp custom resume link alongside clean PDF exports made networking conversations effortless. Nothing gimmicky—just thoughtful structure.",
  },
  {
    id: "t4",
    name: "Elena Rostova",
    role: "Director of Clinical Informatics",
    initials: "ER",
    accent: "#8054F6",
    quote:
      "Resume Roast caught passive wording I had carried on my CV for five years. Having transparent parser checks gave me real confidence hitting submit.",
  },
];

const THRIVE_ROWS = [
  {
    id: "clarity",
    text: "Work on honest hiring infrastructure rather than superficial growth hacks",
  },
  {
    id: "craft",
    text: "Own complete product slices from parser accuracy through crisp visual craft",
  },
  {
    id: "transparency",
    text: "Speak directly with candidates and hiring managers to validate every iteration",
  },
  {
    id: "standards",
    text: "Hold a high engineering bar where clarity, speed, and user privacy come first",
  },
];

function SparkleGlyph({ size = 20, color = "#8054F6" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden="true">
      <path d="M12 1L14.8 9.2L23 12L14.8 14.8L12 23L9.2 14.8L1 12L9.2 9.2L12 1Z" />
    </svg>
  );
}

function ValueRowIcon({ id, active }: { id: string; active: boolean }) {
  const stroke = active ? "#8054F6" : "#32145F";
  if (id === "transparency") {
    return (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 3" />
      </svg>
    );
  }
  if (id === "craft") {
    return (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 22 8.5 12 15 2 8.5 12 2" />
        <polyline points="2 14.5 12 21 22 14.5" />
      </svg>
    );
  }
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 20V10" />
      <path d="M18 20V4" />
      <path d="M6 20v-4" />
    </svg>
  );
}

function ThriveIcon({ id }: { id: string }) {
  if (id === "clarity") {
    return (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#32145F" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    );
  }
  if (id === "craft") {
    return (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#32145F" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <line x1="8" y1="9" x2="16" y2="9" />
        <line x1="8" y1="14" x2="13" y2="14" />
      </svg>
    );
  }
  if (id === "transparency") {
    return (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#32145F" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    );
  }
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#32145F" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}

function clamp(v: number, min: number, max: number) {
  return Math.min(Math.max(v, min), max);
}

export default function AboutContent() {
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "register">("register");
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [waitlistModalOpen, setWaitlistModalOpen] = useState(false);

  const heroTrackRef = useRef<HTMLDivElement>(null);
  const [heroProgress, setHeroProgress] = useState(0);
  const ringDragRef = useRef<{ lastX: number | null; offsetDeg: number }>({
    lastX: null,
    offsetDeg: 0,
  });
  const [ringDragOffset, setRingDragOffset] = useState(0);

  const welcomeTrackRef = useRef<HTMLDivElement>(null);
  const [welcomeProgress, setWelcomeProgress] = useState(0);

  const [linesDrawn, setLinesDrawn] = useState(false);
  const valuesSectionRef = useRef<HTMLDivElement>(null);
  const [hoveredValueId, setHoveredValueId] = useState<string | null>(null);

  const cultureSectionRef = useRef<HTMLDivElement>(null);
  const [cultureRevealed, setCultureRevealed] = useState(false);
  const [cultureIdx, setCultureIdx] = useState(0);

  const [selectedRole, setSelectedRole] = useState<RoleOpening | null>(null);

  const [testimonialIdx, setTestimonialIdx] = useState(0);

  const [thriveDrawn, setThriveDrawn] = useState(false);
  const thriveRef = useRef<HTMLDivElement>(null);

  const handleOpenAuth = (mode: "login" | "register") => {
    setAuthMode(mode);
    setAuthModalOpen(true);
  };

  useEffect(() => {
    let rafId = 0;

    const onFrame = () => {
      if (heroTrackRef.current) {
        const rect = heroTrackRef.current.getBoundingClientRect();
        const scrollable = rect.height - window.innerHeight;
        if (scrollable > 0) {
          setHeroProgress(clamp(-rect.top / scrollable, 0, 1));
        }
      }

      if (welcomeTrackRef.current) {
        const rect = welcomeTrackRef.current.getBoundingClientRect();
        const total = rect.height - window.innerHeight;
        if (total > 0) {
          setWelcomeProgress(clamp(-rect.top / total, 0, 1));
        }
      }
    };

    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(onFrame);
    };

    onFrame();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    const observeTarget = (el: HTMLElement | null, cb: () => void, threshold = 0.2) => {
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) {
            cb();
            obs.disconnect();
          }
        },
        { threshold }
      );
      obs.observe(el);
      observers.push(obs);
    };

    observeTarget(valuesSectionRef.current, () => setLinesDrawn(true), 0.18);
    observeTarget(cultureSectionRef.current, () => setCultureRevealed(true), 0.16);
    observeTarget(thriveRef.current, () => setThriveDrawn(true), 0.18);

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCultureIdx((prev) => (prev + 1) % CULTURE_SLIDES.length);
    }, 5200);
    return () => clearInterval(timer);
  }, [cultureIdx]);

  const activeWordIdx = heroProgress < 0.33 ? 0 : heroProgress < 0.66 ? 1 : 2;
  const showHeroDesc = heroProgress >= 0.28;
  const ringRotationDeg = heroProgress * 165 + ringDragOffset;
  const ringScale = 1 - heroProgress * 0.16;

  const activeCulture = CULTURE_SLIDES[cultureIdx];
  const activeTestimonial = TESTIMONIALS[testimonialIdx];

  const handleRingPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    ringDragRef.current.lastX = e.clientX;
  };

  const handleRingPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (ringDragRef.current.lastX === null) return;
    const dx = e.clientX - ringDragRef.current.lastX;
    ringDragRef.current.offsetDeg += dx * 0.35;
    ringDragRef.current.lastX = e.clientX;
    setRingDragOffset(ringDragRef.current.offsetDeg);
  };

  const handleRingPointerUp = () => {
    ringDragRef.current.lastX = null;
  };

  const scrollToOverview = () => {
    const el = document.getElementById("who-we-are-overview");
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
          ref={heroTrackRef}
          component="section"
          sx={{
            position: "relative",
            height: { xs: "auto", md: "260vh" },
            bgcolor: "#F1ECFE",
            borderBottomLeftRadius: { xs: "28px", md: "48px" },
            borderBottomRightRadius: { xs: "28px", md: "48px" },
            overflowX: "clip",
          }}
        >
          <Box
            sx={{
              position: { xs: "relative", md: "sticky" },
              top: 0,
              minHeight: { xs: "auto", md: "100vh" },
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              pt: { xs: 14, sm: 16, md: 18 },
              pb: { xs: 7, md: 6 },
              overflow: "hidden",
            }}
          >
            <Container maxWidth="lg" sx={{ px: { xs: 2.5, sm: 3 }, position: "relative" }}>
              <Box
                onPointerDown={handleRingPointerDown}
                onPointerMove={handleRingPointerMove}
                onPointerUp={handleRingPointerUp}
                onPointerLeave={handleRingPointerUp}
                sx={{
                  position: "relative",
                  height: { xs: 250, sm: 290, md: 320 },
                  display: "flex",
                  justifyContent: { xs: "center", md: "flex-end" },
                  alignItems: "center",
                  perspective: "1200px",
                  transform: { md: `scale(${ringScale.toFixed(3)})` },
                  transformOrigin: "top right",
                  cursor: "grab",
                  userSelect: "none",
                  touchAction: "pan-y",
                  "&:active": { cursor: "grabbing" },
                  mb: { xs: 4, md: 2 },
                }}
              >
                <Box
                  sx={{
                    position: "relative",
                    width: { xs: 280, sm: 340, md: 420 },
                    height: 220,
                    transformStyle: "preserve-3d",
                    transform: `rotateX(-8deg) rotateY(${ringRotationDeg.toFixed(2)}deg)`,
                    transition: ringDragRef.current.lastX ? "none" : "transform 0.14s ease-out",
                  }}
                >
                  {RING_CARDS.map((card, i) => {
                    const angle = (360 / RING_CARDS.length) * i;
                    return (
                      <Box
                        key={card.id}
                        sx={{
                          position: "absolute",
                          top: "50%",
                          left: "50%",
                          width: { xs: 140, sm: 165, md: 185 },
                          height: { xs: 92, sm: 108, md: 120 },
                          marginLeft: { xs: "-70px", sm: "-82px", md: "-92px" },
                          marginTop: { xs: "-46px", sm: "-54px", md: "-60px" },
                          borderRadius: "10px",
                          overflow: "hidden",
                          backfaceVisibility: "visible",
                          transform: `rotateY(${angle}deg) translateZ(260px)`,
                          bgcolor: card.bg || "#FFFFFF",
                          boxShadow: "0 12px 28px rgba(50, 20, 95, 0.14)",
                        }}
                      >
                        {card.kind === "image" && card.image ? (
                          <Box
                            component="img"
                            src={card.image}
                            alt=""
                            draggable={false}
                            sx={{
                              width: "100%",
                              height: "100%",
                              objectFit: "cover",
                              display: "block",
                            }}
                          />
                        ) : (
                          <Box
                            sx={{
                              width: "100%",
                              height: "100%",
                              p: 1.75,
                              display: "flex",
                              flexDirection: "column",
                              justifyContent: "space-between",
                            }}
                          >
                            <SparkleGlyph
                              size={16}
                              color={card.color === "#FFFFFF" ? "#36D9E8" : "#32145F"}
                            />
                            <Typography
                              sx={{
                                fontFamily: "var(--font-heading)",
                                fontSize: { xs: "0.75rem", md: "0.86rem" },
                                fontWeight: 700,
                                lineHeight: 1.15,
                                color: card.color,
                              }}
                            >
                              {card.title}
                            </Typography>
                          </Box>
                        )}
                      </Box>
                    );
                  })}
                </Box>
              </Box>

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
                  gap: { xs: 4, md: 6 },
                  alignItems: "end",
                  mt: { md: 2 },
                }}
              >
                <Box>
                  {HERO_WORDS.map((word, idx) => {
                    const isActive = idx === activeWordIdx;
                    return (
                      <Typography
                        key={word}
                        sx={{
                          fontFamily: "var(--font-heading)",
                          fontSize: { xs: "2.8rem", sm: "3.9rem", md: "4.85rem" },
                          fontWeight: 500,
                          lineHeight: 1.04,
                          letterSpacing: "-0.045em",
                          color: isActive ? "#32145F" : "rgba(50, 20, 95, 0.2)",
                          transition: "color 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
                        }}
                      >
                        {word}
                      </Typography>
                    );
                  })}
                </Box>

                <Box
                  sx={{
                    opacity: { xs: 1, md: showHeroDesc ? 1 : 0 },
                    transform: {
                      xs: "none",
                      md: showHeroDesc ? "translateY(0)" : "translateY(14px)",
                    },
                    transition:
                      "opacity 0.55s cubic-bezier(0.22, 1, 0.36, 1), transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)",
                    maxWidth: 460,
                    justifySelf: { md: "end" },
                    pb: 1,
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: "var(--font-body)",
                      fontSize: { xs: "0.98rem", md: "1.06rem" },
                      lineHeight: 1.65,
                      color: "#32145F",
                    }}
                  >
                    We are builder-focused. We are data-literate. We are human first. Every check,
                    hierarchy rule, and bullet framework inside Truhired governs one simple promise:
                    qualified people should never lose to broken parsing.
                  </Typography>
                </Box>
              </Box>
            </Container>
          </Box>
        </Box>

        <Box
          ref={welcomeTrackRef}
          component="section"
          sx={{
            position: "relative",
            height: { xs: "auto", md: "190vh" },
            bgcolor: "var(--bg-main)",
          }}
        >
          <Box
            sx={{
              position: { xs: "relative", md: "sticky" },
              top: 0,
              minHeight: { xs: 440, md: "100vh" },
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
              py: { xs: 10, md: 0 },
            }}
          >
            {WELCOME_COLLAGE.map((item, idx) => (
              <Box
                key={idx}
                sx={{
                  position: "absolute",
                  top: item.top,
                  left: item.left,
                  width: item.width,
                  aspectRatio: "4 / 3",
                  borderRadius: "10px",
                  overflow: "hidden",
                  display: { xs: idx > 2 ? "none" : "block", md: "block" },
                  transform: `translate3d(0, ${(welcomeProgress * item.speed).toFixed(1)}px, 0)`,
                  opacity: clamp(0.45 + welcomeProgress * 0.75, 0.45, 0.92),
                  boxShadow: "0 16px 40px rgba(50, 20, 95, 0.1)",
                  pointerEvents: "none",
                }}
              >
                <Box
                  component="img"
                  src={item.image}
                  alt=""
                  sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                />
              </Box>
            ))}

            <Container maxWidth="md" sx={{ position: "relative", zIndex: 3, textAlign: "center" }}>
              <Typography
                variant="h1"
                sx={{
                  fontFamily: "var(--font-heading)",
                  fontSize: { xs: "2rem", sm: "2.75rem", md: "3.2rem" },
                  fontWeight: 500,
                  lineHeight: 1.1,
                  letterSpacing: "-0.03em",
                  color: "var(--text-primary)",
                  maxWidth: 580,
                  mx: "auto",
                  mb: 3.5,
                }}
              >
                Whatever brought you to this page, welcome.
              </Typography>

              <IconButton
                onClick={scrollToOverview}
                aria-label="Scroll to overview"
                sx={{
                  width: 44,
                  height: 44,
                  borderRadius: "50%",
                  border: "1px solid var(--border-divider)",
                  bgcolor: "var(--glass-bg)",
                  color: "var(--text-primary)",
                  transition: "all 0.25s ease",
                  "&:hover": {
                    bgcolor: "#32145F",
                    color: "#36D9E8",
                    borderColor: "#32145F",
                    transform: "translateY(2px)",
                  },
                }}
              >
                <ArrowDownwardIcon sx={{ fontSize: 18 }} />
              </IconButton>
            </Container>
          </Box>
        </Box>

        <Box
          id="who-we-are-overview"
          component="section"
          sx={{
            bgcolor: "var(--bg-main)",
            py: { xs: 8, sm: 10, md: 12 },
          }}
        >
          <Container maxWidth="lg" sx={{ px: { xs: 2.5, sm: 3 } }}>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "0.95fr 1.65fr" },
                gap: { xs: 3, md: 6 },
                alignItems: "start",
              }}
            >
              <Typography
                sx={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "0.78rem",
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "var(--text-subtle)",
                  pt: 0.75,
                }}
              >
                WHO WE ARE
              </Typography>

              <Typography
                variant="h2"
                sx={{
                  fontFamily: "var(--font-body)",
                  fontSize: { xs: "1.25rem", sm: "1.45rem", md: "1.6rem" },
                  fontWeight: 500,
                  lineHeight: 1.4,
                  letterSpacing: "-0.015em",
                  color: "var(--text-primary)",
                  maxWidth: 680,
                }}
              >
                We&rsquo;re Truhired, engineered to make modern career growth honest and legible.
                We build deterministic ATS audits, metric-driven drafting workflows, tailored role
                alignment, and shareable resume links for candidates worldwide—choosing clarity
                and substance over noisy hacks every time.
              </Typography>
            </Box>
          </Container>
        </Box>

        <Box
          ref={valuesSectionRef}
          component="section"
          sx={{
            bgcolor: "var(--bg-main)",
            py: { xs: 8, sm: 10, md: 12 },
          }}
        >
          <Container maxWidth="lg" sx={{ px: { xs: 2.5, sm: 3 } }}>
            <Typography
              variant="h2"
              sx={{
                fontFamily: "var(--font-heading)",
                fontSize: { xs: "2.4rem", sm: "3.2rem", md: "4rem" },
                fontWeight: 500,
                letterSpacing: "-0.03em",
                lineHeight: 1.08,
                color: "var(--text-primary)",
                textAlign: "center",
                mb: { xs: 6, md: 8 },
              }}
            >
              Our values
            </Typography>

            <Box>
              {VALUES_ROWS.map((row, idx) => {
                const isActive = hoveredValueId === row.id;
                return (
                  <Box
                    key={row.id}
                    onMouseEnter={() => setHoveredValueId(row.id)}
                    onMouseLeave={() => setHoveredValueId(null)}
                    onClick={() =>
                      setHoveredValueId((curr) => (curr === row.id ? null : row.id))
                    }
                    sx={{
                      position: "relative",
                      py: { xs: 4, md: 5 },
                      cursor: "pointer",
                    }}
                  >
                    <Box
                      sx={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        height: "1px",
                        width: linesDrawn ? "100%" : "0%",
                        bgcolor: isActive ? "#8054F6" : "rgba(50, 20, 95, 0.14)",
                        transition: `width 0.85s cubic-bezier(0.22, 1, 0.36, 1) ${idx * 0.1}s, background-color 0.25s ease`,
                      }}
                    />

                    <Box
                      sx={{
                        display: "grid",
                        gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
                        gap: { xs: 2.5, md: 5 },
                        alignItems: "center",
                      }}
                    >
                      <Box
                        sx={{
                          gridColumn: { md: isActive ? "1 / 2" : "1 / 3" },
                          textAlign: { xs: "left", md: isActive ? "left" : "center" },
                          transition: "transform 0.35s ease",
                        }}
                      >
                        <Typography
                          component="h3"
                          sx={{
                            fontFamily: "var(--font-heading)",
                            fontSize: { xs: "1.6rem", sm: "2rem", md: "2.3rem" },
                            fontWeight: 600,
                            lineHeight: 1.15,
                            letterSpacing: "-0.025em",
                            color: isActive ? "#8054F6" : "#32145F",
                            transition: "color 0.25s ease",
                          }}
                        >
                          {row.line1}
                          <br />
                          {row.line2}
                        </Typography>
                      </Box>

                      <Box
                        sx={{
                          display: { xs: "flex", md: isActive ? "flex" : "none" },
                          alignItems: "flex-start",
                          gap: 2.5,
                          animation: isActive
                            ? "valReveal 0.35s cubic-bezier(0.22, 1, 0.36, 1)"
                            : "none",
                          "@keyframes valReveal": {
                            "0%": { opacity: 0, transform: "translateY(6px)" },
                            "100%": { opacity: 1, transform: "translateY(0)" },
                          },
                        }}
                      >
                        <Box sx={{ mt: 0.4, flexShrink: 0 }}>
                          <ValueRowIcon id={row.id} active={isActive} />
                        </Box>
                        <Typography
                          sx={{
                            fontFamily: "var(--font-body)",
                            fontSize: "0.95rem",
                            lineHeight: 1.6,
                            color: "#5B4B7A",
                          }}
                        >
                          {row.description}
                        </Typography>
                      </Box>
                    </Box>

                    {idx === VALUES_ROWS.length - 1 && (
                      <Box
                        sx={{
                          position: "absolute",
                          bottom: 0,
                          left: 0,
                          height: "1px",
                          width: linesDrawn ? "100%" : "0%",
                          bgcolor: "rgba(50, 20, 95, 0.14)",
                          transition: "width 0.85s cubic-bezier(0.22, 1, 0.36, 1) 0.35s",
                        }}
                      />
                    )}
                  </Box>
                );
              })}
            </Box>
          </Container>
        </Box>

        <Box component="section" sx={{ py: { xs: 4, md: 6 }, bgcolor: "var(--bg-main)", px: { xs: 1.5, sm: 3 } }}>
          <Container maxWidth="xl" disableGutters>
            <Box
              ref={cultureSectionRef}
              sx={{
                bgcolor: "#32145F",
                color: "#FFFFFF",
                borderRadius: { xs: "20px", md: "28px" },
                p: { xs: 3.5, sm: 5, md: 7 },
                clipPath: cultureRevealed
                  ? "inset(0% 0% 0% 0% round 28px)"
                  : "inset(6% 12% 6% 12% round 28px)",
                transition: "clip-path 0.85s cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: { xs: "1fr", md: "0.75fr 1.15fr 1fr" },
                  gap: { xs: 4, md: 5 },
                  alignItems: "center",
                }}
              >
                <Box sx={{ alignSelf: "start" }}>
                  <Typography
                    variant="h2"
                    sx={{
                      fontFamily: "var(--font-heading)",
                      fontSize: { xs: "2rem", sm: "2.5rem", md: "2.95rem" },
                      fontWeight: 500,
                      lineHeight: 1.08,
                      letterSpacing: "-0.03em",
                      color: "#FFFFFF",
                    }}
                  >
                    Life at
                    <br />
                    Truhired
                  </Typography>
                </Box>

                <Box
                  sx={{
                    position: "relative",
                    width: "100%",
                    aspectRatio: "4 / 4.4",
                    borderRadius: "12px",
                    overflow: "hidden",
                    bgcolor: "#210B42",
                  }}
                >
                  {CULTURE_SLIDES.map((slide, idx) => {
                    const active = idx === cultureIdx;
                    return (
                      <Box
                        key={slide.id}
                        component="img"
                        src={slide.image}
                        alt={slide.title}
                        sx={{
                          position: "absolute",
                          inset: 0,
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          opacity: active ? 1 : 0,
                          transform: active ? "scale(1)" : "scale(1.04)",
                          transition:
                            "opacity 0.55s cubic-bezier(0.22, 1, 0.36, 1), transform 0.65s ease",
                        }}
                      />
                    );
                  })}

                  <Box
                    sx={{
                      position: "absolute",
                      bottom: 18,
                      left: "50%",
                      transform: "translateX(-50%)",
                      zIndex: 4,
                      px: 1.5,
                      py: 0.85,
                      borderRadius: 9999,
                      bgcolor: "#36D9E8",
                      display: "flex",
                      alignItems: "center",
                      gap: 0.9,
                    }}
                  >
                    {CULTURE_SLIDES.map((s, idx) => (
                      <Box
                        key={s.id}
                        component="button"
                        type="button"
                        aria-label={`Slide ${idx + 1}`}
                        onClick={() => setCultureIdx(idx)}
                        sx={{
                          border: "none",
                          p: 0,
                          cursor: "pointer",
                          width: idx === cultureIdx ? 16 : 7,
                          height: 7,
                          borderRadius: 9999,
                          bgcolor:
                            idx === cultureIdx
                              ? "#32145F"
                              : "rgba(50, 20, 95, 0.35)",
                          transition: "width 0.25s ease, background-color 0.25s ease",
                        }}
                      />
                    ))}
                  </Box>
                </Box>

                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    height: "100%",
                    gap: 4,
                  }}
                >
                  <Box sx={{ display: "flex", gap: 1.25 }}>
                    <IconButton
                      onClick={() =>
                        setCultureIdx(
                          (prev) => (prev - 1 + CULTURE_SLIDES.length) % CULTURE_SLIDES.length
                        )
                      }
                      aria-label="Previous culture slide"
                      sx={{
                        width: 46,
                        height: 46,
                        bgcolor: "#36D9E8",
                        color: "#32145F",
                        transition: "all 0.25s ease",
                        "&:hover": {
                          bgcolor: "#8054F6",
                          color: "#FFFFFF",
                        },
                      }}
                    >
                      <ArrowBackIcon sx={{ fontSize: 20 }} />
                    </IconButton>

                    <IconButton
                      onClick={() =>
                        setCultureIdx((prev) => (prev + 1) % CULTURE_SLIDES.length)
                      }
                      aria-label="Next culture slide"
                      sx={{
                        width: 46,
                        height: 46,
                        bgcolor: "#36D9E8",
                        color: "#32145F",
                        transition: "all 0.25s ease",
                        "&:hover": {
                          bgcolor: "#8054F6",
                          color: "#FFFFFF",
                        },
                      }}
                    >
                      <ArrowForwardIcon sx={{ fontSize: 20 }} />
                    </IconButton>
                  </Box>

                  <Box
                    key={activeCulture.id}
                    sx={{
                      animation: "cultureCopyIn 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
                      "@keyframes cultureCopyIn": {
                        "0%": { opacity: 0, transform: "translateY(8px)" },
                        "100%": { opacity: 1, transform: "translateY(0)" },
                      },
                    }}
                  >
                    <Typography
                      component="h3"
                      sx={{
                        fontFamily: "var(--font-heading)",
                        fontSize: { xs: "1.4rem", md: "1.65rem" },
                        fontWeight: 600,
                        lineHeight: 1.2,
                        color: "#FFFFFF",
                        mb: 1.75,
                      }}
                    >
                      {activeCulture.title}
                    </Typography>

                    <Typography
                      sx={{
                        fontFamily: "var(--font-body)",
                        fontSize: "0.95rem",
                        lineHeight: 1.62,
                        color: "rgba(255, 255, 255, 0.78)",
                      }}
                    >
                      {activeCulture.description}
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Box>
          </Container>
        </Box>

        <Box
          component="section"
          sx={{
            bgcolor: "var(--bg-main)",
            py: { xs: 8, sm: 10, md: 12 },
          }}
        >
          <Container maxWidth="lg" sx={{ px: { xs: 2.5, sm: 3 } }}>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
                gap: 3,
                alignItems: "stretch",
              }}
            >
              {OPEN_ROLES.map((role) => (
                <Box
                  key={role.id}
                  sx={{
                    p: { xs: 3, sm: 3.5 },
                    borderRadius: "14px",
                    bgcolor: "var(--bg-card)",
                    border: "1px solid var(--border-subtle)",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <Box>
                    <Typography
                      component="h3"
                      sx={{
                        fontFamily: "var(--font-heading)",
                        fontSize: "1.35rem",
                        fontWeight: 600,
                        lineHeight: 1.25,
                        color: "var(--text-primary)",
                        mb: 2,
                      }}
                    >
                      {role.title}
                    </Typography>

                    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 2.5 }}>
                      {role.tags.map((tag) => (
                        <Box
                          key={tag}
                          sx={{
                            px: 1.25,
                            py: 0.45,
                            borderRadius: "6px",
                            bgcolor: "var(--badge-bg)",
                            color: "var(--text-primary)",
                            fontFamily: "var(--font-heading)",
                            fontSize: "0.7rem",
                            fontWeight: 700,
                            letterSpacing: "0.04em",
                          }}
                        >
                          {tag}
                        </Box>
                      ))}
                    </Box>

                    <Box sx={{ height: "1px", bgcolor: "rgba(50, 20, 95, 0.1)", mb: 2.5 }} />

                    <Typography
                      sx={{
                        fontFamily: "var(--font-body)",
                        fontSize: "0.9rem",
                        lineHeight: 1.6,
                        color: "#5B4B7A",
                        mb: 3.5,
                      }}
                    >
                      {role.summary}
                    </Typography>
                  </Box>

                  <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 1.5, pt: 1 }}>
                    <ButtonBase
                      type="button"
                      onClick={() => setSelectedRole(role)}
                      sx={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 1,
                        fontFamily: "var(--font-heading)",
                        fontSize: "0.86rem",
                        fontWeight: 600,
                        color: "#32145F",
                        "&:hover .role-circle": {
                          bgcolor: "#32145F",
                          color: "#36D9E8",
                        },
                      }}
                    >
                      <span>More details</span>
                      <Box
                        className="role-circle"
                        sx={{
                          width: 34,
                          height: 34,
                          borderRadius: "50%",
                          border: "1px solid rgba(50, 20, 95, 0.25)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "0.75rem",
                          transition: "all 0.22s ease",
                        }}
                      >
                        ↗
                      </Box>
                    </ButtonBase>

                    <ButtonBase
                      type="button"
                      onClick={() => setContactModalOpen(true)}
                      sx={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 1,
                        fontFamily: "var(--font-heading)",
                        fontSize: "0.86rem",
                        fontWeight: 600,
                        color: "#32145F",
                        "&:hover .apply-circle": {
                          bgcolor: "#8054F6",
                          borderColor: "#8054F6",
                          color: "#FFFFFF",
                        },
                      }}
                    >
                      <span>Apply now</span>
                      <Box
                        className="apply-circle"
                        sx={{
                          width: 34,
                          height: 34,
                          borderRadius: "50%",
                          border: "1px solid rgba(50, 20, 95, 0.25)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          transition: "all 0.22s ease",
                        }}
                      >
                        <ArrowForwardIcon sx={{ fontSize: 15 }} />
                      </Box>
                    </ButtonBase>
                  </Box>
                </Box>
              ))}

              <Box
                sx={{
                  p: { xs: 3, sm: 3.5 },
                  borderRadius: "14px",
                  bgcolor: "#F1ECFE",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <Typography
                  component="h3"
                  sx={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "1.35rem",
                    fontWeight: 600,
                    lineHeight: 1.25,
                    color: "#32145F",
                    mb: 3,
                  }}
                >
                  Growth Opportunities Include
                </Typography>

                <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
                  {[
                    "Deep parser & semantic hiring R&D alongside enterprise recruiting workflows",
                    "Weekly architecture critiques, user-call deep dives, and builder lightning talks",
                    "High product ownership shaping end-to-end tools used by thousands of candidates",
                  ].map((item, idx) => (
                    <Box key={idx} sx={{ display: "flex", alignItems: "flex-start", gap: 1.5 }}>
                      <Box sx={{ mt: 0.25, flexShrink: 0 }}>
                        <SparkleGlyph size={14} color="#8054F6" />
                      </Box>
                      <Typography
                        sx={{
                          fontFamily: "var(--font-body)",
                          fontSize: "0.9rem",
                          lineHeight: 1.55,
                          color: "#32145F",
                        }}
                      >
                        {item}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </Box>
            </Box>
          </Container>
        </Box>

        <Box
          component="section"
          sx={{
            bgcolor: "var(--bg-main)",
            py: { xs: 7, md: 10 },
            borderTop: "1px solid var(--border-subtle)",
          }}
        >
          <Container maxWidth="lg" sx={{ px: { xs: 2.5, sm: 3 } }}>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "0.9fr 0.7fr 1fr 2fr" },
                gap: { xs: 3.5, md: 4 },
                alignItems: "center",
              }}
            >
              <Typography
                sx={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "0.74rem",
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "var(--text-subtle)",
                }}
              >
                WHAT BUILDERS SAY
              </Typography>

              <Box sx={{ display: "flex", gap: 1 }}>
                <IconButton
                  onClick={() =>
                    setTestimonialIdx(
                      (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
                    )
                  }
                  aria-label="Previous testimonial"
                  sx={{
                    width: 42,
                    height: 42,
                    bgcolor: "var(--bg-tint)",
                    color: "var(--text-primary)",
                    "&:hover": { bgcolor: "#8054F6", color: "#FFFFFF" },
                  }}
                >
                  <ArrowBackIcon sx={{ fontSize: 18 }} />
                </IconButton>

                <IconButton
                  onClick={() =>
                    setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length)
                  }
                  aria-label="Next testimonial"
                  sx={{
                    width: 42,
                    height: 42,
                    bgcolor: "#32145F",
                    color: "#36D9E8",
                    "&:hover": { bgcolor: "#8054F6", color: "#FFFFFF" },
                  }}
                >
                  <ArrowForwardIcon sx={{ fontSize: 18 }} />
                </IconButton>
              </Box>

              <Box sx={{ display: "flex", alignItems: "center", gap: 1.75 }}>
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    borderRadius: "10px",
                    bgcolor: activeTestimonial.accent,
                    color: activeTestimonial.accent === "#36D9E8" ? "#32145F" : "#FFFFFF",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "var(--font-heading)",
                    fontWeight: 800,
                    fontSize: "0.95rem",
                    flexShrink: 0,
                  }}
                >
                  {activeTestimonial.initials}
                </Box>
                <Box>
                  <Typography
                    sx={{
                      fontFamily: "var(--font-heading)",
                      fontWeight: 700,
                      fontSize: "0.92rem",
                      color: "var(--text-primary)",
                    }}
                  >
                    {activeTestimonial.name}
                  </Typography>
                  <Typography
                    sx={{
                      fontFamily: "var(--font-body)",
                      fontSize: "0.78rem",
                      color: "var(--text-secondary)",
                    }}
                  >
                    {activeTestimonial.role}
                  </Typography>
                </Box>
              </Box>

              <Typography
                key={activeTestimonial.id}
                sx={{
                  fontFamily: "var(--font-body)",
                  fontSize: { xs: "1.05rem", md: "1.2rem" },
                  fontWeight: 500,
                  lineHeight: 1.5,
                  color: "var(--text-primary)",
                  animation: "quoteSwap 0.35s ease",
                  "@keyframes quoteSwap": {
                    "0%": { opacity: 0, transform: "translateY(6px)" },
                    "100%": { opacity: 1, transform: "translateY(0)" },
                  },
                }}
              >
                &ldquo;{activeTestimonial.quote}&rdquo;
              </Typography>
            </Box>
          </Container>
        </Box>

        <Box
          ref={thriveRef}
          component="section"
          sx={{
            bgcolor: "var(--bg-main)",
            py: { xs: 8, sm: 10, md: 12 },
          }}
        >
          <Container maxWidth="lg" sx={{ px: { xs: 2.5, sm: 3 } }}>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "0.85fr 1.15fr" },
                gap: { xs: 5, md: 8 },
                alignItems: "start",
              }}
            >
              <Typography
                variant="h2"
                sx={{
                  fontFamily: "var(--font-heading)",
                  fontSize: { xs: "2rem", sm: "2.5rem", md: "2.95rem" },
                  fontWeight: 500,
                  lineHeight: 1.1,
                  letterSpacing: "-0.03em",
                  color: "var(--text-primary)",
                  maxWidth: 420,
                }}
              >
                You&rsquo;ll thrive at Truhired if you want:
              </Typography>

              <Box>
                {THRIVE_ROWS.map((item, idx) => (
                  <Box
                    key={item.id}
                    sx={{
                      position: "relative",
                      py: 3,
                      display: "flex",
                      alignItems: "center",
                      gap: 2.5,
                    }}
                  >
                    <Box
                      sx={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        height: "1px",
                        width: thriveDrawn ? "100%" : "0%",
                        bgcolor: "rgba(50, 20, 95, 0.14)",
                        transition: `width 0.8s cubic-bezier(0.22, 1, 0.36, 1) ${idx * 0.08}s`,
                      }}
                    />

                    <Box sx={{ flexShrink: 0 }}>
                      <ThriveIcon id={item.id} />
                    </Box>

                    <Typography
                      sx={{
                        fontFamily: "var(--font-body)",
                        fontSize: "0.96rem",
                        lineHeight: 1.5,
                        color: "#32145F",
                        fontWeight: 500,
                      }}
                    >
                      {item.text}
                    </Typography>

                    {idx === THRIVE_ROWS.length - 1 && (
                      <Box
                        sx={{
                          position: "absolute",
                          bottom: 0,
                          left: 0,
                          height: "1px",
                          width: thriveDrawn ? "100%" : "0%",
                          bgcolor: "rgba(50, 20, 95, 0.14)",
                          transition: "width 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.32s",
                        }}
                      />
                    )}
                  </Box>
                ))}
              </Box>
            </Box>
          </Container>
        </Box>

        <Box component="section" sx={{ py: { xs: 4, md: 6 }, bgcolor: "var(--bg-main)", px: { xs: 1.5, sm: 3 } }}>
          <Container maxWidth="xl" disableGutters>
            <Box
              sx={{
                position: "relative",
                bgcolor: "#32145F",
                color: "#FFFFFF",
                borderRadius: { xs: "20px", md: "28px" },
                p: { xs: 4, sm: 6, md: 8 },
                overflow: "hidden",
                display: "flex",
                flexDirection: { xs: "column", md: "row" },
                justifyContent: "space-between",
                alignItems: { xs: "flex-start", md: "flex-end" },
                gap: 4,
              }}
            >
              <Box
                sx={{
                  position: "absolute",
                  top: -28,
                  right: { xs: -20, md: 32 },
                  opacity: 0.08,
                  pointerEvents: "none",
                }}
              >
                <SparkleGlyph size={220} color="#FFFFFF" />
              </Box>

              <Box sx={{ position: "relative", zIndex: 2, maxWidth: 520 }}>
                <Typography
                  variant="h2"
                  sx={{
                    fontFamily: "var(--font-heading)",
                    fontSize: { xs: "2rem", sm: "2.65rem", md: "3.1rem" },
                    fontWeight: 600,
                    lineHeight: 1.1,
                    letterSpacing: "-0.03em",
                    color: "#FFFFFF",
                    mb: 2,
                  }}
                >
                  Interested in joining the mission?
                </Typography>

                <Typography
                  sx={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.98rem",
                    lineHeight: 1.6,
                    color: "rgba(255, 255, 255, 0.76)",
                  }}
                >
                  Share your work, join our early employer waitlist, or start tailoring your own
                  ATS-verified resume in minutes.
                </Typography>
              </Box>

              <Box sx={{ position: "relative", zIndex: 2, display: "flex", gap: 1.5, flexWrap: "wrap" }}>
                <ButtonBase
                  type="button"
                  onClick={() => setContactModalOpen(true)}
                  sx={{
                    px: 3.2,
                    py: 1.4,
                    borderRadius: 9999,
                    bgcolor: "#36D9E8",
                    color: "#32145F",
                    fontFamily: "var(--font-heading)",
                    fontSize: "0.92rem",
                    fontWeight: 700,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 1.25,
                    transition: "all 0.25s ease",
                    "&:hover": {
                      bgcolor: "#8054F6",
                      color: "#FFFFFF",
                      transform: "translateY(-2px)",
                    },
                  }}
                >
                  <span>Send us a hello</span>
                  <ArrowForwardIcon sx={{ fontSize: 17 }} />
                </ButtonBase>

                <ButtonBase
                  type="button"
                  onClick={() => handleOpenAuth("register")}
                  sx={{
                    px: 3,
                    py: 1.4,
                    borderRadius: 9999,
                    bgcolor: "rgba(255, 255, 255, 0.1)",
                    color: "#FFFFFF",
                    border: "1px solid rgba(255, 255, 255, 0.2)",
                    fontFamily: "var(--font-heading)",
                    fontSize: "0.9rem",
                    fontWeight: 600,
                    transition: "all 0.25s ease",
                    "&:hover": {
                      bgcolor: "#FFFFFF",
                      color: "#32145F",
                    },
                  }}
                >
                  Start free
                </ButtonBase>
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

      <Drawer
        anchor="right"
        open={Boolean(selectedRole)}
        onClose={() => setSelectedRole(null)}
        slotProps={{
          paper: {
            sx: {
              width: { xs: "100%", sm: 480, md: 560 },
              p: { xs: 3, sm: 4.5 },
              bgcolor: "var(--glass-drawer)",
              backdropFilter: "blur(24px)",
            },
          },
        }}
      >
        {selectedRole && (
          <Box sx={{ display: "flex", flexDirection: "column", height: "100%" }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
              <Box sx={{ display: "flex", gap: 1 }}>
                {selectedRole.tags.map((tag) => (
                  <Box
                    key={tag}
                    sx={{
                      px: 1.25,
                      py: 0.45,
                      borderRadius: "6px",
                      bgcolor: "#36D9E8",
                      color: "#32145F",
                      fontFamily: "var(--font-heading)",
                      fontSize: "0.7rem",
                      fontWeight: 800,
                    }}
                  >
                    {tag}
                  </Box>
                ))}
              </Box>
              <IconButton onClick={() => setSelectedRole(null)} size="small" sx={{ color: "var(--text-primary)" }}>
                <CloseIcon />
              </IconButton>
            </Box>

            <Typography
              variant="h4"
              sx={{
                fontFamily: "var(--font-heading)",
                fontWeight: 700,
                color: "var(--text-primary)",
                mb: 2,
              }}
            >
              {selectedRole.title}
            </Typography>

            <Box sx={{ flex: 1, overflowY: "auto", pr: 1 }}>
              <Typography
                sx={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "0.72rem",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  color: "#8054F6",
                  mb: 1,
                }}
              >
                Your Role
              </Typography>
              <Typography
                sx={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.95rem",
                  lineHeight: 1.65,
                  color: "var(--text-secondary)",
                  mb: 3,
                }}
              >
                {selectedRole.overview}
              </Typography>

              <Typography
                sx={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "0.72rem",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  color: "#8054F6",
                  mb: 1,
                }}
              >
                What You Will Do
              </Typography>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 1.2, mb: 3 }}>
                {selectedRole.responsibilities.map((r, i) => (
                  <Typography key={i} sx={{ fontSize: "0.92rem", color: "var(--text-primary)", lineHeight: 1.5 }}>
                    • {r}
                  </Typography>
                ))}
              </Box>

              <Typography
                sx={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "0.72rem",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  color: "#8054F6",
                  mb: 1,
                }}
              >
                What We Look For
              </Typography>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 1.2 }}>
                {selectedRole.requirements.map((req, i) => (
                  <Typography key={i} sx={{ fontSize: "0.92rem", color: "var(--text-primary)", lineHeight: 1.5 }}>
                    • {req}
                  </Typography>
                ))}
              </Box>
            </Box>

            <Box sx={{ pt: 3, borderTop: "1px solid rgba(50, 20, 95, 0.1)" }}>
              <ButtonBase
                type="button"
                onClick={() => {
                  setSelectedRole(null);
                  setContactModalOpen(true);
                }}
                sx={{
                  width: "100%",
                  py: 1.5,
                  borderRadius: 9999,
                  bgcolor: "#32145F",
                  color: "#FFFFFF",
                  fontFamily: "var(--font-heading)",
                  fontSize: "0.92rem",
                  fontWeight: 700,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 1,
                  "&:hover": { bgcolor: "#8054F6" },
                }}
              >
                <span>Apply for this role</span>
                <ArrowForwardIcon sx={{ fontSize: 16 }} />
              </ButtonBase>
            </Box>
          </Box>
        )}
      </Drawer>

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
