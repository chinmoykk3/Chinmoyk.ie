import React from 'react';
import { Container } from '@/components/ui/Container';
import { Tag } from '@/components/ui/Tag';
import { ResumeView } from '@/components/resume/ResumeView';

export const metadata = {
  title: 'Resume — Chinmoy Kalita',
  description:
    'Interactive and print-ready resume for Chinmoy Kalita — Full-Stack Software Engineer, AI Systems Explorer, and Creative Technologist.',
  alternates: {
    canonical: '/resume',
  },
};

export default function ResumePage() {
  return (
    <Container className="py-10 sm:py-14 space-y-8">
      <div className="no-print border-b border-theme-border pb-6">
        <div className="flex items-center gap-2 mb-2.5">
          <Tag variant="gold" size="sm">
            Curriculum Vitae
          </Tag>
          <Tag variant="default" size="sm">
            Print &amp; ATS Ready
          </Tag>
        </div>
        <h1 className="text-fluid-h1 font-serif font-black text-theme-text tracking-tight">
          Resume
        </h1>
        <p className="text-theme-muted text-sm sm:text-base max-w-2xl mt-2 leading-relaxed">
          Filter by track, copy ATS-friendly Markdown, or export directly to a clean PDF.
        </p>
      </div>

      <ResumeView />
    </Container>
  );
}
