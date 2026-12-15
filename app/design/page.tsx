import React from 'react';
import Link from 'next/link';
import { designWorks } from '@/content/designWork';
import { Container } from '@/components/ui/Container';
import { Content } from '@/components/content/Content';
import { Palette, CheckCircle2, ArrowRight } from 'lucide-react';

export const metadata = {
  title: 'Design & Systems — Chinmoy Kalita',
  description:
    'Design systems, spatial 3D interfaces, visual identity, and ergonomic interaction architecture.',
  alternates: {
    canonical: '/design',
  },
};

export default function DesignPage() {
  const showDebug =
    process.env.NODE_ENV !== 'production' &&
    process.env.NEXT_PUBLIC_DEBUG_CONTENT === '1';

  const visibleWorks = designWorks.filter((item) => {
    if (!item.isPlaceholder) return true;
    return showDebug;
  });

  return (
    <div className="relative w-full bg-cinema-bg text-cinema-text overflow-hidden transition-colors duration-300">
      {/* Ambient Rose Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 45% at 50% 10%, color-mix(in srgb, var(--color-accent-rose) 14%, transparent) 0%, transparent 72%)',
        }}
      />

      {/* Subtle Blueprint Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          opacity: 'var(--stage-grid-opacity, 0.06)',
          backgroundImage:
            'linear-gradient(to right, var(--color-accent-rose) 1px, transparent 1px), linear-gradient(to bottom, var(--color-accent-rose) 1px, transparent 1px)',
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
            WebkitTextStroke: '1.5px var(--color-accent-rose)',
            color: 'transparent',
            opacity: 'var(--stage-watermark-opacity, 0.12)',
          }}
        >
          DESIGN
        </span>
      </div>

      <Container className="relative z-10 py-16 sm:py-24 space-y-16">
        {/* Header */}
        <header className="border-b border-cinema-border/60 pb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2.5 text-xs font-mono tracking-[0.2em] uppercase text-stage-rose">
              <span className="w-2 h-2 rounded-full bg-stage-rose animate-pulse" />
              <span>Craft &amp; Aesthetics</span>
            </div>
            <h1 className="font-serif font-normal text-4xl sm:text-6xl lg:text-7xl text-cinema-text tracking-tight leading-[1.02]">
              Design Systems &amp; Spatial UI
            </h1>
            <p className="text-cinema-muted text-sm sm:text-base max-w-2xl leading-relaxed font-sans">
              Exploring typography, micro-interactions, true-neutral dark mode, warm cream light
              mode, and spatial WebGL canvases.
            </p>
          </div>

          <Link
            href="/styleguide"
            className="inline-flex items-center gap-2 text-xs font-mono text-stage-rose hover:underline shrink-0"
          >
            <span>Open Live Styleguide</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </header>

        {/* Design Works List or Graceful Empty State */}
        {visibleWorks.length === 0 ? (
          <div className="p-12 rounded-2xl border border-dashed border-cinema-border text-center space-y-3 max-w-2xl mx-auto">
            <Palette className="w-8 h-8 text-stage-rose/60 mx-auto" />
            <h2 className="font-serif font-normal text-lg text-cinema-text">
              Curated Archive in Progress
            </h2>
            <p className="text-xs text-cinema-muted font-sans leading-relaxed">
              Visual design specimens, brand identities, and typography explorations are currently
              being cataloged and prepared for exhibition.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {visibleWorks.map((work, idx) => (
              <div
                key={work.id}
                className="flex flex-col justify-between p-6 sm:p-8 rounded-2xl border border-cinema-border/70 bg-cinema-bg/65 hover:border-stage-rose/60 transition-all space-y-5"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="text-stage-rose uppercase tracking-wider">
                      0{idx + 1} · {work.category}
                    </span>
                    {work.year && <span className="text-cinema-muted">{work.year}</span>}
                  </div>

                  <div>
                    <h2 className="text-2xl font-serif font-normal text-cinema-text">
                      <Content value={work.title} />
                    </h2>
                    <p className="mt-2 text-xs sm:text-sm text-cinema-muted leading-relaxed">
                      <Content value={work.description} />
                    </p>
                  </div>

                  {/* Deliverables */}
                  <div className="pt-3 border-t border-cinema-border/50 space-y-2">
                    <span className="text-[10px] font-mono text-cinema-muted uppercase tracking-widest block">
                      Deliverables &amp; Specs
                    </span>
                    <ul className="text-xs text-cinema-muted space-y-1.5">
                      {work.deliverables.map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-stage-rose shrink-0 mt-0.5" />
                          <span>
                            <Content value={item} />
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Tools */}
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
        )}
      </Container>
    </div>
  );
}
