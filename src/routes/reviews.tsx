import { createFileRoute } from '@tanstack/react-router';
import { PageIntro, ReviewsSection, ContactSection } from '@/components/roofing-sections';
import { business, pageHead } from '@/lib/business';
export const Route = createFileRoute('/reviews')({ head: () => pageHead('Customer Reviews', `A space for verified customer feedback from ${business.name}. Genuine reviews will be published when supplied.`), component: Reviews });
function Reviews() { return <><PageIntro label="CUSTOMER FEEDBACK" title="Genuine Feedback Matters" text="We only publish verified customer experiences. No invented ratings or testimonials."/><ReviewsSection/><ContactSection/></>; }