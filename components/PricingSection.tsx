"use client";

import React from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

interface PricingProps {
  onOpenAuth: (mode: "login" | "register") => void;
}

interface PlanFeature {
  label: string;
  tag?: string;
  included: boolean;
}

interface PricingPlan {
  id: string;
  eyebrow: string;
  name: string;
  price: string;
  period: string;
  billingNote: string;
  description: string;
  featured: boolean;
  ctaText: string;
  showArrow: boolean;
  listTitle: string;
  features: PlanFeature[];
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "free",
    eyebrow: "FREE PLAN",
    name: "Free Plan",
    price: "0",
    period: "/ forever",
    billingNote: "Free forever",
    description:
      "For candidates exploring a cleaner, structured resume workflow without commitment.",
    featured: false,
    ctaText: "Start free — no card needed",
    showArrow: false,
    listTitle: "INCLUDED",
    features: [
      { label: "Resume workspace", tag: "1 resume", included: true },
      { label: "ATS compatibility check", tag: "1 check", included: true },
      { label: "Core clean template", included: true },
      { label: "Job description tailoring", included: false },
      { label: "Export in multiple file formats", included: false },
      { label: "Get resume on custom link", included: false },
    ],
  },
  {
    id: "boost",
    eyebrow: "RESUME BOOST",
    name: "Resume Boost",
    price: "199",
    period: "/ one-time",
    billingNote: "One-time payment",
    description:
      "For focused jobseekers optimizing a high-priority application with clarity and speed.",
    featured: true,
    ctaText: "Choose Resume Boost",
    showArrow: true,
    listTitle: "EVERYTHING IN FREE, PLUS",
    features: [
      { label: "Role alignment", tag: "1 target JD", included: true },
      { label: "Recruiter-tested templates", tag: "10 designs", included: true },
      { label: "Resume edits", tag: "Up to 5", included: true },
      { label: "Clean PDF export", included: true },
      { label: "Unlimited resume templates", included: false },
      { label: "Get resume on custom link", included: false },
    ],
  },
  {
    id: "job-hunt-pass",
    eyebrow: "JOB HUNT PASS",
    name: "Job Hunt Pass",
    price: "299",
    period: "/ 30 days",
    billingNote: "30 days access · no auto-renewal",
    description:
      "For active applicants applying across multiple roles who want our complete toolkit.",
    featured: false,
    ctaText: "Get the pass",
    showArrow: true,
    listTitle: "EVERYTHING IN BOOST, PLUS",
    features: [
      { label: "Job description tailoring", tag: "Up to 10 JDs", included: true },
      { label: "Resume templates", tag: "Unlimited", included: true },
      { label: "AI resume builder", included: true },
      { label: "Human-sounding content", included: true },
      { label: "ATS-verified resume", included: true },
      { label: "Export in multiple file formats", included: true },
      { label: "Get resume on custom link", included: true },
      { label: "One Magic Feature", included: true },
    ],
  },
];

export default function PricingSection({ onOpenAuth }: PricingProps) {
  return (
    <Box
      component="section"
      id="pricing"
      sx={{
        py: { xs: 8, sm: 10, md: 12 },
        bgcolor: "#FFFFFF",
        position: "relative",
        boxSizing: "border-box",
      }}
      aria-labelledby="pricing-heading"
    >
      <Container maxWidth="lg" sx={{ px: { xs: 2.5, sm: 3 } }}>
        <Box sx={{ maxWidth: 1120, mx: "auto" }}>
          <Box sx={{ textAlign: "center", mb: { xs: 5, sm: 6 } }}>
            <Typography
              id="pricing-heading"
              variant="h2"
              sx={{
                fontFamily: "var(--font-heading)",
                color: "#32145F",
                fontWeight: 800,
                fontSize: { xs: "2rem", sm: "2.65rem", md: "3.1rem" },
                letterSpacing: "-0.03em",
                lineHeight: 1.12,
                mb: 1.5,
              }}
            >
              Choose the support you need.
            </Typography>

            <Typography
              variant="body1"
              sx={{
                color: "#5B4B7A",
                fontSize: { xs: "0.95rem", sm: "1.05rem" },
                lineHeight: 1.55,
                maxWidth: 560,
                mx: "auto",
              }}
            >
              Start free. Upgrade when you&apos;re ready to make more applications.
            </Typography>
          </Box>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
              borderRadius: "16px",
              overflow: "hidden",
              border: "1px solid rgba(50, 20, 95, 0.2)",
              bgcolor: "#230B48",
            }}
          >
            {PRICING_PLANS.map((plan, index) => {
              const isFeatured = plan.featured;
              const isMiddle = index === 1;

              return (
                <Box
                  key={plan.id}
                  sx={{
                    p: { xs: 3.5, sm: 4, md: 4.5 },
                    bgcolor: isFeatured ? "#32145F" : "#250D4B",
                    borderTop: {
                      xs: isFeatured ? "2px solid #36D9E8" : "1px solid rgba(255, 255, 255, 0.08)",
                      md: isFeatured ? "2.5px solid #36D9E8" : "none",
                    },
                    borderLeft: {
                      xs: "none",
                      md: isMiddle || index === 2 ? "1px solid rgba(255, 255, 255, 0.09)" : "none",
                    },
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: "var(--font-heading)",
                      fontSize: "0.75rem",
                      fontWeight: 700,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: isFeatured
                        ? "#36D9E8"
                        : "rgba(255, 255, 255, 0.52)",
                      mb: 2.25,
                    }}
                  >
                    {plan.eyebrow}
                  </Typography>

                  <Box sx={{ display: "flex", alignItems: "baseline", gap: 0.75, mb: 0.75 }}>
                    <Typography
                      component="span"
                      sx={{
                        fontFamily: "var(--font-heading)",
                        fontSize: "1.35rem",
                        fontWeight: 700,
                        color: "rgba(255, 255, 255, 0.72)",
                        alignSelf: "flex-start",
                        mt: 0.6,
                      }}
                    >
                      ₹
                    </Typography>
                    <Typography
                      component="span"
                      sx={{
                        fontFamily: "var(--font-heading)",
                        fontSize: { xs: "2.8rem", sm: "3.15rem" },
                        fontWeight: 800,
                        color: "#FFFFFF",
                        letterSpacing: "-0.03em",
                        lineHeight: 1,
                      }}
                    >
                      {plan.price}
                    </Typography>
                    <Typography
                      component="span"
                      sx={{
                        fontFamily: "var(--font-body)",
                        fontSize: "0.88rem",
                        color: "rgba(255, 255, 255, 0.48)",
                      }}
                    >
                      {plan.period}
                    </Typography>
                  </Box>

                  <Typography
                    sx={{
                      fontFamily: "var(--font-body)",
                      fontSize: "0.8rem",
                      color: "rgba(255, 255, 255, 0.48)",
                      mb: 3,
                    }}
                  >
                    {plan.billingNote}
                  </Typography>

                  <Typography
                    sx={{
                      fontFamily: "var(--font-body)",
                      fontSize: "0.88rem",
                      lineHeight: 1.55,
                      color: "rgba(255, 255, 255, 0.72)",
                      minHeight: { md: 64 },
                      mb: 3.5,
                    }}
                  >
                    {plan.description}
                  </Typography>

                  <Button
                    onClick={() => onOpenAuth("register")}
                    endIcon={
                      plan.showArrow ? (
                        <ArrowForwardIcon sx={{ fontSize: "16px !important" }} />
                      ) : undefined
                    }
                    sx={{
                      width: "100%",
                      py: 1.35,
                      borderRadius: "10px",
                      fontFamily: "var(--font-heading)",
                      fontSize: "0.88rem",
                      fontWeight: 700,
                      textTransform: "none",
                      bgcolor: isFeatured
                        ? "#8054F6"
                        : "rgba(255, 255, 255, 0.08)",
                      color: "#FFFFFF",
                      border: isFeatured
                        ? "1px solid #8054F6"
                        : "1px solid rgba(255, 255, 255, 0.14)",
                      mb: 4,
                      transition: "all 0.2s ease",
                      "&:hover": {
                        bgcolor: isFeatured
                          ? "#6D40E8"
                          : "rgba(255, 255, 255, 0.14)",
                        borderColor: isFeatured
                          ? "#36D9E8"
                          : "rgba(255, 255, 255, 0.28)",
                      },
                    }}
                  >
                    {plan.ctaText}
                  </Button>

                  <Box
                    sx={{
                      borderTop: "1px solid rgba(255, 255, 255, 0.08)",
                      pt: 3,
                      flex: 1,
                    }}
                  >
                    <Typography
                      sx={{
                        fontFamily: "var(--font-heading)",
                        fontSize: "0.68rem",
                        fontWeight: 700,
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                        color: "rgba(255, 255, 255, 0.45)",
                        mb: 2,
                      }}
                    >
                      {plan.listTitle}
                    </Typography>

                    <Box sx={{ display: "flex", flexDirection: "column", gap: 1.45 }}>
                      {plan.features.map((feat, i) => (
                        <Box
                          key={i}
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 1.25,
                          }}
                        >
                          <Typography
                            component="span"
                            sx={{
                              width: 14,
                              flexShrink: 0,
                              fontSize: "0.8rem",
                              fontWeight: 700,
                              lineHeight: 1,
                              color: feat.included
                                ? isFeatured
                                  ? "#36D9E8"
                                  : "#8054F6"
                                : "rgba(255, 255, 255, 0.24)",
                            }}
                          >
                            {feat.included ? "✓" : "×"}
                          </Typography>

                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              flexWrap: "wrap",
                              gap: 1,
                            }}
                          >
                            <Typography
                              component="span"
                              sx={{
                                fontFamily: "var(--font-body)",
                                fontSize: "0.86rem",
                                fontWeight: feat.included ? 500 : 400,
                                color: feat.included
                                  ? "rgba(255, 255, 255, 0.88)"
                                  : "rgba(255, 255, 255, 0.34)",
                                lineHeight: 1.35,
                              }}
                            >
                              {feat.label}
                            </Typography>

                            {feat.tag && (
                              <Box
                                component="span"
                                sx={{
                                  px: 0.75,
                                  py: 0.15,
                                  borderRadius: "4px",
                                  fontSize: "0.7rem",
                                  fontWeight: 600,
                                  color: isFeatured
                                    ? "#36D9E8"
                                    : "rgba(255, 255, 255, 0.72)",
                                  border: isFeatured
                                    ? "1px solid rgba(54, 217, 232, 0.45)"
                                    : "1px solid rgba(255, 255, 255, 0.18)",
                                  bgcolor: isFeatured
                                    ? "rgba(54, 217, 232, 0.08)"
                                    : "rgba(255, 255, 255, 0.04)",
                                  lineHeight: 1.3,
                                }}
                              >
                                {feat.tag}
                              </Box>
                            )}
                          </Box>
                        </Box>
                      ))}
                    </Box>
                  </Box>
                </Box>
              );
            })}
          </Box>

          <Typography
            variant="body2"
            sx={{
              mt: 3.5,
              textAlign: "center",
              color: "#5B4B7A",
              fontSize: "0.86rem",
            }}
          >
            No hidden renewals. Plan details shown before checkout.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
