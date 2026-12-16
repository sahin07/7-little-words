import { permanentRedirect } from 'next/navigation';
import { getAllGuides } from '@/lib/data';

export function generateStaticParams() {
  return getAllGuides().map((g) => ({ slug: g.slug }));
}

/** Legacy URL — canonical post is /blog/[slug] */
export default async function GuideRedirectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  permanentRedirect(`/blog/${slug}`);
}
