// // src/components/layout/Navbar.tsx

// 'use client';

// import React from 'react';
// import Image from 'next/image';
// import { NAV_LINKS, LOGO_DARK, LOGO_LIGHT } from '@/lib/constants';
// import ThemeToggle from '@/components/ui/ThemeToggle';
// import Button from '@/components/ui/Button';
// import { useThemeContext } from '@/components/providers/ThemeProvider';

// export default function Navbar() {
//   const { theme, mounted } = useThemeContext();

//   return (
//     <nav>
//       {mounted && theme === 'light' ? (
//           <Image
//             src={LOGO_LIGHT}
//             alt="ezratic"
//             width={130}
//             height={26}
//             className="logo"
//             style={{ width: 'auto', height: '26px' }}
//             priority
//             unoptimized
//           />
//         ) : (
//           <Image
//             src={LOGO_DARK}
//             alt="ezratic"
//             width={130}
//             height={26}
//             className="logo"
//             style={{ width: 'auto', height: '26px' }}
//             priority
//             unoptimized
//           />
//         )}

//       <ul>
//         {NAV_LINKS.map((link) => (
//           <li key={link.href}>
//             <a href={link.href}>{link.label}</a>
//           </li>
//         ))}
//       </ul>

//       <div className="nav-actions">
//         <ThemeToggle />
//         <span className="nav-cta">
//           <Button href="#contact" size="sm">
//             Start a project
//           </Button>
//         </span>
//       </div>
//     </nav>
//   );
// }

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
      <img
        src={mounted && theme === 'light' ? LOGO_LIGHT : LOGO_DARK}
        alt="ezratic"
        className="logo"
        style={{ height: '26px', width: 'auto', display: 'block' }}
      />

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
          <Button href="#contact" size="sm">
            Start a project
          </Button>
        </span>
      </div>
    </nav>
  );
}