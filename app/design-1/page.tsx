import type { Metadata } from "next";
import { EnterpriseDesign } from "@/components/designs/EnterpriseDesign";

export const metadata: Metadata = {
  title: "Design 1 — Enterprise SaaS | Codelemon Preview",
  description: "Clean corporate SaaS landing page sample for Codelemon.",
};

export default function DesignOnePage() {
  return <EnterpriseDesign />;
}
