"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Dialog from "@mui/material/Dialog";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import CloseIcon from "@mui/icons-material/Close";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import SecurityOutlinedIcon from "@mui/icons-material/SecurityOutlined";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import Mascot from "./Mascot";
import { CheckCircleIcon } from "./Icons";

interface AuthModalProps {
  isOpen: boolean;
  initialMode: "login" | "register";
  onClose: () => void;
}

export default function AuthModal({
  isOpen,
  initialMode,
  onClose,
}: AuthModalProps) {
  const [mode, setMode] = useState<"login" | "register">(initialMode);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isPasswordFocused, setIsPasswordFocused] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setMode(initialMode);
    setSubmitted(false);
    setIsPasswordFocused(false);
  }, [initialMode, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <Dialog
      open={isOpen}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      slotProps={{
        paper: {
          sx: {
            borderRadius: 3.5,
            p: 0,
            overflow: "hidden",
            border: "1px solid",
            borderColor: "divider",
            boxShadow: "0 24px 60px rgba(0,0,0,0.14)",
            bgcolor: "#ffffff",
          },
        },
      }}
    >
      <IconButton
        onClick={onClose}
        size="small"
        sx={{
          position: "absolute",
          top: 14,
          right: 14,
          zIndex: 10,
          color: "text.secondary",
          bgcolor: "grey.100",
          "&:hover": { bgcolor: "grey.200", color: "#32145F" },
        }}
      >
        <CloseIcon sx={{ fontSize: 18 }} />
      </IconButton>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "320px 1fr" },
          minHeight: 540,
        }}
      >
        <Box
          sx={{
            bgcolor: "grey.50",
            borderRight: { xs: "none", md: "1px solid" },
            borderBottom: { xs: "1px solid", md: "none" },
            borderColor: "divider",
            p: { xs: 3, sm: 4 },
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
            backgroundImage: "radial-gradient(#C7B8F5 1px, transparent 1px)",
            backgroundSize: "18px 18px",
          }}
        >
          <Box sx={{ alignSelf: "flex-start", width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Image
              src="/truhired-logo-black.png"
              alt="Truhired"
              width={110}
              height={36}
              style={{ width: "auto", height: "24px", objectFit: "contain" }}
            />
          </Box>

          <Box sx={{ my: 2 }}>
            <Mascot mode={mode} isPasswordFocused={isPasswordFocused} />
          </Box>

          <Box sx={{ width: "100%", bgcolor: "#ffffff", p: 1.8, borderRadius: 2.5, border: "1px solid", borderColor: "divider" }}>
            <Typography variant="caption" sx={{ fontWeight: 800, textTransform: "uppercase", color: "#32145F", display: "block", mb: 1, fontSize: "0.68rem", letterSpacing: "0.04em" }}>
              Why Jobseekers Love Truhired:
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 0.8 }}>
              {[
                "Instant 40+ ATS algorithm diagnostic",
                "Quantified bullet points with real metrics",
                "Zero data selling · Strict resume privacy",
              ].map((text, i) => (
                <Box key={i} sx={{ display: "flex", alignItems: "center", gap: 0.8 }}>
                  <CheckCircleIcon size={14} style={{ color: "#8054F6" }} />
                  <Typography variant="caption" sx={{ color: "text.secondary", fontSize: "0.72rem", fontWeight: 600 }}>
                    {text}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>
        </Box>

        <Box sx={{ p: { xs: 3, sm: 4.5 }, display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <Box sx={{ mb: 2.5 }}>
            <Typography variant="h5" sx={{ fontWeight: 800, color: "#32145F", mb: 0.5, letterSpacing: "-0.02em" }}>
              {mode === "register" ? "Create your Truhired account" : "Welcome back to Truhired"}
            </Typography>
            <Typography variant="body2" sx={{ color: "text.secondary", fontSize: "0.85rem", lineHeight: 1.45 }}>
              {mode === "register"
                ? "Start auditing and optimizing your resume with real ATS intelligence."
                : "Sign in to access your saved resumes, JD matches, and score audits."}
            </Typography>
          </Box>

          <Tabs
            value={mode}
            onChange={(_, val) => {
              setMode(val);
              setSubmitted(false);
            }}
            variant="fullWidth"
            sx={{
              mb: 2.5,
              bgcolor: "grey.100",
              p: 0.4,
              borderRadius: 2,
              minHeight: 40,
              "& .MuiTabs-indicator": {
                bgcolor: "#ffffff",
                height: "100%",
                borderRadius: 1.5,
                boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
              },
            }}
          >
            <Tab
              value="register"
              label="Register Free"
              sx={{
                minHeight: 36,
                zIndex: 1,
                fontWeight: 700,
                fontSize: "0.8125rem",
                color: mode === "register" ? "#32145F" : "text.secondary",
                "&.Mui-selected": { color: "#32145F" },
              }}
            />
            <Tab
              value="login"
              label="Log In"
              sx={{
                minHeight: 36,
                zIndex: 1,
                fontWeight: 700,
                fontSize: "0.8125rem",
                color: mode === "login" ? "#32145F" : "text.secondary",
                "&.Mui-selected": { color: "#32145F" },
              }}
            />
          </Tabs>

          {submitted ? (
            <Box sx={{ textAlign: "center", py: 3 }}>
              <Box
                sx={{
                  width: 52,
                  height: 52,
                  borderRadius: "50%",
                  bgcolor: "#8054F6",
                  color: "#FFFFFF",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  mx: "auto",
                  mb: 2,
                  fontSize: "1.4rem",
                  fontWeight: 800,
                }}
              >
                ✓
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 800, mb: 1 }}>
                {mode === "register" ? "Welcome to Truhired!" : "Session Initiated"}
              </Typography>
              <Typography variant="body2" sx={{ color: "text.secondary", mb: 3 }}>
                {mode === "register"
                  ? `Your account for ${email || "your email"} is ready. You can now start your first ATS audit.`
                  : `Signed in as ${email}. Your resumes and scores are synchronized.`}
              </Typography>
              <Button variant="contained" color="primary" fullWidth onClick={onClose} sx={{ py: 1.2, fontWeight: 700 }}>
                Continue to Workspace
              </Button>
            </Box>
          ) : (
            <>
              <Button
                variant="outlined"
                fullWidth
                onClick={() => setSubmitted(true)}
                startIcon={
                  <svg width="18" height="18" viewBox="0 0 24 24">
                    <path
                      fill="#32145F"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#8054F6"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#36D9E8"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                    />
                    <path
                      fill="#32145F"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                    />
                  </svg>
                }
                sx={{
                  py: 1.1,
                  color: "#32145F",
                  borderColor: "divider",
                  fontWeight: 700,
                  fontSize: "0.83rem",
                  textTransform: "none",
                  "&:hover": {
                    borderColor: "#8054F6",
                    bgcolor: "#F1ECFE",
                  },
                }}
              >
                Continue with Google
              </Button>

              <Box sx={{ display: "flex", alignItems: "center", my: 2 }}>
                <Box sx={{ flex: 1, height: "1px", bgcolor: "divider" }} />
                <Typography variant="caption" sx={{ px: 1.5, color: "text.secondary", fontWeight: 700, fontSize: "0.68rem", letterSpacing: "0.05em" }}>
                  OR WITH EMAIL
                </Typography>
                <Box sx={{ flex: 1, height: "1px", bgcolor: "divider" }} />
              </Box>

              <Box component="form" onSubmit={handleSubmit} sx={{ display: "flex", flexDirection: "column", gap: 1.8 }}>
                {mode === "register" && (
                  <TextField
                    label="Full Name"
                    size="small"
                    required
                    placeholder="Alex Chen"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    fullWidth
                    slotProps={{
                      input: { sx: { fontSize: "0.85rem", bgcolor: "#ffffff" } },
                    }}
                  />
                )}

                <TextField
                  label="Work or Personal Email"
                  type="email"
                  size="small"
                  required
                  placeholder="alex@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  fullWidth
                  slotProps={{
                    input: { sx: { fontSize: "0.85rem", bgcolor: "#ffffff" } },
                  }}
                />

                <TextField
                  label="Password"
                  type={showPassword ? "text" : "password"}
                  size="small"
                  required
                  placeholder="••••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onFocus={() => setIsPasswordFocused(true)}
                  onBlur={() => setIsPasswordFocused(false)}
                  fullWidth
                  slotProps={{
                    input: {
                      sx: { fontSize: "0.85rem", bgcolor: "#ffffff" },
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            size="small"
                            onClick={() => setShowPassword((prev) => !prev)}
                            edge="end"
                          >
                            {showPassword ? <VisibilityOff sx={{ fontSize: 18 }} /> : <Visibility sx={{ fontSize: 18 }} />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    },
                  }}
                />

                <Button
                  type="submit"
                  variant="contained"
                  color="primary"
                  fullWidth
                  endIcon={<ArrowForwardIcon sx={{ fontSize: 16 }} />}
                  sx={{ py: 1.25, mt: 0.5, fontWeight: 700, fontSize: "0.88rem" }}
                >
                  {mode === "register" ? "Create Free Account" : "Sign In to Truhired"}
                </Button>

                <Box sx={{ display: "flex", alignItems: "center", gap: 0.8, color: "text.secondary", mt: 0.5 }}>
                  <SecurityOutlinedIcon sx={{ fontSize: 15, color: "#8054F6" }} />
                  <Typography variant="caption" sx={{ fontSize: "0.7rem", lineHeight: 1.3 }}>
                    Strict resume confidentiality: We never share or sell candidate data.
                  </Typography>
                </Box>
              </Box>
            </>
          )}
        </Box>
      </Box>
    </Dialog>
  );
}
