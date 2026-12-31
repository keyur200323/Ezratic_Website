// src/components/sections/Projects.tsx
// Home page teaser: a short list that links to the full /projects page.

import React from 'react';
import Link from 'next/link';
import { PROJECTS } from '@/lib/projects';
import RevealWrapper from '@/components/ui/RevealWrapper';
import Button from '@/components/ui/Button';

export default function Projects() {
  const featured = PROJECTS.filter((project) => project.featured);

  return (
    <section id="work" className="section">
      <RevealWrapper>
        <span className="mono">( 03 ) Selected work</span>
      </RevealWrapper>

      <RevealWrapper>
        <h2 className="section-title">
          Systems our clients run on, every day.
        </h2>
      </RevealWrapper>

      <div className="steps">
        {featured.map((project, i) => (
          <RevealWrapper key={project.slug}>
            <Link href={`/projects#${project.slug}`} className="step pj-teaser">
              <span className="mono">Project {String(i + 1).padStart(2, '0')}</span>
              <h3>{project.title}</h3>
              <p>
                {project.summary}
                <span className="pj-teaser-arrow" aria-hidden="true">
                  →
                </span>
              </p>
            </Link>
          </RevealWrapper>
        ))}
      </div>

      <RevealWrapper>
        <div className="row pj-teaser-cta">
          <Button href="/projects">View all projects →</Button>
        </div>
      </RevealWrapper>
    </section>
  );
}
