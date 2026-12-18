// src/components/sections/Services.tsx

import React from 'react';
import { SERVICES } from '@/lib/constants';
import Card from '@/components/ui/Card';
import RevealWrapper from '@/components/ui/RevealWrapper';

export default function Services() {
  return (
    <section id="services" className="section">
      <RevealWrapper>
        <span className="mono">( 01 ) What we do</span>
      </RevealWrapper>

      <RevealWrapper>
        <h2 className="section-title">
          Technology that runs itself, so you don&apos;t have to.
        </h2>
      </RevealWrapper>

      <div className="grid">
        {SERVICES.map((service) => (
          <Card
            key={service.tag}
            tag={service.tag}
            title={service.title}
            description={service.description}
          />
        ))}
      </div>
    </section>
  );
}

