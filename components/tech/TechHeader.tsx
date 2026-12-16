"use client";

import React, { useState } from "react";
import BrandLogo from "../BrandLogo";
import AppBar from "@mui/material/AppBar";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import ButtonBase from "@mui/material/ButtonBase";
import IconButton from "@mui/material/IconButton";
import Drawer from "@mui/material/Drawer";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import CloseIcon from "@mui/icons-material/Close";

interface TechHeaderProps {
  onScrollToSection: (sectionId: string) => void;
}

const TECH_NAV_ITEMS = [
  { id: "tech-hero", label: "Overview" },
  { id: "tech-services", label: "Services" },
  { id: "tech-workflow", label: "Workflow" },
  { id: "tech-metrics", label: "Metrics" },
  { id: "tech-contact", label: "Contact" },
];

function TechDockIcon({ id }: { id: string }) {
  if (id === "tech-hero") {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
      </svg>
    );
  }
  if (id === "tech-services") {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    );
  }
  if (id === "tech-workflow") {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 12l10 5 10-5" />
        <path d="M2 17l10 5 10-5" />
      </svg>
    );
  }
  if (id === "tech-metrics") {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 20V10" />
        <path d="M12 20V4" />
        <path d="M6 20v-6" />
      </svg>
    );
  }
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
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

export default function TechHeader({ onScrollToSection }: TechHeaderProps) {
  const [activeId, setActiveId] = useState<string>("tech-hero");
  const [isDockHovered, setIsDockHovered] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const handleSelect = (sectionId: string) => {
    setActiveId(sectionId);
    onScrollToSection(sectionId);
  };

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
        <ButtonBase
          type="button"
          onClick={() => handleSelect("tech-hero")}
          sx={{
            pointerEvents: "auto",
            display: "inline-flex",
            alignItems: "center",
            gap: 1.25,
            px: { xs: 1.75, sm: 2.25 },
            py: { xs: 0.75, sm: 0.85 },
            borderRadius: 9999,
            bgcolor: "var(--glass-bg)",
            backdropFilter: "saturate(180%) blur(24px)",
            WebkitBackdropFilter: "saturate(180%) blur(24px)",
            border: "1px solid var(--glass-border)",
            boxShadow: "var(--glass-shadow)",
            flexShrink: 0,
          }}
        >
          <BrandLogo alt="Truhired Tech Studio" height={36} priority />
          <Box
            sx={{
              pl: 1.2,
              borderLeft: "1.5px solid var(--border-divider)",
              fontFamily: "var(--font-heading)",
              fontSize: "0.78rem",
              fontWeight: 800,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              color: "#8054F6",
            }}
          >
            Tech
          </Box>
        </ButtonBase>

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
              gap: isDockHovered ? 0.6 : 0.35,
              p: "5px",
              borderRadius: 9999,
              bgcolor: "var(--dock-bg)",
              backdropFilter: "saturate(180%) blur(24px)",
              WebkitBackdropFilter: "saturate(180%) blur(24px)",
              border: "1px solid var(--dock-border)",
              boxShadow: "var(--dock-shadow)",
              transition: "gap 0.32s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            {TECH_NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              const isHighlighted = isActive || hoveredItem === item.id;
              return (
                <ButtonBase
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  onMouseEnter={() => setHoveredItem(item.id)}
                  aria-label={item.label}
                  sx={{
                    height: 42,
                    px: isDockHovered ? 1.85 : 1.35,
                    borderRadius: 9999,
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: isHighlighted ? "#FFFFFF" : "rgba(255, 255, 255, 0.78)",
                    bgcolor: isActive
                      ? "rgba(128, 84, 246, 0.48)"
                      : hoveredItem === item.id
                      ? "rgba(255, 255, 255, 0.12)"
                      : "transparent",
                    border: isActive
                      ? "1px solid rgba(54, 217, 232, 0.45)"
                      : "1px solid transparent",
                    transition:
                      "padding 0.34s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.22s ease, color 0.22s ease, border-color 0.22s ease",
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center", flexShrink: 0 }}>
                    <TechDockIcon id={item.id} />
                  </Box>

                  <Box
                    component="span"
                    sx={{
                      display: "inline-grid",
                      gridTemplateColumns: isDockHovered ? "1fr" : "0fr",
                      ml: isDockHovered ? 0.9 : 0,
                      opacity: isDockHovered ? 1 : 0,
                      transition:
                        "grid-template-columns 0.34s cubic-bezier(0.22, 1, 0.36, 1), margin-left 0.34s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.24s ease",
                    }}
                  >
                    <Box
                      component="span"
                      sx={{
                        overflow: "hidden",
                        whiteSpace: "nowrap",
                        fontFamily: "var(--font-body)",
                        fontSize: "0.84rem",
                        fontWeight: isActive ? 600 : 500,
                      }}
                    >
                      {item.label}
                    </Box>
                  </Box>
                </ButtonBase>
              );
            })}
          </Box>

          <ButtonBase
            type="button"
            onClick={() => handleSelect("tech-contact")}
            sx={{
              height: 52,
              pl: "6px",
              pr: 2.5,
              borderRadius: 9999,
              bgcolor: "var(--pill-bg)",
              color: "var(--pill-text)",
              border: "1px solid var(--pill-border)",
              boxShadow: "var(--pill-shadow)",
              display: "inline-flex",
              alignItems: "center",
              gap: 1.25,
              transition: "transform 0.25s ease, background-color 0.25s ease, border-color 0.25s ease",
              "&:hover": {
                bgcolor: "var(--pill-hover-bg)",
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
                color: "var(--pill-text)",
                whiteSpace: "nowrap",
              }}
            >
              Get In Touch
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
            onClick={() => handleSelect("tech-contact")}
            sx={{
              height: 44,
              pl: "5px",
              pr: 1.8,
              borderRadius: 9999,
              bgcolor: "var(--pill-bg)",
              color: "var(--pill-text)",
              border: "1px solid var(--pill-border)",
              boxShadow: "var(--pill-shadow)",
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
                color: "var(--pill-text)",
              }}
            >
              Contact
            </Typography>
          </ButtonBase>

          <IconButton
            onClick={() => setMobileDrawerOpen(true)}
            aria-label="Open tech navigation menu"
            sx={{
              width: 44,
              height: 44,
              borderRadius: "50%",
              bgcolor: "var(--dock-bg)",
              backdropFilter: "saturate(180%) blur(20px)",
              color: "#FFFFFF",
              border: "1px solid var(--dock-border)",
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
              bgcolor: "var(--glass-drawer)",
              backdropFilter: "saturate(180%) blur(28px)",
              WebkitBackdropFilter: "saturate(180%) blur(28px)",
              borderLeft: "1px solid var(--glass-border)",
            },
          },
        }}
      >
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
          <BrandLogo alt="Truhired Tech Studio" height={34} />
          <IconButton onClick={() => setMobileDrawerOpen(false)} size="small" sx={{ color: "var(--text-primary)" }}>
            <CloseIcon />
          </IconButton>
        </Box>

        <Stack spacing={0.75} sx={{ mb: 4 }}>
          {TECH_NAV_ITEMS.map((item) => (
            <Button
              key={item.id}
              fullWidth
              sx={{
                justifyContent: "flex-start",
                py: 1.15,
                fontWeight: activeId === item.id ? 700 : 500,
                textTransform: "none",
                color: activeId === item.id ? "#8054F6" : "var(--text-primary)",
              }}
              onClick={() => {
                setMobileDrawerOpen(false);
                handleSelect(item.id);
              }}
            >
              {item.label}
            </Button>
          ))}
        </Stack>

        <Box sx={{ mt: "auto" }}>
          <Button
            variant="contained"
            fullWidth
            onClick={() => {
              setMobileDrawerOpen(false);
              handleSelect("tech-contact");
            }}
            sx={{
              py: 1.25,
              borderRadius: "6px",
              textTransform: "none",
              fontWeight: 700,
              bgcolor: "#8054F6",
              color: "#FFFFFF",
              boxShadow: "none",
              "&:hover": { bgcolor: "var(--btn-contained-hover)" },
            }}
          >
            Start a Project
          </Button>
        </Box>
      </Drawer>
    </AppBar>
  );
}
