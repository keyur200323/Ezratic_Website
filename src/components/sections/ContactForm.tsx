// src/components/sections/ContactForm.tsx

'use client';

import React, { useRef, useState } from 'react';
import {
  LIMITS,
  SERVICE_OPTIONS,
  normalizeContact,
  validateContact,
  type FieldErrors,
} from '@/lib/contact-form';
import { WHATSAPP_URL } from '@/lib/social';

type Status = 'idle' | 'sending' | 'sent' | 'error';

export default function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [serverError, setServerError] = useState('');
  const startedAt = useRef<number>(0);

  function markStarted() {
    if (!startedAt.current) startedAt.current = Date.now();
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    const input = normalizeContact(data);
    const found = validateContact(input);
    setErrors(found);
    setServerError('');
    if (Object.keys(found).length) {
      const first = form.querySelector<HTMLElement>(`[name="${Object.keys(found)[0]}"]`);
      first?.focus();
      return;
    }

    setStatus('sending');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...input,
          website: data.website ?? '',
          startedAt: startedAt.current || Date.now(),
          sourcePage: window.location.pathname,
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (response.ok && result.ok) {
        setStatus('sent');
        form.reset();
        startedAt.current = 0;
        return;
      }
      if (result.errors) setErrors(result.errors);
      setServerError(result.error ?? 'Please check the highlighted fields.');
      setStatus('error');
    } catch {
      setServerError('Could not reach the server. Please check your connection or message us on WhatsApp.');
      setStatus('error');
    }
  }

  if (status === 'sent') {
    return (
      <div className="contact-form contact-sent" role="status">
        <span className="contact-sent-dot" />
        <h3>Thanks, your message is in.</h3>
        <p>
          We read every message and will reply by email. If it&apos;s urgent,
          message us on WhatsApp.
        </p>
        <div className="row">
          <a className="btn btn-sm" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
            Open WhatsApp
          </a>
          <button type="button" className="btn btn-sm ghost" onClick={() => setStatus('idle')}>
            Send another message
          </button>
        </div>
      </div>
    );
  }

  const field = (name: keyof FieldErrors) => ({
    name,
    id: `cf-${name}`,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `cf-${name}-error` : undefined,
    onFocus: markStarted,
  });

  const error = (name: keyof FieldErrors) =>
    errors[name] ? (
      <span className="cf-error" id={`cf-${name}-error`}>
        {errors[name]}
      </span>
    ) : null;

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="cf-row">
        <label className="cf-field">
          <span className="mono">Name *</span>
          <input {...field('name')} type="text" autoComplete="name" maxLength={LIMITS.name} />
          {error('name')}
        </label>
        <label className="cf-field">
          <span className="mono">Email *</span>
          <input {...field('email')} type="email" autoComplete="email" maxLength={LIMITS.email} />
          {error('email')}
        </label>
      </div>

      <div className="cf-row">
        <label className="cf-field">
          <span className="mono">Phone</span>
          <input {...field('phone')} type="tel" autoComplete="tel" maxLength={LIMITS.phone} placeholder="+91" />
          {error('phone')}
        </label>
        <label className="cf-field">
          <span className="mono">Company</span>
          <input {...field('company')} type="text" autoComplete="organization" maxLength={LIMITS.company} />
          {error('company')}
        </label>
      </div>

      <label className="cf-field">
        <span className="mono">What can we help with?</span>
        <select {...field('service')} defaultValue="">
          <option value="">Choose one (optional)</option>
          {SERVICE_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        {error('service')}
      </label>

      <label className="cf-field">
        <span className="mono">Message *</span>
        <textarea
          {...field('message')}
          rows={5}
          maxLength={LIMITS.message}
          placeholder="Tell us about the process you'd like to automate."
        />
        {error('message')}
      </label>

      {/* Hidden from people, tempting to bots */}
      <div className="cf-trap" aria-hidden="true">
        <label>
          Website
          <input name="website" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {serverError && (
        <p className="cf-server-error" role="alert">
          {serverError}
        </p>
      )}

      <div className="cf-actions">
        <button type="submit" className="btn" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send message →'}
        </button>
        <span className="cf-privacy">
          We only use these details to reply to you.
        </span>
      </div>
    </form>
  );
}
