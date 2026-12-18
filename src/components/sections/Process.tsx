// src/components/sections/Process.tsx

import React from 'react';
import { PROCESS_STEPS } from '@/lib/constants';
import RevealWrapper from '@/components/ui/RevealWrapper';

export default function Process() {
  return (
    <section id="process" className="section">
      <RevealWrapper>
        <span className="mono">( 02 ) How we work</span>
      </RevealWrapper>

      <RevealWrapper>
        <h2 className="section-title">From chaos to a closed loop.</h2>
      </RevealWrapper>

      <div className="steps">
        {PROCESS_STEPS.map((step) => (
          <RevealWrapper key={step.step}>
            <div className="step">
              <span className="mono">Step {step.step}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          </RevealWrapper>
        ))}
      </div>
    </section>
  );
}

