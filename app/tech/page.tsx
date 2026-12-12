import type { Metadata } from "next";
import TechContent from "../../components/TechContent";

export const metadata: Metadata = {
  title: "Tech Studio | Truhired",
  description:
    "Full-cycle software product engineering, cloud infrastructure, and applied AI workflows built cleanly with Truhired.",
};

export default function TechPage() {
  return <TechContent />;
}
