import type { Metadata } from "next";
import { buildLandingMetadata } from "@/lib/seo";
import { LandingPage } from "@/components/home/LandingPage";

export const metadata: Metadata = buildLandingMetadata("en");

export default function EnglishHomePage() {
  return <LandingPage lang="en" />;
}
