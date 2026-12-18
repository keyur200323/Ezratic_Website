// src/components/ui/Card.tsx

'use client';

import React, { useCallback } from 'react';
import RevealWrapper from './RevealWrapper';

interface CardProps {
  tag: string;
  title: string;
  description: string;
}

export default function Card({ tag, title, description }: CardProps) {
  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      const card = e.currentTarget;
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;

      card.style.setProperty('--mx', `${x * 100}%`);
      card.style.setProperty('--my', `${y * 100}%`);
      card.style.transform = `perspective(800px) rotateY(${(x - 0.5) * 8}deg) rotateX(${(0.5 - y) * 8}deg)`;
    },
    []
  );

  const handlePointerLeave = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      e.currentTarget.style.transform = '';
    },
    []
  );

  return (
    <RevealWrapper as="article">
      <div
        className="card"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        <span className="mono tag">{tag}</span>
        <div>
          <h3>{title}</h3>
          <p>{description}</p>
        </div>
      </div>
    </RevealWrapper>
  );
}

