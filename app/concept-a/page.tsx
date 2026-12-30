import type { Metadata } from "next";
import { ConceptEditorial } from "@/components/designs/ConceptEditorial";

export const metadata: Metadata = {
  title: "Concept A — Kinetic Swiss Editorial | Codelemon",
  description: "Editorial typography with scroll-linked motion and citrus accents.",
};

export default function ConceptAPage() {
  return <ConceptEditorial />;
}
