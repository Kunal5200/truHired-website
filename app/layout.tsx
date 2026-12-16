import type { Metadata, Viewport } from "next";
import { Nunito, Stack_Sans_Notch } from "next/font/google";
import MuiProvider from "../components/MuiProvider";
import "./globals.css";

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#0D071B" },
  ],
};

export const stack_sana = Stack_Sans_Notch({
  subsets: ["latin"],
  variable: "--font-stack-sans",
  display: "swap",
  adjustFontFallback: false,
});

export const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Truhired | AI-Powered Career Growth & Recruitment Platform",
  description:
    "Build stronger, ATS-ready resumes and accelerate your career with Truhired. Intelligent ATS scoring, AI resume drafting, JD tailoring, and candid feedback.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-dark-32x32.png", type: "image/png", sizes: "32x32" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${stack_sana.variable} ${nunito.variable}`}>
      <body className="antialiased">
        <MuiProvider>{children}</MuiProvider>
      </body>
    </html>
  );
}
