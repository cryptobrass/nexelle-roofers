import { describe, it, expect } from 'vitest';
import { leadSchema, newLead } from '@/lib/lead-schema';
const valid = { ...newLead('chatbot'), submission_id: '550e8400-e29b-41d4-a716-446655440000', full_name: 'Test Owner', email: 'test@example.com', property_location: '2000', service_required: 'Roof Painting', phone: '0491 570 006' };
describe('Enquiry rules', () => {
  it('allows email-only chatbot enquiries without phone', () => expect(leadSchema.safeParse({ ...valid, preferred_contact_method: 'Email', phone: '' }).success).toBe(true));
  it.each(['Phone','WhatsApp'])('requires phone for %s follow-up', method => expect(leadSchema.safeParse({ ...valid, preferred_contact_method: method, phone: '' }).success).toBe(false));
  it('requires phone on website form even for email follow-up', () => expect(leadSchema.safeParse({ ...valid, lead_source: 'website form', preferred_contact_method: 'Email', phone: '', additional_notes: 'Broken tiles' }).success).toBe(false));
  it('requires description on website form', () => expect(leadSchema.safeParse({ ...valid, lead_source: 'website form', additional_notes: '' }).success).toBe(false));
  it('rejects invalid email', () => expect(leadSchema.safeParse({ ...valid, email: 'invalid' }).success).toBe(false));
  it('rejects filled spam field', () => expect(leadSchema.safeParse({ ...valid, website: 'spam' }).success).toBe(false));
});