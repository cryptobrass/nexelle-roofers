import { createFileRoute } from "@tanstack/react-router";
import { AboutSection, ContactSection, Hero, ProcessSection, ProjectsSection, ReviewsSection, ServicesSection, TrustStrip, WhySection } from '@/components/roofing-sections';
import { business, pageHead } from '@/lib/business';
export const Route = createFileRoute("/")({
  head: () => pageHead('Roof Restoration', `Explore roof restoration services from ${business.name}, including washing, repointing, painting, tile replacement and gutter cleaning. Request a quote.`),
  component: Index,
});
function Index() {
  return <><Hero/><TrustStrip/><AboutSection/><ServicesSection/><ProjectsSection/><WhySection/><ProcessSection/><ReviewsSection/><ContactSection/></>;
}
