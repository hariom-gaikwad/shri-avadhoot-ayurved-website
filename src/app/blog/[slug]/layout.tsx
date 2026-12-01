import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/constants';
import { getBlogPostBySlug } from '@/lib/blogData';

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const post = getBlogPostBySlug(params.slug);
  const title = post ? post.title : 'Ayurveda Article';
  const description = post
    ? post.excerpt
    : 'Ayurvedic health awareness article from Shri Avadhoot Ayurved Clinic, Nashik.';

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/blog/${params.slug}`,
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}

export default function BlogPostLayout({ children }: { children: React.ReactNode }) {
  return children;
}
