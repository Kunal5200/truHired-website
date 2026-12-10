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
import CloseIcon from "@mui/icons-material/Close";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("Product Question");
  const [message, setMessage] = useState("");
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
        <Image
          src="/truhired-logo-black.png"
          alt="Truhired"
          width={120}
          height={40}
          style={{ width: "auto", height: "26px", objectFit: "contain", display: "block" }}
        />
        <Typography variant="h6" sx={{ fontWeight: 800, color: "#32145F", mt: 1.5, mb: 0.5 }}>
          Contact the Truhired Team
        </Typography>
        <Typography variant="body2" sx={{ color: "text.secondary", fontSize: "0.8125rem", lineHeight: 1.4 }}>
          Have questions about our ATS analysis, feature requests, or partnership inquiries? Send us a note.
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
            Message Received
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary", mb: 3 }}>
            Thank you, {name || "there"}. We have received your inquiry at{" "}
            <strong>{email}</strong> and will get back to you shortly.
          </Typography>
          <Button variant="contained" color="primary" fullWidth onClick={onClose} sx={{ py: 1.2 }}>
            Close Window
          </Button>
        </Box>
      ) : (
        <Box component="form" onSubmit={handleSubmit} sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <TextField
            label="Your Name"
            size="small"
            required
            placeholder="Alex Chen"
            value={name}
            onChange={(e) => setName(e.target.value)}
            fullWidth
          />

          <TextField
            label="Email Address"
            type="email"
            size="small"
            required
            placeholder="alex@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            fullWidth
          />

          <TextField
            select
            label="Topic"
            size="small"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            fullWidth
          >
            <MenuItem value="Product Question">General Product Question</MenuItem>
            <MenuItem value="ATS Checker Inquiry">ATS Checker Accuracy Inquiry</MenuItem>
            <MenuItem value="Enterprise / Employer Platform">Employer Platform Early Access</MenuItem>
            <MenuItem value="Feedback / Feature Request">Feature Suggestion</MenuItem>
          </TextField>

          <TextField
            label="Message"
            size="small"
            multiline
            rows={3}
            required
            placeholder="Tell us what you need or how we can help..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            fullWidth
          />

          <Button
            type="submit"
            variant="contained"
            color="primary"
            fullWidth
            endIcon={<ArrowForwardIcon sx={{ fontSize: 16 }} />}
            sx={{ py: 1.2, mt: 0.5, fontWeight: 700 }}
          >
            Send Message
          </Button>
        </Box>
      )}
    </Dialog>
  );
}
