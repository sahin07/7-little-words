import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import PageMasthead from '@/components/PageMasthead';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'About 7LittleWord — Independent Puzzle Resource',
  description:
    'Learn about 7LittleWord.com, our editorial approach to word clues, and our commitment to transparent puzzle verification.',
  pathname: '/about',
});

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <Breadcrumbs items={[{ name: 'About Us', path: '/about' }]} />
      <PageMasthead
        kicker={
          <span className="text-[#F4C44E] font-semibold">
            Independent Reference Site
          </span>
        }
        title="About 7LittleWord"
        description="An independent reference site dedicated to thoughtful word-puzzle help, clear explanations, and practical solving tools."
      />
      <article className="bg-white border border-[#DCE5DF] rounded-2xl p-6 sm:p-10 space-y-6">

        <div className="space-y-4 text-[16px] leading-[1.75] text-[#324039]">
          <p>
            7LittleWord.com was built for readers who enjoy understanding why an answer
            fits—not just grabbing a word and closing the tab. Every clue entry pairs
            exact letter counts and tile groups with a plain-English meaning, synonyms,
            and word-origin notes.
          </p>
          <p>
            We keep a strict editorial boundary around daily puzzle data. We do not
            publish guessed or automatically fabricated daily solutions. Edition slots
            remain clearly labeled until solutions have been manually checked.
          </p>
          <p>
            The site is operated by the 7LittleWord editorial team as an independent
            informational publication. For corrections, partnership questions, or
            privacy requests, use our{' '}
            <Link href="/contact" className="text-[#176B4D] font-medium hover:underline">
              Contact
            </Link>{' '}
            page.
          </p>
          <p>
            7LittleWord.com is not affiliated with, sponsored by, or endorsed by the
            official publisher of 7 Little Words. Full details are on our{' '}
            <Link
              href="/disclaimer"
              className="text-[#176B4D] font-medium hover:underline"
            >
              Disclaimer
            </Link>
            . Advertising and cookie practices are described in our{' '}
            <Link
              href="/privacy-policy"
              className="text-[#176B4D] font-medium hover:underline"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </div>

        <div className="pt-6 border-t border-[#EEF3F0] flex flex-wrap gap-5 text-[14px] font-medium">
          <Link href="/clue-finder" className="text-[#176B4D] hover:underline">
            Explore the Clue Finder
          </Link>
          <Link href="/blog" className="text-[#17231D] hover:text-[#176B4D]">
            Read the Blog
          </Link>
          <Link href="/contact" className="text-[#17231D] hover:text-[#176B4D]">
            Contact
          </Link>
          <Link href="/privacy-policy" className="text-[#56635B] hover:text-[#176B4D]">
            Privacy Policy
          </Link>
        </div>
      </article>
    </div>
  );
}
