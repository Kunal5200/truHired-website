import type { Metadata } from "next";
import AboutContent from "../../components/AboutContent";

export const metadata: Metadata = {
  title: "About Us | Truhired",
  description:
    "Learn why we built Truhired to eliminate ATS parsing blind spots and connect honest talent clarity with modern hiring teams.",
};

export default function AboutPage() {
  return <AboutContent />;
}
