// src/components/sections/Stats.tsx

'use client';

import React from 'react';
import { STATS } from '@/lib/constants';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import { useCountUp } from '@/hooks/useCountUp';

function StatItem({
  value,
  suffix,
  display,
  label,
  isVisible,
}: {
  value: number | null;
  suffix?: string;
  display?: string;
  label: string;
  isVisible: boolean;
}) {
  const count = useCountUp({
    target: value ?? 0,
    shouldStart: isVisible && value !== null,
  });

  return (
    <div className={`rv ${isVisible ? 'in' : ''}`}>
      <b>
        {value !== null ? (
          <>
            <span>{count}</span>
            {suffix}
          </>
        ) : (
          display
        )}
      </b>
      <span className="mono">{label}</span>
    </div>
  );
}

export default function Stats() {
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.2 });

  return (
    <div className="stats" ref={ref}>
      {STATS.map((stat, i) => (
        <StatItem
          key={i}
          value={stat.value}
          suffix={'suffix' in stat ? stat.suffix : undefined}
          display={'display' in stat ? stat.display : undefined}
          label={stat.label}
          isVisible={isVisible}
        />
      ))}
    </div>
  );
}

