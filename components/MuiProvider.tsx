"use client";

import React from "react";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";

export const theme = createTheme({
  cssVariables: {
    colorSchemeSelector: "media",
  },
  colorSchemes: {
    light: {
      palette: {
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
    },
    dark: {
      palette: {
        primary: {
          main: "#8054F6",
          light: "#241646",
          dark: "#693CE0",
          contrastText: "#FFFFFF",
        },
        secondary: {
          main: "#36D9E8",
          light: "#12343D",
          dark: "#1EB8C7",
          contrastText: "#0D071B",
        },
        info: {
          main: "#36D9E8",
          contrastText: "#0D071B",
        },
        warning: {
          main: "#8054F6",
          contrastText: "#FFFFFF",
        },
        background: {
          default: "#0D071B",
          paper: "#160C2E",
        },
        text: {
          primary: "#FFFFFF",
          secondary: "#C8BBE6",
        },
        divider: "rgba(168, 139, 250, 0.22)",
        grey: {
          50: "#150C2B",
          100: "#1E123B",
          200: "#2C1B54",
          300: "#422A7A",
          400: "#6E52B5",
          500: "#8054F6",
          600: "#9E82F7",
          700: "#C8BBE6",
          800: "#E2DAF7",
          900: "#FFFFFF",
        },
      },
    },
  },
  typography: {
    fontFamily: "var(--font-nunito), system-ui, -apple-system, sans-serif",
    h1: {
      fontFamily:
        "var(--font-stack-sans), var(--font-nunito), system-ui, sans-serif",
      fontWeight: 800,
      letterSpacing: "-0.03em",
      color: "var(--text-primary)",
    },
    h2: {
      fontFamily:
        "var(--font-stack-sans), var(--font-nunito), system-ui, sans-serif",
      fontWeight: 800,
      letterSpacing: "-0.025em",
      color: "var(--text-primary)",
    },
    h3: {
      fontFamily:
        "var(--font-stack-sans), var(--font-nunito), system-ui, sans-serif",
      fontWeight: 700,
      letterSpacing: "-0.02em",
      color: "var(--text-primary)",
    },
    h4: {
      fontFamily:
        "var(--font-stack-sans), var(--font-nunito), system-ui, sans-serif",
      fontWeight: 700,
      color: "var(--text-primary)",
    },
    h5: {
      fontFamily:
        "var(--font-stack-sans), var(--font-nunito), system-ui, sans-serif",
      fontWeight: 700,
      color: "var(--text-primary)",
    },
    h6: {
      fontFamily:
        "var(--font-stack-sans), var(--font-nunito), system-ui, sans-serif",
      fontWeight: 700,
      color: "var(--text-primary)",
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
            backgroundColor: "var(--btn-contained-hover)",
          },
        },
        outlined: {
          borderColor: "var(--color-border)",
          color: "var(--text-primary)",
          "&:hover": {
            borderColor: "#8054F6",
            backgroundColor: "var(--bg-tint)",
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          border: "1px solid var(--color-border)",
          backgroundColor: "var(--bg-card)",
          boxShadow: "0 6px 24px rgba(50, 20, 95, 0.06)",
          borderRadius: 12,
        },
      },
    },
    MuiAccordion: {
      styleOverrides: {
        root: {
          border: "1px solid var(--color-border)",
          backgroundColor: "var(--bg-card)",
          borderRadius: "8px !important",
          boxShadow: "none",
          "&:before": {
            display: "none",
          },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: "var(--color-border)",
          },
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: "#8054F6",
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
