import { createFileRoute } from '@tanstack/react-router';
import { ContactSection, ProcessSection } from '@/components/roofing-sections';
import { business, pageHead, serviceOptions } from '@/lib/business';
export const Route = createFileRoute('/contact')({ validateSearch: (search: Record<string,unknown>): { service?: string | undefined } => ({ service: typeof search['service'] === 'string' && serviceOptions.includes(search['service']) ? search['service'] : undefined }), head: () => pageHead('Get a Free Roofing Quote', `Contact Frank at ${business.name} on ${business.phone}, or submit your roof restoration enquiry securely.`), component: Contact });
function Contact() { const { service } = Route.useSearch(); return <><ContactSection service={service}/><ProcessSection/></>; }