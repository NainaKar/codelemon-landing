"use client";

import React from "react";
import { MotionConfig } from "framer-motion";
import { GsapPageEffects } from "@/components/motion/GsapPageEffects";
import {
  BackToTopButton,
  ScrollProgressBar,
} from "@/components/motion/MotionPrimitives";
import { LmsNavbar } from "@/components/lms/LmsNavbar";
import { LmsHero } from "@/components/lms/LmsHero";
import { LmsAboutSection } from "@/components/lms/LmsAboutSection";
import { LmsCoursesSection } from "@/components/lms/LmsCoursesSection";
import { LmsToolsShowcase } from "@/components/lms/LmsToolsShowcase";
import { LmsJourneyTimeline } from "@/components/lms/LmsJourneyTimeline";
import { LmsReviewsSection } from "@/components/lms/LmsReviewsSection";
import { LmsContactSection } from "@/components/lms/LmsContactSection";
import { LmsFooter } from "@/components/lms/LmsFooter";

export function LmsLandingPage() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-[#fafdf5] text-[#14201a]">
        <GsapPageEffects />
        <ScrollProgressBar colorClass="bg-[linear-gradient(to_right,#166534,#facc15)]" />
        <LmsNavbar />
        <main id="main-content" className="flex-1">
          <LmsHero />
          <LmsAboutSection />
          <LmsCoursesSection />
          <LmsToolsShowcase />
          <LmsJourneyTimeline />
          <LmsReviewsSection />
          <LmsContactSection />
        </main>
        <LmsFooter />
        <BackToTopButton />
      </div>
    </MotionConfig>
  );
}
