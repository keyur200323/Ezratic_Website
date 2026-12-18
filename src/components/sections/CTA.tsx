'use client';

import React from 'react';
import RevealWrapper from '@/components/ui/RevealWrapper';
import Button from '@/components/ui/Button';
import { CONTACT_EMAIL } from '@/lib/constants';

export default function CTA() {
  return (
    <section id="contact" className="section cta">
      <RevealWrapper>
        <span className="mono cta-label">( 03 ) Contact</span>
      </RevealWrapper>

      <RevealWrapper>
        <h2 className="section-title">
          Ready to leave the orbit of manual work?
        </h2>
      </RevealWrapper>

      <RevealWrapper>
        <div className="row">
          <Button href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL} →
          </Button>
          <Button href="{`tel:${CONTACT_PHONE}`}" variant="ghost">
            Book a discovery call
          </Button>
        </div>
      </RevealWrapper>
    </section>
  );
}
