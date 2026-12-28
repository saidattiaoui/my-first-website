import type { Metadata } from "next";
import { buildLandingMetadata } from "@/lib/seo";
import { LandingPage } from "@/components/home/LandingPage";

export const metadata: Metadata = buildLandingMetadata("ar");

export default function ArabicHomePage() {
  return <LandingPage lang="ar" />;
}
