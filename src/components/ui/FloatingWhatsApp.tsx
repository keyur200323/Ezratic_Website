// src/components/ui/FloatingWhatsApp.tsx
// Round WhatsApp button that stays in the bottom-right corner.
// It slides away while the footer is on screen (the footer has its own icon).

import React from 'react';
import { WHATSAPP_URL } from '@/lib/social';
import { WhatsAppIcon } from '@/components/ui/Icons';

export default function FloatingWhatsApp({ hidden = false }: { hidden?: boolean }) {
  return (
    <a
      className={`wa-float ${hidden ? 'is-hidden' : ''}`}
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with ezratic on WhatsApp"
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : undefined}
    >
      <WhatsAppIcon size={28} />
      <span className="wa-float-label">Chat with us</span>
    </a>
  );
}
