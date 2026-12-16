"use client";

import React, { useState } from "react";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import ButtonBase from "@mui/material/ButtonBase";
import CircularProgress from "@mui/material/CircularProgress";
import Container from "@mui/material/Container";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { MuiTelInput, matchIsValidTel } from "mui-tel-input";
import { useFormik } from "formik";
import * as Yup from "yup";

interface ContactFormValues {
  fullName: string;
  phone: string;
  email: string;
  message: string;
}

const contactValidationSchema = Yup.object({
  fullName: Yup.string()
    .trim()
    .min(2, "Please enter at least 2 characters")
    .required("Full name is required"),
  phone: Yup.string()
    .required("Phone number is required")
    .test("valid-phone", "Please enter a valid phone number", (val) =>
      Boolean(val && matchIsValidTel(val))
    ),
  email: Yup.string()
    .trim()
    .email("Please enter a valid email address")
    .required("Email address is required"),
  message: Yup.string()
    .trim()
    .min(10, "Please share at least 10 characters about your project")
    .required("Project brief is required"),
});

export default function TechContactSection() {
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [submittedValues, setSubmittedValues] = useState<ContactFormValues | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [emailCopied, setEmailCopied] = useState(false);

  const formik = useFormik<ContactFormValues>({
    initialValues: {
      fullName: "",
      phone: "",
      email: "",
      message: "",
    },
    validationSchema: contactValidationSchema,
    onSubmit: async (values, { setSubmitting }) => {
      setSubmitError(null);
      try {
        const res = await fetch("/api/tech-contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values),
        });
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        if (!res.ok) {
          setSubmitError(
            data.error || "Unable to send your message right now. Please try again."
          );
          return;
        }
        setSubmittedValues(values);
        setContactSubmitted(true);
      } catch {
        setSubmitError(
          "Network error while sending your message. Please try again."
        );
      } finally {
        setSubmitting(false);
      }
    },
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("hello@truhired.com");
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2200);
    } catch {
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2200);
    }
  };

  const completedSteps = [
    formik.values.fullName.trim().length >= 2,
    matchIsValidTel(formik.values.phone),
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formik.values.email.trim()),
    formik.values.message.trim().length >= 10,
  ];
  const formCompletionPct = Math.round(
    (completedSteps.filter(Boolean).length / completedSteps.length) * 100
  );

  const firstName = formik.values.fullName.trim().split(" ")[0];

  return (
    <Box
      id="tech-contact"
      component="section"
      sx={{
        bgcolor: "var(--bg-main)",
        py: { xs: 9, sm: 11, md: 13 },
      }}
    >
      <Container maxWidth="lg" sx={{ px: { xs: 2.5, sm: 3 } }}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "0.92fr 1.08fr" },
            borderRadius: "10px",
            overflow: "hidden",
            border: "2px solid var(--contact-border)",
          }}
        >
          <Box
            sx={{
              position: "relative",
              bgcolor: "var(--contact-panel-bg)",
              color: "#FFFFFF",
              p: { xs: 3.5, sm: 5 },
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 4,
            }}
          >
            <Box
              aria-hidden="true"
              sx={{
                position: "absolute",
                top: 24,
                right: 24,
                animation: "contactSparkleSpin 5s ease-in-out infinite",
                "@keyframes contactSparkleSpin": {
                  "0%, 100%": { transform: "scale(1) rotate(0deg)" },
                  "50%": { transform: "scale(1.1) rotate(12deg)" },
                },
              }}
            >
              <svg width="36" height="36" viewBox="0 0 40 40" fill="none">
                <path
                  d="M20 2L24 15L37 19L24 23L20 36L16 23L3 19L16 15L20 2Z"
                  fill="#36D9E8"
                />
              </svg>
            </Box>

            <Box>
              <Typography
                sx={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "#36D9E8",
                  mb: 1.5,
                }}
              >
                Get In Touch
              </Typography>

              <Typography
                variant="h2"
                sx={{
                  fontFamily: "var(--font-heading)",
                  fontWeight: 800,
                  fontSize: { xs: "1.95rem", sm: "2.45rem" },
                  letterSpacing: "-0.03em",
                  lineHeight: 1.12,
                  color: "#FFFFFF",
                  mb: 2,
                }}
              >
                {firstName
                  ? `Hey ${firstName}, let\u2019s build together.`
                  : "Start a conversation with our team."}
              </Typography>

              <Typography
                sx={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.94rem",
                  lineHeight: 1.62,
                  color: "rgba(255, 255, 255, 0.78)",
                  maxWidth: 380,
                }}
              >
                Drop a quick note about your product idea, engineering bottleneck, or launch
                goal and hear back within 24 hours.
              </Typography>
            </Box>

            <Box sx={{ display: "flex", flexDirection: "column", gap: 1.25 }}>
              <Typography
                sx={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "rgba(255, 255, 255, 0.52)",
                  mb: 0.25,
                }}
              >
                Live Brief Checklist · {contactSubmitted ? 100 : formCompletionPct}% Ready
              </Typography>

              {[
                { idx: 0, label: "Your name" },
                { idx: 1, label: "Valid phone number" },
                { idx: 2, label: "Valid email address" },
                { idx: 3, label: "Project brief note" },
              ].map((step) => {
                const done = contactSubmitted || completedSteps[step.idx];
                return (
                  <Box
                    key={step.label}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1.4,
                      px: 1.6,
                      py: 0.95,
                      borderRadius: "6px",
                      bgcolor: done
                        ? "rgba(54, 217, 232, 0.14)"
                        : "rgba(255, 255, 255, 0.06)",
                      border: done
                        ? "1px solid rgba(54, 217, 232, 0.55)"
                        : "1px solid rgba(255, 255, 255, 0.1)",
                      transition: "all 0.28s cubic-bezier(0.22, 1, 0.36, 1)",
                    }}
                  >
                    <Box
                      sx={{
                        width: 18,
                        height: 18,
                        borderRadius: "50%",
                        bgcolor: done ? "#36D9E8" : "transparent",
                        border: done
                          ? "1.5px solid #36D9E8"
                          : "1.5px solid rgba(255, 255, 255, 0.32)",
                        color: "#32145F",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "0.7rem",
                        fontWeight: 800,
                        transform: done ? "scale(1.06)" : "scale(1)",
                        transition: "all 0.25s ease",
                      }}
                    >
                      {done ? "✓" : ""}
                    </Box>

                    <Typography
                      sx={{
                        fontFamily: "var(--font-body)",
                        fontSize: "0.86rem",
                        fontWeight: done ? 600 : 400,
                        color: done ? "#FFFFFF" : "rgba(255, 255, 255, 0.62)",
                        transition: "color 0.25s ease",
                      }}
                    >
                      {step.label}
                    </Typography>
                  </Box>
                );
              })}
            </Box>

            <Box sx={{ pt: 1, borderTop: "1px solid rgba(255, 255, 255, 0.12)" }}>
              <ButtonBase
                type="button"
                onClick={handleCopyEmail}
                sx={{
                  width: "100%",
                  px: 1.75,
                  py: 1.25,
                  borderRadius: "6px",
                  bgcolor: "rgba(255, 255, 255, 0.08)",
                  border: "1px solid rgba(255, 255, 255, 0.16)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  transition: "all 0.22s ease",
                  "&:hover": {
                    bgcolor: "rgba(128, 84, 246, 0.28)",
                    borderColor: "#36D9E8",
                  },
                }}
              >
                <Typography
                  sx={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "0.86rem",
                    fontWeight: 600,
                    color: "#FFFFFF",
                  }}
                >
                  hello@truhired.com
                </Typography>
                <Typography
                  sx={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "0.74rem",
                    fontWeight: 700,
                    color: "#36D9E8",
                  }}
                >
                  {emailCopied ? "Copied ✓" : "Click to copy"}
                </Typography>
              </ButtonBase>
            </Box>
          </Box>

          <Box
            sx={{
              position: "relative",
              bgcolor: "var(--contact-form-bg)",
              p: { xs: 3.5, sm: 5 },
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <Box
              sx={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: "4px",
                bgcolor: "var(--bg-subtle)",
              }}
            >
              <Box
                sx={{
                  height: "100%",
                  width: `${contactSubmitted ? 100 : formCompletionPct}%`,
                  bgcolor: contactSubmitted ? "#36D9E8" : "#8054F6",
                  transition:
                    "width 0.45s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.3s ease",
                }}
              />
            </Box>

            {contactSubmitted ? (
              <Box
                sx={{
                  textAlign: "center",
                  py: 5,
                  animation: "formDoneIn 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
                  "@keyframes formDoneIn": {
                    "0%": { opacity: 0, transform: "scale(0.96) translateY(8px)" },
                    "100%": { opacity: 1, transform: "scale(1) translateY(0)" },
                  },
                }}
              >
                <Box
                  sx={{
                    width: 60,
                    height: 60,
                    borderRadius: "50%",
                    bgcolor: "#36D9E8",
                    border: "2px solid #32145F",
                    color: "#32145F",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    mx: "auto",
                    mb: 2.5,
                    fontSize: "1.5rem",
                    fontWeight: 800,
                  }}
                >
                  ✓
                </Box>

                <Typography
                  variant="h4"
                  sx={{
                    fontFamily: "var(--font-heading)",
                    fontWeight: 800,
                    fontSize: "1.65rem",
                    color: "var(--text-primary)",
                    mb: 1,
                  }}
                >
                  Message received
                </Typography>

                <Typography
                  sx={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.95rem",
                    color: "var(--text-secondary)",
                    maxWidth: 380,
                    mx: "auto",
                    mb: 3.5,
                  }}
                >
                  Thanks, {submittedValues?.fullName || "there"}. We&rsquo;ve queued your message and
                  will reach out to <strong>{submittedValues?.phone || "your number"}</strong> or{" "}
                  <strong>{submittedValues?.email || "your email"}</strong> shortly.
                </Typography>

                <Button
                  variant="outlined"
                  onClick={() => {
                    setContactSubmitted(false);
                    setSubmittedValues(null);
                    formik.resetForm();
                  }}
                  sx={{
                    px: 3.2,
                    py: 1.2,
                    borderRadius: "4px",
                    fontFamily: "var(--font-heading)",
                    fontSize: "0.88rem",
                    fontWeight: 700,
                    textTransform: "none",
                    bgcolor: "var(--btn-outline-bg)",
                    color: "var(--btn-outline-text)",
                    border: "1.5px solid var(--btn-outline-border)",
                    "&:hover": { bgcolor: "#36D9E8", color: "#32145F", borderColor: "#36D9E8" },
                  }}
                >
                  Send another message
                </Button>
              </Box>
            ) : (
              <Box
                component="form"
                noValidate
                onSubmit={formik.handleSubmit}
                sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}
              >
                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                    gap: 2,
                    alignItems: "start",
                  }}
                >
                  <Box
                    sx={{
                      transform: focusedField === "fullName" ? "translateY(-2px)" : "translateY(0)",
                      transition: "transform 0.2s ease",
                    }}
                  >
                    <TextField
                      required
                      fullWidth
                      name="fullName"
                      label="Full Name"
                      placeholder="Jane Cooper"
                      value={formik.values.fullName}
                      error={Boolean(formik.touched.fullName && formik.errors.fullName)}
                      helperText={
                        formik.touched.fullName && formik.errors.fullName
                          ? formik.errors.fullName
                          : undefined
                      }
                      onFocus={() => setFocusedField("fullName")}
                      onBlur={(e) => {
                        setFocusedField(null);
                        formik.handleBlur(e);
                      }}
                      onChange={formik.handleChange}
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          borderRadius: "6px",
                          bgcolor: "var(--bg-input)",
                          color: "var(--text-primary)",
                          "&.Mui-focused": { bgcolor: "var(--bg-input-focus)" },
                        },
                        "& .MuiInputLabel-root": {
                          color: "var(--text-secondary)",
                        },
                      }}
                    />
                  </Box>

                  <Box
                    sx={{
                      transform: focusedField === "phone" ? "translateY(-2px)" : "translateY(0)",
                      transition: "transform 0.2s ease",
                    }}
                  >
                    <MuiTelInput
                      required
                      fullWidth
                      name="phone"
                      defaultCountry="IN"
                      preferredCountries={["IN", "US", "GB", "AE"]}
                      label="Phone Number"
                      value={formik.values.phone}
                      error={Boolean(formik.touched.phone && formik.errors.phone)}
                      helperText={
                        formik.touched.phone && formik.errors.phone
                          ? formik.errors.phone
                          : undefined
                      }
                      onFocus={() => setFocusedField("phone")}
                      onBlur={() => {
                        setFocusedField(null);
                        formik.setFieldTouched("phone", true, true);
                      }}
                      onChange={(newVal) => formik.setFieldValue("phone", newVal, true)}
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          borderRadius: "6px",
                          bgcolor: "var(--bg-input)",
                          color: "var(--text-primary)",
                          "&.Mui-focused": { bgcolor: "var(--bg-input-focus)" },
                        },
                        "& .MuiInputLabel-root": {
                          color: "var(--text-secondary)",
                        },
                      }}
                    />
                  </Box>
                </Box>

                <Box
                  sx={{
                    transform: focusedField === "email" ? "translateY(-2px)" : "translateY(0)",
                    transition: "transform 0.2s ease",
                  }}
                >
                  <TextField
                    required
                    fullWidth
                    name="email"
                    type="email"
                    label="Email Address"
                    placeholder="jane@company.com"
                    value={formik.values.email}
                    error={Boolean(formik.touched.email && formik.errors.email)}
                    helperText={
                      formik.touched.email && formik.errors.email
                        ? formik.errors.email
                        : undefined
                    }
                    onFocus={() => setFocusedField("email")}
                    onBlur={(e) => {
                      setFocusedField(null);
                      formik.handleBlur(e);
                    }}
                    onChange={formik.handleChange}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: "6px",
                        bgcolor: "var(--bg-input)",
                        color: "var(--text-primary)",
                        "&.Mui-focused": { bgcolor: "var(--bg-input-focus)" },
                      },
                      "& .MuiInputLabel-root": {
                        color: "var(--text-secondary)",
                      },
                    }}
                  />
                </Box>

                <Box
                  sx={{
                    transform: focusedField === "message" ? "translateY(-2px)" : "translateY(0)",
                    transition: "transform 0.2s ease",
                  }}
                >
                  <TextField
                    required
                    fullWidth
                    multiline
                    rows={4}
                    name="message"
                    label="How can we help?"
                    placeholder="Tell us about your project, goals, or timeline..."
                    value={formik.values.message}
                    error={Boolean(formik.touched.message && formik.errors.message)}
                    helperText={
                      formik.touched.message && formik.errors.message
                        ? formik.errors.message
                        : undefined
                    }
                    onFocus={() => setFocusedField("message")}
                    onBlur={(e) => {
                      setFocusedField(null);
                      formik.handleBlur(e);
                    }}
                    onChange={formik.handleChange}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: "6px",
                        bgcolor: "var(--bg-input)",
                        color: "var(--text-primary)",
                        "&.Mui-focused": { bgcolor: "var(--bg-input-focus)" },
                      },
                      "& .MuiInputLabel-root": {
                        color: "var(--text-secondary)",
                      },
                    }}
                  />
                  <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 0.6 }}>
                    <Typography
                      sx={{
                        fontFamily: "var(--font-body)",
                        fontSize: "0.72rem",
                        color: formik.values.message.trim().length >= 10 ? "#8054F6" : "var(--text-secondary)",
                        fontWeight: 600,
                      }}
                    >
                      {formik.values.message.length} characters
                    </Typography>
                  </Box>
                </Box>

                {submitError && (
                  <Alert
                    severity="error"
                    onClose={() => setSubmitError(null)}
                    sx={{ borderRadius: "6px" }}
                  >
                    {submitError}
                  </Alert>
                )}

                <Button
                  type="submit"
                  variant="contained"
                  disabled={formik.isSubmitting}
                  endIcon={
                    formik.isSubmitting ? (
                      <CircularProgress size={16} color="inherit" />
                    ) : (
                      <ArrowForwardIcon sx={{ fontSize: "16px !important" }} />
                    )
                  }
                  sx={{
                    py: 1.55,
                    borderRadius: "6px",
                    fontFamily: "var(--font-heading)",
                    fontSize: "0.94rem",
                    fontWeight: 700,
                    textTransform: "none",
                    bgcolor: "#8054F6",
                    color: "#FFFFFF",
                    boxShadow: "none",
                    transition: "all 0.25s ease",
                    "&:hover": {
                      bgcolor: "var(--btn-contained-hover)",
                      boxShadow: "none",
                      transform: "translateY(-2px)",
                    },
                    "&.Mui-disabled": {
                      bgcolor: "#8054F6",
                      color: "#FFFFFF",
                      opacity: 0.72,
                    },
                  }}
                >
                  {formik.isSubmitting ? "Sending..." : "Send Message"}
                </Button>
              </Box>
            )}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
