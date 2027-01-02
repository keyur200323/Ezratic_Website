'use client';

import React from 'react';
import { NAV_LINKS, LOGO_DARK, LOGO_LIGHT } from '@/lib/constants';
import ThemeToggle from '@/components/ui/ThemeToggle';
import Button from '@/components/ui/Button';
import { useThemeContext } from '@/components/providers/ThemeProvider';

export default function Navbar() {
  const { theme, mounted } = useThemeContext();

  return (
    <nav>
      {/* Standard <img> avoids all Next.js aspect-ratio warnings on logos */}
      <a href="/" aria-label="ezratic home">
        <img
          src={mounted && theme === 'light' ? LOGO_LIGHT : LOGO_DARK}
          alt="ezratic"
          className="logo"
          style={{ height: '34px', width: 'auto', display: 'block' }}
        />
      </a>

      <ul>
        {NAV_LINKS.map((link) => (
          <li key={link.href}>
            <a href={link.href}>{link.label}</a>
          </li>
        ))}
      </ul>

      <div className="nav-actions">
        <ThemeToggle />
        <span className="nav-cta">
          <Button href="/#contact" size="sm">
            Start a project
          </Button>
        </span>
      </div>
    </nav>
  );
}