'use client';

import { useState, type FormEvent } from 'react';
import { contact, profile } from '../data/portfolio';
import Icon from './Icon';

const row = 'contact-row block p-4';
const field = 'mt-1.5 w-full rounded-xl border border-line/25 bg-bg/60 px-4 py-3 text-[16px] text-fg placeholder:text-muted/70 outline-hidden transition focus:border-accent focus:ring-2 focus:ring-accent/30';

// Message form. With contact.formEndpoint (Formspree) it sends the message directly;
// without it, it opens the visitor's email app with everything filled in.
function MessageForm() {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error' | 'mailto'>('idle');

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = e.currentTarget;
    const d = Object.fromEntries([...new FormData(f)].map(([k, v]) => [k, String(v)]));
    if (d._gotcha) return; // hidden field only bots fill in
    if (!contact.formEndpoint) {
      const subject = d.subject || `Portfolio message from ${d.name}`;
      const body = `${d.message}\n\n${d.name}\n${d.email}`;
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setState('mailto');
      return;
    }
    setState('sending');
    try {
      const res = await fetch(contact.formEndpoint, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: d.name, email: d.email, subject: d.subject, message: d.message }),
      });
      if (!res.ok) throw new Error(String(res.status));
      f.reset();
      setState('sent');
    } catch {
      setState('error');
    }
  }

  return (
    <form id="message" onSubmit={submit} className="relative mt-10 scroll-mt-28 border-t border-line/15 pt-8">
      <h3 className="text-xl font-bold">Send a message</h3>
      <p className="mt-1 text-sm text-muted">I usually reply within a day or two.</p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium">Name <span className="text-accent2">*</span>
          <input id="cf-name" name="name" required autoComplete="name" maxLength={100} className={field} placeholder="Your name" />
        </label>
        <label className="block text-sm font-medium">Email <span className="text-accent2">*</span>
          <input id="cf-email" name="email" type="email" required autoComplete="email" maxLength={150} className={field} placeholder="you@company.com" />
        </label>
        <label className="block text-sm font-medium sm:col-span-2">Subject
          <input id="cf-subject" name="subject" maxLength={150} className={field} placeholder="Internship opportunity, research collaboration…" />
        </label>
        <label className="block text-sm font-medium sm:col-span-2">Message <span className="text-accent2">*</span>
          <textarea id="cf-message" name="message" required rows={5} maxLength={4000} className={`${field} resize-y`} placeholder="Hi Ayon, …" />
        </label>
        <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-4">
        <button type="submit" disabled={state === 'sending'} className="btn btn-primary disabled:opacity-60">
          {state === 'sending' ? 'Sending…' : 'Send message'} <Icon name="arrowRight" className="h-4 w-4" />
        </button>
        <p className="text-sm" role="status" aria-live="polite">
          {state === 'sent' && <span className="text-accent">Thanks! Your message was sent. I&apos;ll get back to you soon.</span>}
          {state === 'error' && <span className="text-accent2">Something went wrong. Please email me at {profile.email}.</span>}
          {state === 'mailto' && <span className="text-muted">Your email app should open with the message ready. If it didn&apos;t, email {profile.email}.</span>}
        </p>
      </div>
    </form>
  );
}

export default function Contact() {
  const [label, setLabel] = useState('Copy');

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setLabel('Copied');
    } catch (e) {
      setLabel('Press Ctrl+C');
    }
    setTimeout(() => setLabel('Copy'), 1800);
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="py-20 sm:py-24">
      <div className="mx-auto max-w-site px-4 sm:px-6">
        <div className="contact-card glow relative overflow-hidden p-6 sm:p-10">
          <div className="relative grid gap-10 lg:grid-cols-[1.1fr_1fr]">
            <div className="min-w-0">
              <p className="eyebrow"><span className="eyebrow-num">06</span>Contact</p>
              <h2 id="contact-title" className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl"><span className="h-accent">{contact.heading}</span></h2>
              <p className="mt-5 max-w-md text-[16px] leading-relaxed text-fg/85">{contact.text}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href="#message" className="btn btn-primary"><Icon name="mail" className="h-4 w-4" /> Send a message</a>
                <a href={`mailto:${profile.email}`} className="btn btn-ghost">Email me</a>
                <a href={profile.cv} target="_blank" rel="noopener" className="btn btn-ghost"><Icon name="download" className="h-4 w-4" /> Download CV</a>
              </div>
              <p className="mt-6 text-sm text-muted">{contact.references}</p>
            </div>

            <ul className="grid min-w-0 gap-3">
              <li className={row}>
                <p className="text-xs uppercase tracking-wider text-muted">Email</p>
                <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono select-all break-all text-[15px]">{profile.email}</span>
                  <button type="button" onClick={copyEmail} className="btn btn-ghost px-3! py-1.5! text-xs!" aria-live="polite">
                    <Icon name={label === 'Copied' ? 'check' : 'copy'} className="h-3.5 w-3.5" /> {label}
                  </button>
                </div>
              </li>
              <li>
                <a href={profile.linkedin} target="_blank" rel="noopener" className={row}>
                  <p className="text-xs uppercase tracking-wider text-muted">LinkedIn</p>
                  <p className="mt-1 flex items-center justify-between gap-2 text-[15px]">{profile.linkedinLabel} <Icon name="external" className="h-4 w-4 text-muted" /></p>
                </a>
              </li>
              <li>
                <a href={profile.github} target="_blank" rel="noopener" className={row}>
                  <p className="text-xs uppercase tracking-wider text-muted">GitHub</p>
                  <p className="mt-1 flex items-center justify-between gap-2 text-[15px]">{profile.githubLabel} <Icon name="external" className="h-4 w-4 text-muted" /></p>
                </a>
              </li>
              <li className={row}>
                <p className="text-xs uppercase tracking-wider text-muted">Location</p>
                <p className="mt-1 text-[15px]">{profile.location}</p>
              </li>
            </ul>
          </div>
          <MessageForm />
        </div>
      </div>
    </section>
  );
}
