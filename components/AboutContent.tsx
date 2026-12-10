"use client";

import React, { useEffect, useRef, useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import ButtonBase from "@mui/material/ButtonBase";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import DragIndicatorIcon from "@mui/icons-material/DragIndicator";
import gsap from "gsap";
import Header from "./Header";
import SubfooterCTA from "./SubfooterCTA";
import Footer from "./Footer";
import AuthModal from "./AuthModal";
import ContactModal from "./ContactModal";
import EmployerWaitlistModal from "./EmployerWaitlistModal";

interface StatTile {
  id: string;
  target: number;
  suffix: string;
  label: string;
  sublabel: string;
  bg: string;
  textColor: string;
  subColor: string;
  border: string;
}

interface TimelineMilestone {
  phase: string;
  year: string;
  title: string;
  summary: string;
  detail: string;
}

interface BeliefCard {
  id: string;
  number: string;
  title: string;
  description: string;
  accent: string;
}

const STAT_TILES: StatTile[] = [
  {
    id: "parse",
    target: 98,
    suffix: "%",
    label: "Parser Readability",
    sublabel: "Modeled on major enterprise ATS engines",
    bg: "#32145F",
    textColor: "#FFFFFF",
    subColor: "rgba(255, 255, 255, 0.72)",
    border: "1px solid rgba(50, 20, 95, 0.12)",
  },
  {
    id: "scan",
    target: 6,
    suffix: "s",
    label: "Recruiter First Pass",
    sublabel: "Structured hierarchy wins rapid scans",
    bg: "#8054F6",
    textColor: "#FFFFFF",
    subColor: "rgba(255, 255, 255, 0.84)",
    border: "1px solid rgba(128, 84, 246, 0.3)",
  },
  {
    id: "engines",
    target: 12,
    suffix: "+",
    label: "Workflow Formats",
    sublabel: "PDF, ATS clean links, and JD rubrics",
    bg: "#36D9E8",
    textColor: "#32145F",
    subColor: "rgba(50, 20, 95, 0.8)",
    border: "1px solid rgba(54, 217, 232, 0.45)",
  },
  {
    id: "fluff",
    target: 0,
    suffix: "",
    label: "Fabricated Metrics",
    sublabel: "Always grounded in authentic proof",
    bg: "#F7F5FF",
    textColor: "#32145F",
    subColor: "#5B4B7A",
    border: "1px solid rgba(50, 20, 95, 0.12)",
  },
];

const MILESTONES: TimelineMilestone[] = [
  {
    phase: "Phase 01",
    year: "The Spark",
    title: "Seeing why strong builders got silently filtered out",
    summary:
      "Qualified engineers, product leads, and operators were rewriting resumes blindly—losing callbacks to invisible table parsers and mismatched terminology.",
    detail: "Audited 1,000+ broken two-column resume parse failures",
  },
  {
    phase: "Phase 02",
    year: "Parser Engine",
    title: "Modeling how hiring software actually ingests career history",
    summary:
      "Instead of decorative score guesses, we built deterministic checks mapped around Workday, Greenhouse, Lever, and Taleo heading taxonomies.",
    detail: "Single-column UTF-8 hierarchy verification at every edit",
  },
  {
    phase: "Phase 03",
    year: "Honest Clarity",
    title: "Replacing generic AI fluff with quantified real impact",
    summary:
      "With Tailor with JD and Resume Roast, Truhired helps candidates turn passive responsibilities into crisp, defensible achievement statements.",
    detail: "Zero hallucinated numbers or brittle keyword-stuffing hacks",
  },
  {
    phase: "Phase 04",
    year: "What Comes Next",
    title: "Opening a transparent merit pipeline for hiring teams",
    summary:
      "Next on our roadmap is connecting verified candidate profiles directly with engineering and product teams searching by demonstrated competency.",
    detail: "Opt-in talent discovery built on real verified skill signals",
  },
];

const BELIEFS: BeliefCard[] = [
  {
    id: "precision",
    number: "01",
    title: "Precision beats buzzwords",
    description:
      "Specific technical scope and verifiable business metrics carry more weight than padded adjectives in every screening room.",
    accent: "#8054F6",
  },
  {
    id: "truth",
    number: "02",
    title: "Speed should never replace truth",
    description:
      "Automation ought to clarify your actual experience quickly—not invent fictional accomplishments you have to defend later.",
    accent: "#36D9E8",
  },
  {
    id: "ownership",
    number: "03",
    title: "Tools should give full ownership",
    description:
      "Export cleanly, publish a live custom resume link, and remove your stored documents whenever you choose—with zero lock-in traps.",
    accent: "#32145F",
  },
  {
    id: "open",
    number: "04",
    title: "Hiring works best in the open",
    description:
      "Candidates perform better when parsing mechanics, role expectations, and scorecard feedback are transparent from the start.",
    accent: "#8054F6",
  },
];

const DISCIPLINES_ROW_A = [
  "Distributed Systems",
  "Product Management",
  "Investment Banking",
  "Clinical Informatics",
  "Cloud Architecture",
  "Enterprise RevOps",
  "UX Engineering",
  "Data Science",
];

const DISCIPLINES_ROW_B = [
  "DevOps & SRE",
  "Operations Strategy",
  "Corporate Finance",
  "Platform Engineering",
  "Growth Analytics",
  "Security Architecture",
  "Technical Program Mgmt",
  "Executive Leadership",
];

function CountUpNumber({ target, suffix, active }: { target: number; suffix: string; active: boolean }) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!active) return;
    if (target === 0) {
      setVal(0);
      return;
    }

    let rafId = 0;
    const duration = 1100;
    const start = performance.now();

    const step = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(Math.round(target * eased));
      if (t < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [active, target]);

  return (
    <>
      {val}
      {suffix}
    </>
  );
}

export default function AboutContent() {
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "register">("register");
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [waitlistModalOpen, setWaitlistModalOpen] = useState(false);

  const heroCopyRef = useRef<HTMLDivElement>(null);
  const bentoRef = useRef<HTMLDivElement>(null);
  const [statsActive, setStatsActive] = useState(false);

  const timelineRef = useRef<HTMLDivElement>(null);
  const [timelineProgress, setTimelineProgress] = useState(0.25);
  const [activeMilestone, setActiveMilestone] = useState(0);

  const compareRef = useRef<HTMLDivElement>(null);
  const [splitPct, setSplitPct] = useState(56);
  const [isDraggingSplit, setIsDraggingSplit] = useState(false);
  const [hasInteractedSplit, setHasInteractedSplit] = useState(false);

  const [hoveredBelief, setHoveredBelief] = useState<string | null>("precision");

  const handleOpenAuth = (mode: "login" | "register") => {
    setAuthMode(mode);
    setAuthModalOpen(true);
  };

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !heroCopyRef.current) {
      setStatsActive(true);
      return;
    }

    gsap.fromTo(
      heroCopyRef.current.children,
      { opacity: 0, y: 22 },
      {
        opacity: 1,
        y: 0,
        duration: 0.72,
        stagger: 0.1,
        ease: "power2.out",
      }
    );

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setStatsActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    if (bentoRef.current) {
      observer.observe(bentoRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let rafId = 0;

    const updateTimeline = () => {
      const el = timelineRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewCenter = window.innerHeight * 0.58;
      const raw = (viewCenter - rect.top) / Math.max(rect.height, 1);
      const clamped = Math.min(Math.max(raw, 0.08), 1);
      setTimelineProgress(clamped);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateTimeline);
    };

    updateTimeline();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (hasInteractedSplit) return;
    let rafId = 0;
    const start = performance.now();

    const gentleSweep = (now: number) => {
      const elapsed = (now - start) / 1000;
      const pct = 52 + Math.sin(elapsed * 1.15) * 16;
      setSplitPct(pct);
      rafId = requestAnimationFrame(gentleSweep);
    };

    rafId = requestAnimationFrame(gentleSweep);
    return () => cancelAnimationFrame(rafId);
  }, [hasInteractedSplit]);

  const updateSplitFromClientX = (clientX: number) => {
    const el = compareRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplitPct(Math.min(Math.max(pct, 14), 86));
  };

  const scrollToTimeline = () => {
    const el = document.getElementById("about-timeline");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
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
            bgcolor: "#FFFFFF",
            pt: { xs: 7, sm: 9, md: 11 },
            pb: { xs: 8, sm: 10, md: 12 },
            position: "relative",
            overflow: "hidden",
          }}
          aria-labelledby="about-heading"
        >
          <Container maxWidth="lg" sx={{ px: { xs: 2.5, sm: 3 } }}>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "1.05fr 0.95fr" },
                gap: { xs: 6, md: 7 },
                alignItems: "center",
              }}
            >
              <Box ref={heroCopyRef}>
                <Typography
                  sx={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "0.78rem",
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "#8054F6",
                    mb: 2,
                  }}
                >
                  About Truhired
                </Typography>

                <Typography
                  id="about-heading"
                  variant="h1"
                  sx={{
                    fontFamily: "var(--font-heading)",
                    fontSize: { xs: "2.25rem", sm: "3rem", md: "3.55rem" },
                    fontWeight: 800,
                    lineHeight: 1.08,
                    letterSpacing: "-0.03em",
                    color: "#32145F",
                    mb: 3,
                  }}
                >
                  Fixing the silent gap between{" "}
                  <Box
                    component="span"
                    sx={{
                      color: "#8054F6",
                      position: "relative",
                      display: "inline-block",
                    }}
                  >
                    great talent
                    <Box
                      component="span"
                      sx={{
                        position: "absolute",
                        left: 0,
                        bottom: 2,
                        height: "4px",
                        bgcolor: "#36D9E8",
                        borderRadius: "2px",
                        animation: "aboutUnderlineWipe 1.1s cubic-bezier(0.22, 1, 0.36, 1) forwards",
                        "@keyframes aboutUnderlineWipe": {
                          "0%": { width: "0%" },
                          "100%": { width: "100%" },
                        },
                      }}
                    />
                  </Box>{" "}
                  and real offers.
                </Typography>

                <Typography
                  sx={{
                    fontFamily: "var(--font-body)",
                    fontSize: { xs: "0.98rem", sm: "1.06rem" },
                    lineHeight: 1.66,
                    color: "#5B4B7A",
                    maxWidth: 520,
                    mb: 4,
                  }}
                >
                  Most rejections happen before a human ever reads your story. Truhired
                  combines deterministic ATS parser transparency with crisp editorial craft so
                  candidates can present verifiable experience without rewriting from scratch.
                </Typography>

                <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 2 }}>
                  <Button
                    variant="contained"
                    endIcon={<ArrowForwardIcon sx={{ fontSize: "16px !important" }} />}
                    onClick={() => handleOpenAuth("register")}
                    sx={{
                      px: 3.2,
                      py: 1.3,
                      borderRadius: "10px",
                      fontFamily: "var(--font-heading)",
                      fontSize: "0.9rem",
                      fontWeight: 700,
                      textTransform: "none",
                      bgcolor: "#32145F",
                      color: "#FFFFFF",
                      "&:hover": {
                        bgcolor: "#8054F6",
                        transform: "translateY(-2px)",
                      },
                      transition: "all 0.22s ease",
                    }}
                  >
                    Start building free
                  </Button>

                  <Button
                    variant="outlined"
                    onClick={scrollToTimeline}
                    sx={{
                      px: 2.8,
                      py: 1.25,
                      borderRadius: "10px",
                      fontFamily: "var(--font-heading)",
                      fontSize: "0.88rem",
                      fontWeight: 600,
                      textTransform: "none",
                      color: "#32145F",
                      borderColor: "rgba(50, 20, 95, 0.2)",
                      "&:hover": {
                        borderColor: "#8054F6",
                        bgcolor: "#F7F5FF",
                      },
                    }}
                  >
                    Read our journey
                  </Button>
                </Box>
              </Box>

              <Box
                ref={bentoRef}
                sx={{
                  position: "relative",
                  display: "grid",
                  gridTemplateColumns: "repeat(2, 1fr)",
                  gap: 2.25,
                }}
              >
                {STAT_TILES.map((tile, idx) => (
                  <Box
                    key={tile.id}
                    sx={{
                      p: { xs: 2.5, sm: 3 },
                      borderRadius: "18px",
                      bgcolor: tile.bg,
                      border: tile.border,
                      transform: idx % 2 === 1 ? { md: "translateY(18px)" } : "none",
                      transition: "transform 0.3s cubic-bezier(0.22, 1, 0.36, 1)",
                      "&:hover": {
                        transform:
                          idx % 2 === 1
                            ? { xs: "translateY(-4px)", md: "translateY(12px)" }
                            : "translateY(-6px)",
                      },
                    }}
                  >
                    <Typography
                      sx={{
                        fontFamily: "var(--font-heading)",
                        fontSize: { xs: "2.15rem", sm: "2.65rem" },
                        fontWeight: 800,
                        letterSpacing: "-0.03em",
                        lineHeight: 1.05,
                        color: tile.textColor,
                        mb: 1,
                      }}
                    >
                      <CountUpNumber
                        target={tile.target}
                        suffix={tile.suffix}
                        active={statsActive}
                      />
                    </Typography>

                    <Typography
                      sx={{
                        fontFamily: "var(--font-heading)",
                        fontSize: "0.94rem",
                        fontWeight: 700,
                        color: tile.textColor,
                        mb: 0.5,
                      }}
                    >
                      {tile.label}
                    </Typography>

                    <Typography
                      sx={{
                        fontFamily: "var(--font-body)",
                        fontSize: "0.78rem",
                        lineHeight: 1.45,
                        color: tile.subColor,
                      }}
                    >
                      {tile.sublabel}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>
          </Container>
        </Box>

        <Box
          id="about-timeline"
          component="section"
          sx={{
            bgcolor: "#F7F5FF",
            py: { xs: 8, sm: 10, md: 12 },
            position: "relative",
          }}
        >
          <Container maxWidth="lg" sx={{ px: { xs: 2.5, sm: 3 } }}>
            <Box sx={{ textAlign: "center", maxWidth: 680, mx: "auto", mb: { xs: 6, md: 8 } }}>
              <Typography
                sx={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "0.78rem",
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "#8054F6",
                  mb: 1.5,
                }}
              >
                How We Evolved
              </Typography>
              <Typography
                variant="h2"
                sx={{
                  fontFamily: "var(--font-heading)",
                  fontWeight: 800,
                  fontSize: { xs: "2rem", sm: "2.55rem", md: "2.95rem" },
                  letterSpacing: "-0.03em",
                  lineHeight: 1.12,
                  color: "#32145F",
                }}
              >
                Built step by step around real bottlenecks.
              </Typography>
            </Box>

            <Box
              ref={timelineRef}
              sx={{
                position: "relative",
                maxWidth: 880,
                mx: "auto",
                pl: { xs: 4, sm: 6 },
              }}
            >
              <Box
                sx={{
                  position: "absolute",
                  left: { xs: 11, sm: 15 },
                  top: 8,
                  bottom: 8,
                  width: "3px",
                  borderRadius: "999px",
                  bgcolor: "rgba(50, 20, 95, 0.12)",
                  overflow: "hidden",
                }}
              >
                <Box
                  sx={{
                    width: "100%",
                    height: `${Math.round(timelineProgress * 100)}%`,
                    bgcolor: "#8054F6",
                    borderRadius: "999px",
                    transition: "height 0.12s linear",
                  }}
                />
              </Box>

              <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
                {MILESTONES.map((item, idx) => {
                  const selected = idx === activeMilestone;
                  const reached = timelineProgress >= (idx + 0.5) / MILESTONES.length;

                  return (
                    <Box
                      key={item.phase}
                      onClick={() => setActiveMilestone(idx)}
                      sx={{
                        position: "relative",
                        cursor: "pointer",
                      }}
                    >
                      <Box
                        sx={{
                          position: "absolute",
                          left: { xs: -29, sm: -41 },
                          top: 26,
                          width: 15,
                          height: 15,
                          borderRadius: "50%",
                          bgcolor: selected ? "#36D9E8" : reached ? "#8054F6" : "#FFFFFF",
                          border: "3px solid #32145F",
                          transform: selected ? "scale(1.25)" : "scale(1)",
                          transition: "all 0.25s ease",
                        }}
                      />

                      <Box
                        sx={{
                          p: { xs: 2.75, sm: 3.5 },
                          borderRadius: "16px",
                          bgcolor: selected ? "#32145F" : "#FFFFFF",
                          border: selected
                            ? "1px solid #32145F"
                            : "1px solid rgba(50, 20, 95, 0.1)",
                          transition: "all 0.3s cubic-bezier(0.22, 1, 0.36, 1)",
                          "&:hover": {
                            borderColor: "#8054F6",
                            transform: "translateX(4px)",
                          },
                        }}
                      >
                        <Box
                          sx={{
                            display: "flex",
                            flexWrap: "wrap",
                            alignItems: "center",
                            justifyContent: "space-between",
                            gap: 1,
                            mb: 1,
                          }}
                        >
                          <Typography
                            sx={{
                              fontFamily: "var(--font-heading)",
                              fontSize: "0.75rem",
                              fontWeight: 700,
                              letterSpacing: "0.08em",
                              textTransform: "uppercase",
                              color: selected ? "#36D9E8" : "#8054F6",
                            }}
                          >
                            {item.phase} · {item.year}
                          </Typography>

                          <Typography
                            sx={{
                              fontFamily: "var(--font-body)",
                              fontSize: "0.76rem",
                              fontWeight: 600,
                              color: selected
                                ? "rgba(255, 255, 255, 0.72)"
                                : "#5B4B7A",
                            }}
                          >
                            {item.detail}
                          </Typography>
                        </Box>

                        <Typography
                          component="h3"
                          sx={{
                            fontFamily: "var(--font-heading)",
                            fontSize: { xs: "1.18rem", sm: "1.35rem" },
                            fontWeight: 700,
                            lineHeight: 1.25,
                            color: selected ? "#FFFFFF" : "#32145F",
                            mb: 1,
                          }}
                        >
                          {item.title}
                        </Typography>

                        <Typography
                          sx={{
                            fontFamily: "var(--font-body)",
                            fontSize: "0.92rem",
                            lineHeight: 1.6,
                            color: selected
                              ? "rgba(255, 255, 255, 0.8)"
                              : "#5B4B7A",
                          }}
                        >
                          {item.summary}
                        </Typography>
                      </Box>
                    </Box>
                  );
                })}
              </Box>
            </Box>
          </Container>
        </Box>

        <Box
          component="section"
          sx={{
            bgcolor: "#32145F",
            color: "#FFFFFF",
            py: { xs: 8, sm: 10, md: 12 },
          }}
        >
          <Container maxWidth="lg" sx={{ px: { xs: 2.5, sm: 3 } }}>
            <Box
              sx={{
                display: "flex",
                flexDirection: { xs: "column", md: "row" },
                justifyContent: "space-between",
                alignItems: { xs: "flex-start", md: "flex-end" },
                gap: 3,
                mb: 5,
              }}
            >
              <Box sx={{ maxWidth: 600 }}>
                <Typography
                  sx={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "0.78rem",
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "#36D9E8",
                    mb: 1.5,
                  }}
                >
                  Interactive Transformation
                </Typography>
                <Typography
                  variant="h2"
                  sx={{
                    fontFamily: "var(--font-heading)",
                    fontWeight: 800,
                    fontSize: { xs: "1.95rem", sm: "2.45rem", md: "2.8rem" },
                    letterSpacing: "-0.03em",
                    lineHeight: 1.12,
                    color: "#FFFFFF",
                  }}
                >
                  Drag to compare raw drafts against Truhired structure.
                </Typography>
              </Box>

              <Box sx={{ display: "flex", gap: 1 }}>
                {[
                  { label: "Raw Draft", value: 18 },
                  { label: "Split 50/50", value: 50 },
                  { label: "Truhired Standard", value: 84 },
                ].map((preset) => (
                  <ButtonBase
                    key={preset.label}
                    type="button"
                    onClick={() => {
                      setHasInteractedSplit(true);
                      setSplitPct(preset.value);
                    }}
                    sx={{
                      px: 1.6,
                      py: 0.75,
                      borderRadius: "8px",
                      fontFamily: "var(--font-heading)",
                      fontSize: "0.76rem",
                      fontWeight: 600,
                      color: "#FFFFFF",
                      bgcolor: "rgba(255, 255, 255, 0.08)",
                      border: "1px solid rgba(255, 255, 255, 0.16)",
                      "&:hover": {
                        bgcolor: "#8054F6",
                        borderColor: "#36D9E8",
                      },
                    }}
                  >
                    {preset.label}
                  </ButtonBase>
                ))}
              </Box>
            </Box>

            <Box
              ref={compareRef}
              onPointerDown={(e) => {
                setIsDraggingSplit(true);
                setHasInteractedSplit(true);
                updateSplitFromClientX(e.clientX);
              }}
              onPointerMove={(e) => {
                if (!isDraggingSplit) return;
                updateSplitFromClientX(e.clientX);
              }}
              onPointerUp={() => setIsDraggingSplit(false)}
              onPointerCancel={() => setIsDraggingSplit(false)}
              onPointerLeave={() => setIsDraggingSplit(false)}
              sx={{
                position: "relative",
                borderRadius: "20px",
                overflow: "hidden",
                border: "1px solid rgba(128, 84, 246, 0.45)",
                height: { xs: 360, sm: 340, md: 360 },
                userSelect: "none",
                touchAction: "none",
                cursor: "ew-resize",
              }}
            >
              <Box
                sx={{
                  position: "absolute",
                  inset: 0,
                  bgcolor: "#230B48",
                  p: { xs: 3, sm: 4.5, md: 5 },
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <Box>
                  <Typography
                    sx={{
                      fontFamily: "var(--font-heading)",
                      fontSize: "0.74rem",
                      fontWeight: 700,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: "rgba(255, 255, 255, 0.48)",
                      mb: 1.5,
                    }}
                  >
                    Before · Unstructured Draft
                  </Typography>
                  <Typography
                    sx={{
                      fontFamily: "var(--font-heading)",
                      fontSize: { xs: "1.25rem", sm: "1.55rem" },
                      fontWeight: 700,
                      color: "rgba(255, 255, 255, 0.65)",
                      mb: 2,
                      maxWidth: 540,
                    }}
                  >
                    &ldquo;Responsible for working with engineering teams and helping improve platform tasks.&rdquo;
                  </Typography>
                </Box>

                <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" }, gap: 2 }}>
                  {[
                    { title: "Parser Hierarchy", state: "Table text clipped" },
                    { title: "Role Signal Match", state: "Missing target terms" },
                    { title: "Outcome Scope", state: "Zero metrics attached" },
                  ].map((row) => (
                    <Box
                      key={row.title}
                      sx={{
                        p: 1.75,
                        borderRadius: "10px",
                        bgcolor: "rgba(255, 255, 255, 0.04)",
                        border: "1px solid rgba(255, 255, 255, 0.08)",
                      }}
                    >
                      <Typography sx={{ fontSize: "0.72rem", color: "rgba(255, 255, 255, 0.45)", mb: 0.4 }}>
                        {row.title}
                      </Typography>
                      <Typography sx={{ fontSize: "0.85rem", fontWeight: 600, color: "rgba(255, 255, 255, 0.68)" }}>
                        {row.state}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </Box>

              <Box
                sx={{
                  position: "absolute",
                  inset: 0,
                  bgcolor: "#FFFFFF",
                  p: { xs: 3, sm: 4.5, md: 5 },
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  clipPath: `inset(0 ${100 - splitPct}% 0 0)`,
                }}
              >
                <Box>
                  <Typography
                    sx={{
                      fontFamily: "var(--font-heading)",
                      fontSize: "0.74rem",
                      fontWeight: 700,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: "#8054F6",
                      mb: 1.5,
                    }}
                  >
                    After · Truhired Engineering Standard
                  </Typography>
                  <Typography
                    sx={{
                      fontFamily: "var(--font-heading)",
                      fontSize: { xs: "1.25rem", sm: "1.55rem" },
                      fontWeight: 800,
                      color: "#32145F",
                      mb: 2,
                      maxWidth: 580,
                    }}
                  >
                    &ldquo;Architected 14 Go microservices processing 1.4M daily events, cutting p99 API latency by 38%.&rdquo;
                  </Typography>
                </Box>

                <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" }, gap: 2 }}>
                  {[
                    { title: "Parser Hierarchy", state: "99% UTF-8 Clean" },
                    { title: "Role Signal Match", state: "18 / 18 Aligned" },
                    { title: "Outcome Scope", state: "Quantified Proof" },
                  ].map((row) => (
                    <Box
                      key={row.title}
                      sx={{
                        p: 1.75,
                        borderRadius: "10px",
                        bgcolor: "#F7F5FF",
                        border: "1px solid rgba(128, 84, 246, 0.25)",
                      }}
                    >
                      <Typography sx={{ fontSize: "0.72rem", color: "#5B4B7A", mb: 0.4 }}>
                        {row.title}
                      </Typography>
                      <Typography sx={{ fontSize: "0.85rem", fontWeight: 800, color: "#32145F" }}>
                        {row.state}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </Box>

              <Box
                sx={{
                  position: "absolute",
                  top: 0,
                  bottom: 0,
                  left: `${splitPct}%`,
                  transform: "translateX(-50%)",
                  width: "3px",
                  bgcolor: "#36D9E8",
                  zIndex: 5,
                  pointerEvents: "none",
                }}
              >
                <Box
                  sx={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    width: 40,
                    height: 40,
                    borderRadius: "50%",
                    bgcolor: "#36D9E8",
                    color: "#32145F",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 6px 20px rgba(50, 20, 95, 0.25)",
                  }}
                >
                  <DragIndicatorIcon sx={{ fontSize: 20 }} />
                </Box>
              </Box>
            </Box>
          </Container>
        </Box>

        <Box
          component="section"
          sx={{
            bgcolor: "#FFFFFF",
            py: { xs: 8, sm: 10, md: 12 },
          }}
        >
          <Container maxWidth="lg" sx={{ px: { xs: 2.5, sm: 3 } }}>
            <Box sx={{ textAlign: "center", maxWidth: 660, mx: "auto", mb: { xs: 5, md: 7 } }}>
              <Typography
                sx={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "0.78rem",
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "#8054F6",
                  mb: 1.5,
                }}
              >
                What We Stand For
              </Typography>
              <Typography
                variant="h2"
                sx={{
                  fontFamily: "var(--font-heading)",
                  fontWeight: 800,
                  fontSize: { xs: "2rem", sm: "2.5rem", md: "2.85rem" },
                  letterSpacing: "-0.03em",
                  lineHeight: 1.12,
                  color: "#32145F",
                }}
              >
                Operating principles across every line of code.
              </Typography>
            </Box>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)" },
                gap: 3,
              }}
            >
              {BELIEFS.map((item) => {
                const isActive = hoveredBelief === item.id;
                return (
                  <Box
                    key={item.id}
                    onMouseEnter={() => setHoveredBelief(item.id)}
                    sx={{
                      p: { xs: 3, sm: 4 },
                      borderRadius: "18px",
                      bgcolor: isActive ? "#F7F5FF" : "#FFFFFF",
                      border: isActive
                        ? "1.5px solid #8054F6"
                        : "1px solid rgba(50, 20, 95, 0.12)",
                      transition: "all 0.28s cubic-bezier(0.22, 1, 0.36, 1)",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      gap: 2.5,
                    }}
                  >
                    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <Box
                        sx={{
                          width: 44,
                          height: 44,
                          borderRadius: "10px",
                          bgcolor: isActive ? "#32145F" : "#F7F5FF",
                          color: isActive ? "#36D9E8" : "#32145F",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontFamily: "var(--font-heading)",
                          fontWeight: 700,
                          fontSize: "0.88rem",
                          transition: "all 0.25s ease",
                        }}
                      >
                        {item.number}
                      </Box>

                      <Box sx={{ display: "flex", alignItems: "flex-end", gap: "4px", height: 22 }}>
                        {[10, 18, 13, 22].map((h, barIdx) => (
                          <Box
                            key={barIdx}
                            sx={{
                              width: "4px",
                              borderRadius: "2px",
                              height: isActive ? `${h}px` : `${Math.max(6, h - 6)}px`,
                              bgcolor: isActive ? item.accent : "rgba(50, 20, 95, 0.16)",
                              transition: `height 0.3s ease ${barIdx * 0.05}s, background-color 0.25s ease`,
                            }}
                          />
                        ))}
                      </Box>
                    </Box>

                    <Box>
                      <Typography
                        component="h3"
                        sx={{
                          fontFamily: "var(--font-heading)",
                          fontWeight: 800,
                          fontSize: { xs: "1.2rem", sm: "1.35rem" },
                          color: "#32145F",
                          mb: 1,
                        }}
                      >
                        {item.title}
                      </Typography>

                      <Typography
                        sx={{
                          fontFamily: "var(--font-body)",
                          fontSize: "0.94rem",
                          lineHeight: 1.62,
                          color: "#5B4B7A",
                        }}
                      >
                        {item.description}
                      </Typography>
                    </Box>
                  </Box>
                );
              })}
            </Box>
          </Container>
        </Box>

        <Box
          component="section"
          sx={{
            bgcolor: "#F7F5FF",
            py: { xs: 6, sm: 7 },
            overflow: "hidden",
            borderTop: "1px solid rgba(50, 20, 95, 0.06)",
            borderBottom: "1px solid rgba(50, 20, 95, 0.06)",
          }}
        >
          <Container maxWidth="lg" sx={{ px: { xs: 2.5, sm: 3 }, mb: 3.5 }}>
            <Typography
              sx={{
                fontFamily: "var(--font-heading)",
                fontSize: "0.76rem",
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#5B4B7A",
                textAlign: "center",
              }}
            >
              Crafted for real teams across disciplines
            </Typography>
          </Container>

          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <Box
              sx={{
                display: "flex",
                width: "max-content",
                gap: 2,
                animation: "aboutMarqueeLeft 28s linear infinite",
                "@keyframes aboutMarqueeLeft": {
                  "0%": { transform: "translateX(0%)" },
                  "100%": { transform: "translateX(-50%)" },
                },
              }}
            >
              {[...DISCIPLINES_ROW_A, ...DISCIPLINES_ROW_A].map((role, idx) => (
                <Box
                  key={idx}
                  sx={{
                    px: 3,
                    py: 1.35,
                    borderRadius: "10px",
                    bgcolor: "#FFFFFF",
                    border: "1px solid rgba(50, 20, 95, 0.1)",
                    color: "#32145F",
                    fontFamily: "var(--font-heading)",
                    fontSize: "0.9rem",
                    fontWeight: 700,
                    whiteSpace: "nowrap",
                  }}
                >
                  {role}
                </Box>
              ))}
            </Box>

            <Box
              sx={{
                display: "flex",
                width: "max-content",
                gap: 2,
                animation: "aboutMarqueeRight 32s linear infinite",
                "@keyframes aboutMarqueeRight": {
                  "0%": { transform: "translateX(-50%)" },
                  "100%": { transform: "translateX(0%)" },
                },
              }}
            >
              {[...DISCIPLINES_ROW_B, ...DISCIPLINES_ROW_B].map((role, idx) => (
                <Box
                  key={idx}
                  sx={{
                    px: 3,
                    py: 1.35,
                    borderRadius: "10px",
                    bgcolor: "#32145F",
                    color: "#FFFFFF",
                    fontFamily: "var(--font-heading)",
                    fontSize: "0.9rem",
                    fontWeight: 600,
                    whiteSpace: "nowrap",
                  }}
                >
                  {role}
                </Box>
              ))}
            </Box>
          </Box>
        </Box>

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
