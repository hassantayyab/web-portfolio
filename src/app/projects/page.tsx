import { siteConfig } from '@/lib/metadata';
import { Metadata } from 'next';
import ProjectsPageClient from './projects-client';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Projects by Hassan Tayyab, a product engineer working across UX design, Angular and AI.',
  keywords: ['Product Engineer', 'Angular Projects', 'AI Projects', 'UX Design Projects', 'Portfolio'],
  openGraph: {
    title: `Projects | ${siteConfig.name}`,
    description:
      'Projects by Hassan Tayyab, a product engineer working across UX design, Angular and AI.',
    url: `${siteConfig.url}/projects`,
    type: 'website',
    images: [siteConfig.ogImage],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Projects | ${siteConfig.name}`,
    description: 'Projects by Hassan Tayyab, a product engineer working across UX design, Angular and AI.',
    images: [siteConfig.ogImage],
  },
  alternates: {
    canonical: `${siteConfig.url}/projects`,
  },
};

export default function ProjectsPage() {
  return <ProjectsPageClient />;
}
