"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import TextField from "@mui/material/TextField";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import SecurityOutlinedIcon from "@mui/icons-material/SecurityOutlined";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import Mascot from "../../components/Mascot";
import { CheckCircleIcon } from "../../components/Icons";

export default function LoginPage() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isPasswordFocused, setIsPasswordFocused] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#ffffff",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        p: { xs: 2, sm: 4 },
        position: "relative",
        backgroundImage: "radial-gradient(#E2DAF7 1.2px, transparent 1.2px)",
        backgroundSize: "24px 24px",
      }}
    >
      <Box
        sx={{
          position: "absolute",
          top: 20,
          left: { xs: 16, sm: 32 },
          display: "flex",
          alignItems: "center",
          gap: 2,
        }}
      >
        <Button
          component={Link}
          href="/"
          startIcon={<ArrowBackIcon sx={{ fontSize: 16 }} />}
          sx={{
            fontWeight: 700,
            fontSize: "0.8125rem",
            color: "#32145F",
            bgcolor: "rgba(255,255,255,0.9)",
            border: "1px solid",
            borderColor: "divider",
            borderRadius: 2,
            px: 2,
            py: 0.8,
            backdropFilter: "blur(8px)",
            "&:hover": { bgcolor: "grey.100" },
          }}
        >
          Back to Truhired
        </Button>
      </Box>

      <Container maxWidth="md" sx={{ my: "auto", py: { xs: 8, sm: 4 } }}>
        <Card
          variant="outlined"
          sx={{
            borderRadius: 4,
            overflow: "hidden",
            boxShadow: "0 20px 60px rgba(0,0,0,0.08)",
            bgcolor: "#ffffff",
            border: "1.5px solid",
            borderColor: "divider",
          }}
        >
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "340px 1fr" },
              minHeight: 560,
            }}
          >
            <Box
              sx={{
                bgcolor: "grey.50",
                borderRight: { xs: "none", md: "1px solid" },
                borderBottom: { xs: "1px solid", md: "none" },
                borderColor: "divider",
                p: { xs: 3.5, sm: 4.5 },
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "space-between",
                backgroundImage: "radial-gradient(#C7B8F5 1px, transparent 1px)",
                backgroundSize: "18px 18px",
              }}
            >
              <Box sx={{ alignSelf: "flex-start", width: "100%", mb: 2 }}>
                <Image
                  src="/truhired-logo-black.png"
                  alt="Truhired"
                  width={120}
                  height={38}
                  style={{ width: "auto", height: "26px", objectFit: "contain" }}
                />
              </Box>

              <Box sx={{ my: 1 }}>
                <Mascot mode={mode} isPasswordFocused={isPasswordFocused} />
              </Box>

              <Box sx={{ width: "100%", bgcolor: "#ffffff", p: 2, borderRadius: 2.5, border: "1px solid", borderColor: "divider" }}>
                <Typography variant="caption" sx={{ fontWeight: 800, textTransform: "uppercase", color: "#32145F", display: "block", mb: 1, fontSize: "0.68rem" }}>
                  Candidate First Guarantee:
                </Typography>
                <Box sx={{ display: "flex", flexDirection: "column", gap: 0.8 }}>
                  {[
                    "Instant ATS read rate calculation",
                    "Quantified achievements generator",
                    "Enterprise recruiter compliance",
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

            <Box sx={{ p: { xs: 3, sm: 5 }, display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <Box sx={{ mb: 2.5 }}>
                <Typography variant="h4" sx={{ fontWeight: 800, color: "#32145F", mb: 0.5, letterSpacing: "-0.03em" }}>
                  {mode === "register" ? "Create your account" : "Welcome back"}
                </Typography>
                <Typography variant="body2" sx={{ color: "text.secondary", fontSize: "0.88rem", lineHeight: 1.5 }}>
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
                  mb: 3,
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
              </Tabs>

              {submitted ? (
                <Box sx={{ textAlign: "center", py: 3 }}>
                  <Box
                    sx={{
                      width: 52,
                      height: 52,
                      borderRadius: "50%",
                      bgcolor: "#32145F",
                      color: "#ffffff",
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
                    {mode === "register" ? "Welcome to Truhired!" : "Logged In Successfully"}
                  </Typography>
                  <Typography variant="body2" sx={{ color: "text.secondary", mb: 3 }}>
                    {mode === "register"
                      ? `Your account for ${email || "your email"} is ready. You can now start your first ATS audit.`
                      : `Signed in as ${email}. Your resumes and scores are synchronized.`}
                  </Typography>
                  <Button component={Link} href="/" variant="contained" color="primary" fullWidth sx={{ py: 1.2, fontWeight: 700 }}>
                    Go to Homepage Workspace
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
                      py: 1.2,
                      color: "#32145F",
                      borderColor: "divider",
                      fontWeight: 700,
                      fontSize: "0.85rem",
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

                  <Box component="form" onSubmit={handleSubmit} sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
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
                          input: { sx: { fontSize: "0.88rem", bgcolor: "#ffffff" } },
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
                        input: { sx: { fontSize: "0.88rem", bgcolor: "#ffffff" } },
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
                          sx: { fontSize: "0.88rem", bgcolor: "#ffffff" },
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
                      sx={{ py: 1.3, mt: 0.5, fontWeight: 700, fontSize: "0.9rem" }}
                    >
                      {mode === "register" ? "Create Free Account" : "Sign In to Truhired"}
                    </Button>

                    <Box sx={{ display: "flex", alignItems: "center", gap: 0.8, color: "text.secondary", mt: 0.5 }}>
                      <SecurityOutlinedIcon sx={{ fontSize: 15, color: "#8054F6" }} />
                      <Typography variant="caption" sx={{ fontSize: "0.72rem", lineHeight: 1.3 }}>
                        Strict resume confidentiality: We never share or sell candidate data.
                      </Typography>
                    </Box>
                  </Box>
                </>
              )}
            </Box>
          </Box>
        </Card>
      </Container>
    </Box>
  );
}
