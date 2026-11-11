import { createServerFn } from '@tanstack/react-start';
import { business } from './business';
import { leadSchema } from './lead-schema';
export const submitLead = createServerFn({ method: 'POST' })
  .inputValidator((data: unknown) => leadSchema.parse(data))
  .handler(async ({ data }) => {
    if (Date.now() - data.started_at < 2000 || data.started_at > Date.now()) return { saved: false, message: 'Please take a moment to review your enquiry before submitting.' };
    const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
    const { website: _honeypot, started_at: _started, ...lead } = data;
    const { error } = await supabaseAdmin.from('roofing_leads').insert({ ...lead, phone: lead.phone || null });
    if (error && error.code !== '23505') return { saved: false, message: error.message.includes('Too many enquiries') ? 'Too many enquiries. Please call us or try again later.' : `Your enquiry could not be saved. Please retry or call ${business.phone}.` };
    return { saved: true, message: `Your enquiry has been securely received. Email notifications are not yet enabled; for an immediate conversation, please call ${business.phone}.` };
  });