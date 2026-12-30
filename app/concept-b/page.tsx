import type { Metadata } from "next";
import { ConceptDarkBento } from "@/components/designs/ConceptDarkBento";

export const metadata: Metadata = {
  title: "Concept B — Spatial Dark Bento | Codelemon",
  description: "Interactive spotlight dark bento concept with lime and sky accents.",
};

export default function ConceptBPage() {
  return <ConceptDarkBento />;
}
