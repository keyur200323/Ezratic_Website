'use client';

import React, { useEffect, useRef } from 'react';
import Button from '@/components/ui/Button';

export default function Hero() {
  const headlineRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const h = headlineRef.current;
    if (!h) return;

    const glyphSet = '01<>/\\#%&*';
    let frame = 0;

    type TextNodeWithOriginal = Text & { _original: string };
    const textNodes: TextNodeWithOriginal[] = [];

    function collect(node: Node) {
      Array.from(node.childNodes).forEach((child) => {
        if (child.nodeType === Node.TEXT_NODE) {
          const textNode = child as TextNodeWithOriginal;
          textNode._original = textNode.textContent || '';
          textNodes.push(textNode);
        } else {
          collect(child);
        }
      });
    }

    collect(h);

    const interval = setInterval(() => {
      frame++;
      textNodes.forEach((node) => {
        const original = node._original;
        node.textContent = [...original]
          .map((ch, i) =>
            ch === ' ' || i < frame * 1.4
              ? ch
              : glyphSet[Math.floor(Math.random() * glyphSet.length)]
          )
          .join('');
      });

      if (frame * 1.4 > 60) {
        clearInterval(interval);
        textNodes.forEach((node) => {
          node.textContent = node._original;
        });
      }
    }, 35);

    return () => clearInterval(interval);
  }, []);

  return (
    <header>
      <section className="hero">
        <span className="mono status">
          <i />
          Systems online — automating since day one
        </span>

        <h1 ref={headlineRef}>
          Automate the <em>ordinary.</em>
          <br />
          Orbit the extraordinary.
        </h1>

        <p className="hero-description">
          ezratic builds intelligent automation and resilient IT infrastructure,
          so your team stops chasing tasks and starts moving the business
          forward.
        </p>

        <div className="row">
          <Button href="#services">Explore solutions →</Button>
          <Button href="#contact" variant="ghost">
            Talk to an engineer
          </Button>
        </div>

        <span className="mono scroll-hint">Scroll ↓</span>
      </section>
    </header>
  );
}

