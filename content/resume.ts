import { z } from 'zod';
import { contentFieldSchema, confirmed, draft, placeholder } from './schema';
import { contactData } from './contact';
import { projects } from './projects';

export const resumeProjectSchema = z.object({
  id: z.string(),
  title: contentFieldSchema,
  role: contentFieldSchema,
  category: z.string(),
  summary: contentFieldSchema,
  highlights: z.array(contentFieldSchema),
  stack: z.array(z.string()),
  href: z.string().optional(),
  track: z.enum(['systems', 'ai', 'both']),
});
export type ResumeProject = z.infer<typeof resumeProjectSchema>;

export const resumeExperienceSchema = z.object({
  id: z.string(),
  role: contentFieldSchema,
  organization: contentFieldSchema,
  period: contentFieldSchema,
  location: contentFieldSchema,
  highlights: z.array(contentFieldSchema),
});
export type ResumeExperience = z.infer<typeof resumeExperienceSchema>;

export const resumeEducationSchema = z.object({
  id: z.string(),
  degree: contentFieldSchema,
  institution: contentFieldSchema,
  period: contentFieldSchema,
  location: contentFieldSchema,
  details: contentFieldSchema.optional(),
});
export type ResumeEducation = z.infer<typeof resumeEducationSchema>;

export const resumeSkillGroupSchema = z.object({
  label: z.string(),
  items: z.array(z.string()),
});
export type ResumeSkillGroup = z.infer<typeof resumeSkillGroupSchema>;

export const resumeDataSchema = z.object({
  name: contentFieldSchema,
  headline: contentFieldSchema,
  location: contentFieldSchema,
  email: z.string(),
  website: z.string(),
  socials: z.array(
    z.object({
      platform: z.string(),
      url: z.string(),
      handle: z.string(),
      isPlaceholder: z.boolean(),
    })
  ),
  summary: contentFieldSchema,
  skillGroups: z.array(resumeSkillGroupSchema),
  projects: z.array(resumeProjectSchema),
  experience: z.array(resumeExperienceSchema),
  education: z.array(resumeEducationSchema),
  researchFocus: z.array(contentFieldSchema),
});
export type ResumeData = z.infer<typeof resumeDataSchema>;

const excludedProjectIds = new Set(['librarium-2-0']);

const portfolioProjects: ResumeProject[] = projects
  .filter((p) => !excludedProjectIds.has(p.id))
  .map((p) => {
    const nodeStack = p.architectureNodes.map((n) => n.sublabel);
    const track: 'systems' | 'ai' | 'both' =
      p.id === 'sahyog-cryptos' ? 'both' : 'systems';

    return {
      id: p.id,
      title: p.title,
      role: draft('Creator & Lead Systems Engineer'),
      category: p.category,
      summary: p.tagline,
      highlights: [
        draft(
          `Architected ${p.architectureNodes.map((n) => n.label).join(' → ')} pipeline (${p.category}).`
        ),
        p.framework.idea,
      ],
      stack: nodeStack,
      href: `/projects/${p.slug}`,
      track,
    };
  });

const interactivePortfolioProject: ResumeProject = {
  id: 'chinmoyk-ie-portfolio',
  title: confirmed('Chinmoyk.ie — Interactive Documentary Portfolio'),
  role: confirmed('Designer & Full-Stack Creative Technologist'),
  category: 'Creative Tech & 3D Web',
  summary: confirmed(
    'First-person documentary portfolio ("A Story Still Unfolding") combining 3D WebGL chapters, scroll-choreographed motion, and a dual-mode Story/Explore architecture.'
  ),
  highlights: [
    confirmed(
      'Built multi-chapter interactive scenes using React Three Fiber, Three.js, GSAP, Framer Motion, and Lenis smooth scroll.'
    ),
    confirmed(
      'Engineered an Exposure Daylight/Noir theme system with WCAG-safe contrast tokens, Zod-validated content schemas, and zero-JS static reading fallbacks.'
    ),
  ],
  stack: [
    'Next.js 15',
    'TypeScript',
    'Tailwind CSS',
    'React Three Fiber',
    'Three.js',
    'Framer Motion',
    'GSAP',
    'Zod',
  ],
  href: '/explore',
  track: 'both',
};

const rawResume: ResumeData = {
  name: contactData.name,
  headline: draft('Full-Stack Software Engineer · AI Systems & Creative Technologist'),
  location: draft('Assam, India'),
  email: contactData.email,
  website: 'https://chinmoyk-ie.vercel.app',
  socials: contactData.socials.filter((s) => s.platform !== 'Email'),
  summary: draft(
    'Full-stack software engineer and creative technologist building resilient civic platforms, interactive 3D web experiences, and autonomous multi-agent AI workflows. Focused on combining durable systems architecture with expressive, human-centered interfaces.'
  ),
  skillGroups: [
    {
      label: 'Languages & Core',
      items: ['TypeScript', 'JavaScript (ES2024)', 'Python', 'SQL', 'HTML5 / CSS3'],
    },
    {
      label: 'Frontend & Creative Tech',
      items: [
        'Next.js (App Router)',
        'React 19',
        'Tailwind CSS',
        'Three.js / React Three Fiber',
        'Framer Motion',
        'GSAP',
        'Lenis',
      ],
    },
    {
      label: 'Backend, Data & Infra',
      items: ['Node.js', 'REST / Server Routes', 'PostgreSQL', 'Zod', 'Offline-First PWA', 'Git / Vercel'],
    },
    {
      label: 'AI & Frontier Systems',
      items: [
        'Multi-Agent Orchestration',
        'Local Inference (llama.cpp / GGUF)',
        'RAG & ChromaDB',
        'Prompt & Evaluation Harnesses',
        'Web3 / EIP-1193',
      ],
    },
  ],
  projects: [interactivePortfolioProject, ...portfolioProjects],
  experience: [
    {
      id: 'exp-independent',
      role: draft('Independent Full-Stack & Creative Technologist'),
      organization: draft('Freelance & Applied Systems'),
      period: draft('2024 — Present'),
      location: draft('Assam, India'),
      highlights: [
        draft(
          'Designed and shipped full-stack web applications, university workflow automation, and civic resilience prototypes.'
        ),
        draft(
          'Explored multi-agent code review loops and local-first GGUF/llama.cpp document grounding workflows.'
        ),
      ],
    },
    {
      id: 'exp-placeholder',
      role: placeholder('[TODO: Add internship, lab, or leadership role]'),
      organization: placeholder('[TODO: Organization / University Club]'),
      period: placeholder('[TODO: Start — End Date]'),
      location: placeholder('[TODO: City / Remote]'),
      highlights: [
        placeholder('[TODO: Add measurable impact or technical contribution]'),
      ],
    },
  ],
  education: [
    {
      id: 'edu-primary',
      degree: draft('B.Tech / Undergraduate Studies in Computer Science & Engineering'),
      institution: draft('Girijananda Chowdhury University (GCU), Assam'),
      period: placeholder('[TODO: Graduation Year, e.g. 2022 — 2026]'),
      location: draft('Guwahati, Assam, India'),
      details: placeholder('[TODO: Add CGPA, relevant coursework, or honors if desired]'),
    },
  ],
  researchFocus: [
    draft('Deterministic verification & evaluation harnesses for autonomous coding agents'),
    draft('Local-first Small Language Models (SLMs) and privacy-preserving RAG'),
    draft('Offline-first civic software for low-bandwidth disaster response'),
  ],
};

export const resumeData: ResumeData = resumeDataSchema.parse(rawResume);
