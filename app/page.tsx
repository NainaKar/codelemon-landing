import type { Metadata } from "next";
import { SITE_META } from "@/config/site";
import { CodelemonReferenceLanding } from "@/components/reference/CodelemonReferenceLanding";

export const metadata: Metadata = {
  title: "Codelemon — Get Hired. Hire Smarter. Place Every Batch.",
  description: SITE_META.description,
};

export default function HomePage() {
  return <CodelemonReferenceLanding />;
}
