import { useEffect, useRef, useState } from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { useServerFn } from '@tanstack/react-start';
import { ArrowLeft, ArrowRight, CheckCircle2, House, Loader2, MessageCircle, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { business, serviceOptions } from '@/lib/business';
import { newLead, phoneIsValid, type Lead } from '@/lib/lead-schema';
import { submitLead } from '@/lib/leads.functions';

const fields: (keyof Lead)[] = ['full_name', 'email', 'service_required', 'phone', 'property_location', 'additional_notes'];
export function EnquiryAssistant() {
  const [open, setOpen] = useState(false); const [step, setStep] = useState(-1);
  const [lead, setLead] = useState<Lead>(() => newLead('chatbot')); const [error, setError] = useState('');
  const [typing, setTyping] = useState(false); const [busy, setBusy] = useState(false); const [saved, setSaved] = useState('');
  const promptRef = useRef<HTMLDivElement>(null); const send = useServerFn(submitLead);
  useEffect(() => { setLead(l => ({ ...l, submission_id: crypto.randomUUID(), started_at: Date.now() })); }, []);
  useEffect(() => { if (open && !typing) promptRef.current?.focus(); }, [open, step, typing]);
  const update = (key: keyof Lead, value: string) => setLead(l => ({ ...l, [key]: value }));
  const move = (next: number) => { setError(''); setTyping(true); setStep(next); window.setTimeout(() => setTyping(false), 350); };
  const next = () => {
    if (step === 0 && lead.full_name.trim().length < 2) return setError('Please enter your name.');
    if (step === 1 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) return setError('Please enter a valid email address.');
    if (step === 2 && lead.service_required.trim().length < 2) return setError('Please choose a service or describe your needs.');
    if (step === 3 && ((lead.preferred_contact_method !== 'Email' || lead.phone) && !phoneIsValid(lead.phone))) return setError('Please enter a valid phone number, or choose email contact.');
    if (step === 4 && lead.property_location.trim().length < 2) return setError('Please enter your suburb or postcode.');
    move(step + 1);
  };
  const prompts = ['Great! May I have your name so we know how to address you?', `Thanks, ${lead.full_name}! What email address can we use to follow up with you?`, 'What can we help you with regarding your roof?', 'What’s the best phone number to reach you on? If you prefer, we can contact you using your email instead.', 'Which suburb or postcode is the property located in?', 'Is there anything else you’d like us to know about your roof?', 'Everything look right? Review your enquiry below.'];
  const field = fields[step] ?? 'full_name';
  return <DialogPrimitive.Root open={open} onOpenChange={setOpen}>
    <div className="floating-contact"><Button asChild className="whatsapp-launch" size="icon"><a href={business.whatsapp} target="_blank" rel="noreferrer" aria-label={`Contact ${business.name} on WhatsApp`} title="WhatsApp"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M20 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-4.3A8.5 8.5 0 1 1 20 11.5Z"/><path d="M8 7c-1 2 2 6 5 7l2-2-2-1-1 1-2-2 1-1-1-2Z"/></svg></a></Button><DialogPrimitive.Trigger asChild><Button className="chat-launch" size="icon" aria-label={open ? 'Close roofing assistant' : 'Open roofing assistant'} title="Roofing enquiry assistant">{open ? <X/> : <MessageCircle/>}<span className="notification-dot"/></Button></DialogPrimitive.Trigger></div>
    <DialogPrimitive.Portal><DialogPrimitive.Overlay className="assistant-backdrop"/><DialogPrimitive.Content className="assistant-panel" aria-describedby="assistant-description" onOpenAutoFocus={e => { e.preventDefault(); promptRef.current?.focus(); }}>
      <header className="assistant-header"><span className="assistant-avatar"><House/></span><div><DialogPrimitive.Title className="assistant-title">{business.name}</DialogPrimitive.Title><DialogPrimitive.Description id="assistant-description">Roofing enquiry assistant</DialogPrimitive.Description></div><Button size="icon" variant="ghost" aria-label="Close assistant" onClick={() => setOpen(false)}><X/></Button></header>
      <div className="assistant-body" aria-busy={busy}><span className="sr-only" role="status" aria-live="polite" aria-atomic="true">{busy ? "Submitting your enquiry. Please wait." : typing ? "Roofing assistant is typing." : ""}</span>
        {saved ? <div className="assistant-success" role="status"><CheckCircle2/><h3>Thank you, {lead.full_name}!</h3><p>Your enquiry has been received by {business.name}. Our team can review your details and follow up using your preferred contact method.</p><p className="privacy-note">{saved}</p><Button asChild><a href={business.phoneLink}>Call our team</a></Button></div> : <>
          {step >= 0 && <div className="chat-progress" aria-label={`Enquiry step ${Math.min(step + 1, 7)} of 7`}><span>YOUR ROOFING ENQUIRY</span><span>{Math.min(step + 1, 7)} / 7</span></div>}
          <div className="assistant-prompt" ref={promptRef} tabIndex={-1} role="status" aria-live="polite" aria-atomic="true">{typing ? <span className="typing-indicator" aria-hidden="true">•••</span> : step < 0 ? `Hi there! Welcome to ${business.name}. How may I help you with your roof today?` : prompts[step]}</div>
          {step < 0 ? <div className="assistant-options">{['Request a Free Quote', 'Ask About Our Services', 'Speak With Our Team', 'Other Enquiry'].map(o => <Button variant="outline" key={o} onClick={() => move(0)}>{o}<ArrowRight/></Button>)}<a className="direct-call" href={business.phoneLink}>Or call {business.phone}</a></div> : step === 6 ? <div className="enquiry-review">{[['Name', lead.full_name, 0], ['Email', lead.email, 1], ['Service', lead.service_required, 2], ['Contact', `${lead.preferred_contact_method}${lead.phone ? ' · ' + lead.phone : ''}`, 3], ['Property', lead.property_location, 4], ['Notes', lead.additional_notes || 'None provided', 5]].map(([label,value,s]) => <div key={label}><span><small>{label}</small><strong>{value}</strong></span><Button variant="ghost" size="sm" onClick={() => move(Number(s))}>Edit</Button></div>)}</div> : <div className="assistant-answer">
            {step === 2 ? <><label htmlFor="assistant-service">Roofing service</label><select id="assistant-service" value={serviceOptions.includes(lead.service_required) ? lead.service_required : 'Other'} onChange={e => update('service_required', e.target.value)}>{serviceOptions.map(s => <option key={s}>{s}</option>)}</select><label htmlFor="custom-service">Or describe your roofing needs</label><input id="custom-service" value={serviceOptions.includes(lead.service_required) ? "" : lead.service_required} placeholder="Your roofing requirements" onChange={e => update('service_required', e.target.value)}/></> : step === 3 ? <><label htmlFor="assistant-method">Preferred contact method</label><select id="assistant-method" value={lead.preferred_contact_method} onChange={e => update('preferred_contact_method', e.target.value)}><option>Phone</option><option>Email</option><option>WhatsApp</option></select><label htmlFor="assistant-phone">Phone number{lead.preferred_contact_method === 'Email' ? ' (optional)' : ''}</label><input id="assistant-phone" type="tel" value={lead.phone} onChange={e => update('phone', e.target.value)} placeholder="04XX XXX XXX"/><Button variant="link" onClick={() => update('preferred_contact_method', 'Email')}>Prefer email contact</Button></> : step === 5 ? <><label htmlFor="assistant-notes">Additional notes (optional)</label><textarea id="assistant-notes" rows={4} value={lead.additional_notes} onChange={e => update('additional_notes', e.target.value)} placeholder="Anything else we should know?"/></> : <><label htmlFor="assistant-input">{['Your name','Email address','','','Suburb or postcode'][step]}</label><input id="assistant-input" type={step === 1 ? 'email' : 'text'} value={String(lead[field])} onChange={e => update(field, e.target.value)} onKeyDown={e => { if (e.key === 'Enter') next(); }} placeholder={step === 0 ? 'Your full name' : step === 1 ? 'you@example.com' : 'Suburb or postcode'}/></>}
          </div>}
          {error && <p role="alert" aria-atomic="true" className="form-error">{error}</p>}
          {step >= 0 && <div className="assistant-actions"><Button variant="ghost" size="icon" aria-label="Previous question" disabled={busy} onClick={() => move(step - 1)}><ArrowLeft/></Button>{step === 5 && <Button variant="ghost" onClick={() => move(6)}>Skip</Button>}<Button className="cta" disabled={busy || typing} onClick={step === 6 ? async () => { setBusy(true); setError(''); try { const result = await send({ data: lead }); if (result.saved) setSaved(result.message); else setError(result.message); } catch { setError('We couldn’t save your enquiry. Please retry or call our team.'); } finally { setBusy(false); } } : next}>{busy ? <><Loader2 className="animate-spin" aria-hidden="true"/><span>Sending…</span></> : step === 6 ? 'Submit My Enquiry' : 'Continue'}<ArrowRight/></Button></div>}
          <p className="privacy-note">Your contact details are used to respond to this enquiry.</p>
        </>}
      </div>
    </DialogPrimitive.Content></DialogPrimitive.Portal>
  </DialogPrimitive.Root>;
}