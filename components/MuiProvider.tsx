"use client";

import React from "react";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";

export const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#8054F6",
      light: "#F1ECFE",
      dark: "#32145F",
      contrastText: "#FFFFFF",
    },
    secondary: {
      main: "#36D9E8",
      light: "#E4FAFD",
      dark: "#32145F",
      contrastText: "#32145F",
    },
    info: {
      main: "#36D9E8",
      contrastText: "#32145F",
    },
    warning: {
      main: "#8054F6",
      contrastText: "#FFFFFF",
    },
    background: {
      default: "#FFFFFF",
      paper: "#FFFFFF",
    },
    text: {
      primary: "#32145F",
      secondary: "#5B4B7A",
    },
    divider: "#E2DAF7",
    grey: {
      50: "#F7F5FF",
      100: "#F1ECFE",
      200: "#E2DAF7",
      300: "#C7B8F5",
      400: "#9E82F7",
      500: "#8054F6",
      600: "#693CE0",
      700: "#5B4B7A",
      800: "#422178",
      900: "#32145F",
    },
  },
  typography: {
    fontFamily: "var(--font-nunito), system-ui, -apple-system, sans-serif",
    h1: {
      fontFamily:
        "var(--font-stack-sans), var(--font-nunito), system-ui, sans-serif",
      fontWeight: 800,
      letterSpacing: "-0.03em",
      color: "#32145F",
    },
    h2: {
      fontFamily:
        "var(--font-stack-sans), var(--font-nunito), system-ui, sans-serif",
      fontWeight: 800,
      letterSpacing: "-0.025em",
      color: "#32145F",
    },
    h3: {
      fontFamily:
        "var(--font-stack-sans), var(--font-nunito), system-ui, sans-serif",
      fontWeight: 700,
      letterSpacing: "-0.02em",
      color: "#32145F",
    },
    h4: {
      fontFamily:
        "var(--font-stack-sans), var(--font-nunito), system-ui, sans-serif",
      fontWeight: 700,
      color: "#32145F",
    },
    h5: {
      fontFamily:
        "var(--font-stack-sans), var(--font-nunito), system-ui, sans-serif",
      fontWeight: 700,
      color: "#32145F",
    },
    h6: {
      fontFamily:
        "var(--font-stack-sans), var(--font-nunito), system-ui, sans-serif",
      fontWeight: 700,
      color: "#32145F",
    },
    button: {
      textTransform: "none",
      fontWeight: 700,
    },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          boxShadow: "none",
          "&:hover": {
            boxShadow: "none",
          },
        },
        contained: {
          backgroundColor: "#8054F6",
          color: "#FFFFFF",
          fontWeight: 700,
          "&:hover": {
            backgroundColor: "#32145F",
          },
        },
        outlined: {
          borderColor: "#E2DAF7",
          color: "#32145F",
          "&:hover": {
            borderColor: "#8054F6",
            backgroundColor: "#F1ECFE",
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          border: "1px solid #E2DAF7",
          boxShadow: "0 6px 24px rgba(50, 20, 95, 0.06)",
          borderRadius: 12,
        },
      },
    },
    MuiAccordion: {
      styleOverrides: {
        root: {
          border: "1px solid #E2DAF7",
          borderRadius: "8px !important",
          boxShadow: "none",
          "&:before": {
            display: "none",
          },
        },
      },
    },
  },
});

export default function MuiProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
