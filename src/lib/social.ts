// src/lib/social.ts
// WhatsApp and social media links used across the site.

import { CONTACT_PHONE } from '@/lib/constants';

export const CONTACT_PHONE_DISPLAY = '+91 89281 74357';

// WhatsApp opens a chat with this message already typed in
export const WHATSAPP_MESSAGE =
  "Hi ezratic, I'd like to talk about automating a process in my business.";
export const WHATSAPP_URL = `https://wa.me/${CONTACT_PHONE.replace(/\D/g, '')}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

export const SOCIAL_LINKS = {
  instagram: 'https://www.instagram.com/ezratic_/',
  linkedin: 'https://www.linkedin.com/company/ezratic/',
} as const;
