'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  LOGO_DARK,
  LOGO_LIGHT,
  NAV_LINKS,
  SERVICES,
} from '@/lib/constants';
import { CONTACT_PHONE_DISPLAY, SOCIAL_LINKS, WHATSAPP_URL } from '@/lib/social';
import FloatingWhatsApp from '@/components/ui/FloatingWhatsApp';
import '@/styles/contact-admin.css';
import {
  InstagramIcon,
  LinkedInIcon,
  MailIcon,
  PhoneIcon,
  WhatsAppIcon,
} from '@/components/ui/Icons';
import { useThemeContext } from '@/components/providers/ThemeProvider';

export default function Footer() {
  const { theme, mounted } = useThemeContext();
  const [footerVisible, setFooterVisible] = useState(false);
  const footerRef = useRef<HTMLElement>(null);

  // Hide the floating WhatsApp button while the footer is on screen,
  // so it never covers the footer's own links.
  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setFooterVisible(entry.isIntersecting),
      { threshold: 0 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <footer ref={footerRef} className="site-footer">
      <div className="ft-main">
        {/* Brand */}
        <div className="ft-brand">
          <a href="/" aria-label="ezratic home">
            <img
              src={mounted && theme === 'light' ? LOGO_LIGHT : LOGO_DARK}
              alt="ezratic"
              className="ft-logo"
            />
          </a>
          <p className="ft-tagline">
            Automation &amp; IT solutions that take the manual work off your
            team&apos;s plate, from the shop floor to the back office.
          </p>
          <div className="ft-socials">
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <WhatsAppIcon size={20} />
            </a>
            <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <InstagramIcon size={20} />
            </a>
            <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <LinkedInIcon size={20} />
            </a>
          </div>
        </div>

        {/* Pages */}
        <div className="ft-col" role="navigation" aria-label="Footer">
          <span className="mono ft-heading">Explore</span>
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div className="ft-col">
          <span className="mono ft-heading">Services</span>
          <ul>
            {SERVICES.map((service) => (
              <li key={service.title}>
                <a href="/#services">{service.title}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className="ft-col ft-contact">
          <span className="mono ft-heading">Get in touch</span>
          <ul>
            <li>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon size={18} />
                Chat on WhatsApp
              </a>
            </li>
            <li>
              <a href={`tel:${CONTACT_PHONE}`}>
                <PhoneIcon size={18} />
                {CONTACT_PHONE_DISPLAY}
              </a>
            </li>
            <li>
              <a href={`mailto:${CONTACT_EMAIL}`}>
                <MailIcon size={18} />
                {CONTACT_EMAIL}
              </a>
            </li>
          </ul>
          <span className="mono ft-location">
            <i aria-hidden="true" />
            Mumbai · Remote-first
          </span>
        </div>
      </div>

      {/* Big outlined wordmark, purely decorative */}
      <div className="ft-wordmark" aria-hidden="true">
        ezratic
      </div>

      <div className="ft-bottom">
        <span className="mono">© 2026 ezratic · All rights reserved</span>
        <a href="#top" className="mono ft-top" onClick={(e) => {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}>
          Back to top ↑
        </a>
      </div>

      <FloatingWhatsApp hidden={footerVisible} />
    </footer>
  );
}
