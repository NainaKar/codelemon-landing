import type { Metadata } from "next";
import { SITE_META } from "@/config/site";
import { LmsLandingPage } from "@/components/lms/LmsLandingPage";

export const metadata: Metadata = {
  title: "Codelemon — AI-Powered LMS, Career & Placement Platform",
  description: SITE_META.description,
};

export default function HomePage() {
  return <LmsLandingPage />;
}
