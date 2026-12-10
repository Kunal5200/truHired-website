"use client";

import React, { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import ButtonBase from "@mui/material/ButtonBase";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { CheckCircleIcon, ShieldCheckIcon } from "./Icons";

interface SubfooterCTAProps {
  onOpenAuth: (mode: "login" | "register") => void;
  onOpenWaitlist: () => void;
}

interface RoleTelemetry {
  id: string;
  label: string;
  score: number;
  candidate: string;
  roleTitle: string;
  checks: {
    name: string;
    status: string;
  }[];
}

const ROLE_SAMPLES: RoleTelemetry[] = [
  {
    id: "engineering",
    label: "Engineering",
    score: 98,
    candidate: "Alex R. Chen",
    roleTitle: "Staff Distributed Systems Engineer",
    checks: [
      { name: "ATS Hierarchy", status: "100% Clean" },
      { name: "JD Keyword Match", status: "18 / 18 Signals" },
      { name: "Quantified Proof", status: "Verified" },
    ],
  },
  {
    id: "product",
    label: "Product",
    score: 96,
    candidate: "Maya Lin",
    roleTitle: "Senior Product Manager",
    checks: [
      { name: "ATS Hierarchy", status: "UTF-8 Safe" },
      { name: "JD Keyword Match", status: "+26% Lift" },
      { name: "Quantified Proof", status: "Verified" },
    ],
  },
  {
    id: "finance",
    label: "Finance",
    score: 99,
    candidate: "David K. Vance, CFA",
    roleTitle: "VP, Mergers & Acquisitions",
    checks: [
      { name: "ATS Hierarchy", status: "Workday Ready" },
      { name: "JD Keyword Match", status: "100% Aligned" },
      { name: "Quantified Proof", status: "Verified" },
    ],
  },
];

export default function SubfooterCTA({
  onOpenAuth,
  onOpenWaitlist,
}: SubfooterCTAProps) {
  const [audience, setAudience] = useState<"jobseekers" | "employers">("jobseekers");
  const [activeRoleIdx, setActiveRoleIdx] = useState(0);
  const [pointer, setPointer] = useState({ tiltX: 0, tiltY: 0 });
  const [isCardHovered, setIsCardHovered] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveRoleIdx((prev) => (prev + 1) % ROLE_SAMPLES.length);
    }, 3600);
    return () => clearInterval(timer);
  }, [activeRoleIdx]);

  const activeSample = ROLE_SAMPLES[activeRoleIdx];
  const ringCircumference = 2 * Math.PI * 24;
  const ringOffset = ringCircumference * (1 - activeSample.score / 100);

  const handleStageMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    setPointer({
      tiltX: (0.5 - ny) * 8,
      tiltY: (nx - 0.5) * 10,
    });
  };

  const handleStageLeave = () => {
    setIsCardHovered(false);
    setPointer({ tiltX: 0, tiltY: 0 });
  };

  return (
    <Box
      component="section"
      sx={{
        py: { xs: 7, sm: 9, md: 11 },
        bgcolor: "#FFFFFF",
        position: "relative",
      }}
      aria-labelledby="cta-heading"
    >
      <Container maxWidth="lg" sx={{ px: { xs: 2.5, sm: 3 } }}>
        <Box
          onMouseMove={handleStageMove}
          onMouseEnter={() => setIsCardHovered(true)}
          onMouseLeave={handleStageLeave}
          sx={{
            position: "relative",
            borderRadius: "24px",
            bgcolor: "#32145F",
            overflow: "hidden",
            p: { xs: 3.5, sm: 5, md: 6.5 },
            border: "1px solid rgba(128, 84, 246, 0.35)",
            boxShadow: "0 24px 64px rgba(50, 20, 95, 0.18)",
          }}
        >

          <Box
            sx={{
              position: "relative",
              zIndex: 2,
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "1.08fr 0.92fr" },
              gap: { xs: 5, md: 6 },
              alignItems: "center",
            }}
          >
            <Box>
              <Box
                sx={{
                  display: "inline-flex",
                  p: 0.5,
                  borderRadius: "10px",
                  bgcolor: "rgba(255, 255, 255, 0.06)",
                  border: "1px solid rgba(255, 255, 255, 0.12)",
                  mb: 3.5,
                }}
              >
                {[
                  { id: "jobseekers" as const, label: "For Jobseekers" },
                  { id: "employers" as const, label: "For Hiring Teams" },
                ].map((tab) => {
                  const selected = audience === tab.id;
                  return (
                    <ButtonBase
                      key={tab.id}
                      type="button"
                      onClick={() => setAudience(tab.id)}
                      sx={{
                        px: 2,
                        py: 0.85,
                        borderRadius: "7px",
                        fontFamily: "var(--font-heading)",
                        fontSize: "0.78rem",
                        fontWeight: selected ? 700 : 500,
                        color: selected ? "#32145F" : "rgba(255, 255, 255, 0.72)",
                        bgcolor: selected ? "#36D9E8" : "transparent",
                        transition: "all 0.25s ease",
                      }}
                    >
                      {tab.label}
                    </ButtonBase>
                  );
                })}
              </Box>

              <Box
                key={audience}
                sx={{
                  animation: "ctaCopySwap 0.38s cubic-bezier(0.22, 1, 0.36, 1)",
                  "@keyframes ctaCopySwap": {
                    "0%": { opacity: 0, transform: "translateY(8px)" },
                    "100%": { opacity: 1, transform: "translateY(0)" },
                  },
                }}
              >
                <Typography
                  id="cta-heading"
                  variant="h2"
                  sx={{
                    fontFamily: "var(--font-heading)",
                    fontWeight: 800,
                    fontSize: { xs: "1.9rem", sm: "2.35rem", md: "2.65rem" },
                    lineHeight: 1.12,
                    letterSpacing: "-0.03em",
                    color: "#FFFFFF",
                    mb: 2,
                  }}
                >
                  {audience === "jobseekers"
                    ? "Ready to build a resume that stands out for the right reasons?"
                    : "Ready to discover candidates backed by verified skill signals?"}
                </Typography>

                <Typography
                  variant="body1"
                  sx={{
                    fontFamily: "var(--font-body)",
                    color: "rgba(255, 255, 255, 0.78)",
                    fontSize: { xs: "0.95rem", sm: "1.02rem" },
                    lineHeight: 1.6,
                    maxWidth: 480,
                    mb: 4,
                  }}
                >
                  {audience === "jobseekers"
                    ? "Test your resume against real ATS parsing algorithms, close critical role gaps, and apply with genuine confidence."
                    : "Reserve early access to our competency-matched talent pipeline built to eliminate blunt keyword filtering."}
                </Typography>
              </Box>

              <Box
                sx={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  gap: 1.5,
                  mb: 4,
                }}
              >
                <Button
                  variant="contained"
                  endIcon={<ArrowForwardIcon sx={{ fontSize: "16px !important" }} />}
                  onClick={() =>
                    audience === "jobseekers"
                      ? onOpenAuth("register")
                      : onOpenWaitlist()
                  }
                  sx={{
                    px: 3.2,
                    py: 1.35,
                    borderRadius: "10px",
                    fontFamily: "var(--font-heading)",
                    fontSize: "0.9rem",
                    fontWeight: 700,
                    textTransform: "none",
                    bgcolor: "#8054F6",
                    color: "#FFFFFF",
                    boxShadow: "0 8px 24px rgba(128, 84, 246, 0.35)",
                    transition: "all 0.22s ease",
                    "&:hover": {
                      bgcolor: "#36D9E8",
                      color: "#32145F",
                      transform: "translateY(-2px)",
                    },
                  }}
                >
                  {audience === "jobseekers"
                    ? "Get started free"
                    : "Join Employer Waitlist"}
                </Button>

                <Button
                  variant="outlined"
                  onClick={() =>
                    audience === "jobseekers"
                      ? onOpenWaitlist()
                      : onOpenAuth("register")
                  }
                  sx={{
                    px: 2.8,
                    py: 1.3,
                    borderRadius: "10px",
                    fontFamily: "var(--font-heading)",
                    fontSize: "0.88rem",
                    fontWeight: 600,
                    textTransform: "none",
                    bgcolor: "rgba(255, 255, 255, 0.04)",
                    color: "#FFFFFF",
                    borderColor: "rgba(255, 255, 255, 0.2)",
                    transition: "all 0.22s ease",
                    "&:hover": {
                      borderColor: "#36D9E8",
                      bgcolor: "rgba(54, 217, 232, 0.12)",
                    },
                  }}
                >
                  {audience === "jobseekers"
                    ? "Join Employer Waitlist"
                    : "Explore Candidate Suite"}
                </Button>
              </Box>

              <Box
                sx={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: { xs: 2, sm: 3 },
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.8, color: "#36D9E8" }}>
                  <CheckCircleIcon size={15} />
                  <Typography
                    variant="caption"
                    sx={{ color: "rgba(255, 255, 255, 0.86)", fontWeight: 600, fontSize: "0.78rem" }}
                  >
                    Instant ATS Score
                  </Typography>
                </Box>
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.8, color: "#36D9E8" }}>
                  <CheckCircleIcon size={15} />
                  <Typography
                    variant="caption"
                    sx={{ color: "rgba(255, 255, 255, 0.86)", fontWeight: 600, fontSize: "0.78rem" }}
                  >
                    No card required
                  </Typography>
                </Box>
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.8, color: "#36D9E8" }}>
                  <ShieldCheckIcon size={15} />
                  <Typography
                    variant="caption"
                    sx={{ color: "rgba(255, 255, 255, 0.86)", fontWeight: 600, fontSize: "0.78rem" }}
                  >
                    Strict resume privacy
                  </Typography>
                </Box>
              </Box>
            </Box>

            <Box
              sx={{
                perspective: "1100px",
              }}
            >
              <Box
                sx={{
                  position: "relative",
                  borderRadius: "18px",
                  bgcolor: "#230B48",
                  border: "1px solid rgba(128, 84, 246, 0.4)",
                  p: { xs: 2.5, sm: 3.25 },
                  overflow: "hidden",
                  transform: `rotateX(${pointer.tiltX.toFixed(2)}deg) rotateY(${pointer.tiltY.toFixed(2)}deg)`,
                  transition: isCardHovered
                    ? "transform 0.14s ease-out"
                    : "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                <Box
                  sx={{
                    position: "absolute",
                    left: 20,
                    right: 20,
                    height: "2px",
                    borderRadius: 9999,
                    bgcolor: "#36D9E8",
                    pointerEvents: "none",
                    zIndex: 3,
                    animation: "atsLaserScan 3.4s ease-in-out infinite",
                    "@keyframes atsLaserScan": {
                      "0%": { top: "8%", opacity: 0 },
                      "15%": { opacity: 0.9 },
                      "85%": { opacity: 0.9 },
                      "100%": { top: "92%", opacity: 0 },
                    },
                  }}
                />

                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 1,
                    mb: 2.5,
                    pb: 2,
                    borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.75, flexWrap: "wrap" }}>
                    {ROLE_SAMPLES.map((sample, idx) => {
                      const active = idx === activeRoleIdx;
                      return (
                        <ButtonBase
                          key={sample.id}
                          type="button"
                          onClick={() => setActiveRoleIdx(idx)}
                          sx={{
                            px: 1.35,
                            py: 0.55,
                            borderRadius: "6px",
                            fontFamily: "var(--font-heading)",
                            fontSize: "0.72rem",
                            fontWeight: active ? 700 : 500,
                            color: active ? "#32145F" : "rgba(255, 255, 255, 0.65)",
                            bgcolor: active ? "#FFFFFF" : "rgba(255, 255, 255, 0.06)",
                            transition: "all 0.2s ease",
                            "&:hover": {
                              bgcolor: active ? "#FFFFFF" : "rgba(255, 255, 255, 0.14)",
                            },
                          }}
                        >
                          {sample.label}
                        </ButtonBase>
                      );
                    })}
                  </Box>

                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
                    <Box
                      sx={{
                        width: 7,
                        height: 7,
                        borderRadius: "50%",
                        bgcolor: "#36D9E8",
                        animation: "livePulse 1.8s ease-in-out infinite",
                        "@keyframes livePulse": {
                          "0%, 100%": { opacity: 1, transform: "scale(1)" },
                          "50%": { opacity: 0.45, transform: "scale(1.35)" },
                        },
                      }}
                    />
                    <Typography
                      sx={{
                        fontFamily: "var(--font-heading)",
                        fontSize: "0.7rem",
                        fontWeight: 600,
                        color: "#36D9E8",
                      }}
                    >
                      Live Check
                    </Typography>
                  </Box>
                </Box>

                <Box
                  key={activeSample.id}
                  sx={{
                    animation: "sampleFadeIn 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
                    "@keyframes sampleFadeIn": {
                      "0%": { opacity: 0, transform: "translateY(6px)" },
                      "100%": { opacity: 1, transform: "translateY(0)" },
                    },
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 2,
                      p: 2,
                      borderRadius: "12px",
                      bgcolor: "#FFFFFF",
                      mb: 2,
                    }}
                  >
                    <Box>
                      <Typography
                        sx={{
                          fontFamily: "var(--font-heading)",
                          fontWeight: 800,
                          fontSize: "1rem",
                          color: "#32145F",
                          lineHeight: 1.15,
                        }}
                      >
                        {activeSample.candidate}
                      </Typography>
                      <Typography
                        sx={{
                          fontFamily: "var(--font-body)",
                          fontSize: "0.76rem",
                          fontWeight: 600,
                          color: "#8054F6",
                          mt: 0.35,
                        }}
                      >
                        {activeSample.roleTitle}
                      </Typography>
                    </Box>

                    <Box sx={{ position: "relative", width: 58, height: 58, flexShrink: 0 }}>
                      <svg width="58" height="58" viewBox="0 0 58 58">
                        <circle
                          cx="29"
                          cy="29"
                          r="24"
                          fill="none"
                          stroke="#E8E0FC"
                          strokeWidth="4.5"
                        />
                        <circle
                          cx="29"
                          cy="29"
                          r="24"
                          fill="none"
                          stroke="#8054F6"
                          strokeWidth="4.5"
                          strokeLinecap="round"
                          strokeDasharray={ringCircumference}
                          strokeDashoffset={ringOffset}
                          transform="rotate(-90 29 29)"
                          style={{ transition: "stroke-dashoffset 0.6s cubic-bezier(0.22, 1, 0.36, 1)" }}
                        />
                      </svg>
                      <Box
                        sx={{
                          position: "absolute",
                          inset: 0,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <Typography
                          sx={{
                            fontFamily: "var(--font-heading)",
                            fontSize: "0.82rem",
                            fontWeight: 800,
                            color: "#32145F",
                          }}
                        >
                          {activeSample.score}%
                        </Typography>
                      </Box>
                    </Box>
                  </Box>

                  <Box sx={{ display: "flex", flexDirection: "column", gap: 1.1 }}>
                    {activeSample.checks.map((item) => (
                      <Box
                        key={item.name}
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          px: 1.75,
                          py: 1.15,
                          borderRadius: "10px",
                          bgcolor: "rgba(255, 255, 255, 0.05)",
                          border: "1px solid rgba(255, 255, 255, 0.08)",
                        }}
                      >
                        <Typography
                          sx={{
                            fontFamily: "var(--font-body)",
                            fontSize: "0.82rem",
                            color: "rgba(255, 255, 255, 0.84)",
                            fontWeight: 500,
                          }}
                        >
                          {item.name}
                        </Typography>
                        <Typography
                          sx={{
                            fontFamily: "var(--font-heading)",
                            fontSize: "0.78rem",
                            color: "#36D9E8",
                            fontWeight: 700,
                          }}
                        >
                          {item.status}
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
