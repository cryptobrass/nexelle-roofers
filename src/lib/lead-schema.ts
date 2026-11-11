import { z } from 'zod';
export const phoneIsValid = (phone: string) => /^\+?[\d\s()-]{8,22}$/.test(phone) && phone.replace(/\D/g, '').length >= 8;
export const leadSchema = z.object({
  submission_id: z.string().uuid(), full_name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(254).transform(v => v.toLowerCase()),
  phone: z.string().trim().max(30), preferred_contact_method: z.enum(['Phone', 'Email', 'WhatsApp']),
  property_location: z.string().trim().min(2).max(120), service_required: z.string().trim().min(2).max(200),
  additional_notes: z.string().trim().max(3000), lead_source: z.enum(['website form', 'chatbot']),
  website: z.string().max(0), started_at: z.number(),
}).superRefine((v, ctx) => {
  if ((v.lead_source === 'website form' || v.preferred_contact_method !== 'Email' || v.phone) && !phoneIsValid(v.phone)) ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['phone'], message: 'Please enter a valid phone number.' });
  if (v.lead_source === 'website form' && !v.additional_notes) ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['additional_notes'], message: 'Please describe your roofing needs.' });
});
export type Lead = z.input<typeof leadSchema>;
export function newLead(source: Lead['lead_source']): Lead {
  return { submission_id: '', full_name: '', email: '', phone: '', preferred_contact_method: 'Phone', property_location: '', service_required: 'High-Pressure Roof Washing', additional_notes: '', lead_source: source, website: '', started_at: 0 };
}