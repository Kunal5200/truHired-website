"use client";

import React from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";

interface FaqItem {
  q: string;
  a: string;
}

const FAQS: FaqItem[] = [
  {
    q: "How does the ATS Resume Checker work?",
    a: "Our checker parses your resume using models based on Workday, Greenhouse, and Lever, flagging layout traps and missing section hierarchy before recruiters see it.",
  },
  {
    q: "How do the Free Plan, Boost, and Pass work?",
    a: "Start free forever with 1 resume and 1 ATS check. Choose Resume Boost (₹199) for one target role, or unlock full access for 30 days with the Job Hunt Pass (₹299) with no auto-renewal.",
  },
  {
    q: "What makes 'Tailor with JD' different?",
    a: "Instead of generic keyword stuffing, Tailor with JD surfaces role-specific competencies and helps you align your real experience with what hiring managers screen for.",
  },
  {
    q: "How is my resume data and privacy handled?",
    a: "All documents are transmitted over TLS encryption and stored securely. We never sell or share candidate data with third parties, and you can delete your files anytime.",
  },
  {
    q: "What kind of feedback does Resume Roast give?",
    a: "Resume Roast delivers candid, recruiter-grade feedback that flags passive phrasing, vague clichés, and missing metrics so every bullet highlights clear impact.",
  },
  {
    q: "How does getting a resume on a custom link work?",
    a: "With the Job Hunt Pass, you can publish a clean, shareable custom link for your tailored resume alongside exporting in multiple file formats whenever you apply.",
  },
];

export default function FAQSection() {
  return (
    <Box
      component="section"
      id="faq"
      sx={{
        py: { xs: 8, sm: 10, md: 12 },
        bgcolor: "#F7F5FF",
        position: "relative",
        boxSizing: "border-box",
      }}
      aria-labelledby="faq-heading"
    >
      <Container maxWidth="lg" sx={{ px: { xs: 2.5, sm: 3 } }}>
        <Box sx={{ maxWidth: 1120, mx: "auto" }}>
          <Box sx={{ textAlign: "center", maxWidth: 660, mx: "auto", mb: { xs: 5, sm: 7 } }}>
            <Typography
              id="faq-heading"
              variant="h2"
              sx={{
                fontFamily: "var(--font-heading)",
                fontWeight: 800,
                fontSize: { xs: "2rem", sm: "2.55rem", md: "2.95rem" },
                letterSpacing: "-0.03em",
                lineHeight: 1.15,
                color: "#32145F",
                mb: 1.5,
              }}
            >
              Frequently asked questions
            </Typography>
            <Typography
              variant="body1"
              sx={{
                fontFamily: "var(--font-body)",
                color: "#5B4B7A",
                fontSize: { xs: "0.95rem", sm: "1.02rem" },
                lineHeight: 1.55,
              }}
            >
              All the essential details about Truhired, ATS checks, and billing.
            </Typography>
          </Box>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(3, 1fr)" },
              gap: { xs: 2.5, md: 3 },
              alignItems: "stretch",
            }}
          >
            {FAQS.map((faq, idx) => (
              <Box
                key={idx}
                sx={{
                  p: { xs: 3, sm: 3.5 },
                  bgcolor: "#FFFFFF",
                  borderRadius: "14px",
                  border: "1px solid rgba(50, 20, 95, 0.08)",
                  boxShadow: "0 10px 28px rgba(50, 20, 95, 0.05)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "flex-start",
                  transition: "transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease",
                  "&:hover": {
                    transform: "translateY(-3px)",
                    borderColor: "#8054F6",
                    boxShadow: "0 16px 36px rgba(128, 84, 246, 0.1)",
                  },
                }}
              >
                <Typography
                  component="h3"
                  sx={{
                    fontFamily: "var(--font-heading)",
                    fontWeight: 700,
                    fontSize: { xs: "1.02rem", sm: "1.08rem" },
                    lineHeight: 1.35,
                    letterSpacing: "-0.015em",
                    color: "#32145F",
                    mb: 1.5,
                  }}
                >
                  {faq.q}
                </Typography>

                <Typography
                  variant="body2"
                  sx={{
                    fontFamily: "var(--font-body)",
                    fontSize: { xs: "0.88rem", sm: "0.92rem" },
                    lineHeight: 1.62,
                    color: "#5B4B7A",
                  }}
                >
                  {faq.a}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
