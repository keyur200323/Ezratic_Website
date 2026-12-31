// src/components/projects/ProjectsPage.tsx

'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Button from '@/components/ui/Button';
import RevealWrapper from '@/components/ui/RevealWrapper';
import { CONTACT_PHONE } from '@/lib/constants';
import {
  PROJECTS,
  PROJECT_FILTERS,
  PROJECT_STATS,
  ALSO_DELIVERED,
  type Project,
  type ProjectFilter,
} from '@/lib/projects';

const BackgroundCanvas = dynamic(
  () => import('@/components/three/BackgroundCanvas'),
  { ssr: false }
);

function FlowPanel({ project }: { project: Project }) {
  return (
    <div className="pj-visual" aria-hidden="true" data-scene-anchor>
      <div className="pj-visual-head">
        <span className="pj-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="mono">{project.slug}.flow</span>
      </div>

      <ol className="pj-flow">
        {project.flow.map((stage, i) => (
          <li key={stage} style={{ '--i': i } as React.CSSProperties}>
            <span className="pj-node" />
            <span className="pj-stage">{stage}</span>
            <span className="mono pj-stage-no">
              {String(i + 1).padStart(2, '0')}
            </span>
          </li>
        ))}
      </ol>

      <div className="pj-visual-foot">
        <span className="pj-live" />
        <span className="mono">{project.milestone}</span>
      </div>
    </div>
  );
}

function ProjectRow({ project, index }: { project: Project; index: number }) {
  return (
    <RevealWrapper as="article" className="pj-row" threshold={0.12}>
      <div id={project.slug} className="pj-anchor" />
      <div className="pj-text">
        <div className="pj-meta">
          <span className="pj-index">{String(index + 1).padStart(2, '0')}</span>
          <span className="mono tag">{project.tag}</span>
        </div>

        <h2 className="pj-title">{project.title}</h2>
        <p className="pj-summary">{project.summary}</p>

        <ul className="pj-features">
          {project.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>

        <div className="pj-chips">
          {project.platforms.map((platform) => (
            <span key={platform} className="mono pj-chip">
              {platform}
            </span>
          ))}
        </div>
      </div>

      <FlowPanel project={project} />
    </RevealWrapper>
  );
}

export default function ProjectsPage() {
  const [filter, setFilter] = useState<ProjectFilter>('all');

  const visible =
    filter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter);

  return (
    <>
      <BackgroundCanvas />
      <Navbar />

      <header>
        <section className="hero pj-hero">
          <span className="mono status">
            <i />
            Selected work · Gems &amp; jewellery, finance, HR
          </span>

          <h1>
            Real systems, <em>running</em>
            <br />
            real businesses.
          </h1>

          <p className="hero-description">
            From the CAD desk to the accounts team, these are the tools we have
            built and keep improving for manufacturers and exporters, used
            every day on the shop floor and in the back office.
          </p>
        </section>
      </header>

      <main>
        <div className="stats">
          {PROJECT_STATS.map((stat) => (
            <div key={stat.label}>
              <b>{stat.value}</b>
              <span className="mono">{stat.label}</span>
            </div>
          ))}
        </div>

        <section className="section pj-section">
          <div className="pj-filters" role="tablist" aria-label="Filter projects">
            {PROJECT_FILTERS.map((f) => (
              <button
                key={f.key}
                type="button"
                role="tab"
                aria-selected={filter === f.key}
                className={`pj-filter ${filter === f.key ? 'active' : ''}`}
                onClick={() => setFilter(f.key)}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="pj-list">
            {visible.map((project, i) => (
              <ProjectRow key={project.slug} project={project} index={i} />
            ))}
          </div>
        </section>

        <section className="section pj-also">
          <RevealWrapper>
            <span className="mono">( + ) Also delivered</span>
          </RevealWrapper>
          <RevealWrapper>
            <h2 className="section-title">
              And the hundred small things that save an hour a day.
            </h2>
          </RevealWrapper>
          <RevealWrapper>
            <ul className="pj-also-list">
              {ALSO_DELIVERED.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </RevealWrapper>
        </section>

        <section className="section cta">
          <RevealWrapper>
            <span className="mono">( → ) Your turn</span>
          </RevealWrapper>
          <RevealWrapper>
            <h2 className="section-title">
              Got a process that eats your team&apos;s day?
            </h2>
          </RevealWrapper>
          <RevealWrapper>
            <div className="row">
              <Button href="/#contact">Start a project →</Button>
              <Button href={`tel:${CONTACT_PHONE}`} variant="ghost">
                Book a discovery call
              </Button>
            </div>
          </RevealWrapper>
        </section>
      </main>

      <Footer />
    </>
  );
}
