import React from 'react';
import { contactData } from '@/content/contact';
import { Container } from '@/components/ui/Container';
import { Content } from '@/components/content/Content';
import { isContentRenderable } from '@/content/schema';
import { ContactForm } from '@/components/ui/ContactForm';
import {
  Mail,
  MapPin,
  ExternalLink,
  Target,
  Rocket,
  Sparkles,
  Code,
  Users2,
  Briefcase,
} from 'lucide-react';

export const metadata = {
  title: 'Contact & Ingress — Chinmoy Kalita',
  description:
    'Initiate a dialogue for high-impact engineering roles, research collaborations, and creative builds.',
  alternates: {
    canonical: '/contact',
  },
};

export default function ContactPage() {
  const renderableTech = contactData.technologiesToExplore.filter((t) =>
    isContentRenderable(t)
  );
  const renderableCollab = contactData.collaborationOpportunities.filter((c) =>
    isContentRenderable(c)
  );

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
          CONNECT
        </span>
      </div>

      <Container className="relative z-10 py-16 sm:py-24 space-y-16">
        {/* Header */}
        <header className="border-b border-cinema-border/60 pb-10 space-y-4">
          <div className="inline-flex items-center gap-2.5 text-xs font-mono tracking-[0.2em] uppercase text-stage-gold">
            <span className="w-2 h-2 rounded-full bg-stage-gold animate-pulse" />
            <span>The Story Continues · Direct Ingress</span>
          </div>
          <h1 className="font-serif font-normal text-4xl sm:text-6xl lg:text-7xl text-cinema-text tracking-tight leading-[1.02]">
            Start a Conversation
          </h1>
          <p className="text-cinema-muted text-sm sm:text-base max-w-2xl leading-relaxed font-sans">
            <Content value={contactData.availability} />
          </p>
        </header>

        {/* Main Grid: Direct Ingress Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column (5 cols): Direct Channels & Profiles */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-2xl border border-cinema-border/70 bg-cinema-bg/65 space-y-6">
              <div>
                <h2 className="text-xl font-serif font-normal text-cinema-text">
                  Direct Channels
                </h2>
                <p className="text-xs text-cinema-muted mt-1 leading-relaxed">
                  Direct channels for high-impact engineering inquiries, research collaborations, and
                  builds.
                </p>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-stage-gold shrink-0 mt-1" />
                  <div>
                    <span className="text-xs font-mono text-cinema-muted block">Direct Email</span>
                    <a
                      href={`mailto:${contactData.email}`}
                      className="font-medium text-stage-gold hover:underline font-mono"
                    >
                      {contactData.email}
                    </a>
                  </div>
                </div>

                {isContentRenderable(contactData.location) && (
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-stage-gold shrink-0 mt-1" />
                    <div>
                      <span className="text-xs font-mono text-cinema-muted block">Location</span>
                      <span className="text-cinema-text text-xs">
                        <Content value={contactData.location} />
                      </span>
                    </div>
                  </div>
                )}

                {isContentRenderable(contactData.currentRoleOrStatus) && (
                  <div className="flex items-start gap-3">
                    <Briefcase className="w-4 h-4 text-stage-gold shrink-0 mt-1" />
                    <div>
                      <span className="text-xs font-mono text-cinema-muted block">
                        Focus / Role
                      </span>
                      <span className="text-cinema-text text-xs">
                        <Content value={contactData.currentRoleOrStatus} />
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Socials */}
              <div className="pt-4 border-t border-cinema-border/50 space-y-2.5">
                <span className="text-xs font-mono uppercase tracking-wider text-cinema-muted block">
                  Network Anchors
                </span>
                <div className="space-y-2">
                  {contactData.socials.map((social) => (
                    <a
                      key={social.platform}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-lg border border-cinema-border/70 hover:border-stage-gold flex items-center justify-between text-xs transition-colors group"
                    >
                      <div>
                        <span className="font-semibold text-cinema-text group-hover:text-stage-gold transition-colors block">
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
            </div>
          </div>

          {/* Right Column: Narrative Message & Contact Form */}
          <div className="lg:col-span-7 space-y-6">
            <div className="p-6 sm:p-8 rounded-2xl border border-cinema-border/70 bg-cinema-bg/65 space-y-2">
              <h2 className="font-serif font-normal text-xl text-cinema-text">About Chinmoy</h2>
              <p className="text-xs sm:text-sm text-cinema-muted leading-relaxed">
                <Content value={contactData.bioSnippet} />
              </p>
            </div>

            <div className="p-6 sm:p-8 rounded-2xl border border-cinema-border/70 bg-cinema-bg/75 backdrop-blur-sm space-y-4">
              <div>
                <h2 className="font-serif font-normal text-xl text-cinema-text">
                  Send a Direct Transmission
                </h2>
                <p className="text-xs text-cinema-muted mt-1">
                  Reach out regarding engineering opportunities, systems research, or
                  multidisciplinary builds.
                </p>
              </div>
              <ContactForm />
            </div>
          </div>
        </div>

        {/* Structured Horizons & Aspirations */}
        {(isContentRenderable(contactData.whatIWantToBecome) ||
          isContentRenderable(contactData.whatIWantToBuild) ||
          isContentRenderable(contactData.ambitions) ||
          renderableTech.length > 0 ||
          renderableCollab.length > 0) && (
          <section className="space-y-8 pt-12 border-t border-cinema-border/60">
            <h2 className="text-2xl sm:text-3xl font-serif font-normal text-cinema-text">
              Horizons &amp; Aspirations
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {isContentRenderable(contactData.whatIWantToBecome) && (
                <div className="p-6 rounded-2xl border border-cinema-border/70 bg-cinema-bg/60 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono text-stage-gold uppercase tracking-wider">
                    <Target className="w-4 h-4" />
                    <span>What I Want to Become</span>
                  </div>
                  <p className="text-xs text-cinema-text leading-relaxed font-sans">
                    <Content value={contactData.whatIWantToBecome} />
                  </p>
                </div>
              )}

              {isContentRenderable(contactData.whatIWantToBuild) && (
                <div className="p-6 rounded-2xl border border-cinema-border/70 bg-cinema-bg/60 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono text-stage-azure uppercase tracking-wider">
                    <Rocket className="w-4 h-4" />
                    <span>What I Want to Build</span>
                  </div>
                  <p className="text-xs text-cinema-text leading-relaxed font-sans">
                    <Content value={contactData.whatIWantToBuild} />
                  </p>
                </div>
              )}

              {isContentRenderable(contactData.ambitions) && (
                <div className="p-6 rounded-2xl border border-cinema-border/70 bg-cinema-bg/60 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono text-stage-rose uppercase tracking-wider">
                    <Sparkles className="w-4 h-4" />
                    <span>Core Ambition</span>
                  </div>
                  <p className="text-xs text-cinema-text leading-relaxed font-sans">
                    <Content value={contactData.ambitions} />
                  </p>
                </div>
              )}

              {renderableTech.length > 0 && (
                <div className="p-6 rounded-2xl border border-cinema-border/70 bg-cinema-bg/60 space-y-3 md:col-span-2">
                  <div className="flex items-center gap-2 text-xs font-mono text-stage-iris uppercase tracking-wider">
                    <Code className="w-4 h-4" />
                    <span>Technologies to Explore</span>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {renderableTech.map((tech, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 rounded border border-cinema-border/70 text-xs font-mono text-cinema-text"
                      >
                        <Content value={tech} />
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {renderableCollab.length > 0 && (
                <div className="p-6 rounded-2xl border border-cinema-border/70 bg-cinema-bg/60 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-mono text-stage-ember uppercase tracking-wider">
                    <Users2 className="w-4 h-4" />
                    <span>Collaboration Opportunities</span>
                  </div>
                  <ul className="space-y-1.5 text-xs text-cinema-muted">
                    {renderableCollab.map((collab, i) => (
                      <li key={i} className="flex items-start gap-2 leading-snug">
                        <span className="text-stage-ember select-none">&bull;</span>
                        <span>
                          <Content value={collab} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </section>
        )}
      </Container>
    </div>
  );
}
