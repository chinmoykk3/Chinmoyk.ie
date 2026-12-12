'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { Printer, Copy, Check, ArrowUpRight, Mail, Globe, MapPin } from 'lucide-react';
import { resumeData, ResumeProject } from '@/content/resume';
import { Content } from '@/components/content/Content';
import { getContentText, isContentRenderable } from '@/content/schema';
import { cn } from '@/lib/utils';

type TrackFilter = 'all' | 'systems' | 'ai';

function buildAtsMarkdown(filteredProjects: ResumeProject[]): string {
  const lines: string[] = [];
  const name = getContentText(resumeData.name) || 'Chinmoy Kalita';
  const headline = getContentText(resumeData.headline) || '';
  const location = getContentText(resumeData.location) || '';
  const summary = getContentText(resumeData.summary) || '';

  lines.push(`# ${name}`);
  if (headline) lines.push(`**${headline}**`);
  const contactParts = [
    location,
    resumeData.email,
    resumeData.website,
    ...resumeData.socials.filter((s) => !s.isPlaceholder).map((s) => `${s.platform}: ${s.url}`),
  ].filter(Boolean);
  lines.push(contactParts.join(' | '));
  lines.push('');

  if (summary) {
    lines.push('## Summary');
    lines.push(summary);
    lines.push('');
  }

  lines.push('## Technical Skills');
  for (const group of resumeData.skillGroups) {
    lines.push(`- **${group.label}:** ${group.items.join(', ')}`);
  }
  lines.push('');

  lines.push('## Selected Projects');
  for (const project of filteredProjects) {
    const title = getContentText(project.title);
    const role = getContentText(project.role);
    const projSummary = getContentText(project.summary);
    if (!title) continue;
    lines.push(`### ${title}${role ? ` — ${role}` : ''}`);
    if (projSummary) lines.push(projSummary);
    for (const h of project.highlights) {
      const text = getContentText(h);
      if (text) lines.push(`- ${text}`);
    }
    if (project.stack.length > 0) {
      lines.push(`- *Stack:* ${project.stack.join(', ')}`);
    }
    lines.push('');
  }

  const visibleExperience = resumeData.experience.filter((exp) =>
    isContentRenderable(exp.role)
  );
  if (visibleExperience.length > 0) {
    lines.push('## Experience');
    for (const exp of visibleExperience) {
      const role = getContentText(exp.role);
      const org = getContentText(exp.organization);
      const period = getContentText(exp.period);
      lines.push(`### ${role}${org ? ` · ${org}` : ''}${period ? ` (${period})` : ''}`);
      for (const h of exp.highlights) {
        const text = getContentText(h);
        if (text) lines.push(`- ${text}`);
      }
      lines.push('');
    }
  }

  const visibleEducation = resumeData.education.filter((edu) =>
    isContentRenderable(edu.degree)
  );
  if (visibleEducation.length > 0) {
    lines.push('## Education');
    for (const edu of visibleEducation) {
      const degree = getContentText(edu.degree);
      const inst = getContentText(edu.institution);
      const period = getContentText(edu.period);
      lines.push(`- **${degree}** — ${inst || ''}${period ? ` (${period})` : ''}`);
    }
    lines.push('');
  }

  return lines.join('\n');
}

export function ResumeView() {
  const [track, setTrack] = useState<TrackFilter>('all');
  const [copied, setCopied] = useState(false);

  const filteredProjects = useMemo(() => {
    if (track === 'all') return resumeData.projects;
    return resumeData.projects.filter(
      (p) => p.track === track || p.track === 'both'
    );
  }, [track]);

  const visibleExperience = useMemo(
    () => resumeData.experience.filter((e) => isContentRenderable(e.role)),
    []
  );

  const visibleEducation = useMemo(
    () => resumeData.education.filter((e) => isContentRenderable(e.degree)),
    []
  );

  const handlePrint = () => {
    window.print();
  };

  const handleCopyMarkdown = async () => {
    try {
      const md = buildAtsMarkdown(filteredProjects);
      await navigator.clipboard.writeText(md);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard permissions are restricted
    }
  };

  return (
    <div className="space-y-6">
      {/* Interactive Toolbar (hidden on print) */}
      <div className="no-print flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
        <div className="inline-flex items-center gap-1 p-1 rounded-full bg-theme-surface border border-theme-border self-start">
          {(
            [
              { id: 'all', label: 'All Projects' },
              { id: 'systems', label: 'Systems & Full-Stack' },
              { id: 'ai', label: 'AI & Creative Tech' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setTrack(tab.id)}
              className={cn(
                'px-3.5 py-1.5 rounded-full text-xs font-mono transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-chapter-accent',
                track === tab.id
                  ? 'bg-theme-text text-theme-bg font-semibold'
                  : 'text-theme-muted hover:text-theme-text'
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleCopyMarkdown}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-mono bg-theme-surface border border-theme-border text-theme-text hover:bg-theme-surface-elevated hover:border-theme-border-strong transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-chapter-accent"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-500" />
                <span>Copied Markdown</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-theme-muted" />
                <span>Copy ATS Markdown</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono font-semibold bg-theme-text text-theme-bg hover:opacity-90 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-chapter-accent"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print / Save PDF</span>
          </button>
        </div>
      </div>

      {/* Main Resume Sheet */}
      <article className="resume-sheet bg-theme-surface border border-theme-border rounded-2xl p-6 sm:p-10 lg:p-12 shadow-sm space-y-8">
        {/* Header */}
        <header className="border-b border-theme-border pb-6 space-y-3">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl sm:text-4xl font-serif font-black tracking-tight text-theme-text">
                <Content value={resumeData.name} />
              </h1>
              <p className="resume-accent text-sm sm:text-base font-mono text-chapter-accent mt-1">
                <Content value={resumeData.headline} />
              </p>
            </div>

            <div className="resume-muted flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-mono text-theme-muted">
              {isContentRenderable(resumeData.location) && (
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  <Content value={resumeData.location} />
                </span>
              )}
              <a
                href={`mailto:${resumeData.email}`}
                className="inline-flex items-center gap-1 hover:text-theme-text transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>{resumeData.email}</span>
              </a>
              <a
                href={resumeData.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-theme-text transition-colors"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>chinmoyk-ie.vercel.app</span>
              </a>
              {resumeData.socials
                .filter((s) => !s.isPlaceholder)
                .map((social) => (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-theme-text transition-colors"
                  >
                    <ArrowUpRight className="no-print w-3.5 h-3.5" />
                    <span>{social.handle}</span>
                  </a>
                ))}
            </div>
          </div>

          {isContentRenderable(resumeData.summary) && (
            <p className="resume-muted text-sm text-theme-muted leading-relaxed max-w-3xl pt-1">
              <Content value={resumeData.summary} />
            </p>
          )}
        </header>

        {/* Technical Skills */}
        <section className="resume-avoid-break space-y-3">
          <h2 className="text-xs font-mono uppercase tracking-widest text-theme-muted resume-muted border-b border-theme-border pb-1.5">
            Technical Skills
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {resumeData.skillGroups.map((group) => (
              <div key={group.label} className="space-y-1.5">
                <div className="text-xs font-mono font-semibold text-theme-text">
                  {group.label}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="resume-tag px-2 py-0.5 rounded-md text-[11px] font-mono bg-theme-surface-elevated border border-theme-border text-theme-muted"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Selected Projects */}
        <section className="space-y-4">
          <h2 className="text-xs font-mono uppercase tracking-widest text-theme-muted resume-muted border-b border-theme-border pb-1.5">
            Selected Projects
          </h2>
          <div className="space-y-5">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="resume-avoid-break space-y-2 pb-4 border-b border-theme-border/50 last:border-b-0 last:pb-0"
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <div className="flex items-baseline gap-2 flex-wrap">
                    {project.href ? (
                      <Link
                        href={project.href}
                        className="group inline-flex items-center gap-1 font-serif text-lg font-bold text-theme-text hover:text-chapter-accent transition-colors"
                      >
                        <Content value={project.title} />
                        <ArrowUpRight className="no-print w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-opacity" />
                      </Link>
                    ) : (
                      <h3 className="font-serif text-lg font-bold text-theme-text">
                        <Content value={project.title} />
                      </h3>
                    )}
                    <span className="resume-muted text-xs font-mono text-theme-muted">
                      · <Content value={project.role} />
                    </span>
                  </div>
                  <span className="resume-muted text-[11px] font-mono uppercase tracking-wider text-theme-muted">
                    {project.category}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-theme-text/90 leading-relaxed">
                  <Content value={project.summary} />
                </p>

                <ul className="list-disc list-inside space-y-1 text-xs text-theme-muted resume-muted">
                  {project.highlights.map(
                    (h, idx) =>
                      isContentRenderable(h) && (
                        <li key={idx}>
                          <Content value={h} />
                        </li>
                      )
                  )}
                </ul>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="resume-tag px-2 py-0.5 rounded text-[11px] font-mono bg-theme-surface-elevated border border-theme-border text-theme-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Experience & Research */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {visibleExperience.length > 0 && (
            <section className="resume-avoid-break space-y-3">
              <h2 className="text-xs font-mono uppercase tracking-widest text-theme-muted resume-muted border-b border-theme-border pb-1.5">
                Experience
              </h2>
              <div className="space-y-4">
                {visibleExperience.map((exp) => (
                  <div key={exp.id} className="space-y-1.5">
                    <div className="flex items-baseline justify-between gap-2 flex-wrap">
                      <h3 className="text-sm font-semibold text-theme-text">
                        <Content value={exp.role} />
                      </h3>
                      {isContentRenderable(exp.period) && (
                        <span className="resume-muted text-[11px] font-mono text-theme-muted">
                          <Content value={exp.period} />
                        </span>
                      )}
                    </div>
                    <p className="resume-muted text-xs font-mono text-theme-muted">
                      <Content value={exp.organization} />
                      {isContentRenderable(exp.location) && (
                        <>
                          {' '}
                          · <Content value={exp.location} />
                        </>
                      )}
                    </p>
                    <ul className="list-disc list-inside space-y-1 text-xs text-theme-muted resume-muted pt-1">
                      {exp.highlights.map(
                        (h, idx) =>
                          isContentRenderable(h) && (
                            <li key={idx}>
                              <Content value={h} />
                            </li>
                          )
                      )}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Education & AI Research Focus */}
          <div className="space-y-6">
            {visibleEducation.length > 0 && (
              <section className="resume-avoid-break space-y-3">
                <h2 className="text-xs font-mono uppercase tracking-widest text-theme-muted resume-muted border-b border-theme-border pb-1.5">
                  Education
                </h2>
                <div className="space-y-3">
                  {visibleEducation.map((edu) => (
                    <div key={edu.id} className="space-y-1">
                      <div className="flex items-baseline justify-between gap-2 flex-wrap">
                        <h3 className="text-sm font-semibold text-theme-text">
                          <Content value={edu.degree} />
                        </h3>
                        {isContentRenderable(edu.period) && (
                          <span className="resume-muted text-[11px] font-mono text-theme-muted">
                            <Content value={edu.period} />
                          </span>
                        )}
                      </div>
                      <p className="resume-muted text-xs font-mono text-theme-muted">
                        <Content value={edu.institution} />
                        {isContentRenderable(edu.location) && (
                          <>
                            {' '}
                            · <Content value={edu.location} />
                          </>
                        )}
                      </p>
                      {isContentRenderable(edu.details) && (
                        <p className="resume-muted text-xs text-theme-muted">
                          <Content value={edu.details} />
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            <section className="resume-avoid-break space-y-3">
              <h2 className="text-xs font-mono uppercase tracking-widest text-theme-muted resume-muted border-b border-theme-border pb-1.5">
                Research &amp; Exploration
              </h2>
              <ul className="list-disc list-inside space-y-1 text-xs text-theme-muted resume-muted">
                {resumeData.researchFocus.map(
                  (item, idx) =>
                    isContentRenderable(item) && (
                      <li key={idx}>
                        <Content value={item} />
                      </li>
                    )
                )}
              </ul>
            </section>
          </div>
        </div>
      </article>
    </div>
  );
}
