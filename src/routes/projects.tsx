import { createFileRoute } from '@tanstack/react-router';
import { PageIntro, ProjectsSection } from '@/components/roofing-sections';
import { pageHead } from '@/lib/business';
export const Route = createFileRoute('/projects')({ head: () => pageHead('Roof Restoration Gallery', 'Explore illustrative roofing transformations, a before-and-after comparison and examples of roof painting, washing and ridge-tile care.'), component: Projects });
function Projects() { return <><PageIntro label="ROOFING TRANSFORMATIONS" title="See the Difference Roof Care Can Make" text="A closer look at residential roof restoration. All current gallery images are clearly labelled demonstration imagery."/><ProjectsSection full/></>; }