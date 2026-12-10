"use client";

import React, { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import { Mascot } from "page-mascot";

interface MascotProps {
  mode?: "login" | "register";
  isPasswordFocused?: boolean;
  size?: number;
}

export const CHARACTERS = [
  { id: "kamran", name: "Kamran", directions: "/mascots/kamran-directions.webp", reactions: "/mascots/kamran-reactions.webp" },
  { id: "fox-ink", name: "Fox (Ink)", directions: "/mascots/fox-ink-directions.webp", reactions: "/mascots/fox-ink-reactions.webp" },
  { id: "glasses", name: "Recruiter", directions: "/mascots/glasses-directions.webp", reactions: "/mascots/glasses-reactions.webp" },
  { id: "gearbot", name: "GearBot", directions: "/mascots/gearbot-directions.webp", reactions: "/mascots/gearbot-reactions.webp" },
  { id: "otter", name: "Otter", directions: "/mascots/otter-directions.webp", reactions: "/mascots/otter-reactions.webp" },
];

export default function PageMascotCompanion({
  mode = "login",
  isPasswordFocused = false,
  size = 140,
}: MascotProps) {
  const [selectedCharId, setSelectedCharId] = useState("kamran");

  const currentChar = CHARACTERS.find((c) => c.id === selectedCharId) || CHARACTERS[0];

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        position: "relative",
      }}
    >
      <Box
        sx={{
          bgcolor: "#ffffff",
          color: "#32145F",
          p: 1.5,
          px: 2,
          borderRadius: 3,
          border: "1.5px solid #8054F6",
          boxShadow: "0 4px 12px rgba(50, 20, 95, 0.08)",
          mb: 1.5,
          position: "relative",
          maxWidth: 240,
          "&::after": {
            content: '""',
            position: "absolute",
            bottom: -7,
            left: "50%",
            transform: "translateX(-50%)",
            width: 0,
            height: 0,
            borderLeft: "7px solid transparent",
            borderRight: "7px solid transparent",
            borderTop: "7px solid #8054F6",
          },
        }}
      >
        <Typography variant="caption" sx={{ fontWeight: 800, fontSize: "0.74rem", lineHeight: 1.35, display: "block" }}>
          {isPasswordFocused
            ? "“256-bit encrypted security. Your credentials stay strictly private.”"
            : mode === "register"
            ? "“Ready to build a high-impact resume? Let's get you into the top 5%!”"
            : "“Welcome back! Your tailored resumes and ATS score reports are ready.”"}
        </Typography>
      </Box>

      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          p: 1,
          cursor: "pointer",
          transition: "transform 0.15s ease",
          "&:hover": {
            transform: "scale(1.05)",
          },
        }}
        title="Click Kamran to interact"
      >
        <Mascot
          directions={currentChar.directions}
          reactions={currentChar.reactions}
          size={size}
          label="Kamran Page Mascot"
        />
      </Box>

      <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.68rem", fontWeight: 600, mt: 0.5, mb: 1 }}>
        Interactive Career Co-Pilot · Click to interact
      </Typography>

      <Box sx={{ display: "flex", gap: 0.6, flexWrap: "wrap", justifyContent: "center", mt: 0.5 }}>
        {CHARACTERS.map((char) => (
          <Chip
            key={char.id}
            label={char.name}
            size="small"
            onClick={() => setSelectedCharId(char.id)}
            sx={{
              height: 20,
              fontSize: "0.62rem",
              fontWeight: 700,
              cursor: "pointer",
              bgcolor: selectedCharId === char.id ? "#8054F6" : "grey.100",
              color: selectedCharId === char.id ? "#FFFFFF" : "#32145F",
              "&:hover": {
                bgcolor: selectedCharId === char.id ? "#32145F" : "grey.200",
              },
            }}
          />
        ))}
      </Box>
    </Box>
  );
}
