"use client";

import React, { useEffect, useRef, useState } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";

const OUTCOME_METRICS = [
  { target: 99, suffix: ".9%", label: "Target Uptime SLAs" },
  { target: 14, suffix: "d", label: "First Shipped Increment" },
  { target: 40, suffix: "%", label: "Leaner Cloud Footprint" },
  { target: 100, suffix: "%", label: "Source & IP Ownership" },
];

function MetricCounter({
  target,
  suffix,
  active,
}: {
  target: number;
  suffix: string;
  active: boolean;
}) {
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

export default function TechMetricsSection() {
  const metricsRef = useRef<HTMLDivElement>(null);
  const [metricsVisible, setMetricsVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setMetricsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    if (metricsRef.current) {
      observer.observe(metricsRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <Box
      id="tech-metrics"
      ref={metricsRef}
      component="section"
      sx={{
        bgcolor: "var(--metrics-bg)",
        color: "#FFFFFF",
        py: { xs: 7, sm: 9 },
        borderTop: "1px solid var(--border-subtle)",
        borderBottom: "1px solid var(--border-subtle)",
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
  );
}
