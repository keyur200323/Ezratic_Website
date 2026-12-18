// src/components/ui/ThemeToggle.tsx

'use client';

import React from 'react';
import { useThemeContext } from '@/components/providers/ThemeProvider';

export default function ThemeToggle() {
  const { theme, toggleTheme, mounted } = useThemeContext();

  // Prevent hydration mismatch
  if (!mounted) {
    return (
      <button
        className="theme-toggle"
        type="button"
        aria-label="Switch theme"
        title="Switch theme"
      >
        <span className="theme-icon" aria-hidden="true">
          ☾
        </span>
        <span className="theme-label">Dark Mode</span>
      </button>
    );
  }

  const isDark = theme === 'dark';

  return (
    <button
      className="theme-toggle"
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
    >
      <span className="theme-icon" aria-hidden="true">
        {isDark ? '☀' : '☾'}
      </span>
      <span className="theme-label">
        {isDark ? 'Light Mode' : 'Dark Mode'}
      </span>
    </button>
  );
}

