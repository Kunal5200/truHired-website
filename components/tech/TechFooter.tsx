"use client";

import React from "react";
import BrandLogo from "../BrandLogo";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

interface TechFooterProps {
  onScrollToSection: (sectionId: string) => void;
}

const CAPABILITY_LINKS = [
  { label: "Product Development", target: "tech-services" },
  { label: "Consulting & Advisory", target: "tech-services" },
  { label: "Applied AI Systems", target: "tech-services" },
  { label: "Design & UI Systems", target: "tech-services" },
];

const DELIVERY_LINKS = [
  { label: "Tech Overview", target: "tech-hero" },
  { label: "Engineering Stack", target: "tech-stack" },
  { label: "How We Deliver", target: "tech-workflow" },
  { label: "Outcome Metrics", target: "tech-metrics" },
];

const CONNECT_LINKS = [
  { label: "Project Brief Form", target: "tech-contact" },
  { label: "Request Architecture Audit", target: "tech-contact" },
  { label: "Milestone Estimates", target: "tech-contact" },
  { label: "hello@truhired.com", target: "tech-contact" },
];

export default function TechFooter({ onScrollToSection }: TechFooterProps) {
  return (
    <Box
      component="footer"
      sx={{
        pt: { xs: 7, sm: 9 },
        pb: 0,
        bgcolor: "var(--bg-main)",
        borderTop: "1px solid var(--border-subtle)",
        position: "relative",
        overflow: "hidden",
      }}
      role="contentinfo"
    >
      <Container maxWidth="lg" sx={{ px: { xs: 2.5, sm: 3 } }}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "1.9fr 1fr 1fr 1fr" },
            gap: { xs: 4, md: 6 },
            mb: { xs: 6, md: 8 },
          }}
        >
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2.25 }}>
            <Box
              component="button"
              type="button"
              onClick={() => onScrollToSection("tech-hero")}
              sx={{
                border: "none",
                bgcolor: "transparent",
                p: 0,
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: 1.25,
                width: "fit-content",
              }}
            >
              <BrandLogo alt="Truhired Tech Studio" height={44} />
              <Box
                sx={{
                  px: 1,
                  py: 0.3,
                  borderRadius: "4px",
                  bgcolor: "var(--badge-bg)",
                  border: "1px solid var(--border-strong)",
                  fontFamily: "var(--font-heading)",
                  fontSize: "0.7rem",
                  fontWeight: 800,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  color: "var(--text-primary)",
                }}
              >
                Tech
              </Box>
            </Box>

            <Typography
              variant="body2"
              sx={{
                fontFamily: "var(--font-body)",
                color: "var(--text-secondary)",
                fontSize: "0.88rem",
                lineHeight: 1.6,
                maxWidth: 280,
              }}
            >
              Full-cycle software product engineering, cloud infrastructure, and applied AI
              systems built for long-term scale.
            </Typography>
          </Box>

          <Box>
            <Typography
              variant="caption"
              sx={{
                fontFamily: "var(--font-heading)",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                fontSize: "0.7rem",
                color: "var(--text-subtle)",
                display: "block",
                mb: 2.25,
              }}
            >
              Capabilities
            </Typography>
            <Stack spacing={1.25}>
              {CAPABILITY_LINKS.map((item) => (
                <Button
                  key={item.label}
                  onClick={() => onScrollToSection(item.target)}
                  color="inherit"
                  sx={{
                    justifyContent: "flex-start",
                    p: 0,
                    minWidth: "auto",
                    fontFamily: "var(--font-body)",
                    fontSize: "0.86rem",
                    fontWeight: 500,
                    textTransform: "none",
                    color: "var(--text-primary)",
                    "&:hover": { bgcolor: "transparent", color: "#8054F6" },
                  }}
                >
                  {item.label}
                </Button>
              ))}
            </Stack>
          </Box>

          <Box>
            <Typography
              variant="caption"
              sx={{
                fontFamily: "var(--font-heading)",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                fontSize: "0.7rem",
                color: "var(--text-subtle)",
                display: "block",
                mb: 2.25,
              }}
            >
              Process
            </Typography>
            <Stack spacing={1.25}>
              {DELIVERY_LINKS.map((item) => (
                <Button
                  key={item.label}
                  onClick={() => onScrollToSection(item.target)}
                  color="inherit"
                  sx={{
                    justifyContent: "flex-start",
                    p: 0,
                    minWidth: "auto",
                    fontFamily: "var(--font-body)",
                    fontSize: "0.86rem",
                    fontWeight: 500,
                    textTransform: "none",
                    color: "var(--text-primary)",
                    "&:hover": { bgcolor: "transparent", color: "#8054F6" },
                  }}
                >
                  {item.label}
                </Button>
              ))}
            </Stack>
          </Box>

          <Box>
            <Typography
              variant="caption"
              sx={{
                fontFamily: "var(--font-heading)",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                fontSize: "0.7rem",
                color: "var(--text-subtle)",
                display: "block",
                mb: 2.25,
              }}
            >
              Engagement
            </Typography>
            <Stack spacing={1.25}>
              {CONNECT_LINKS.map((item) => (
                <Button
                  key={item.label}
                  onClick={() => onScrollToSection(item.target)}
                  color="inherit"
                  sx={{
                    justifyContent: "flex-start",
                    p: 0,
                    minWidth: "auto",
                    fontFamily: "var(--font-body)",
                    fontSize: "0.86rem",
                    fontWeight: 500,
                    textTransform: "none",
                    color: "var(--text-primary)",
                    "&:hover": { bgcolor: "transparent", color: "#8054F6" },
                  }}
                >
                  {item.label}
                </Button>
              ))}
            </Stack>
          </Box>
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 4 }}>
          <Box
            sx={{
              width: 14,
              height: 14,
              borderRadius: "50%",
              bgcolor: "#36D9E8",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 0 0 3px rgba(54, 217, 232, 0.22)",
            }}
          >
            <svg width="8" height="8" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M2.5 6L5 8.5L9.5 3.5" stroke="#32145F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Box>
          <Typography
            sx={{
              fontFamily: "var(--font-body)",
              fontSize: "0.82rem",
              fontWeight: 600,
              color: "var(--text-primary)",
            }}
          >
            Engineering team accepting Q2 project sprints
          </Typography>
        </Box>

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 2,
            pb: { xs: 4, sm: 5 },
          }}
        >
          <Typography
            variant="caption"
            sx={{
              fontFamily: "var(--font-body)",
              color: "var(--text-muted)",
              fontSize: "0.82rem",
              display: "flex",
              alignItems: "center",
              gap: 0.75,
            }}
          >
            <span>© 2026 Truhired Tech Studio. Crafted with</span>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="#8054F6" aria-hidden="true">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
            <span>for enduring software</span>
          </Typography>

          <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
            <Button
              onClick={() => onScrollToSection("tech-services")}
              color="inherit"
              sx={{
                p: 0,
                minWidth: "auto",
                fontFamily: "var(--font-body)",
                fontSize: "0.84rem",
                fontWeight: 500,
                textTransform: "none",
                color: "var(--text-muted)",
                "&:hover": { bgcolor: "transparent", color: "var(--text-primary)" },
              }}
            >
              Services
            </Button>
            <Button
              onClick={() => onScrollToSection("tech-contact")}
              endIcon={<ArrowForwardIcon sx={{ fontSize: "15px !important" }} />}
              color="inherit"
              sx={{
                p: 0,
                minWidth: "auto",
                fontFamily: "var(--font-heading)",
                fontSize: "0.86rem",
                fontWeight: 600,
                textTransform: "none",
                color: "var(--text-primary)",
                "&:hover": { bgcolor: "transparent", color: "#8054F6" },
              }}
            >
              Start a project
            </Button>
          </Box>
        </Box>
      </Container>

      <Box
        sx={{
          width: "100%",
          height: { xs: 120, sm: 165, md: 210 },
          position: "relative",
          pointerEvents: "none",
        }}
      >
        <Box
          component="img"
          src="/images/footer-panorama.svg"
          alt=""
          aria-hidden="true"
          className="panorama-light"
          sx={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center bottom",
            display: "block",
          }}
        />
        <Box
          component="img"
          src="/images/footer-panorama-dark.svg"
          alt=""
          aria-hidden="true"
          className="panorama-dark"
          sx={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center bottom",
            display: "none",
          }}
        />
      </Box>
    </Box>
  );
}
