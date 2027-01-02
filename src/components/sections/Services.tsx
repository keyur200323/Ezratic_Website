// src/components/sections/Services.tsx
// "What we do": four equal cards that rise into place one after another.
// On hover, a soft glow follows the mouse across the card.

'use client';

import React from 'react';
import RevealWrapper from '@/components/ui/RevealWrapper';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import { SERVICES_SECTION, SERVICE_CARDS } from '@/lib/home-content';
import '@/styles/home-sections.css';

function followMouse(event: React.MouseEvent<HTMLElement>) {
  const card = event.currentTarget;
  const rect = card.getBoundingClientRect();
  card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
  card.style.setProperty('--my', `${event.clientY - rect.top}px`);
}

export default function Services() {
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.15 });

  return (
    <section id="services" className="section">
      <RevealWrapper>
        <span className="mono">{SERVICES_SECTION.label}</span>
      </RevealWrapper>

      <RevealWrapper>
        <h2 className="section-title title-md">{SERVICES_SECTION.title}</h2>
      </RevealWrapper>

      <RevealWrapper>
        <p className="section-lead">{SERVICES_SECTION.lead}</p>
      </RevealWrapper>

      <div
        ref={ref as React.RefObject<HTMLDivElement>}
        className={`svc-grid ${isVisible ? 'is-in' : ''}`}
      >
        {SERVICE_CARDS.map((card, i) => (
          <article
            key={card.number}
            className="svc-card"
            style={{ '--i': i } as React.CSSProperties}
            onMouseMove={followMouse}
          >
            <div className="svc-body">
              <div className="svc-head">
                <span className="svc-number">{card.number}</span>
                <span className="mono tag">{card.tag}</span>
              </div>

              <h3>{card.title}</h3>
              <p>{card.description}</p>

              <ul className="svc-points">
                {card.points.map((point, j) => (
                  <li key={point} style={{ '--j': j } as React.CSSProperties}>
                    {point}
                  </li>
                ))}
              </ul>

              <a className="svc-link" href="/#contact">
                Talk to us <span aria-hidden="true">→</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
