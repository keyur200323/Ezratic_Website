// src/components/sections/Marquee.tsx

import React from 'react';
import { MARQUEE_ITEMS } from '@/lib/constants';

export default function Marquee() {
  // Duplicate items for seamless loop
  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="marq">
      <div className="marq-inner">
        {items.map((item, i) => (
          <span key={`${item}-${i}`}>{item}</span>
        ))}
      </div>
    </div>
  );
}
