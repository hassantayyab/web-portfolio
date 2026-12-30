import { siteConfig } from '@/lib/metadata';
import { Metadata } from 'next';
import AboutPageClient from './about-client';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Product engineer with a background in UX design and Angular. Read about my experience, my skills and how I got here.',
  keywords: ['Hassan Tayyab', 'Product Engineer', 'UX Design', 'Angular', 'AI Agents'],
  openGraph: {
    title: `About | ${siteConfig.name}`,
    description:
      'Product engineer with a background in UX design and Angular. Read about my experience, my skills and how I got here.',
    url: `${siteConfig.url}/about`,
    type: 'profile',
    images: [siteConfig.ogImage],
  },
  twitter: {
    card: 'summary_large_image',
    title: `About | ${siteConfig.name}`,
    description: 'Product engineer with a background in UX design and Angular. Read about my experience, my skills and how I got here.',
    images: [siteConfig.ogImage],
  },
  alternates: {
    canonical: `${siteConfig.url}/about`,
  },
};

export default function AboutPage() {
  return <AboutPageClient />;
}
