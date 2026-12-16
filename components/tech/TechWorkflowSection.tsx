"use client";

import React, { useEffect, useRef, useState } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";

interface DeliveryStep {
  id: string;
  step: string;
  title: string;
  description: string;
}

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
  const stroke = active ? "#8054F6" : "var(--text-primary)";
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

export default function TechWorkflowSection() {
  const [deliveryVisible, setDeliveryVisible] = useState(false);
  const [hoveredStepIdx, setHoveredStepIdx] = useState<number | null>(null);
  const deliverySectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setDeliveryVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18 }
    );

    if (deliverySectionRef.current) {
      observer.observe(deliverySectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <Box
      id="tech-workflow"
      ref={deliverySectionRef}
      component="section"
      sx={{
        bgcolor: "var(--bg-subtle)",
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
              <circle cx="7" cy="7" r="6" fill="var(--text-primary)" />
              <circle cx="15" cy="7" r="5.25" stroke="#8054F6" strokeWidth="1.5" />
            </svg>
            <Typography
              sx={{
                fontFamily: "var(--font-heading)",
                fontSize: "0.75rem",
                fontWeight: 700,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "var(--text-secondary)",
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
              color: "var(--text-primary)",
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
                      bgcolor: "var(--step-circle-bg)",
                      border: isHovered
                        ? "1.5px solid #8054F6"
                        : "1.5px solid var(--step-circle-border)",
                      boxShadow: isHovered
                        ? "0 10px 26px rgba(128, 84, 246, 0.22)"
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
                        bgcolor: isHovered ? "#8054F6" : "var(--step-line)",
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
                          stroke={isHovered ? "#8054F6" : "var(--text-primary)"}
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
                      color: isHovered ? "#36D9E8" : "var(--step-number)",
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
                    color: isHovered ? "#8054F6" : "var(--text-primary)",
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
                    color: "var(--text-secondary)",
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
  );
}
