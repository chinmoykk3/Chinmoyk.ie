import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { projects } from '@/content/projects';
import { Container } from '@/components/ui/Container';
import { Content } from '@/components/content/Content';
import { getContentText, isContentRenderable, ContentField } from '@/content/schema';
import { ArchitectureDiagram } from '@/components/projects/ArchitectureDiagram';
import { ProjectEvidenceSection } from '@/components/projects/ProjectEvidenceSection';
import { ShareProject } from '@/components/projects/ShareProject';
import { DirectorsCommentary } from '@/components/polish/DirectorsCommentary';
import { ArrowLeft, ChevronLeft, ChevronRight, Layers } from 'lucide-react';

export function generateStaticParams() {
  return projects.map((p) => ({
    slug: p.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: 'Project Not Found — Chinmoy Kalita',
    };
  }

  const titleStr = getContentText(project.title) || 'Project';
  const taglineStr = getContentText(project.tagline) || '';

  return {
    title: `${titleStr} — 10-Point Engineering Case Study | Chinmoy Kalita`,
    description: taglineStr,
    openGraph: {
      title: `${titleStr} — Architecture & Systems Case Study`,
      description: taglineStr,
      type: 'article',
      url: `https://chinmoyk.ie/projects/${project.slug}`,
      siteName: 'Chinmoy Kalita Portfolio',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${titleStr} — Chinmoy Kalita`,
      description: taglineStr,
    },
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const projectIndex = projects.findIndex((p) => p.slug === slug);

  if (projectIndex === -1) {
    notFound();
  }

  const project = projects[projectIndex];
  const { framework } = project;

  const prevProject = projectIndex > 0 ? projects[projectIndex - 1] : null;
  const nextProject = projectIndex < projects.length - 1 ? projects[projectIndex + 1] : null;

  const titleStr = getContentText(project.title) || 'Project';
  const taglineStr = getContentText(project.tagline) || '';

  const statusLabel =
    project.status === 'completed'
      ? 'Completed'
      : project.status === 'in-progress'
      ? 'In progress'
      : project.status === 'prototype'
      ? 'Prototype'
      : null;

  const narrativeSections: {
    id: string;
    num: string;
    title: string;
    val: ContentField;
  }[] = [
    { id: 'section-idea', num: '01', title: 'The Original Idea', val: framework.idea },
    {
      id: 'section-problem',
      num: '02',
      title: 'Problem Statement & Friction',
      val: framework.problem,
    },
    {
      id: 'section-motivation',
      num: '03',
      title: 'Motivation & Catalyst',
      val: framework.motivation,
    },
    { id: 'section-vision', num: '04', title: 'Aspirational Vision', val: framework.vision },
    {
      id: 'section-contribution',
      num: '05',
      title: 'Chinmoy’s Engineering Contribution',
      val: framework.contribution,
    },
    {
      id: 'section-process',
      num: '06',
      title: 'Engineering & Prototyping Process',
      val: framework.process,
    },
    {
      id: 'section-challenges',
      num: '08',
      title: 'Challenges & Technical Roadblocks',
      val: framework.challenges,
    },
    {
      id: 'section-outcomes',
      num: '09',
      title: 'Demonstrable Outcomes & Metrics',
      val: framework.outcomes,
    },
    {
      id: 'section-lessons',
      num: '10',
      title: 'Architectural Lessons Learned',
      val: framework.lessons,
    },
  ];

  const renderedNarrativeSections = narrativeSections.filter((sec) =>
    isContentRenderable(sec.val)
  );
  const renderableStack = framework.stack.filter(isContentRenderable);

  const indexItems: { id: string; num: string; title: string }[] = [];
  renderedNarrativeSections
    .filter((s) => parseInt(s.num, 10) <= 6)
    .forEach((s) => indexItems.push({ id: s.id, num: s.num, title: s.title }));

  indexItems.push({
    id: 'section-architecture',
    num: '07',
    title: 'Technologies & Architecture',
  });

  renderedNarrativeSections
    .filter((s) => parseInt(s.num, 10) >= 8)
    .forEach((s) => indexItems.push({ id: s.id, num: s.num, title: s.title }));

  return (
    <article className="relative w-full bg-cinema-bg text-cinema-text overflow-hidden transition-colors duration-300">
      {/* Ambient Azure Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 42% at 50% 8%, color-mix(in srgb, var(--color-accent-azure) 14%, transparent) 0%, transparent 72%)',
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
          className="text-[20vw] sm:text-[15vw] leading-none tracking-[0.04em] uppercase"
          style={{
            fontFamily: "'Bebas Neue', 'Oswald', 'Impact', sans-serif",
            WebkitTextStroke: '1.5px var(--color-accent-azure)',
            color: 'transparent',
            opacity: 'var(--stage-watermark-opacity, 0.12)',
          }}
        >
          SPEC 0{projectIndex + 1}
        </span>
      </div>

      <Container size="lg" className="relative z-10 py-14 sm:py-20 space-y-12">
        {/* Navigation Breadcrumb & Back Link */}
        <div className="flex items-center justify-between flex-wrap gap-4 border-b border-cinema-border/60 pb-4">
          <Link
            href="/#chapter-03"
            className="inline-flex items-center gap-2 text-xs font-mono text-cinema-muted hover:text-stage-azure transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-stage-azure rounded"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Chapter 03 Reel</span>
          </Link>

          <div className="flex items-center gap-3">
            <ShareProject title={titleStr} tagline={taglineStr} slug={project.slug} />

            <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-cinema-muted">
              <Link href="/projects" className="hover:text-cinema-text transition-colors">
                Projects
              </Link>
              <span className="text-cinema-border select-none">/</span>
              <span className="text-stage-azure font-semibold truncate max-w-[160px]">
                <Content value={project.title} />
              </span>
            </div>
          </div>
        </div>

        {/* Project Header */}
        <header className="space-y-6">
          <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono uppercase tracking-wider">
            <span className="text-stage-azure font-semibold">{project.category}</span>
            {statusLabel && (
              <span className="px-2.5 py-0.5 rounded-full border border-stage-azure/50 text-stage-azure">
                {statusLabel}
              </span>
            )}
          </div>

          <h1 className="font-serif font-normal text-4xl sm:text-6xl lg:text-7xl text-cinema-text tracking-tight leading-[1.04]">
            <Content value={project.title} />
          </h1>

          <p className="text-base sm:text-xl font-serif italic text-cinema-muted max-w-3xl leading-relaxed">
            &ldquo;<Content value={project.tagline} />&rdquo;
          </p>

          <DirectorsCommentary id={project.slug} />
        </header>

        {/* Two-Column Grid: Sticky Section Index (4 cols) + Case Study Content (8 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Sticky Sidebar Index */}
          <aside className="lg:col-span-4 sticky top-24 hidden lg:block p-5 rounded-2xl border border-cinema-border/70 bg-cinema-bg/70 space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-stage-azure font-bold border-b border-cinema-border/60 pb-3">
              <Layers className="w-4 h-4" />
              <span>Framework Index</span>
            </div>

            <nav aria-label="Case study section index" className="space-y-1 text-xs font-mono">
              {indexItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-cinema-muted hover:text-cinema-text hover:bg-stage-azure/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-stage-azure"
                >
                  <span className="text-[10px] text-stage-azure font-bold">{item.num}</span>
                  <span className="truncate">{item.title}</span>
                </a>
              ))}
            </nav>
          </aside>

          {/* Main Case Study Content Area */}
          <div className="lg:col-span-8 space-y-10">
            {/* Sections 01 - 06 */}
            {renderedNarrativeSections
              .filter((sec) => parseInt(sec.num, 10) <= 6)
              .map((sec) => (
                <section
                  key={sec.id}
                  id={sec.id}
                  className="p-6 sm:p-8 rounded-2xl border border-cinema-border/70 bg-cinema-bg/65 scroll-mt-24 space-y-3"
                >
                  <div className="flex items-center justify-between border-b border-cinema-border/50 pb-3">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono font-bold text-stage-azure">
                        {sec.num}
                      </span>
                      <h2 className="font-serif font-normal text-xl text-cinema-text">
                        {sec.title}
                      </h2>
                    </div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-cinema-muted">
                      POINT {sec.num}
                    </span>
                  </div>

                  <div className="text-sm text-cinema-muted leading-relaxed font-sans">
                    <Content value={sec.val} />
                  </div>
                </section>
              ))}

            {/* Section 07: Technologies & Architecture */}
            <section id="section-architecture" className="space-y-6 scroll-mt-24">
              {renderableStack.length > 0 && (
                <div className="p-6 sm:p-8 rounded-2xl border border-cinema-border/70 bg-cinema-bg/65 space-y-4">
                  <div className="flex items-center justify-between border-b border-cinema-border/50 pb-3">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono font-bold text-stage-azure">07</span>
                      <h2 className="font-serif font-normal text-xl text-cinema-text">
                        Technologies &amp; Architecture
                      </h2>
                    </div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-cinema-muted">
                      POINT 07
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {renderableStack.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded border border-cinema-border/70 text-xs font-mono text-cinema-text"
                      >
                        <Content value={tech} />
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <ArchitectureDiagram nodes={project.architectureNodes} projectTitle={titleStr} />
            </section>

            {/* Sections 08 - 10 */}
            {renderedNarrativeSections
              .filter((sec) => parseInt(sec.num, 10) >= 8)
              .map((sec) => (
                <section
                  key={sec.id}
                  id={sec.id}
                  className="p-6 sm:p-8 rounded-2xl border border-cinema-border/70 bg-cinema-bg/65 scroll-mt-24 space-y-3"
                >
                  <div className="flex items-center justify-between border-b border-cinema-border/50 pb-3">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono font-bold text-stage-azure">
                        {sec.num}
                      </span>
                      <h2 className="font-serif font-normal text-xl text-cinema-text">
                        {sec.title}
                      </h2>
                    </div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-cinema-muted">
                      POINT {sec.num}
                    </span>
                  </div>

                  <div className="text-sm text-cinema-muted leading-relaxed font-sans">
                    <Content value={sec.val} />
                  </div>
                </section>
              ))}

            {/* Evidence Deliverables */}
            <ProjectEvidenceSection
              evidence={project.evidence}
              links={project.links}
              projectTitle={titleStr}
            />

            {/* Next / Previous Project Navigation */}
            <nav
              aria-label="Previous and Next Case Studies"
              className="pt-10 border-t border-cinema-border/60 grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {prevProject ? (
                <Link
                  href={`/projects/${prevProject.slug}`}
                  className="p-5 rounded-2xl border border-cinema-border/70 bg-cinema-bg/65 hover:border-stage-azure transition-all flex flex-col justify-between group focus:outline-none focus-visible:ring-2 focus-visible:ring-stage-azure"
                >
                  <span className="text-[10px] font-mono uppercase tracking-widest text-cinema-muted flex items-center gap-1">
                    <ChevronLeft className="w-3 h-3" />
                    <span>Previous Case Study</span>
                  </span>
                  <span className="font-serif font-normal text-base text-cinema-text group-hover:text-stage-azure mt-2">
                    <Content value={prevProject.title} />
                  </span>
                </Link>
              ) : (
                <div />
              )}

              {nextProject ? (
                <Link
                  href={`/projects/${nextProject.slug}`}
                  className="p-5 rounded-2xl border border-cinema-border/70 bg-cinema-bg/65 hover:border-stage-azure transition-all flex flex-col justify-between group sm:text-right focus:outline-none focus-visible:ring-2 focus-visible:ring-stage-azure"
                >
                  <span className="text-[10px] font-mono uppercase tracking-widest text-cinema-muted flex items-center gap-1 sm:justify-end">
                    <span>Next Case Study</span>
                    <ChevronRight className="w-3 h-3" />
                  </span>
                  <span className="font-serif font-normal text-base text-cinema-text group-hover:text-stage-azure mt-2">
                    <Content value={nextProject.title} />
                  </span>
                </Link>
              ) : (
                <div />
              )}
            </nav>
          </div>
        </div>
      </Container>
    </article>
  );
}
