import { env } from '@/lib/env';
import { createServerSupabaseClient } from '@/lib/supabase';
import { Blog } from '@/lib/types';
import { Metadata } from 'next';
import BlogsClient from './blogs-client';

const baseUrl = env.NEXT_PUBLIC_SITE_URL;

// Ensure the blogs list is always fresh (don't statically cache at build time).
export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata: Metadata = {
  title: 'Blogs',
  description:
    'Articles by Hassan Tayyab, a product engineer, about building with AI agents, Angular and UX design.',
  keywords: ['AI Agents', 'Claude Code', 'Angular', 'UX Design', 'Product Engineering'],
  alternates: {
    canonical: `${baseUrl}/blogs`,
  },
  openGraph: {
    title: 'Blogs | Hassan Tayyab',
    description: 'Articles by Hassan Tayyab, a product engineer, about building with AI agents, Angular and UX design.',
    url: `${baseUrl}/blogs`,
    siteName: 'Hassan Tayyab',
    type: 'website',
    images: [
      {
        url: `${baseUrl}/og.png`,
        width: 1200,
        height: 630,
        alt: 'Hassan Tayyab - Product Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@htdogar',
    creator: '@htdogar',
    title: 'Blogs | Hassan Tayyab',
    description: 'Articles by Hassan Tayyab, a product engineer, about building with AI agents, Angular and UX design.',
    images: [`${baseUrl}/og.png`],
  },
};

async function getBlogs(): Promise<Blog[]> {
  const supabase = createServerSupabaseClient();

  const { data, error } = await supabase
    .from('blogs')
    .select('*')
    .eq('status', 'published')
    .order('publishedAt', { ascending: false });

  if (error) {
    console.error('Error fetching blogs:', error);
    return [];
  }

  return (data as unknown as Blog[]) || [];
}

export default async function BlogsPage() {
  const blogs = await getBlogs();

  return <BlogsClient blogs={blogs} />;
}
