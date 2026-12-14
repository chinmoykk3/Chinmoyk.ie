import React from 'react';
import Link from 'next/link';
import { chapters } from '@/content/chapters';
import { projects } from '@/content/projects';
import { designWorks } from '@/content/designWork';
import { contactData } from '@/content/contact';
import { timeline } from '@/content/timeline';
import { beyond, hasBeyondContent } from '@/content/beyond';
import { Container } from '@/components/ui/Container';
import { Content } from '@/components/content/Content';
import { isContentRenderable } from '@/content/schema';
import {
  ArrowRight,
  Layers,
  Clock,
  Compass,
  Palette,
  Mail,
  ExternalLink,
  MapPin,
  CheckCircle2,
  BookOpen,
} from 'lucide-react';

export const metadata = {
  title: 'Explore Hub — Chinmoy Kalita',
  description:
    'Non-linear exploration hub across documentary chapters, 10-point engineering projects, design systems, beyond-the-work craft, and contact information.',
  alternates: {
    canonical: '/explore',
  },
};

export default function ExplorePage() {
  const visibleChapters = chapters.visible ? chapters.visible() : chapters;
  const renderableBeyond = beyond.filter((item) => isContentRenderable(item.title));

  return (
    <div className="relative w-full bg-cinema-bg text-cinema-text overflow-hidden transition-colors duration-300">
      {/* Ambient Gold Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 45% at 50% 10%, color-mix(in srgb, var(--color-accent-gold) 14%, transparent) 0%, transparent 72%)',
        }}
      />

      {/* Subtle Blueprint Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          opacity: 'var(--stage-grid-opacity, 0.06)',
          backgroundImage:
            'linear-gradient(to right, var(--color-accent-gold) 1px, transparent 1px), linear-gradient(to bottom, var(--color-accent-gold) 1px, transparent 1px)',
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
            WebkitTextStroke: '1.5px var(--color-accent-gold)',
            color: 'transparent',
            opacity: 'var(--stage-watermark-opacity, 0.12)',
          }}
        >
          EXPLORE
        </span>
      </div>

      <Container className="relative z-10 py-16 sm:py-24 space-y-20">
        {/* Hub Hero Header */}
        <header className="border-b border-cinema-border/60 pb-10 space-y-5">
          <div className="inline-flex items-center gap-2.5 text-xs font-mono tracking-[0.2em] uppercase text-stage-gold">
            <span className="w-2 h-2 rounded-full bg-stage-gold animate-pulse" />
            <span>Non-Linear Hub · Index View</span>
          </div>

          <h1 className="font-serif font-normal text-4xl sm:text-6xl lg:text-7xl text-cinema-text tracking-tight leading-[1.02]">
            Explore Mode
          </h1>

          <p className="text-cinema-muted text-sm sm:text-base max-w-2xl leading-relaxed font-sans">
            The full portfolio landscape without scroll constraints. Jump directly to any chapter,
            inspect 10-point systems architecture specs, browse design work, or connect directly.
          </p>

          {/* Quick Nav Anchors */}
          <nav
            aria-label="Explore Hub Sections"
            className="pt-3 flex flex-wrap gap-2 text-xs font-mono"
          >
            <a
              href="#explore-chapters"
              className="px-3.5 py-1.5 rounded-full border border-cinema-border bg-cinema-bg/70 hover:border-stage-gold text-cinema-text transition-colors"
            >
              01. Chapters ({visibleChapters.length})
            </a>
            <a
              href="#explore-projects"
              className="px-3.5 py-1.5 rounded-full border border-cinema-border bg-cinema-bg/70 hover:border-stage-azure text-cinema-text transition-colors"
            >
              02. Projects ({projects.length})
            </a>
            <a
              href="#explore-design"
              className="px-3.5 py-1.5 rounded-full border border-cinema-border bg-cinema-bg/70 hover:border-stage-rose text-cinema-text transition-colors"
            >
              03. Design ({designWorks.length})
            </a>
            {hasBeyondContent() && (
              <a
                href="#explore-beyond"
                className="px-3.5 py-1.5 rounded-full border border-cinema-border bg-cinema-bg/70 hover:border-stage-ember text-cinema-text transition-colors"
              >
                04. Beyond ({renderableBeyond.length})
              </a>
            )}
            <a
              href="#explore-timeline"
              className="px-3.5 py-1.5 rounded-full border border-cinema-border bg-cinema-bg/70 hover:border-stage-gold text-cinema-text transition-colors"
            >
              05. Timeline
            </a>
            <a
              href="#explore-contact"
              className="px-3.5 py-1.5 rounded-full border border-cinema-border bg-cinema-bg/70 hover:border-stage-gold text-cinema-text transition-colors"
            >
              06. Contact
            </a>
          </nav>
        </header>

        {/* 1. CHAPTERS SECTION */}
        <section id="explore-chapters" className="space-y-8 scroll-mt-24">
          <div className="flex items-center justify-between flex-wrap gap-2 border-b border-cinema-border/60 pb-4">
            <div className="flex items-center gap-2.5">
              <Compass className="w-5 h-5 text-stage-gold" />
              <h2 className="text-2xl sm:text-3xl font-serif font-normal text-cinema-text">
                Documentary Movements
              </h2>
            </div>
            <span className="text-xs font-mono text-cinema-muted">
              {visibleChapters.length} Active Chapters
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {visibleChapters.map((ch) => {
              const formattedNum =
                typeof ch.number === 'number'
                  ? ch.number === 0
                    ? 'Prologue'
                    : `0${ch.number}`
                  : ch.number;

              return (
                <Link
                  key={ch.id}
                  href={`/#${ch.id}`}
                  data-accent={ch.accentKey}
                  className="group flex flex-col justify-between p-5 rounded-2xl border border-cinema-border/70 bg-cinema-bg/60 hover:border-stage-gold transition-all"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between text-[11px] font-mono">
                      <span className="font-semibold text-stage-gold uppercase tracking-wider">
                        {formattedNum}
                      </span>
                      <span className="text-cinema-muted uppercase tracking-wider">
                        {ch.emotionalArc}
                      </span>
                    </div>

                    <h3 className="font-serif text-lg text-cinema-text group-hover:text-stage-gold transition-colors leading-snug">
                      <Content value={ch.title} />
                    </h3>

                    {ch.subtitle && (
                      <p className="text-xs font-serif italic text-cinema-muted leading-relaxed">
                        <Content value={ch.subtitle} />
                      </p>
                    )}

                    {ch.bridge && (
                      <p className="text-xs text-cinema-muted/85 line-clamp-3 leading-relaxed pt-1">
                        &ldquo;<Content value={ch.bridge} />&rdquo;
                      </p>
                    )}
                  </div>

                  <div className="mt-5 pt-3 border-t border-cinema-border/50 flex items-center justify-between text-xs font-mono text-stage-gold">
                    <span>Open Chapter</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* 2. SEEDED PROJECTS (10-Point Framework) */}
        <section
          id="explore-projects"
          className="space-y-8 pt-12 border-t border-cinema-border/60 scroll-mt-24"
        >
          <div className="flex items-center justify-between flex-wrap gap-2 border-b border-cinema-border/60 pb-4">
            <div className="flex items-center gap-2.5">
              <Layers className="w-5 h-5 text-stage-azure" />
              <h2 className="text-2xl sm:text-3xl font-serif font-normal text-cinema-text">
                Projects (10-Point Framework)
              </h2>
            </div>
            <Link
              href="/projects"
              className="text-xs font-mono text-stage-azure hover:underline inline-flex items-center gap-1"
            >
              <span>View Full /projects Index</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project) => (
              <div
                key={project.id}
                className="flex flex-col justify-between p-6 rounded-2xl border border-cinema-border/70 bg-cinema-bg/60 space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider">
                    <span className="text-stage-azure">{project.category}</span>
                    {project.status !== 'unknown' && (
                      <span className="text-cinema-muted">{project.status}</span>
                    )}
                  </div>

                  <div>
                    <h3 className="text-2xl font-serif font-normal text-cinema-text">
                      <Content value={project.title} />
                    </h3>
                    <p className="text-xs font-serif italic text-cinema-muted mt-1">
                      <Content value={project.tagline} />
                    </p>
                  </div>

                  {(isContentRenderable(project.framework.idea) ||
                    isContentRenderable(project.framework.problem)) && (
                    <div className="space-y-3 pt-2 text-xs">
                      {isContentRenderable(project.framework.idea) && (
                        <div className="pl-3.5 border-l-2 border-stage-azure/70 space-y-0.5">
                          <span className="font-mono text-[10px] uppercase tracking-wider text-stage-azure block">
                            The Idea
                          </span>
                          <span className="text-cinema-muted leading-relaxed">
                            <Content value={project.framework.idea} />
                          </span>
                        </div>
                      )}
                      {isContentRenderable(project.framework.problem) && (
                        <div className="pl-3.5 border-l-2 border-cinema-border space-y-0.5">
                          <span className="font-mono text-[10px] uppercase tracking-wider text-cinema-muted block">
                            The Problem
                          </span>
                          <span className="text-cinema-muted leading-relaxed">
                            <Content value={project.framework.problem} />
                          </span>
                        </div>
                      )}
                    </div>
                  )}

                  {project.framework.stack.filter(isContentRenderable).length > 0 && (
                    <div className="pt-2 flex flex-wrap gap-1.5">
                      {project.framework.stack
                        .filter(isContentRenderable)
                        .map((tech, i) => (
                          <span
                            key={i}
                            className="px-2 py-0.5 rounded border border-cinema-border/70 text-[11px] font-mono text-cinema-muted"
                          >
                            <Content value={tech} />
                          </span>
                        ))}
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-cinema-border/50 flex justify-end">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-stage-azure hover:underline"
                  >
                    <span>Read 10-Point Spec</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. DESIGN WORK SECTION */}
        <section
          id="explore-design"
          className="space-y-8 pt-12 border-t border-cinema-border/60 scroll-mt-24"
        >
          <div className="flex items-center justify-between flex-wrap gap-2 border-b border-cinema-border/60 pb-4">
            <div className="flex items-center gap-2.5">
              <Palette className="w-5 h-5 text-stage-rose" />
              <h2 className="text-2xl sm:text-3xl font-serif font-normal text-cinema-text">
                Design Systems &amp; Work
              </h2>
            </div>
            <div className="flex items-center gap-3 text-xs font-mono">
              <Link href="/design" className="text-stage-rose hover:underline">
                View Full /design Archive &rarr;
              </Link>
              <span className="text-cinema-border">|</span>
              <Link href="/styleguide" className="text-stage-gold hover:underline">
                Live Styleguide &rarr;
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {designWorks.map((work) => (
              <div
                key={work.id}
                className="flex flex-col justify-between p-6 rounded-2xl border border-cinema-border/70 bg-cinema-bg/60 space-y-4"
              >
                <div className="space-y-3">
                  <span className="inline-block text-[11px] font-mono uppercase tracking-wider text-stage-rose">
                    {work.category}
                  </span>
                  <h3 className="text-xl font-serif font-normal text-cinema-text">
                    <Content value={work.title} />
                  </h3>
                  <p className="text-xs sm:text-sm text-cinema-muted leading-relaxed">
                    <Content value={work.description} />
                  </p>

                  <div className="pt-2 space-y-1.5">
                    <div className="text-[10px] font-mono uppercase tracking-widest text-cinema-muted">
                      Deliverables
                    </div>
                    <ul className="text-xs text-cinema-muted space-y-1">
                      {work.deliverables.map((deliv, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-stage-rose shrink-0 mt-0.5" />
                          <span>
                            <Content value={deliv} />
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-3 border-t border-cinema-border/50 flex flex-wrap gap-1.5">
                  {work.tools.map((tool, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 rounded border border-cinema-border/70 text-[11px] font-mono text-cinema-muted"
                    >
                      <Content value={tool} />
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. BEYOND THE WORK SECTION */}
        {hasBeyondContent() && (
          <section
            id="explore-beyond"
            className="space-y-8 pt-12 border-t border-cinema-border/60 scroll-mt-24"
          >
            <div className="flex items-center justify-between flex-wrap gap-2 border-b border-cinema-border/60 pb-4">
              <div className="flex items-center gap-2.5">
                <BookOpen className="w-5 h-5 text-stage-ember" />
                <h2 className="text-2xl sm:text-3xl font-serif font-normal text-cinema-text">
                  Beyond the Work: Influences &amp; Craft
                </h2>
              </div>
              <Link href="/#chapter-07" className="text-xs font-mono text-stage-ember hover:underline">
                Open Interactive Instruments &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {renderableBeyond.map((item) => (
                <div
                  key={item.id}
                  className="p-6 rounded-2xl border border-cinema-border/70 bg-cinema-bg/60 space-y-3"
                >
                  <span className="text-[11px] font-mono uppercase tracking-wider text-stage-ember block">
                    {item.category}
                  </span>
                  <h3 className="text-xl font-serif font-normal text-cinema-text">
                    <Content value={item.title} />
                  </h3>
                  <p className="text-xs sm:text-sm text-cinema-muted leading-relaxed">
                    <Content value={item.description} />
                  </p>
                  {item.caption && isContentRenderable(item.caption) && (
                    <blockquote className="pl-3.5 border-l-2 border-stage-ember/70 text-xs font-serif italic text-cinema-text pt-0.5">
                      &ldquo;<Content value={item.caption} />&rdquo;
                    </blockquote>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 5. TIMELINE SECTION */}
        <section
          id="explore-timeline"
          className="space-y-8 pt-12 border-t border-cinema-border/60 scroll-mt-24"
        >
          <div className="flex items-center gap-2.5 border-b border-cinema-border/60 pb-4">
            <Clock className="w-5 h-5 text-stage-gold" />
            <h2 className="text-2xl sm:text-3xl font-serif font-normal text-cinema-text">
              Chronological Journey
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {timeline.map((item) => (
              <div
                key={item.id}
                className="p-5 rounded-2xl border border-cinema-border/70 bg-cinema-bg/60 text-xs space-y-2.5"
              >
                <div className="flex items-center justify-between font-mono text-[11px] text-stage-gold">
                  <span>
                    <Content value={item.yearOrPeriod} />
                  </span>
                  <span className="uppercase">{item.stage}</span>
                </div>
                <h3 className="font-serif font-normal text-cinema-text text-base">
                  <Content value={item.title} />
                </h3>
                <p className="text-cinema-muted leading-relaxed">
                  <Content value={item.summary} />
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 6. CONTACT & COLLABORATION SECTION */}
        <section
          id="explore-contact"
          className="space-y-8 pt-12 border-t border-cinema-border/60 scroll-mt-24"
        >
          <div className="flex items-center justify-between flex-wrap gap-2 border-b border-cinema-border/60 pb-4">
            <div className="flex items-center gap-2.5">
              <Mail className="w-5 h-5 text-stage-gold" />
              <h2 className="text-2xl sm:text-3xl font-serif font-normal text-cinema-text">
                Contact &amp; Collaboration
              </h2>
            </div>
            <Link href="/contact" className="text-xs font-mono text-stage-gold hover:underline">
              Direct Contact Page &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 rounded-2xl border border-cinema-border/70 bg-cinema-bg/60 md:col-span-2 space-y-4">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-stage-gold">
                  Get In Touch
                </span>
                <h3 className="text-2xl font-serif font-normal text-cinema-text mt-1">
                  <Content value={contactData.name} />
                </h3>
              </div>

              <p className="text-sm text-cinema-muted leading-relaxed">
                <Content value={contactData.bioSnippet} />
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
                {isContentRenderable(contactData.location) && (
                  <div className="p-3 rounded-lg border border-cinema-border/70 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-stage-gold shrink-0" />
                    <span className="text-cinema-muted">
                      <Content value={contactData.location} />
                    </span>
                  </div>
                )}
                <div className="p-3 rounded-lg border border-cinema-border/70 flex items-center gap-2">
                  <Mail className="w-4 h-4 text-stage-gold shrink-0" />
                  <a
                    href={`mailto:${contactData.email}`}
                    className="text-cinema-text hover:text-stage-gold transition-colors truncate font-mono"
                  >
                    {contactData.email}
                  </a>
                </div>
              </div>

              <div className="pt-2 text-xs">
                <span className="font-mono text-stage-gold uppercase tracking-wider mr-2">
                  Availability:
                </span>
                <span className="text-cinema-muted">
                  <Content value={contactData.availability} />
                </span>
              </div>
            </div>

            <div className="p-6 rounded-2xl border border-cinema-border/70 bg-cinema-bg/60 flex flex-col justify-between space-y-4">
              <div>
                <div className="text-xs font-mono uppercase tracking-widest text-cinema-muted mb-3">
                  Network Anchors
                </div>
                <div className="space-y-2">
                  {contactData.socials.map((social) => (
                    <a
                      key={social.platform}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-lg border border-cinema-border/70 hover:border-stage-gold flex items-center justify-between text-xs transition-colors group"
                    >
                      <div>
                        <span className="font-medium text-cinema-text group-hover:text-stage-gold transition-colors block">
                          {social.platform}
                        </span>
                        <span className="text-[11px] font-mono text-cinema-muted">
                          {social.handle}
                        </span>
                      </div>
                      <ExternalLink className="w-3.5 h-3.5 text-cinema-muted group-hover:text-stage-gold transition-colors" />
                    </a>
                  ))}
                </div>
              </div>

              <div className="text-[11px] font-mono text-cinema-muted">
                Response SLA: within 24-48 hours.
              </div>
            </div>
          </div>
        </section>
      </Container>
    </div>
  );
}
