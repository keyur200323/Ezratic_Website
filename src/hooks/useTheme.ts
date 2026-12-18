// // src/hooks/useTheme.ts

// 'use client';

// import { useState, useEffect, useCallback } from 'react';

// const STORAGE_KEY = 'ezratic-theme';

// type Theme = 'dark' | 'light';

// function getSavedTheme(): Theme | null {
//   if (typeof window === 'undefined') return null;
//   try {
//     const saved = localStorage.getItem(STORAGE_KEY);
//     return saved === 'light' || saved === 'dark' ? saved : null;
//   } catch {
//     return null;
//   }
// }

// function getSystemTheme(): Theme {
//   if (typeof window === 'undefined') return 'dark';
//   return window.matchMedia('(prefers-color-scheme: dark)').matches
//     ? 'dark'
//     : 'light';
// }

// function getInitialTheme(): Theme {
//   return getSavedTheme() || getSystemTheme();
// }

// export function useTheme() {
//   const [theme, setThemeState] = useState<Theme>('dark');
//   const [mounted, setMounted] = useState(false);

//   useEffect(() => {
//     setThemeState(getInitialTheme());
//     setMounted(true);
//   }, []);

//   useEffect(() => {
//     if (!mounted) return;

//     const root = document.documentElement;
//     root.setAttribute('data-theme', theme);
//     root.style.colorScheme = theme;

//     // Dispatch event for Three.js scene
//     window.dispatchEvent(
//       new CustomEvent('ezratic-theme-change', {
//         detail: { theme },
//       })
//     );
//   }, [theme, mounted]);

//   // Listen for system theme changes when no manual preference is saved
//   useEffect(() => {
//     if (!mounted) return;

//     const media = window.matchMedia('(prefers-color-scheme: dark)');

//     const handler = (e: MediaQueryListEvent) => {
//       if (!getSavedTheme()) {
//         setThemeState(e.matches ? 'dark' : 'light');
//       }
//     };

//     media.addEventListener('change', handler);
//     return () => media.removeEventListener('change', handler);
//   }, [mounted]);

//   const toggleTheme = useCallback(() => {
//     setThemeState((prev) => {
//       const next = prev === 'dark' ? 'light' : 'dark';
//       try {
//         localStorage.setItem(STORAGE_KEY, next);
//       } catch {}
//       return next;
//     });
//   }, []);

//   return { theme, toggleTheme, mounted };
// }

'use client';

import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'ezratic-theme';
type Theme = 'dark' | 'light';

function getSystemTheme(): Theme {
  if (typeof window === 'undefined') return 'dark';
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'dark';
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {}
  return getSystemTheme();
}

export function useTheme() {
  const [theme, setThemeState] = useState<Theme>('dark');
  const [mounted, setMounted] = useState(false);

  // Initialize theme on mount
  useEffect(() => {
    const initial = getInitialTheme();
    setThemeState(initial);
    setMounted(true);
  }, []);

  // Update HTML attribute, color-scheme, and notify Three.js
  useEffect(() => {
    if (!mounted) return;

    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    root.style.colorScheme = theme;

    // Dispatch event so Three.js updates its colors
    window.dispatchEvent(
      new CustomEvent('ezratic-theme-change', {
        detail: { theme },
      })
    );
  }, [theme, mounted]);

  // Dynamic OS / Device theme listener
  useEffect(() => {
    if (!mounted) return;

    const media = window.matchMedia('(prefers-color-scheme: dark)');

    const handleSystemThemeChange = () => {
      // Whenever the OS changes theme (or DevTools emulates it),
      // update the website dynamically to match the device
      const newSystemTheme: Theme = media.matches ? 'dark' : 'light';
      setThemeState(newSystemTheme);

      // Reset manual storage so the site continues to follow the OS
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {}
    };

    // Support both modern and legacy browser event listeners
    if (media.addEventListener) {
      media.addEventListener('change', handleSystemThemeChange);
    } else if ((media as any).addListener) {
      (media as any).addListener(handleSystemThemeChange);
    }

    return () => {
      if (media.removeEventListener) {
        media.removeEventListener('change', handleSystemThemeChange);
      } else if ((media as any).removeListener) {
        (media as any).removeListener(handleSystemThemeChange);
      }
    };
  }, [mounted]);

  // Manual toggle button (when user explicitly clicks the button)
  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next: Theme = prev === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {}
      return next;
    });
  }, []);

  return { theme, toggleTheme, mounted };
}

