// import type { Metadata } from 'next';
// import { SITE_NAME, SITE_DESCRIPTION, SITE_URL } from '@/lib/constants';
// import { ThemeProvider } from '@/components/providers/ThemeProvider';

import { Space_Grotesk, JetBrains_Mono } from 'next/font/google';
import type { Metadata } from 'next';
import { SITE_NAME, SITE_DESCRIPTION, SITE_URL } from '@/lib/constants';
import { ThemeProvider } from '@/components/providers/ThemeProvider';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});


export const metadata: Metadata = {
  title: `${SITE_NAME} — ${SITE_DESCRIPTION}`,
  description:
    'ezratic builds intelligent automation and resilient IT infrastructure, so your team stops chasing tasks and starts moving the business forward.',
  metadataBase: new URL(SITE_URL),
  openGraph: {
    title: `${SITE_NAME} — ${SITE_DESCRIPTION}`,
    description: 'Intelligent automation and resilient IT infrastructure.',
    url: SITE_URL,
    siteName: SITE_NAME,
    type: 'website',
  },
};

// const themeInitScript = `
// (function() {
//   try {
//     var saved = localStorage.getItem('ezratic-theme');
//     var theme = (saved === 'light' || saved === 'dark')
//       ? saved
//       : (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
//     document.documentElement.setAttribute('data-theme', theme);
//     document.documentElement.style.colorScheme = theme;
//   } catch (e) {}
// })();
// `;

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <html lang="en" suppressHydrationWarning className={`${spaceGrotesk.variable} ${jetbrainsMono.variable}`}>
//       <head>
//         <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
//       </head>
//       <body id="top" suppressHydrationWarning>
//         <ThemeProvider>{children}</ThemeProvider>
//       </body>
//     </html>
//   );
// }


// export const metadata: Metadata = {
//   title: `${SITE_NAME} — ${SITE_DESCRIPTION}`,
//   description:
//     'ezratic builds intelligent automation and resilient IT infrastructure, so your team stops chasing tasks and starts moving the business forward.',
//   metadataBase: new URL(SITE_URL),
// };

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('ezratic-theme');
    var theme = (saved === 'light' || saved === 'dark')
      ? saved
      : (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.style.colorScheme = theme;
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={`${spaceGrotesk.variable} ${jetbrainsMono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body id="top" suppressHydrationWarning>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}