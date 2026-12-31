// src/lib/contact-form.ts
// Shared by the contact form (browser) and /api/contact (server),
// so both apply exactly the same rules.

export const SERVICE_OPTIONS = [
  'Process Automation',
  'Shipment Automation',
  'Cloud & Infrastructure',
  'Managed IT & Security',
  'AI & Custom Software',
  'Something else',
] as const;

export const LIMITS = {
  name: 100,
  email: 200,
  phone: 30,
  company: 150,
  messageMin: 10,
  message: 3000,
} as const;

export type ContactInput = {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  message: string;
};

export type FieldErrors = Partial<Record<keyof ContactInput, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+()\d\s-]{6,30}$/;

function clean(value: unknown, max: number): string {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

export function normalizeContact(raw: Record<string, unknown>): ContactInput {
  return {
    name: clean(raw.name, LIMITS.name),
    email: clean(raw.email, LIMITS.email).toLowerCase(),
    phone: clean(raw.phone, LIMITS.phone),
    company: clean(raw.company, LIMITS.company),
    service: clean(raw.service, 60),
    message: clean(raw.message, LIMITS.message),
  };
}

export function validateContact(input: ContactInput): FieldErrors {
  const errors: FieldErrors = {};
  if (input.name.length < 2) errors.name = 'Please enter your name.';
  if (!EMAIL_RE.test(input.email)) errors.email = 'Please enter a valid email address.';
  if (input.phone && !PHONE_RE.test(input.phone)) {
    errors.phone = 'Please enter a valid phone number, or leave it empty.';
  }
  if (input.service && !(SERVICE_OPTIONS as readonly string[]).includes(input.service)) {
    errors.service = 'Please pick an option from the list.';
  }
  if (input.message.length < LIMITS.messageMin) {
    errors.message = 'Please tell us a little more (at least 10 characters).';
  }
  return errors;
}
