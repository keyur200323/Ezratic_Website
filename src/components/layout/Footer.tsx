'use client';

import React, { useState, useEffect, useRef } from 'react';
import { LOGO_DARK, LOGO_LIGHT } from '@/lib/constants';
import { SOCIAL_LINKS, WHATSAPP_URL } from '@/lib/social';
import FloatingWhatsApp from '@/components/ui/FloatingWhatsApp';
import '@/styles/contact-admin.css';
import { InstagramIcon, LinkedInIcon, WhatsAppIcon } from '@/components/ui/Icons';
import { useThemeContext } from '@/components/providers/ThemeProvider';

export default function Footer() {
  const { theme, mounted } = useThemeContext();
  const [year, setYear] = useState('');
  const [footerVisible, setFooterVisible] = useState(false);
  const footerRef = useRef<HTMLElement>(null);

  // Hide the floating WhatsApp button while the footer is on screen,
  // so it never covers the footer's social icons.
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

  useEffect(() => {
    setYear(new Date().getFullYear().toString());
  }, []);

  return (
    <footer ref={footerRef}>
      {/* Same logic as the Navbar: dark logo on dark mode, light logo on light mode */}
      <a href="/" aria-label="ezratic home">
        <img
          src={mounted && theme === 'light' ? LOGO_LIGHT : LOGO_DARK}
          alt="ezratic"
          style={{ height: '22px', width: 'auto', display: 'block' }}
        />
      </a>
      <span className="mono">
        © {year} ezratic — Automation & IT Solutions
      </span>
      <div className="footer-end">
        <span className="mono">Mumbai · Remote-first</span>
        <div className="footer-socials">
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
      <FloatingWhatsApp hidden={footerVisible} />
    </footer>
  );
}
