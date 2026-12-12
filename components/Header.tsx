"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import AppBar from "@mui/material/AppBar";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import ButtonBase from "@mui/material/ButtonBase";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import IconButton from "@mui/material/IconButton";
import Drawer from "@mui/material/Drawer";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import CloseIcon from "@mui/icons-material/Close";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import {
  CpuIcon,
  SparklesIcon,
  LayoutTemplateIcon,
  TargetIcon,
  FlameIcon,
} from "./Icons";

interface HeaderProps {
  onOpenAuth: (mode: "login" | "register") => void;
  onOpenContact: () => void;
  onOpenWaitlist: () => void;
}

export const FEATURE_ITEMS = [
  {
    id: "ats-checker",
    name: "ATS Resume Checker",
    desc: "Scan for formatting flaws, header hierarchy, and parsing readability.",
    icon: CpuIcon,
  },
  {
    id: "ai-builder",
    name: "AI Resume Builder",
    desc: "Draft metric-backed experience bullets and tailored summaries.",
    icon: SparklesIcon,
  },
  {
    id: "templates",
    name: "Templates",
    desc: "Recruiter-tested layouts engineered to pass ATS algorithms cleanly.",
    icon: LayoutTemplateIcon,
  },
  {
    id: "tailor-jd",
    name: "Tailor with JD",
    desc: "Compare keywords and uncover critical skill gaps against any job spec.",
    icon: TargetIcon,
  },
  {
    id: "resume-roast",
    name: "Resume Roast",
    desc: "Direct, constructive critique on vague language and cliché phrasing.",
    icon: FlameIcon,
  },
];

function DockIcon({ id }: { id: string }) {
  if (id === "home") {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6h-5v6H4a1 1 0 0 1-1-1v-9.5z" />
      </svg>
    );
  }
  if (id === "features") {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      </svg>
    );
  }
  if (id === "pricing") {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 12l10 5 10-5" />
        <path d="M2 17l10 5 10-5" />
      </svg>
    );
  }
  if (id === "about") {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="4" />
        <path d="M5 20a7 7 0 0 1 14 0" />
      </svg>
    );
  }
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
      <polyline points="10 17 15 12 10 7" />
      <line x1="15" y1="12" x2="3" y2="12" />
    </svg>
  );
}

function DottedArrowBadge() {
  return (
    <Box
      sx={{
        width: 34,
        height: 34,
        borderRadius: "50%",
        bgcolor: "#32145F",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <circle cx="5" cy="3.5" r="1.35" fill="#FFFFFF" />
        <circle cx="8" cy="5.75" r="1.35" fill="#FFFFFF" />
        <circle cx="11" cy="8" r="1.45" fill="#36D9E8" />
        <circle cx="8" cy="10.25" r="1.35" fill="#FFFFFF" />
        <circle cx="5" cy="12.5" r="1.35" fill="#FFFFFF" />
      </svg>
    </Box>
  );
}

export default function Header({
  onOpenAuth,
  onOpenContact,
  onOpenWaitlist,
}: HeaderProps) {
  const pathname = usePathname();
  const [featuresAnchorEl, setFeaturesAnchorEl] = useState<null | HTMLElement>(null);
  const [isDockHovered, setIsDockHovered] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const isExpanded = isDockHovered || Boolean(featuresAnchorEl);

  const handleOpenFeatures = (event: React.MouseEvent<HTMLElement>) => {
    setFeaturesAnchorEl(event.currentTarget);
  };

  const handleCloseFeatures = () => {
    setFeaturesAnchorEl(null);
  };

  const isAboutPage = pathname === "/about";

  const dockItems = [
    {
      id: "home",
      label: "Home",
      href: "/",
      active: !isAboutPage,
      hasCaret: false,
    },
    {
      id: "features",
      label: "Features",
      onClick: handleOpenFeatures,
      active: false,
      hasCaret: true,
    },
    {
      id: "about",
      label: "About",
      href: "/about",
      active: isAboutPage,
      hasCaret: false,
    },
    {
      id: "pricing",
      label: "Pricing",
      href: "/#pricing",
      active: false,
      hasCaret: false,
    },
    {
      id: "login",
      label: "Log in",
      onClick: () => onOpenAuth("login"),
      active: false,
      hasCaret: false,
    },
  ];

  return (
    <AppBar
      position="fixed"
      color="transparent"
      elevation={0}
      sx={{
        top: { xs: 10, sm: 16 },
        left: 0,
        right: 0,
        bgcolor: "transparent",
        backgroundImage: "none",
        boxShadow: "none",
        pointerEvents: "none",
        zIndex: (theme) => theme.zIndex.drawer + 1,
        px: { xs: 1.5, sm: 2.5 },
      }}
    >
      <Container
        maxWidth="lg"
        sx={{
          px: { xs: 0.5, sm: 1 },
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 2,
        }}
      >
        <Box
          component={Link}
          href="/"
          sx={{
            pointerEvents: "auto",
            display: "inline-flex",
            alignItems: "center",
            px: { xs: 1.75, sm: 2.25 },
            py: { xs: 0.75, sm: 0.85 },
            borderRadius: 9999,
            bgcolor: "rgba(255, 255, 255, 0.84)",
            backdropFilter: "saturate(180%) blur(24px)",
            WebkitBackdropFilter: "saturate(180%) blur(24px)",
            border: "1px solid rgba(50, 20, 95, 0.1)",
            boxShadow: "0 10px 28px rgba(50, 20, 95, 0.08)",
            flexShrink: 0,
          }}
        >
          <Image
            src="/truhired-logo-black.png"
            alt="Truhired"
            width={143}
            height={60}
            priority
            style={{
              width: "auto",
              height: "38px",
              display: "block",
              objectFit: "contain",
            }}
          />
        </Box>

        <Box
          sx={{
            pointerEvents: "auto",
            display: { xs: "none", md: "flex" },
            alignItems: "center",
            gap: 1.25,
          }}
        >
          <Box
            onMouseEnter={() => setIsDockHovered(true)}
            onMouseLeave={() => {
              setIsDockHovered(false);
              setHoveredItem(null);
            }}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: isExpanded ? 0.6 : 0.35,
              p: "5px",
              borderRadius: 9999,
              bgcolor: "rgba(50, 20, 95, 0.84)",
              backdropFilter: "saturate(180%) blur(24px)",
              WebkitBackdropFilter: "saturate(180%) blur(24px)",
              border: "1px solid rgba(255, 255, 255, 0.16)",
              boxShadow:
                "inset 0 1px 0 rgba(255, 255, 255, 0.18), 0 14px 36px rgba(50, 20, 95, 0.22)",
              transition: "gap 0.32s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            {dockItems.map((item) => {
              const isHighlighted = item.active || hoveredItem === item.id;
              const sharedSx = {
                height: 42,
                px: isExpanded ? 1.85 : 1.35,
                borderRadius: 9999,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                color: isHighlighted ? "#FFFFFF" : "rgba(255, 255, 255, 0.78)",
                bgcolor: item.active
                  ? "rgba(128, 84, 246, 0.45)"
                  : hoveredItem === item.id
                  ? "rgba(255, 255, 255, 0.12)"
                  : "transparent",
                border: item.active
                  ? "1px solid rgba(54, 217, 232, 0.4)"
                  : "1px solid transparent",
                transition:
                  "padding 0.34s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.22s ease, color 0.22s ease, border-color 0.22s ease",
              };

              const innerContent = (
                <>
                  <Box sx={{ display: "flex", alignItems: "center", flexShrink: 0 }}>
                    <DockIcon id={item.id} />
                  </Box>

                  <Box
                    component="span"
                    sx={{
                      display: "inline-grid",
                      gridTemplateColumns: isExpanded ? "1fr" : "0fr",
                      ml: isExpanded ? 0.9 : 0,
                      opacity: isExpanded ? 1 : 0,
                      transition:
                        "grid-template-columns 0.34s cubic-bezier(0.22, 1, 0.36, 1), margin-left 0.34s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.24s ease",
                    }}
                  >
                    <Box
                      component="span"
                      sx={{
                        overflow: "hidden",
                        whiteSpace: "nowrap",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 0.35,
                        fontFamily: "var(--font-body)",
                        fontSize: "0.84rem",
                        fontWeight: item.active ? 600 : 500,
                      }}
                    >
                      {item.label}
                      {item.hasCaret && (
                        <KeyboardArrowDownIcon sx={{ fontSize: 15, opacity: 0.8 }} />
                      )}
                    </Box>
                  </Box>
                </>
              );

              if (item.href) {
                return (
                  <ButtonBase
                    key={item.id}
                    component={Link}
                    href={item.href}
                    onMouseEnter={() => setHoveredItem(item.id)}
                    aria-label={item.label}
                    sx={sharedSx}
                  >
                    {innerContent}
                  </ButtonBase>
                );
              }

              return (
                <ButtonBase
                  key={item.id}
                  type="button"
                  onClick={item.onClick}
                  onMouseEnter={() => setHoveredItem(item.id)}
                  aria-label={item.label}
                  sx={sharedSx}
                >
                  {innerContent}
                </ButtonBase>
              );
            })}
          </Box>

          <ButtonBase
            type="button"
            onClick={() => onOpenAuth("register")}
            sx={{
              height: 52,
              pl: "6px",
              pr: 2.5,
              borderRadius: 9999,
              bgcolor: "#FFFFFF",
              color: "#32145F",
              border: "1px solid rgba(50, 20, 95, 0.12)",
              boxShadow: "0 12px 28px rgba(50, 20, 95, 0.14)",
              display: "inline-flex",
              alignItems: "center",
              gap: 1.25,
              transition: "transform 0.25s ease, background-color 0.25s ease, border-color 0.25s ease",
              "&:hover": {
                bgcolor: "#F7F5FF",
                borderColor: "#8054F6",
                transform: "translateY(-1px)",
              },
            }}
          >
            <DottedArrowBadge />
            <Typography
              component="span"
              sx={{
                fontFamily: "var(--font-heading)",
                fontSize: "0.88rem",
                fontWeight: 700,
                color: "#32145F",
                whiteSpace: "nowrap",
              }}
            >
              Get Started
            </Typography>
          </ButtonBase>
        </Box>

        <Box
          sx={{
            pointerEvents: "auto",
            display: { xs: "flex", md: "none" },
            alignItems: "center",
            gap: 1,
          }}
        >
          <ButtonBase
            type="button"
            onClick={() => onOpenAuth("register")}
            sx={{
              height: 44,
              pl: "5px",
              pr: 1.8,
              borderRadius: 9999,
              bgcolor: "#FFFFFF",
              color: "#32145F",
              border: "1px solid rgba(50, 20, 95, 0.14)",
              boxShadow: "0 8px 20px rgba(50, 20, 95, 0.12)",
              display: "inline-flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            <DottedArrowBadge />
            <Typography
              component="span"
              sx={{
                fontFamily: "var(--font-heading)",
                fontSize: "0.82rem",
                fontWeight: 700,
                color: "#32145F",
              }}
            >
              Start
            </Typography>
          </ButtonBase>

          <IconButton
            onClick={() => setMobileDrawerOpen(true)}
            aria-label="Open navigation menu"
            sx={{
              width: 44,
              height: 44,
              borderRadius: "50%",
              bgcolor: "rgba(50, 20, 95, 0.86)",
              backdropFilter: "saturate(180%) blur(20px)",
              color: "#FFFFFF",
              border: "1px solid rgba(255, 255, 255, 0.16)",
              "&:hover": {
                bgcolor: "#8054F6",
              },
            }}
          >
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
              <line x1="4" y1="7" x2="20" y2="7" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="17" x2="20" y2="17" />
            </svg>
          </IconButton>
        </Box>
      </Container>

      <Menu
        anchorEl={featuresAnchorEl}
        open={Boolean(featuresAnchorEl)}
        onClose={handleCloseFeatures}
        slotProps={{
          paper: {
            elevation: 0,
            sx: {
              width: 360,
              p: 1,
              mt: 1.5,
              borderRadius: "18px",
              bgcolor: "rgba(50, 20, 95, 0.9)",
              backdropFilter: "saturate(180%) blur(24px)",
              WebkitBackdropFilter: "saturate(180%) blur(24px)",
              border: "1px solid rgba(255, 255, 255, 0.16)",
              boxShadow: "0 24px 56px rgba(50, 20, 95, 0.3)",
              color: "#FFFFFF",
            },
          },
        }}
      >
        {FEATURE_ITEMS.map((item) => {
          const IconComp = item.icon;
          return (
            <MenuItem
              key={item.id}
              component={Link}
              href="/#tools"
              onClick={handleCloseFeatures}
              sx={{
                borderRadius: "12px",
                p: 1.4,
                display: "flex",
                alignItems: "flex-start",
                gap: 1.5,
                "&:hover": {
                  bgcolor: "rgba(128, 84, 246, 0.24)",
                },
              }}
            >
              <Box
                sx={{
                  p: 0.85,
                  borderRadius: "8px",
                  bgcolor: "rgba(54, 217, 232, 0.16)",
                  color: "#36D9E8",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <IconComp size={16} />
              </Box>
              <Box sx={{ flex: 1 }}>
                <Typography
                  variant="body2"
                  sx={{
                    fontFamily: "var(--font-heading)",
                    fontWeight: 700,
                    color: "#FFFFFF",
                    mb: 0.25,
                  }}
                >
                  {item.name}
                </Typography>
                <Typography
                  variant="caption"
                  sx={{
                    color: "rgba(255, 255, 255, 0.72)",
                    display: "block",
                    lineHeight: 1.35,
                  }}
                >
                  {item.desc}
                </Typography>
              </Box>
            </MenuItem>
          );
        })}

        <Box
          sx={{
            px: 1.5,
            py: 1.1,
            mt: 0.75,
            borderTop: "1px solid rgba(255, 255, 255, 0.12)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 1,
          }}
        >
          <Button
            size="small"
            onClick={() => {
              handleCloseFeatures();
              onOpenWaitlist();
            }}
            sx={{
              p: 0,
              minWidth: "auto",
              fontSize: "0.78rem",
              fontWeight: 600,
              textTransform: "none",
              color: "rgba(255, 255, 255, 0.78)",
              "&:hover": { color: "#36D9E8", bgcolor: "transparent" },
            }}
          >
            Employers
          </Button>
          <Button
            size="small"
            onClick={() => {
              handleCloseFeatures();
              onOpenContact();
            }}
            sx={{
              p: 0,
              minWidth: "auto",
              fontSize: "0.78rem",
              fontWeight: 600,
              textTransform: "none",
              color: "rgba(255, 255, 255, 0.78)",
              "&:hover": { color: "#36D9E8", bgcolor: "transparent" },
            }}
          >
            Contact
          </Button>
          <Button
            component={Link}
            href="/#how-it-works"
            size="small"
            endIcon={<ArrowForwardIcon sx={{ fontSize: 12 }} />}
            onClick={handleCloseFeatures}
            sx={{
              p: 0,
              minWidth: "auto",
              fontWeight: 700,
              textTransform: "none",
              color: "#36D9E8",
            }}
          >
            Workflow
          </Button>
        </Box>
      </Menu>

      <Drawer
        anchor="right"
        open={mobileDrawerOpen}
        onClose={() => setMobileDrawerOpen(false)}
        slotProps={{
          paper: {
            sx: {
              width: "85%",
              maxWidth: 340,
              p: 3,
              bgcolor: "rgba(255, 255, 255, 0.88)",
              backdropFilter: "saturate(180%) blur(28px)",
              WebkitBackdropFilter: "saturate(180%) blur(28px)",
              borderLeft: "1px solid rgba(50, 20, 95, 0.1)",
            },
          },
        }}
      >
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
          <Image
            src="/truhired-logo-black.png"
            alt="Truhired"
            width={143}
            height={60}
            style={{ width: "auto", height: "36px", objectFit: "contain" }}
          />
          <IconButton onClick={() => setMobileDrawerOpen(false)} size="small" sx={{ color: "#32145F" }}>
            <CloseIcon />
          </IconButton>
        </Box>

        <Stack spacing={0.75} sx={{ mb: 4 }}>
          <Button
            component={Link}
            href="/"
            fullWidth
            sx={{ justifyContent: "flex-start", py: 1.1, fontWeight: 600, textTransform: "none", color: "#32145F" }}
            onClick={() => setMobileDrawerOpen(false)}
          >
            Home
          </Button>
          <Button
            component={Link}
            href="/about"
            fullWidth
            sx={{ justifyContent: "flex-start", py: 1.1, fontWeight: 600, textTransform: "none", color: "#32145F" }}
            onClick={() => setMobileDrawerOpen(false)}
          >
            About
          </Button>
          <Button
            component={Link}
            href="/#how-it-works"
            fullWidth
            sx={{ justifyContent: "flex-start", py: 1.1, fontWeight: 600, textTransform: "none", color: "#32145F" }}
            onClick={() => setMobileDrawerOpen(false)}
          >
            Workflow
          </Button>
          <Button
            component={Link}
            href="/#pricing"
            fullWidth
            sx={{ justifyContent: "flex-start", py: 1.1, fontWeight: 600, textTransform: "none", color: "#32145F" }}
            onClick={() => setMobileDrawerOpen(false)}
          >
            Pricing
          </Button>

          <Typography
            variant="caption"
            sx={{
              fontWeight: 700,
              color: "#5B4B7A",
              textTransform: "uppercase",
              letterSpacing: "0.06em",
              px: 1,
              pt: 1.5,
              pb: 0.5,
            }}
          >
            Features
          </Typography>
          {FEATURE_ITEMS.map((item) => (
            <Button
              key={item.id}
              component={Link}
              href="/#tools"
              fullWidth
              sx={{
                justifyContent: "flex-start",
                py: 0.8,
                textTransform: "none",
                color: "#5B4B7A",
                "&:hover": { color: "#8054F6" },
              }}
              onClick={() => setMobileDrawerOpen(false)}
            >
              {item.name}
            </Button>
          ))}

          <Button
            fullWidth
            onClick={() => {
              setMobileDrawerOpen(false);
              onOpenWaitlist();
            }}
            sx={{ justifyContent: "flex-start", py: 1.1, fontWeight: 600, textTransform: "none", color: "#32145F" }}
          >
            Employers
          </Button>

          <Button
            fullWidth
            onClick={() => {
              setMobileDrawerOpen(false);
              onOpenContact();
            }}
            sx={{ justifyContent: "flex-start", py: 1.1, fontWeight: 600, textTransform: "none", color: "#32145F" }}
          >
            Contact
          </Button>
        </Stack>

        <Stack spacing={1.25} sx={{ mt: "auto" }}>
          <Button
            variant="outlined"
            fullWidth
            onClick={() => {
              setMobileDrawerOpen(false);
              onOpenAuth("login");
            }}
            sx={{
              py: 1.15,
              borderRadius: "10px",
              textTransform: "none",
              fontWeight: 600,
              color: "#32145F",
              borderColor: "rgba(50, 20, 95, 0.2)",
            }}
          >
            Log in
          </Button>
          <Button
            variant="contained"
            fullWidth
            onClick={() => {
              setMobileDrawerOpen(false);
              onOpenAuth("register");
            }}
            sx={{
              py: 1.15,
              borderRadius: "10px",
              textTransform: "none",
              fontWeight: 700,
              bgcolor: "#8054F6",
              color: "#FFFFFF",
              "&:hover": { bgcolor: "#32145F" },
            }}
          >
            Get Started
          </Button>
        </Stack>
      </Drawer>
    </AppBar>
  );
}
