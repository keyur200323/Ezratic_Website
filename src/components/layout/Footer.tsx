'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { LOGO_DARK } from '@/lib/constants';

export default function Footer() {
  const [year, setYear] = useState('');

  useEffect(() => {
    setYear(new Date().getFullYear().toString());
  }, []);

  return (
    <footer>
      {/* <Image
        src={LOGO_DARK}
        alt="ezratic"
        width={110}
        height={22}
        style={{ width: 'auto', height: '22px' }}
        unoptimized
      /> */}
      <img
        src={LOGO_DARK}
        alt="ezratic"
        style={{ height: '22px', width: 'auto', display: 'block' }}
      />
      <span className="mono">
        © {year} ezratic — Automation & IT Solutions
      </span>
      <span className="mono">Mumbai · Remote-first</span>
    </footer>
  );
}
