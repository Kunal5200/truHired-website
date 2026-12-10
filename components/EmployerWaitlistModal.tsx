"use client";

import React, { useState } from "react";
import Image from "next/image";
import Dialog from "@mui/material/Dialog";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import IconButton from "@mui/material/IconButton";
import Chip from "@mui/material/Chip";
import CloseIcon from "@mui/icons-material/Close";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

interface EmployerWaitlistModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function EmployerWaitlistModal({
  isOpen,
  onClose,
}: EmployerWaitlistModalProps) {
  const [company, setCompany] = useState("");
  const [workEmail, setWorkEmail] = useState("");
  const [role, setRole] = useState("");
  const [teamSize, setTeamSize] = useState("20–100 employees");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <Dialog
      open={isOpen}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
      slotProps={{
        paper: {
          sx: {
            borderRadius: 3,
            p: { xs: 2.5, sm: 3.5 },
            border: "1px solid",
            borderColor: "divider",
            boxShadow: "0 20px 45px rgba(0,0,0,0.12)",
          },
        },
      }}
    >
      <IconButton
        onClick={onClose}
        size="small"
        sx={{ position: "absolute", top: 16, right: 16, color: "text.secondary" }}
      >
        <CloseIcon sx={{ fontSize: 18 }} />
      </IconButton>

      <Box sx={{ mb: 2.5 }}>
        <Chip
          label="PLATFORM PREVIEW"
          size="small"
          sx={{ fontWeight: 800, fontSize: "0.65rem", mb: 1.5, bgcolor: "#E4FAFD", color: "#32145F" }}
        />
        <Image
          src="/truhired-logo-black.png"
          alt="Truhired"
          width={120}
          height={40}
          style={{ width: "auto", height: "26px", objectFit: "contain", display: "block" }}
        />
        <Typography variant="h6" sx={{ fontWeight: 800, color: "#32145F", mt: 1.5, mb: 0.5 }}>
          Join the Truhired Employer Waitlist
        </Typography>
        <Typography variant="body2" sx={{ color: "text.secondary", fontSize: "0.8125rem", lineHeight: 1.4 }}>
          Be first in line when our direct skills-validation talent pipeline opens for hiring teams and talent leaders.
        </Typography>
      </Box>

      {submitted ? (
        <Box sx={{ textAlign: "center", py: 2 }}>
          <Box
            sx={{
              width: 48,
              height: 48,
              borderRadius: "50%",
              bgcolor: "#8054F6",
              color: "#FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              mx: "auto",
              mb: 1.5,
              fontSize: "1.25rem",
              fontWeight: 800,
            }}
          >
            ✓
          </Box>
          <Typography variant="h6" sx={{ fontWeight: 800, mb: 1 }}>
            You&apos;re on the priority list
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary", mb: 3 }}>
            We&apos;ve reserved early access for <strong>{company}</strong> ({workEmail}). Our team will reach out with pilot invitations prior to public release.
          </Typography>
          <Button variant="contained" color="primary" fullWidth onClick={onClose} sx={{ py: 1.2 }}>
            Done
          </Button>
        </Box>
      ) : (
        <Box component="form" onSubmit={handleSubmit} sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <TextField
            label="Company Name"
            size="small"
            required
            placeholder="e.g. Acme Tech"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            fullWidth
          />

          <TextField
            label="Work Email"
            type="email"
            size="small"
            required
            placeholder="recruiter@acmetech.com"
            value={workEmail}
            onChange={(e) => setWorkEmail(e.target.value)}
            fullWidth
          />

          <TextField
            label="Primary Roles You Hire For"
            size="small"
            required
            placeholder="e.g. Software Engineers, Product Designers"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            fullWidth
          />

          <TextField
            select
            label="Company Size"
            size="small"
            value={teamSize}
            onChange={(e) => setTeamSize(e.target.value)}
            fullWidth
          >
            <MenuItem value="1–20 employees">1–20 employees</MenuItem>
            <MenuItem value="20–100 employees">20–100 employees</MenuItem>
            <MenuItem value="100–500 employees">100–500 employees</MenuItem>
            <MenuItem value="500+ employees">500+ employees</MenuItem>
          </TextField>

          <Button
            type="submit"
            variant="contained"
            color="primary"
            fullWidth
            endIcon={<ArrowForwardIcon sx={{ fontSize: 16 }} />}
            sx={{ py: 1.2, mt: 0.5, fontWeight: 700 }}
          >
            Request Early Employer Access
          </Button>
        </Box>
      )}
    </Dialog>
  );
}
