'use client';

import { useState, type FormEvent } from 'react';
import { Dialog, DialogTrigger, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';

export default function ContactDialog() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'sending') return;
    const form = event.currentTarget;
    setStatus('sending');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
        signal: AbortSignal.timeout(20000),
      });
      if (!response.ok) throw new Error('Submission failed');
      setStatus('sent');
      form.reset();
    } catch { setStatus('error'); }
  }

  return <Dialog>
    <DialogTrigger className="nav-contact">Contact us</DialogTrigger>
    <DialogContent className="contact-dialog">
      <span className="eyebrow">NARRACUE PILOT PROGRAMME</span>
      <DialogTitle className="contact-title">Your next project.<br/><span>Help shape Narracue.</span></DialogTitle>
      <DialogDescription className="contact-intro">Interested in the pilot programme? We’re inviting audio describers and production teams to test Narracue on a complete project and share practical feedback.</DialogDescription>
      {status === 'sent' ? <div className="contact-success" role="status"><h3>Thank you for your interest.</h3><p>Your enquiry has been sent to the Narracue team. We’ll reply to the email address you provided to discuss your project and the pilot programme.</p><button type="button" className="text-link" onClick={() => setStatus('idle')}>Send another enquiry</button></div> : <form className="contact-form" onSubmit={submit}>
        <div className="contact-fields">
          <label>Name<input name="name" autoComplete="name" required maxLength={120}/></label>
          <label>Email<input name="email" type="email" autoComplete="email" required maxLength={254}/></label>
          <label>Role / organisation <span>(optional)</span><input name="organisation" autoComplete="organization" maxLength={180}/></label>
          <label>Preferred platform<select name="platform" required defaultValue=""><option value="" disabled>Select a platform</option><option>Windows</option><option>Mac</option><option>Both</option></select></label>
        </div>
        <label>Your project / message<textarea name="message" rows={4} required minLength={10} maxLength={4000} placeholder="Tell us a little about your work, the project you would like to test and when you expect to start."/></label>
        <div className="contact-honeypot" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off"/></label></div>
        <p className="contact-note">Windows and Mac are coming soon. Participation, timing and pilot access will be agreed with you before you start. Please don’t include confidential client material.</p>
        <p className="contact-note">Ausland Teknologi uses these details to respond to your enquiry and discuss pilot participation. Your message is sent via Resend to <a href="mailto:feedback@narracue.com">feedback@narracue.com</a>. Contact us at that address if you would like your enquiry deleted.</p>
        {status === 'error' && <p className="contact-error" role="alert">We couldn’t confirm delivery. Your details are still here. Please try again or email <a href="mailto:feedback@narracue.com">feedback@narracue.com</a> directly.</p>}
        <button className="button contact-submit" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Register interest'}<span aria-hidden="true">↗</span></button>
        <span className="contact-note" role="status">{status === 'sending' ? 'Sending your enquiry…' : 'An enquiry does not commit you to participating.'}</span>
      </form>}
    </DialogContent>
  </Dialog>;
}
