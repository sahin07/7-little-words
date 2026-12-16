import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import AnswersInterlinkStrip from '@/components/AnswersInterlinkStrip';
import AnswersStickyRail from '@/components/AnswersStickyRail';
import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import PageMasthead from '@/components/PageMasthead';
import { getAnswersRailData } from '@/lib/answers-hub';
import { getAllBlogPosts, getBlogCategories } from '@/lib/data';
import { buildPageMetadata, webPageJsonLd } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: '7 Little Words Blog — Solving Tips & Puzzle Guides',
  description:
    'Editorial blog posts on how to play 7 Little Words, tile strategies, vocabulary patterns, and companion puzzle modes.',
  pathname: '/blog',
  absoluteTitle: true,
});

export default function BlogIndexPage() {
  const posts = getAllBlogPosts();
  const categories = getBlogCategories();
  const rail = getAnswersRailData();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <JsonLd
        data={webPageJsonLd({
          name: '7 Little Words Blog — Solving Tips & Puzzle Guides',
          description:
            'Editorial blog posts on how to play 7 Little Words and companion puzzle modes.',
          pathname: '/blog',
        })}
      />
      <Breadcrumbs
        items={[
          { name: 'Answers Today', path: '/7-little-words-answers-today' },
          { name: 'Blog', path: '/blog' },
        ]}
      />

      <PageMasthead
        kicker={
          <span className="text-[#F4C44E] font-semibold tabular-nums">
            {posts.length} posts · {categories.length} topics
          </span>
        }
        title="7 Little Words Blog"
        description="Practical articles on puzzle rules, letter-tile habits, vocabulary themes, and companion modes — written to keep you solving, not guessing."
        className="mb-8"
        action={
          <Link
            href="/7-little-words-answers-today"
            className="inline-flex items-center justify-center h-11 px-5 rounded-xl bg-[#F4C44E] text-[#14201A] text-[14px] font-bold hover:bg-[#f7d06b] transition-colors whitespace-nowrap"
          >
            Answers today
          </Link>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-6 order-2 lg:order-1">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <span
                key={cat}
                className="inline-flex h-8 items-center px-3 rounded-lg bg-[#F6F5F0] border border-[#DCE5DF] text-[12px] font-medium text-[#515F57]"
              >
                {cat}
              </span>
            ))}
          </div>

          <div className="space-y-5">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group bg-[#FFFDF7] border border-[#D4D1C4] rounded-2xl sheet-shadow overflow-hidden flex flex-col sm:flex-row hover:border-[#176B4D] transition-colors"
              >
                {post.image && (
                  <div className="relative w-full sm:w-56 h-44 sm:h-auto shrink-0 bg-[#E9F5EF]">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 224px"
                      referrerPolicy="no-referrer"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                )}
                <div className="p-5 sm:p-6 flex flex-col justify-between flex-1">
                  <div>
                    <p className="text-[12px] text-[#515F57]">
                      <span className="font-semibold text-[#176B4D]">
                        {post.category}
                      </span>
                      <span className="mx-1.5" aria-hidden="true">
                        ·
                      </span>
                      <span>{post.readTime}</span>
                      <span className="mx-1.5" aria-hidden="true">
                        ·
                      </span>
                      <span>{post.updatedLabel || 'Editorial'}</span>
                    </p>
                    <h2 className="mt-2 font-editorial text-[22px] sm:text-[24px] font-bold text-[#14201A] group-hover:text-[#176B4D] transition-colors leading-snug">
                      {post.title}
                    </h2>
                    <p className="mt-2 text-[14px] sm:text-[15px] leading-relaxed text-[#515F57]">
                      {post.excerpt}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#176B4D]">
                    Read post
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <AnswersInterlinkStrip currentPath="/blog" />
        </div>

        <div className="lg:col-span-4 order-1 lg:order-2 lg:sticky lg:top-24">
          <AnswersStickyRail {...rail} />
        </div>
      </div>
    </div>
  );
}
