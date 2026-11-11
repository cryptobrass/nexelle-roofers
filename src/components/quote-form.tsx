import { useEffect, useState } from 'react';
import { useServerFn } from '@tanstack/react-start';
import { ArrowUpRight, CheckCircle2, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { business, serviceOptions } from '@/lib/business';
import { leadSchema, newLead, type Lead } from '@/lib/lead-schema';
import { submitLead } from '@/lib/leads.functions';

export function QuoteForm({ initialService }: { initialService?: string | undefined }) {
  const [lead, setLead] = useState<Lead>(() => newLead('website form'));
  const [error, setError] = useState(''); const [success, setSuccess] = useState(''); const [busy, setBusy] = useState(false);
  const send = useServerFn(submitLead);
  useEffect(() => { setLead(l => ({ ...l, submission_id: crypto.randomUUID(), started_at: Date.now() })); }, []);
  useEffect(() => { if (initialService) setLead(l => ({ ...l, service_required: initialService })); }, [initialService]);
  const update = (key: keyof Lead, value: string) => setLead(l => ({ ...l, [key]: value }));
  if (success) return <div className="quote-success" role="status"><CheckCircle2 size={40}/><h3>Thank you, {lead.full_name}.</h3><p>{success}</p><Button variant="outline" onClick={() => { setSuccess(''); setLead({ ...newLead('website form'), submission_id: crypto.randomUUID(), started_at: Date.now() }); }}>Send another enquiry</Button></div>;
  return <form className="quote-form" onSubmit={async e => { e.preventDefault(); setError(''); const valid = leadSchema.safeParse(lead); if (!valid.success) { setError(valid.error.issues[0]?.message || 'Please check your details.'); return; } setBusy(true); try { const result = await send({ data: lead }); if (result.saved) setSuccess(result.message); else setError(result.message); } catch { setError(`We couldn’t save your enquiry. Please try again or call ${business.phone}.`); } finally { setBusy(false); } }}>
    <div className="form-grid">
      <label>Full name <span>*</span><input required autoComplete="name" value={lead.full_name} onChange={e => update('full_name', e.target.value)} placeholder="Your full name"/></label>
      <label>Email address <span>*</span><input required type="email" autoComplete="email" value={lead.email} onChange={e => update('email', e.target.value)} placeholder="you@example.com"/></label>
      <label>Phone number <span>*</span><input required type="tel" autoComplete="tel" value={lead.phone} onChange={e => update('phone', e.target.value)} placeholder="04XX XXX XXX"/></label>
      <label>Property suburb or postcode <span>*</span><input required value={lead.property_location} onChange={e => update('property_location', e.target.value)} placeholder="Suburb or postcode"/></label>
      <label>Service required<select value={lead.service_required} onChange={e => update('service_required', e.target.value)}>{serviceOptions.map(s => <option key={s}>{s}</option>)}</select></label>
      <label>Preferred contact method<select value={lead.preferred_contact_method} onChange={e => update('preferred_contact_method', e.target.value)}><option>Phone</option><option>Email</option><option>WhatsApp</option></select></label>
    </div>
    <label>Tell us about your roof <span>*</span><textarea required rows={4} value={lead.additional_notes} onChange={e => update('additional_notes', e.target.value)} placeholder="What would you like us to take a look at?"/></label>
    <label className="spam-field" aria-hidden="true">Website<input tabIndex={-1} autoComplete="off" value={lead.website} onChange={e => update('website', e.target.value)}/></label>
    {error && <p className="form-error" role="alert">{error}</p>}
    <Button className="cta w-full" type="submit" disabled={busy}>{busy ? <><Loader2 className="animate-spin"/> Sending your request…</> : <>Send My Quote Request <ArrowUpRight/></>}</Button>
    <p className="privacy-note">Your details will only be used to respond to your enquiry. No obligation, just a conversation about your roof.</p>
  </form>;
}