// src/components/sections/Process.tsx
// "How we work": a timeline whose line fills as you scroll,
// lighting up each step in turn (left to right, or top to bottom on phones).

'use client';

import React, { useEffect, useRef, useState } from 'react';
import RevealWrapper from '@/components/ui/RevealWrapper';
import { PROCESS_SECTION, PROCESS_TIMELINE } from '@/lib/home-content';
import '@/styles/home-sections.css';

export default function Process() {
  const trackRef = useRef<HTMLOListElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setProgress(1);
      return;
    }

    let frame = 0;
    const update = () => {
      frame = 0;
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the timeline's top reaches 85% of the screen,
      // 1 when its bottom reaches 55% of the screen
      const start = vh * 0.85;
      const end = vh * 0.55;
      const total = rect.height + (start - end);
      const value = (start - rect.top) / total;
      setProgress(Math.min(1, Math.max(0, value)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const steps = PROCESS_TIMELINE.length;

  return (
    <section id="process" className="section">
      <RevealWrapper>
        <span className="mono">{PROCESS_SECTION.label}</span>
      </RevealWrapper>

      <RevealWrapper>
        <h2 className="section-title title-md">{PROCESS_SECTION.title}</h2>
      </RevealWrapper>

      <RevealWrapper>
        <p className="section-lead">{PROCESS_SECTION.lead}</p>
      </RevealWrapper>

      <ol
        ref={trackRef}
        className="tl"
        style={{ '--progress': progress } as React.CSSProperties}
      >
        <span className="tl-line" aria-hidden="true">
          <span className="tl-fill" />
        </span>

        {PROCESS_TIMELINE.map((step, i) => {
          // A step lights up once the line has reached its marker
          const active = progress >= (i + 0.35) / steps || progress === 1;
          return (
            <li key={step.number} className={`tl-step ${active ? 'is-active' : ''}`}>
              <span className="tl-node" aria-hidden="true">
                {step.number}
              </span>
              <div className="tl-card">
                <span className="mono tl-tag">{step.tag}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
