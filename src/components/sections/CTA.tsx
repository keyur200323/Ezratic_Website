// src/components/sections/CTA.tsx
// Contact section: direct channels on the left, message form on the right.

'use client';

import React from 'react';
import RevealWrapper from '@/components/ui/RevealWrapper';
import ContactForm from '@/components/sections/ContactForm';
import {
  ArrowIcon,
  InstagramIcon,
  LinkedInIcon,
  MailIcon,
  PhoneIcon,
  WhatsAppIcon,
} from '@/components/ui/Icons';
import { CONTACT_EMAIL, CONTACT_PHONE } from '@/lib/constants';
import { CONTACT_PHONE_DISPLAY, SOCIAL_LINKS, WHATSAPP_URL } from '@/lib/social';
import '@/styles/contact-admin.css';

export default function CTA() {
  return (
    <section id="contact" className="section contact">
      <RevealWrapper>
        <span className="mono">( 04 ) Contact</span>
      </RevealWrapper>

      <RevealWrapper>
        <h2 className="section-title">Ready to leave the orbit of manual work?</h2>
      </RevealWrapper>

      <div className="contact-grid">
        <RevealWrapper className="contact-channels">
          <a
            className="channel channel-primary"
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="channel-icon">
              <WhatsAppIcon size={26} />
            </span>
            <span className="channel-text">
              <b>Chat on WhatsApp</b>
              <span>The fastest way to reach us</span>
            </span>
            <ArrowIcon />
          </a>

          <a className="channel" href={`tel:${CONTACT_PHONE}`}>
            <span className="channel-icon">
              <PhoneIcon />
            </span>
            <span className="channel-text">
              <b>Book a discovery call</b>
              <span>{CONTACT_PHONE_DISPLAY}</span>
            </span>
            <ArrowIcon />
          </a>

          <a className="channel" href={`mailto:${CONTACT_EMAIL}`}>
            <span className="channel-icon">
              <MailIcon />
            </span>
            <span className="channel-text">
              <b>Email us</b>
              <span>{CONTACT_EMAIL}</span>
            </span>
            <ArrowIcon />
          </a>

          <div className="channel-socials">
            <span className="mono">Follow our work</span>
            <div className="row">
              <a
                className="social-pill"
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
              >
                <InstagramIcon size={18} />
                Instagram
              </a>
              <a
                className="social-pill"
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                <LinkedInIcon size={18} />
                LinkedIn
              </a>
            </div>
          </div>
        </RevealWrapper>

        <RevealWrapper threshold={0.1}>
          <ContactForm />
        </RevealWrapper>
      </div>
    </section>
  );
}
