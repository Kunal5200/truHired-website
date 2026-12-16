"use client";

import React from "react";
import BrandLogo from "./BrandLogo";
import Link from "next/link";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

interface FooterProps {
  onOpenAuth: (mode: "login" | "register") => void;
  onOpenContact: () => void;
  onOpenWaitlist: () => void;
}

const PRODUCT_LINKS = [
  { label: "ATS Resume Checker", href: "/#tools" },
  { label: "AI Resume Builder", href: "/#tools" },
  { label: "Templates", href: "/#tools" },
  { label: "Tailor with JD", href: "/#tools" },
  { label: "Resume Roast", href: "/#tools" },
  { label: "Custom Resume Link", href: "/#pricing" },
];

export default function Footer({
  onOpenAuth,
  onOpenContact,
  onOpenWaitlist,
}: FooterProps) {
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
            <Box component={Link} href="/" sx={{ display: "inline-flex", alignItems: "center", width: "fit-content" }}>
              <BrandLogo alt="Truhired" height={46} />
            </Box>

            <Typography
              variant="body2"
              sx={{
                fontFamily: "var(--font-body)",
                color: "var(--text-secondary)",
                fontSize: "0.88rem",
                lineHeight: 1.6,
                maxWidth: 270,
              }}
            >
              Build ATS-ready resumes and align every application with real hiring standards.
            </Typography>

            <Box sx={{ display: "flex", alignItems: "center", gap: 2, pt: 0.5 }}>
              <Box
                component="a"
                href="#hero"
                aria-label="Truhired on X"
                sx={{
                  color: "var(--text-subtle)",
                  display: "inline-flex",
                  transition: "color 0.2s ease",
                  "&:hover": { color: "#8054F6" },
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                </svg>
              </Box>
              <Box
                component="a"
                href="#hero"
                aria-label="Truhired on LinkedIn"
                sx={{
                  color: "var(--text-subtle)",
                  display: "inline-flex",
                  transition: "color 0.2s ease",
                  "&:hover": { color: "#8054F6" },
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </Box>
            </Box>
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
              Product
            </Typography>
            <Stack spacing={1.25}>
              {PRODUCT_LINKS.map((item) => (
                <Button
                  key={item.label}
                  component={Link}
                  href={item.href}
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
              Company
            </Typography>
            <Stack spacing={1.25}>
              <Button
                component={Link}
                href="/tech"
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
                Tech Studio
              </Button>
              <Button
                component={Link}
                href="/about"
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
                About Us
              </Button>
              <Button
                component={Link}
                href="/#how-it-works"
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
                How it works
              </Button>
              <Button
                component={Link}
                href="/#pricing"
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
                Pricing
              </Button>
              <Button
                onClick={onOpenWaitlist}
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
                Employer Waitlist
              </Button>
              <Button
                onClick={onOpenContact}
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
                Contact
              </Button>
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
              Legal & Help
            </Typography>
            <Stack spacing={1.25}>
              <Button
                component={Link}
                href="/#faq"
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
                FAQ
              </Button>
              <Button
                component={Link}
                href="/#faq"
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
                Privacy Policy
              </Button>
              <Button
                component={Link}
                href="/#faq"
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
                Terms of Service
              </Button>
              <Button
                component={Link}
                href="/#faq"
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
                Refund Policy
              </Button>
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
            All services are online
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
            <span>© 2026 Truhired. Crafted with</span>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="#8054F6" aria-hidden="true">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
            <span>for real careers</span>
          </Typography>

          <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
            <Button
              onClick={() => onOpenAuth("login")}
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
              Log in
            </Button>
            <Button
              onClick={() => onOpenAuth("register")}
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
              Get started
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
