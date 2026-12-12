"use client";

import React, { useState, useEffect, useRef } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import Chip from "@mui/material/Chip";
import Dialog from "@mui/material/Dialog";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import CloseIcon from "@mui/icons-material/Close";
import gsap from "gsap";
import { CheckCircleIcon } from "./Icons";

interface HeroProps {
  onOpenAuth: (mode: "login" | "register") => void;
  onExploreTools: () => void;
}

export interface ResumeTemplate {
  id: string;
  name: string;
  industry: string;
  industryTag: string;
  targetRoles: string[];
  atsScore: number;
  passRate: string;
  accentColor: string;
  accentBg: string;
  candidateName: string;
  headlineRole: string;
  experienceBullets: string[];
  technicalSkills: string[];
  benefits: {
    title: string;
    description: string;
  }[];
  atsCompatibility: string[];
  bestFor: string;
}

export const RESUME_TEMPLATES: ResumeTemplate[] = [
  {
    id: "tech-engineer",
    name: "The Technical Specialist",
    industry: "Software Engineering & Cloud Architecture",
    industryTag: "Tech & Systems",
    targetRoles: [
      "Staff / Senior Software Engineer",
      "Cloud Solutions Architect",
      "DevOps / SRE Lead",
      "Fullstack Developer",
    ],
    atsScore: 99,
    passRate: "99% High Parse Reliability",
    accentColor: "#8054F6",
    accentBg: "#F1ECFE",
    candidateName: "Alex R. Chen",
    headlineRole: "Staff Distributed Systems Engineer",
    experienceBullets: [
      "Architected 14 event-driven Go microservices processing 1.4M daily Kafka events, lowering p99 API latency by 38%.",
      "Spearheaded multi-region Kubernetes migration across AWS EKS, slashing idle compute overhead by $180K/year.",
      "Established automated CI/CD security gating and unit-testing framework, reducing prod rollback rate from 4.2% to 0.08%.",
    ],
    technicalSkills: [
      "Go",
      "Kubernetes",
      "AWS / GCP",
      "Apache Kafka",
      "Distributed Systems",
      "PostgreSQL",
      "Docker",
      "Terraform",
    ],
    benefits: [
      {
        title: "Optimized Skill Matrix Taxonomy",
        description:
          "Algorithmic parsers (Workday, Greenhouse) extract technical competencies directly without nested table truncation.",
      },
      {
        title: "Quantified Metric-First Syntax",
        description:
          "Pre-formatted with [Action Verb + Quantified Number + Business Impact] structure preferred by tech talent screeners.",
      },
      {
        title: "Single-Column Linear Parser Flow",
        description:
          "Eliminates floating text frames, graphical meter bars, and unreadable multi-column formatting traps.",
      },
      {
        title: "Clean Developer Taxonomy",
        description:
          "Recognized hyperlinks for GitHub, live product portfolio, and technical patent repositories.",
      },
    ],
    atsCompatibility: [
      "Workday ATS Certified",
      "Greenhouse Verified",
      "Lever Compliant",
      "Taleo Safe",
    ],
    bestFor:
      "Mid, Senior, and Staff Engineers who need dense, metric-rich accomplishments without layout parsing dropouts.",
  },
  {
    id: "executive-minimalist",
    name: "The Executive Leader",
    industry: "Executive Management & Operations",
    industryTag: "Leadership & Strategy",
    targetRoles: [
      "VP of Engineering / Product",
      "Chief Operating Officer",
      "Managing Director",
      "Head of Operations",
    ],
    atsScore: 98,
    passRate: "98% Enterprise Verified",
    accentColor: "#32145F",
    accentBg: "#F7F5FF",
    candidateName: "Sarah M. Jenkins",
    headlineRole: "Vice President of Global Operations",
    experienceBullets: [
      "Directed 180-person international business unit generating $48M in ARR with 114% net revenue retention across FY24.",
      "Restructured cross-departmental supply chain workflows, accelerating order fulfillment cycle time by 28%.",
      "Formulated corporate governance policies and presented quarterly operational KPIs directly to the Board of Directors.",
    ],
    technicalSkills: [
      "P&L Management ($50M+)",
      "Organizational Strategy",
      "Cross-Functional Scaling",
      "Executive Board Reporting",
      "M&A Due Diligence",
    ],
    benefits: [
      {
        title: "Dignified Executive Header Hierarchy",
        description:
          "Immediate visibility for board governance, enterprise P&L scope, and organization scale.",
      },
      {
        title: "High-Contrast Reader Skimmability",
        description:
          "Engineered for the 6-second executive recruiter review while guaranteeing 100% UTF-8 digital parsing.",
      },
      {
        title: "Strict Single-Stream Structure",
        description:
          "Prevents executive search algorithms from scrambling multiple career appointments or board titles.",
      },
      {
        title: "Standard Academic & Credential Hierarchy",
        description:
          "Clean recognition of MBA, Executive Certifications, and top-tier institutional credentials.",
      },
    ],
    atsCompatibility: [
      "Korn Ferry Executive Tested",
      "Workday Verified",
      "Heidrick & Struggles Ready",
      "Taleo Compliant",
    ],
    bestFor:
      "Executives, Directors, and Founders with 10+ years of high-stakes leadership requiring commanding visual presence.",
  },
  {
    id: "finance-banking",
    name: "The Corporate Finance Pro",
    industry: "Investment Banking & Private Equity",
    industryTag: "Finance & Advisory",
    targetRoles: [
      "Investment Banking Associate / VP",
      "Private Equity Analyst",
      "FP&A Finance Director",
      "Management Consultant",
    ],
    atsScore: 97,
    passRate: "97% Wall Street Tested",
    accentColor: "#36D9E8",
    accentBg: "#E4FAFD",
    candidateName: "David K. Vance, CFA",
    headlineRole: "Vice President, Mergers & Acquisitions",
    experienceBullets: [
      "Executed 7 sell-side M&A and capital advisory transactions aggregating $1.85B in total enterprise transaction value.",
      "Constructed dynamic 3-statement LBO and DCF valuation models to validate equity purchase pricing for committee review.",
      "Managed deal process from initial confidential information memorandum (CIM) through closing diligence and SPA negotiation.",
    ],
    technicalSkills: [
      "LBO / DCF Valuation Modeling",
      "M&A Advisory ($1B+)",
      "Capital Restructuring",
      "SEC Filings (10-K, 10-Q)",
      "Bloomberg Terminal",
      "FactSet",
    ],
    benefits: [
      {
        title: "Conservative Wall Street Typography",
        description:
          "Traditional, authoritative typographic proportions meeting rigorous investment bank standards.",
      },
      {
        title: "Audit-Proof Deal Calling Hierarchy",
        description:
          "Allows transaction sizes and deal values to be parsed cleanly without table delimiter bugs.",
      },
      {
        title: "Certified Financial Credential Prominence",
        description:
          "CFA, CPA, Series 7/79 designations immediately parsed into executive recruiter databases.",
      },
      {
        title: "Standard Date & Tenure Formatting",
        description:
          "Month/Year standard formatting that passes automatic career gap calculators without false flags.",
      },
    ],
    atsCompatibility: [
      "Goldman / Morgan Stanley ATS Ready",
      "Workday Verified",
      "BrassRing Compliant",
      "Taleo Safe",
    ],
    bestFor:
      "Finance professionals, investment bankers, and consultants who need strict compliance and traditional elegance.",
  },
  {
    id: "product-growth",
    name: "The Product & Growth Strategist",
    industry: "Product Management & UX Innovation",
    industryTag: "Product & Growth",
    targetRoles: [
      "Senior / Principal Product Manager",
      "Head of Product Growth",
      "Product Strategy Director",
      "UX Product Strategist",
    ],
    atsScore: 98,
    passRate: "98% Silicon Valley Tested",
    accentColor: "#8054F6",
    accentBg: "#F1ECFE",
    candidateName: "Maya Lin",
    headlineRole: "Senior Product Manager — Growth & Retention",
    experienceBullets: [
      "Spearheaded user onboarding redesign that expanded Day-30 free-to-paid trial conversion by 26% across 350K monthly users.",
      "Synthesized quantitative Amplitude telemetry and qualitative user surveys to prioritize high-velocity quarterly roadmap.",
      "Orchestrated cross-functional squad of 12 engineers, 2 UX designers, and dedicated data scientist across 6 sprint cycles.",
    ],
    technicalSkills: [
      "Product Lifecycle Management",
      "A/B Experimentation",
      "User Cohort Telemetry",
      "Roadmap Prioritization",
      "SQL & Amplitude Analytics",
      "Agile / Scrum Delivery",
    ],
    benefits: [
      {
        title: "KPI & Metric Emphasis Formatting",
        description:
          "Structured to highlight conversion rates, ARR impact, and active user retention metrics.",
      },
      {
        title: "Cross-Functional Methodology Blocks",
        description:
          "Clear tagging for agile ceremonies, user research methodologies, and quantitative telemetry.",
      },
      {
        title: "Dual-Pass Readability",
        description:
          "Scored for 100% automated parsing while providing engaging section rhythm for hiring design leaders.",
      },
      {
        title: "Portfolio & Case Study Integration",
        description:
          "Standardized URL taxonomy for live product demos, Figma design systems, and published case studies.",
      },
    ],
    atsCompatibility: [
      "Greenhouse 100%",
      "Lever Certified",
      "Workday Verified",
      "SmartRecruiters Ready",
    ],
    bestFor:
      "Product managers, growth leads, and UX leaders who want to showcase concrete product metrics and vision.",
  },
  {
    id: "healthcare-clinical",
    name: "The Healthcare & Clinical Pro",
    industry: "Clinical Medicine & Health Informatics",
    industryTag: "Healthcare & Biotech",
    targetRoles: [
      "Clinical Director / MD",
      "Nurse Practitioner Lead",
      "Biotech Regulatory Affairs",
      "Health Informatics Specialist",
    ],
    atsScore: 99,
    passRate: "99% Hospital System Certified",
    accentColor: "#36D9E8",
    accentBg: "#E4FAFD",
    candidateName: "Dr. Elena Rostova, MD",
    headlineRole: "Director of Clinical Informatics & Quality Care",
    experienceBullets: [
      "Oversaw clinical protocol implementation across 320-bed regional hospital, reducing 30-day readmission by 18.4%.",
      "Standardized EHR clinical documentation workflows, decreasing physician chart completion time by 42 minutes/shift.",
      "Authored 5 peer-reviewed clinical studies on AI-assisted diagnostic triaging published in leading healthcare journals.",
    ],
    technicalSkills: [
      "Clinical Quality Protocols",
      "Epic EHR System Architecture",
      "HIPAA / FDA Compliance",
      "Health Informatics",
      "Medical Board Governance",
      "Clinical Trial Oversight",
    ],
    benefits: [
      {
        title: "Dedicated Licensure & Certification Header",
        description:
          "Positions medical state licenses, NPI numbers, and DEA registrations at the very top for automated verification.",
      },
      {
        title: "Publication & Clinical Trial Indexing",
        description:
          "Structured bibliography sections that parse without triggering delimiter syntax errors in hospital ATS engines.",
      },
      {
        title: "Hospital & Rotation Chronology",
        description:
          "Standardized institutional taxonomy recognizing residency, fellowship, and administrative leadership.",
      },
      {
        title: "Accredited Board Recognition",
        description:
          "Ensures medical board credentials and specialized clinical fellowships are extracted cleanly.",
      },
    ],
    atsCompatibility: [
      "Epic Systems Compliant",
      "Cerner / Oracle Health Ready",
      "Workday Hospital Tested",
      "Taleo Healthcare Verified",
    ],
    bestFor:
      "Physicians, clinical researchers, nursing directors, and healthcare executives requiring comprehensive credentialing.",
  },
  {
    id: "sales-revops",
    name: "The Enterprise Revenue Closer",
    industry: "B2B Enterprise SaaS & Revenue Operations",
    industryTag: "Sales & RevOps",
    targetRoles: [
      "Enterprise Account Executive (AE)",
      "VP of Sales / Chief Revenue Officer",
      "Director of Revenue Operations",
      "Strategic Partnerships Director",
    ],
    atsScore: 97,
    passRate: "97% Quota Verified",
    accentColor: "#32145F",
    accentBg: "#F7F5FF",
    candidateName: "Marcus Thorne",
    headlineRole: "Principal Enterprise Account Executive",
    experienceBullets: [
      "Delivered $4.2M in new ARR closing Fortune 500 contracts, attaining 148% of annual quota in FY24.",
      "Spearheaded expansion into the Financial Services vertical, orchestrating multi-year enterprise platform agreements.",
      "Ranked #1 Enterprise AE nationwide out of 65 sales team members with an average deal contract value of $380K.",
    ],
    technicalSkills: [
      "MEDDICC Sales Methodology",
      "Enterprise Contract Negotiation",
      "Salesforce & Clari Forecasting",
      "Executive C-Level Prospecting",
      "Pipeline Generation ($12M+)",
      "Strategic Key Account Growth",
    ],
    benefits: [
      {
        title: "Quota Attainment Callout Architecture",
        description:
          "Engineered specifically so percentage quota numbers and closed ARR figures are immediately extracted into recruiter screens.",
      },
      {
        title: "Sales Methodology Recognition",
        description:
          "MEDDICC, Challenger, and Solution Selling keywords structured for immediate search taxonomy discovery.",
      },
      {
        title: "Enterprise Deal Size Hierarchy",
        description:
          "Formats average contract value (ACV) and total contract value (TCV) milestones without complex formatting errors.",
      },
      {
        title: "Clean Pipeline & Territory Metrics",
        description:
          "Dedicated space for territory ramp, lead conversion rates, and multi-threaded stakeholder management.",
      },
    ],
    atsCompatibility: [
      "Salesforce Talent Ready",
      "Greenhouse Verified",
      "Workday Compliant",
      "Lever Safe",
    ],
    bestFor:
      "Sales closers, revenue leaders, and account directors who need their revenue numbers and quota achievements to stand out.",
  },
];

const ORBIT_TEMPLATES: ResumeTemplate[] = [
  ...RESUME_TEMPLATES,
  ...RESUME_TEMPLATES,
];

const HERO_TYPING_PHRASES = [
  "a stronger resume.",
  "clean ATS structure.",
  "tailored role proof.",
  "honest career clarity.",
];

export default function Hero({ onOpenAuth, onExploreTools }: HeroProps) {
  const [selectedTemplate, setSelectedTemplate] = useState<ResumeTemplate | null>(null);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [typedText, setTypedText] = useState(HERO_TYPING_PHRASES[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  const headlineRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const phaseRef = useRef<number>(0);
  const momentumRef = useRef<number>(0);
  const dragLastX = useRef<number | null>(null);
  const dragMovedRef = useRef<boolean>(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const currentPhrase = HERO_TYPING_PHRASES[phraseIndex];

    if (!isDeleting && typedText === currentPhrase) {
      const pauseTimer = setTimeout(() => setIsDeleting(true), 1850);
      return () => clearTimeout(pauseTimer);
    }

    if (isDeleting && typedText === "") {
      const nextTimer = setTimeout(() => {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % HERO_TYPING_PHRASES.length);
      }, 280);
      return () => clearTimeout(nextTimer);
    }

    const delay = isDeleting ? 34 : 58;
    const stepTimer = setTimeout(() => {
      if (isDeleting) {
        setTypedText((prev) => prev.slice(0, -1));
      } else {
        setTypedText(currentPhrase.slice(0, typedText.length + 1));
      }
    }, delay);

    return () => clearTimeout(stepTimer);
  }, [typedText, isDeleting, phraseIndex]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !headlineRef.current) return;

    gsap.fromTo(
      headlineRef.current.children,
      { opacity: 0, y: 18 },
      {
        opacity: 1,
        y: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power2.out",
      }
    );
  }, []);

  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();
    const total = ORBIT_TEMPLATES.length;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const positionCards = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!prefersReduced && !selectedTemplate) {
        phaseRef.current += dt * 0.24;
      }

      if (Math.abs(momentumRef.current) > 0.0001) {
        phaseRef.current += momentumRef.current;
        momentumRef.current *= Math.pow(0.06, dt);
      } else {
        momentumRef.current = 0;
      }

      const stageWidth = stageRef.current?.clientWidth || window.innerWidth;
      const isCompact = stageWidth < 640;
      const isTablet = stageWidth >= 640 && stageWidth < 960;

      const radius = isCompact ? 760 : isTablet ? 1140 : 1480;
      const angleStepDeg = isCompact ? 21 : isTablet ? 15.5 : 12.6;
      const angleStepRad = (angleStepDeg * Math.PI) / 180;

      const phase = phaseRef.current;

      for (let i = 0; i < total; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        let offset = ((i - phase) % total + total) % total;
        if (offset > total / 2) offset -= total;

        const absOffset = Math.abs(offset);
        if (absOffset > 4.2) {
          el.style.opacity = "0";
          el.style.pointerEvents = "none";
          continue;
        }

        const angleRad = offset * angleStepRad;
        const rotDeg = offset * angleStepDeg;
        const x = radius * Math.sin(angleRad);
        const y = radius * (1 - Math.cos(angleRad));

        const fadeEdge = absOffset > 3.2 ? Math.max(0, 1 - (absOffset - 3.2)) : 1;

        el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${rotDeg.toFixed(2)}deg)`;
        el.style.zIndex = String(30 - Math.round(absOffset * 4));
        el.style.opacity = fadeEdge.toFixed(3);
        el.style.pointerEvents = fadeEdge > 0.2 ? "auto" : "none";
      }

      rafId = requestAnimationFrame(positionCards);
    };

    rafId = requestAnimationFrame(positionCards);
    return () => cancelAnimationFrame(rafId);
  }, [selectedTemplate]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragLastX.current = e.clientX;
    dragMovedRef.current = false;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragLastX.current === null) return;
    const dx = e.clientX - dragLastX.current;
    if (Math.abs(dx) > 4) {
      dragMovedRef.current = true;
    }
    const deltaSlots = -dx / 280;
    phaseRef.current += deltaSlots;
    momentumRef.current = deltaSlots * 0.45;
    dragLastX.current = e.clientX;
  };

  const handlePointerEnd = () => {
    dragLastX.current = null;
  };

  return (
    <Box
      component="section"
      id="hero"
      sx={{
        width: "100%",
        bgcolor: "#FFFFFF",
        pt: { xs: 14, sm: 16, md: 18 },
        pb: 0,
        position: "relative",
        overflow: "hidden",
      }}
      aria-labelledby="hero-heading"
    >
      <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3 }, position: "relative", zIndex: 2 }}>
        <Box
          ref={headlineRef}
          sx={{
            textAlign: "center",
            maxWidth: 780,
            mx: "auto",
            mb: { xs: 5, sm: 6, md: 7 },
          }}
        >
          <Typography
            sx={{
              fontFamily: "var(--font-body)",
              fontSize: "0.86rem",
              fontWeight: 500,
              letterSpacing: "0.02em",
              color: "#5B4B7A",
              mb: 2,
            }}
          >
            Truhired Resume Studio
          </Typography>

          <Typography
            id="hero-heading"
            variant="h1"
            sx={{
              fontFamily: "var(--font-heading)",
              fontSize: { xs: "2.3rem", sm: "3.35rem", md: "4.15rem" },
              fontWeight: 700,
              lineHeight: 1.07,
              letterSpacing: "-0.03em",
              color: "#32145F",
              minHeight: { xs: "5rem", sm: "7.2rem", md: "8.9rem" },
              mb: 3.5,
            }}
          >
            Your next opportunity starts
            <br />
            with{" "}
            <Box
              component="span"
              sx={{
                color: "#8054F6",
              }}
            >
              {typedText}
            </Box>
            <Box
              component="span"
              aria-hidden="true"
              sx={{
                display: "inline-block",
                width: { xs: "2.5px", md: "3.5px" },
                height: "0.86em",
                ml: "4px",
                verticalAlign: "-0.09em",
                borderRadius: "2px",
                bgcolor: "#36D9E8",
                animation: "heroCaretBlink 0.9s steps(2, start) infinite",
                "@keyframes heroCaretBlink": {
                  "0%, 100%": { opacity: 1 },
                  "50%": { opacity: 0 },
                },
              }}
            />
          </Typography>

          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: 2,
              flexWrap: "wrap",
            }}
          >
            <Button
              variant="outlined"
              onClick={() => onOpenAuth("register")}
              endIcon={<ChevronRightIcon sx={{ fontSize: "17px !important", ml: -0.4 }} />}
              sx={{
                px: 2.8,
                py: 0.95,
                borderRadius: 9999,
                fontFamily: "var(--font-heading)",
                fontSize: "0.88rem",
                fontWeight: 600,
                textTransform: "none",
                bgcolor: "#FFFFFF",
                color: "#32145F",
                border: "1px solid rgba(50, 20, 95, 0.18)",
                transition: "all 0.25s ease",
                "&:hover": {
                  bgcolor: "#8054F6",
                  color: "#FFFFFF",
                  borderColor: "#8054F6",
                  transform: "translateY(-1px)",
                },
              }}
            >
              Get started
            </Button>

            <Button
              variant="text"
              onClick={onExploreTools}
              sx={{
                px: 1.5,
                py: 0.95,
                borderRadius: 9999,
                fontFamily: "var(--font-body)",
                fontSize: "0.88rem",
                fontWeight: 500,
                textTransform: "none",
                color: "#5B4B7A",
                "&:hover": {
                  bgcolor: "transparent",
                  color: "#32145F",
                },
              }}
            >
              Explore tools
            </Button>
          </Box>
        </Box>
      </Container>

      <Box
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        onPointerLeave={handlePointerEnd}
        sx={{
          position: "relative",
          width: "100%",
          height: { xs: 360, sm: 410, md: 445 },
          pt: { xs: 1.5, sm: 2.5 },
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
          overflow: "hidden",
          userSelect: "none",
          touchAction: "pan-y",
          cursor: "grab",
          "&:active": { cursor: "grabbing" },
        }}
      >
        <Box
          sx={{
            position: "relative",
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "center",
          }}
        >
          {ORBIT_TEMPLATES.map((tmpl, idx) => (
            <Box
              key={`${tmpl.id}-${idx}`}
              ref={(el: HTMLDivElement | null) => {
                cardRefs.current[idx] = el;
              }}
              onClick={() => {
                if (!dragMovedRef.current) {
                  setSelectedTemplate(tmpl);
                }
              }}
              sx={{
                position: "absolute",
                width: { xs: 235, sm: 270, md: 292 },
                height: { xs: 300, sm: 340, md: 365 },
                cursor: "pointer",
                transformOrigin: "center center",
                willChange: "transform, opacity",
              }}
            >
              <Card
                elevation={0}
                sx={{
                  width: "100%",
                  height: "100%",
                  bgcolor: tmpl.accentBg,
                  borderRadius: "18px",
                  border: "none",
                  boxShadow: "none",
                  p: { xs: 2.1, sm: 2.5 },
                  display: "flex",
                  flexDirection: "column",
                  position: "relative",
                  overflow: "hidden",
                  transition: "filter 0.2s ease",
                  "&:hover": {
                    filter: "brightness(0.985)",
                  },
                }}
              >
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 1.4 }}>
                  <Box>
                    <Typography
                      variant="subtitle1"
                      sx={{
                        fontWeight: 800,
                        color: "#32145F",
                        lineHeight: 1.15,
                        fontSize: { xs: "0.92rem", sm: "1rem" },
                      }}
                    >
                      {tmpl.candidateName}
                    </Typography>
                    <Typography
                      variant="caption"
                      sx={{
                        color: tmpl.accentColor === "#36D9E8" ? "#8054F6" : tmpl.accentColor,
                        fontWeight: 700,
                        fontSize: "0.7rem",
                      }}
                    >
                      {tmpl.headlineRole}
                    </Typography>
                  </Box>

                  <Chip
                    label={`${tmpl.atsScore}% ATS`}
                    size="small"
                    sx={{
                      height: 20,
                      bgcolor: "#FFFFFF",
                      color: "#32145F",
                      fontWeight: 800,
                      fontSize: "0.66rem",
                      border: "none",
                    }}
                  />
                </Box>

                <Box sx={{ flex: 1, display: "flex", flexDirection: "column", gap: 1, overflow: "hidden" }}>
                  <Box sx={{ p: 1.1, bgcolor: "#FFFFFF", borderRadius: 2, border: "none" }}>
                    <Typography
                      variant="caption"
                      sx={{
                        fontWeight: 800,
                        color: "#5B4B7A",
                        display: "block",
                        fontSize: "0.58rem",
                        textTransform: "uppercase",
                        mb: 0.45,
                      }}
                    >
                      Executive Summary
                    </Typography>
                    <Box sx={{ width: "94%", height: 4.5, bgcolor: "#E2DAF7", borderRadius: 1, mb: 0.45 }} />
                    <Box sx={{ width: "78%", height: 4.5, bgcolor: "#E2DAF7", borderRadius: 1 }} />
                  </Box>

                  <Box sx={{ p: 1.1, bgcolor: "#FFFFFF", borderRadius: 2, border: "none" }}>
                    <Typography
                      variant="caption"
                      sx={{ fontWeight: 800, color: "#32145F", display: "block", fontSize: "0.62rem", mb: 0.45 }}
                    >
                      Key Achievements
                    </Typography>
                    {tmpl.experienceBullets.slice(0, 2).map((bullet, bIdx) => (
                      <Box key={bIdx} sx={{ display: "flex", gap: 0.7, mb: 0.5 }}>
                        <Box
                          sx={{
                            width: 4,
                            height: 4,
                            borderRadius: "50%",
                            bgcolor: tmpl.accentColor,
                            mt: 0.55,
                            flexShrink: 0,
                          }}
                        />
                        <Typography
                          variant="caption"
                          sx={{
                            color: "#5B4B7A",
                            fontSize: "0.6rem",
                            lineHeight: 1.32,
                            display: "-webkit-box",
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: "vertical",
                            overflow: "hidden",
                          }}
                        >
                          {bullet}
                        </Typography>
                      </Box>
                    ))}
                  </Box>

                  <Box sx={{ mt: "auto", pt: 0.25 }}>
                    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.45 }}>
                      {tmpl.technicalSkills.slice(0, 3).map((skill, sIdx) => (
                        <Chip
                          key={sIdx}
                          label={skill}
                          size="small"
                          sx={{
                            height: 18,
                            fontSize: "0.58rem",
                            fontWeight: 600,
                            bgcolor: "#FFFFFF",
                            color: "#32145F",
                            border: "none",
                          }}
                        />
                      ))}
                    </Box>
                  </Box>
                </Box>

                <Box sx={{ mt: 1.1, pt: 0.75, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <Box>
                    <Typography variant="caption" sx={{ fontWeight: 800, color: "#32145F", display: "block", fontSize: "0.7rem" }}>
                      {tmpl.name}
                    </Typography>
                    <Typography variant="caption" sx={{ color: "#5B4B7A", fontSize: "0.62rem" }}>
                      {tmpl.industryTag}
                    </Typography>
                  </Box>
                </Box>
              </Card>
            </Box>
          ))}
        </Box>
      </Box>

      <Dialog
        open={Boolean(selectedTemplate)}
        onClose={() => setSelectedTemplate(null)}
        maxWidth="md"
        fullWidth
        slotProps={{
          paper: {
            sx: {
              borderRadius: 3.5,
              overflow: "hidden",
              border: "1px solid #E2DAF7",
              boxShadow: "0 25px 70px rgba(50, 20, 95, 0.22)",
              bgcolor: "#ffffff",
            },
          },
        }}
      >
        {selectedTemplate && (
          <Box sx={{ position: "relative" }}>
            <Box
              sx={{
                p: { xs: 2.5, sm: 3 },
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                borderBottom: "1px solid #E2DAF7",
                bgcolor: "#F7F5FF",
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, flexWrap: "wrap" }}>
                <Box
                  sx={{
                    width: 12,
                    height: 12,
                    borderRadius: "50%",
                    bgcolor: selectedTemplate.accentColor,
                  }}
                />
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 800, color: "#32145F", lineHeight: 1.1 }}>
                    {selectedTemplate.name}
                  </Typography>
                  <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.75rem" }}>
                    Verified Architecture for {selectedTemplate.industry}
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Chip
                  label={`${selectedTemplate.atsScore}/100 ATS Score`}
                  size="small"
                  sx={{
                    fontWeight: 800,
                    fontSize: "0.72rem",
                    bgcolor: "#36D9E8",
                    color: "#32145F",
                  }}
                />
                <IconButton
                  onClick={() => setSelectedTemplate(null)}
                  size="small"
                  sx={{ color: "text.secondary" }}
                >
                  <CloseIcon sx={{ fontSize: 20 }} />
                </IconButton>
              </Box>
            </Box>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "1.1fr 1fr" },
                minHeight: 520,
              }}
            >
              <Box
                sx={{
                  p: { xs: 3, sm: 3.5 },
                  bgcolor: "#ffffff",
                  borderRight: { xs: "none", md: "1px solid #E2DAF7" },
                  borderBottom: { xs: "1px solid #E2DAF7", md: "none" },
                  display: "flex",
                  flexDirection: "column",
                  gap: 2,
                }}
              >
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <Typography variant="caption" sx={{ fontWeight: 800, textTransform: "uppercase", color: "#5B4B7A", letterSpacing: "0.05em" }}>
                    Live ATS Parse Simulation
                  </Typography>
                  <Chip
                    label="Single-Column UTF-8"
                    size="small"
                    sx={{ height: 18, fontSize: "0.62rem", fontWeight: 700, bgcolor: "#F1ECFE", color: "#32145F" }}
                  />
                </Box>

                <Card
                  elevation={0}
                  sx={{
                    p: 2.5,
                    borderRadius: 2,
                    border: "none",
                    bgcolor: "#F7F5FF",
                    boxShadow: "none",
                  }}
                >
                  <Box sx={{ borderBottom: "1.5px solid #32145F", pb: 1.5, mb: 2 }}>
                    <Typography variant="h6" sx={{ fontWeight: 800, color: "#32145F", lineHeight: 1.1 }}>
                      {selectedTemplate.candidateName}
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 700, color: selectedTemplate.accentColor === "#36D9E8" ? "#8054F6" : selectedTemplate.accentColor, fontSize: "0.82rem", mt: 0.3 }}>
                      {selectedTemplate.headlineRole}
                    </Typography>
                    <Typography variant="caption" sx={{ color: "#5B4B7A", display: "block", fontSize: "0.7rem", mt: 0.5 }}>
                      San Francisco, CA • contact@email.com • (555) 019-2834 • linkedin.com/in/profile
                    </Typography>
                  </Box>

                  <Box sx={{ mb: 2 }}>
                    <Typography variant="caption" sx={{ fontWeight: 800, textTransform: "uppercase", color: "#32145F", display: "block", mb: 0.5, letterSpacing: "0.04em" }}>
                      Professional Summary
                    </Typography>
                    <Typography variant="caption" sx={{ color: "#5B4B7A", lineHeight: 1.45, display: "block", fontSize: "0.72rem" }}>
                      Experienced {selectedTemplate.industryTag} professional with a proven track record delivering quantified business metrics, managing cross-functional initiatives, and scaling high-impact operations.
                    </Typography>
                  </Box>

                  <Box sx={{ mb: 2 }}>
                    <Typography variant="caption" sx={{ fontWeight: 800, textTransform: "uppercase", color: "#32145F", display: "block", mb: 0.8, letterSpacing: "0.04em" }}>
                      Core Experience & Achievements
                    </Typography>
                    {selectedTemplate.experienceBullets.map((bullet, bIdx) => (
                      <Box key={bIdx} sx={{ display: "flex", gap: 0.8, mb: 0.8 }}>
                        <Box sx={{ width: 4, height: 4, borderRadius: "50%", bgcolor: selectedTemplate.accentColor, mt: 0.6, flexShrink: 0 }} />
                        <Typography variant="caption" sx={{ color: "#5B4B7A", fontSize: "0.72rem", lineHeight: 1.45 }}>
                          {bullet}
                        </Typography>
                      </Box>
                    ))}
                  </Box>

                  <Box>
                    <Typography variant="caption" sx={{ fontWeight: 800, textTransform: "uppercase", color: "#32145F", display: "block", mb: 0.6, letterSpacing: "0.04em" }}>
                      Verified Technical Skills Taxonomy
                    </Typography>
                    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.6 }}>
                      {selectedTemplate.technicalSkills.map((sk, sIdx) => (
                        <Chip
                          key={sIdx}
                          label={sk}
                          size="small"
                          sx={{ height: 20, fontSize: "0.62rem", fontWeight: 700, bgcolor: "#F1ECFE", color: "#32145F" }}
                        />
                      ))}
                    </Box>
                  </Box>
                </Card>
              </Box>

              <Box sx={{ p: { xs: 3, sm: 3.5 }, display: "flex", flexDirection: "column", bgcolor: "#F7F5FF" }}>
                <Box sx={{ mb: 3 }}>
                  <Typography variant="caption" sx={{ fontWeight: 800, textTransform: "uppercase", color: "#5B4B7A", display: "block", mb: 1, letterSpacing: "0.05em" }}>
                    Target Industry & Ideal Roles
                  </Typography>
                  <Typography variant="subtitle2" sx={{ fontWeight: 800, color: "#32145F", mb: 1 }}>
                    {selectedTemplate.industry}
                  </Typography>
                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.6, mb: 1.5 }}>
                    {selectedTemplate.targetRoles.map((role, rIdx) => (
                      <Chip
                        key={rIdx}
                        label={role}
                        size="small"
                        sx={{ height: 22, fontSize: "0.68rem", fontWeight: 600, bgcolor: "#ffffff", border: "1px solid #E2DAF7", color: "#32145F" }}
                      />
                    ))}
                  </Box>
                  <Typography variant="caption" sx={{ color: "#5B4B7A", fontSize: "0.75rem", lineHeight: 1.45 }}>
                    <strong>Best for:</strong> {selectedTemplate.bestFor}
                  </Typography>
                </Box>

                <Box sx={{ mb: 3, flex: 1 }}>
                  <Typography variant="caption" sx={{ fontWeight: 800, textTransform: "uppercase", color: "#5B4B7A", display: "block", mb: 1.5, letterSpacing: "0.05em" }}>
                    Key Template Advantages & ATS Benefits
                  </Typography>
                  <Stack spacing={1.5}>
                    {selectedTemplate.benefits.map((b, bIdx) => (
                      <Box key={bIdx} sx={{ display: "flex", alignItems: "flex-start", gap: 1 }}>
                        <Box sx={{ color: "#8054F6", mt: 0.2, flexShrink: 0 }}>
                          <CheckCircleIcon size={16} />
                        </Box>
                        <Box>
                          <Typography variant="caption" sx={{ fontWeight: 800, color: "#32145F", display: "block", fontSize: "0.75rem", lineHeight: 1.2 }}>
                            {b.title}
                          </Typography>
                          <Typography variant="caption" sx={{ color: "#5B4B7A", fontSize: "0.72rem", lineHeight: 1.35 }}>
                            {b.description}
                          </Typography>
                        </Box>
                      </Box>
                    ))}
                  </Stack>
                </Box>

                <Box sx={{ mb: 3, p: 1.5, bgcolor: "#ffffff", borderRadius: 2, border: "1px solid #E2DAF7" }}>
                  <Typography variant="caption" sx={{ fontWeight: 800, color: "#32145F", display: "block", mb: 0.8, fontSize: "0.7rem", letterSpacing: "0.03em" }}>
                    Verified ATS Parser Compatibility:
                  </Typography>
                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.6 }}>
                    {selectedTemplate.atsCompatibility.map((comp, cIdx) => (
                      <Chip
                        key={cIdx}
                        icon={<CheckCircleIcon size={12} />}
                        label={comp}
                        size="small"
                        sx={{ height: 20, fontSize: "0.62rem", fontWeight: 700, bgcolor: "#E4FAFD", color: "#32145F", "& .MuiChip-icon": { color: "#8054F6" } }}
                      />
                    ))}
                  </Box>
                </Box>

                <Button
                  variant="contained"
                  fullWidth
                  endIcon={<ArrowForwardIcon sx={{ fontSize: 16 }} />}
                  onClick={() => {
                    setSelectedTemplate(null);
                    onOpenAuth("register");
                  }}
                  sx={{
                    py: 1.35,
                    fontSize: "0.92rem",
                    fontWeight: 700,
                    bgcolor: "#8054F6",
                    color: "#ffffff",
                    borderRadius: 2,
                    boxShadow: "0 4px 16px rgba(128, 84, 246, 0.25)",
                    "&:hover": {
                      bgcolor: "#32145F",
                    },
                  }}
                >
                  Use {selectedTemplate.name} in Builder
                </Button>
              </Box>
            </Box>
          </Box>
        )}
      </Dialog>
    </Box>
  );
}
