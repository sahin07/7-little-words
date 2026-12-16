import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import AnswersInterlinkStrip from '@/components/AnswersInterlinkStrip';
import AnswersStickyRail from '@/components/AnswersStickyRail';
import BlogRelatedSidebar from '@/components/BlogRelatedSidebar';
import BlogTableOfContents from '@/components/BlogTableOfContents';
import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import { getAnswersRailData } from '@/lib/answers-hub';
import {
  getAllBlogPosts,
  getBlogPostBySlug,
  getRelatedBlogPosts,
} from '@/lib/data';
import {
  articleJsonLd,
  breadcrumbJsonLd,
  buildPageMetadata,
  webPageJsonLd,
} from '@/lib/seo';
import type { GuideRecord } from '@/lib/types';

export function generateStaticParams() {
  return getAllBlogPosts().map((p) => ({ slug: p.slug }));
}

function countPostWords(post: GuideRecord): number {
  const parts: string[] = [post.description, post.excerpt];
  for (const section of post.sections) {
    parts.push(...section.paragraphs, ...(section.list ?? []));
  }
  for (const item of post.keyTakeaways ?? []) parts.push(item);
  for (const faq of post.faqs ?? []) parts.push(faq.question, faq.answer);
  return parts.join(' ').split(/\s+/).filter(Boolean).length;
}

function slugifyHeading(heading: string): string {
  return heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function formatDisplayDate(iso?: string): string | null {
  if (!iso) return null;
  const d = new Date(`${iso}T12:00:00.000Z`);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) {
    return buildPageMetadata({
      title: 'Post Not Found',
      description: 'Explore the 7 Little Words blog.',
      pathname: `/blog/${slug}`,
      noIndex: true,
    });
  }

  const meta = buildPageMetadata({
    title: post.title,
    description: post.description,
    pathname: `/blog/${post.slug}`,
    ogType: 'article',
    absoluteTitle: true,
    image: post.image
      ? { url: post.image, width: 1200, height: 630, alt: post.title }
      : undefined,
  });

  return {
    ...meta,
    authors: [{ name: '7LittleWord', url: '/about' }],
    category: post.category,
    openGraph: {
      ...meta.openGraph,
      type: 'article',
      publishedTime: post.publishedAt
        ? `${post.publishedAt}T12:00:00.000Z`
        : undefined,
      modifiedTime: post.updatedAt
        ? `${post.updatedAt}T12:00:00.000Z`
        : undefined,
      authors: ['7LittleWord'],
      section: post.category,
      tags: [post.category, '7 Little Words', 'word puzzles'],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const related = getRelatedBlogPosts(post, 4);
  const rail = getAnswersRailData();
  const pathname = `/blog/${post.slug}`;
  const words = countPostWords(post);
  const publishedLabel = formatDisplayDate(post.publishedAt);
  const updatedLabel = formatDisplayDate(post.updatedAt);
  const breadcrumbItems = [
    { name: 'Answers Today', path: '/7-little-words-answers-today' },
    { name: 'Blog', path: '/blog' },
    { name: post.shortTitle, path: pathname },
  ];
  const toc = post.sections.map((section) => ({
    heading: section.heading,
    id: slugifyHeading(section.heading),
  }));

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <JsonLd
        data={articleJsonLd({
          title: post.title,
          description: post.description,
          pathname,
          image: post.image,
          datePublished: post.publishedAt
            ? `${post.publishedAt}T12:00:00.000Z`
            : undefined,
          dateModified: post.updatedAt
            ? `${post.updatedAt}T12:00:00.000Z`
            : undefined,
          wordCount: words,
          articleSection: post.category,
        })}
      />
      <JsonLd
        data={webPageJsonLd({
          name: post.title,
          description: post.description,
          pathname,
        })}
      />
      <JsonLd data={breadcrumbJsonLd(breadcrumbItems)} />

      <Breadcrumbs items={breadcrumbItems} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mt-2">
        <div className="lg:col-span-8 space-y-8 order-2 lg:order-1">
          <article
            className="bg-[#FFFDF7] border border-[#D4D1C4] rounded-2xl sheet-shadow overflow-hidden"
            itemScope
            itemType="https://schema.org/BlogPosting"
          >
            {post.image && (
              <div className="relative w-full aspect-[16/9] max-h-[380px] bg-[#E9F5EF]">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  sizes="(max-width: 896px) 100vw, 720px"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                  priority
                  itemProp="image"
                />
              </div>
            )}

            <div className="p-6 sm:p-10">
              <p className="text-[13px] text-[#515F57]">
                <span className="font-semibold text-[#176B4D]">
                  {post.category}
                </span>
                <span className="mx-2" aria-hidden="true">
                  ·
                </span>
                <span>{post.readTime}</span>
                <span className="mx-2" aria-hidden="true">
                  ·
                </span>
                <span>{words.toLocaleString()} words</span>
              </p>

              <h1
                className="mt-2 font-editorial text-[30px] sm:text-[38px] font-bold tracking-tight text-[#14201A] leading-tight"
                itemProp="headline"
              >
                {post.title}
              </h1>

              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-[#515F57]">
                <p>
                  By{' '}
                  <Link
                    href="/about"
                    className="font-semibold text-[#14201A] hover:text-[#176B4D]"
                    itemProp="author"
                  >
                    7LittleWord Editorial
                  </Link>
                </p>
                {publishedLabel && (
                  <p>
                    Published{' '}
                    <time
                      dateTime={`${post.publishedAt}T12:00:00.000Z`}
                      itemProp="datePublished"
                    >
                      {publishedLabel}
                    </time>
                  </p>
                )}
                {updatedLabel && (
                  <p>
                    Updated{' '}
                    <time
                      dateTime={`${post.updatedAt}T12:00:00.000Z`}
                      itemProp="dateModified"
                    >
                      {updatedLabel}
                    </time>
                  </p>
                )}
              </div>

              <p
                className="mt-4 text-[17px] leading-relaxed text-[#515F57] max-w-[65ch]"
                itemProp="description"
              >
                {post.description}
              </p>

              {post.keyTakeaways && post.keyTakeaways.length > 0 && (
                <section className="mt-8 rounded-2xl border border-[#DCE5DF] bg-[#F6FBF8] p-5 sm:p-6">
                  <h2 className="font-editorial text-[20px] font-bold text-[#14201A]">
                    Key takeaways
                  </h2>
                  <ul className="mt-3 space-y-2.5 text-[15px] leading-relaxed text-[#324039] list-disc pl-5">
                    {post.keyTakeaways.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </section>
              )}

              <BlogTableOfContents items={toc} variant="inline" />

              <div
                className="mt-8 space-y-8 border-t border-[#EAE7DC] pt-8"
                itemProp="articleBody"
              >
                {post.sections.map((section) => {
                  const id = slugifyHeading(section.heading);
                  return (
                    <section key={section.heading} id={id} className="max-w-[68ch] scroll-mt-28">
                      <h2 className="font-editorial text-[22px] sm:text-[24px] font-bold text-[#14201A]">
                        {section.heading}
                      </h2>
                      <div className="mt-3 space-y-3.5 text-[16px] leading-[1.75] text-[#324039]">
                        {section.paragraphs.map((p, idx) => (
                          <p key={idx}>{p}</p>
                        ))}
                      </div>
                      {section.list && (
                        <ul className="mt-4 space-y-2.5 text-[15px] leading-relaxed text-[#324039] list-disc pl-5">
                          {section.list.map((item, idx) => (
                            <li key={idx}>{item}</li>
                          ))}
                        </ul>
                      )}
                    </section>
                  );
                })}
              </div>

              {post.faqs && post.faqs.length > 0 && (
                <section className="mt-10 pt-8 border-t border-[#EAE7DC]">
                  <h2 className="font-editorial text-[22px] sm:text-[24px] font-bold text-[#14201A]">
                    Frequently asked questions
                  </h2>
                  <div className="mt-5 space-y-5">
                    {post.faqs.map((faq) => (
                      <div key={faq.question} className="max-w-[68ch]">
                        <h3 className="font-editorial text-[18px] font-bold text-[#14201A]">
                          {faq.question}
                        </h3>
                        <p className="mt-2 text-[15px] leading-relaxed text-[#324039]">
                          {faq.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              <div className="mt-10 pt-6 border-t border-[#EAE7DC] flex flex-wrap items-center gap-x-6 gap-y-3 text-[14px] font-medium">
                <Link
                  href="/clue-finder"
                  className="inline-flex items-center gap-1.5 text-[#176B4D] hover:underline"
                >
                  Try the Clue Finder
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/7-little-words-answers-today"
                  className="text-[#14201A] hover:text-[#176B4D] transition-colors"
                >
                  Answers today
                </Link>
                <Link
                  href="/word-helper"
                  className="text-[#14201A] hover:text-[#176B4D] transition-colors"
                >
                  Word Helper
                </Link>
                <Link
                  href="/blog"
                  className="text-[#14201A] hover:text-[#176B4D] transition-colors"
                >
                  More blog posts
                </Link>
              </div>
            </div>
          </article>

          {related.length > 0 && (
            <section>
              <h2 className="font-editorial text-[22px] font-bold text-[#14201A] mb-4">
                Continue reading
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {related.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/blog/${item.slug}`}
                    className="bg-[#FFFDF7] border border-[#D4D1C4] rounded-2xl sheet-shadow p-5 hover:border-[#176B4D] transition-colors"
                  >
                    <p className="text-[12px] text-[#515F57]">
                      {item.category} · {item.readTime}
                    </p>
                    <h3 className="mt-1.5 font-editorial text-[18px] font-bold text-[#14201A]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[13px] text-[#515F57] line-clamp-2">
                      {item.excerpt}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          )}

          <AnswersInterlinkStrip currentPath={pathname} />
        </div>

        <div className="lg:col-span-4 order-1 lg:order-2 lg:sticky lg:top-24 space-y-4">
          <BlogTableOfContents items={toc} variant="sidebar" />
          <BlogRelatedSidebar posts={related} />
          <AnswersStickyRail {...rail} />
        </div>
      </div>
    </div>
  );
}
