import type { Metadata } from "next";
import { ConceptCitrusStudio } from "@/components/designs/ConceptCitrusStudio";

export const metadata: Metadata = {
  title: "Concept C — Tactile Citrus Studio | Codelemon",
  description: "Playful tactile neo-brutal concept featuring citrus yellow, cobalt, and coral accents.",
};

export default function ConceptCPage() {
  return <ConceptCitrusStudio />;
}
