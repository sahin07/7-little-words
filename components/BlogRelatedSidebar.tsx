import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { BlogPostRecord } from '@/lib/types';

/** Sticky-rail card of related blog posts for post detail pages. */
export default function BlogRelatedSidebar({
  posts,
}: {
  posts: BlogPostRecord[];
}) {
  if (posts.length === 0) return null;

  return (
    <aside
      className="bg-[#FFFDF7] border border-[#D4D1C4] rounded-2xl sheet-shadow p-4 sm:p-5"
      aria-label="Related blog posts"
    >
      <h2 className="font-editorial text-[17px] font-bold text-[#14201A] mb-3">
        Related posts
      </h2>
      <ul className="space-y-3">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link
              href={`/blog/${post.slug}`}
              className="group block rounded-xl px-2 py-2 hover:bg-[#F6F5F0] transition-colors"
            >
              <p className="text-[11px] font-semibold text-[#176B4D]">
                {post.category}
                <span className="mx-1.5 font-normal text-[#8A9890]">·</span>
                <span className="font-normal text-[#515F57]">{post.readTime}</span>
              </p>
              <p className="mt-0.5 text-[13px] font-semibold text-[#14201A] leading-snug group-hover:text-[#176B4D] transition-colors">
                {post.shortTitle || post.title}
              </p>
              <p className="mt-1 text-[12px] text-[#515F57] line-clamp-2">
                {post.excerpt}
              </p>
            </Link>
          </li>
        ))}
      </ul>
      <Link
        href="/blog"
        className="mt-3 inline-flex items-center gap-1 text-[12px] font-semibold text-[#176B4D] hover:underline"
      >
        All blog posts
        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
      </Link>
    </aside>
  );
}
