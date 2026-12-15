import React from 'react';
import Link from 'next/link';
import { projects, ProjectStatus } from '@/content/projects';
import { Container } from '@/components/ui/Container';
import { Content } from '@/components/content/Content';
import { ArrowRight, Cpu, ExternalLink, Code2 } from 'lucide-react';

export const metadata = {
  title: 'Engineering Projects & Systems — Chinmoy Kalita',
  description:
    '10-point systems architecture case studies, distributed systems, institutional platforms, and civic technologies by Chinmoy Kalita.',
  alternates: {
    canonical: '/projects',
  },
};

function getStatusLabel(status: ProjectStatus) {
  switch (status) {
    case 'completed':
      return { text: 'Completed', tone: 'text-stage-azure border-stage-azure/50' };
    case 'in-progress':
      return { text: 'In Progress', tone: 'text-stage-gold border-stage-gold/50' };
    case 'prototype':
      return { text: 'Prototype', tone: 'text-stage-rose border-stage-rose/50' };
    case 'unknown':
    default:
      return null;
  }
}

export default function ProjectsPage() {
  return (
    <div className="relative w-full bg-cinema-bg text-cinema-text overflow-hidden transition-colors duration-300">
      {/* Ambient Azure Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 45% at 50% 10%, color-mix(in srgb, var(--color-accent-azure) 14%, transparent) 0%, transparent 72%)',
        }}
      />

      {/* Subtle Blueprint Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          opacity: 'var(--stage-grid-opacity, 0.06)',
          backgroundImage:
            'linear-gradient(to right, var(--color-accent-azure) 1px, transparent 1px), linear-gradient(to bottom, var(--color-accent-azure) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
        }}
      />

      {/* Giant Outlined Bebas Neue Backdrop Word */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 top-8 sm:top-12 z-0 flex justify-center overflow-hidden"
      >
        <span
          className="text-[22vw] sm:text-[16vw] leading-none tracking-[0.04em] uppercase"
          style={{
            fontFamily: "'Bebas Neue', 'Oswald', 'Impact', sans-serif",
            WebkitTextStroke: '1.5px var(--color-accent-azure)',
            color: 'transparent',
            opacity: 'var(--stage-watermark-opacity, 0.12)',
          }}
        >
          SYSTEMS
        </span>
      </div>

      <Container className="relative z-10 py-16 sm:py-24 space-y-16">
        {/* Header */}
        <header className="border-b border-cinema-border/60 pb-10 space-y-5">
          <div className="inline-flex items-center gap-2.5 text-xs font-mono tracking-[0.2em] uppercase text-stage-azure">
            <span className="w-2 h-2 rounded-full bg-stage-azure animate-pulse" />
            <span>Engineering &amp; Architecture · 10-Point Case Studies</span>
          </div>

          <h1 className="font-serif font-normal text-4xl sm:text-6xl lg:text-7xl text-cinema-text tracking-tight leading-[1.02]">
            Systems &amp; Architecture
          </h1>

          <p className="text-cinema-muted text-sm sm:text-base max-w-2xl leading-relaxed font-sans">
            Full-stack architectures, institutional platforms, distributed ledgers, and emergency
            civic software engineered for resilience, transparency, and real adoption.
          </p>
        </header>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, idx) => {
            const statusMeta = getStatusLabel(project.status);

            return (
              <div
                key={project.id}
                className="group flex flex-col justify-between p-6 sm:p-8 rounded-2xl border border-cinema-border/70 bg-cinema-bg/65 hover:border-stage-azure/60 transition-all space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3 flex-wrap text-[11px] font-mono">
                    <span className="text-stage-azure uppercase tracking-wider">
                      0{idx + 1} · {project.category}
                    </span>
                    {statusMeta && (
                      <span
                        className={`px-2.5 py-0.5 rounded-full border uppercase tracking-wider ${statusMeta.tone}`}
                      >
                        {statusMeta.text}
                      </span>
                    )}
                  </div>

                  <div>
                    <h2 className="text-2xl sm:text-3xl font-serif font-normal text-cinema-text group-hover:text-stage-azure transition-colors">
                      <Content value={project.title} />
                    </h2>
                    <p className="text-xs sm:text-sm text-cinema-muted mt-2 leading-relaxed font-sans">
                      <Content value={project.tagline} />
                    </p>
                  </div>

                  {/* Architecture Nodes Mini-Summary */}
                  <div className="pl-3.5 border-l-2 border-stage-azure/60 space-y-2 py-0.5">
                    <span className="text-[11px] font-mono text-stage-azure uppercase tracking-wider flex items-center gap-1.5">
                      <Cpu className="w-3.5 h-3.5" />
                      <span>System Nodes ({project.architectureNodes.length})</span>
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {project.architectureNodes.map((node) => (
                        <span
                          key={node.id}
                          className="px-2 py-0.5 rounded text-[11px] font-mono border border-cinema-border/70 text-cinema-text"
                        >
                          {node.label}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Footer: Action Links */}
                <div className="pt-4 border-t border-cinema-border/50 flex items-center justify-between flex-wrap gap-3">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-stage-azure hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-stage-azure rounded"
                  >
                    <span>Read 10-Point Spec</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>

                  <div className="flex items-center gap-3">
                    {project.links?.github && (
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-cinema-muted hover:text-cinema-text transition-colors p-1"
                        aria-label={`${project.id} GitHub Repository`}
                      >
                        <Code2 className="w-4 h-4" />
                      </a>
                    )}
                    {project.links?.demo && (
                      <a
                        href={project.links.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-cinema-muted hover:text-stage-azure transition-colors p-1"
                        aria-label={`${project.id} Live System`}
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </div>
  );
}
