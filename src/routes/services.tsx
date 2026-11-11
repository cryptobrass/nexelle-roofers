import { createFileRoute } from '@tanstack/react-router';
import { PageIntro, ServicesSection, ContactSection } from '@/components/roofing-sections';
import { business, pageHead } from '@/lib/business';
export const Route = createFileRoute('/services')({ head: () => pageHead('Roofing Services', `Roof washing, repointing, painting, tile replacement and gutter cleaning. Discuss the right care for your roof with ${business.name}.`), component: Services });
function Services() { return <><PageIntro label="OUR ROOFING SERVICES" title="The Right Care for Your Roof" text="Five essential services. One straightforward conversation about your home."/><ServicesSection full/><ContactSection/></>; }