import { getStrings } from "@/data/i18n";
import type { Lang } from "@/data/site";
import { buildLandingJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { HeroSection } from "./HeroSection";
import { ClientsSection } from "./ClientsSection";
import { ServicesSection } from "./ServicesSection";
import { WorkSection } from "./WorkSection";
import { ProcessSection } from "./ProcessSection";
import { WhySection } from "./WhySection";
import { IndustriesSection } from "./IndustriesSection";
import { AboutSection } from "./AboutSection";
import { BlogSection } from "./BlogSection";
import { CtaSection } from "./CtaSection";

export function LandingPage({ lang }: { lang: Lang }) {
  const s = getStrings(lang);
  const jsonLd = buildLandingJsonLd(lang);

  return (
    <main id="main">
      <JsonLd data={jsonLd} />
      <HeroSection s={s} />
      <ClientsSection s={s} />
      <ServicesSection s={s} />
      <WorkSection s={s} lang={lang} />
      <ProcessSection s={s} />
      <WhySection s={s} />
      <IndustriesSection s={s} />
      <AboutSection s={s} />
      <BlogSection s={s} />
      <CtaSection s={s} />
    </main>
  );
}
