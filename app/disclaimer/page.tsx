import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Disclaimer — 7LittleWord',
  description:
    'Independent-resource disclaimer clarifying that 7LittleWord.com is not affiliated with the official 7 Little Words publisher.',
  pathname: '/disclaimer',
  absoluteTitle: true,
});

const LAST_UPDATED = 'March 16, 2026';

export default function DisclaimerPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <Breadcrumbs items={[{ name: 'Disclaimer', path: '/disclaimer' }]} />
      <article className="bg-[#FFFDF7] border border-[#D4D1C4] rounded-2xl sheet-shadow p-6 sm:p-10 space-y-8">
        <header>
          <p className="text-[13px] text-[#515F57]">Last updated: {LAST_UPDATED}</p>
          <h1 className="mt-2 font-editorial text-[32px] sm:text-[38px] font-bold tracking-tight text-[#14201A]">
            Independent Site Disclaimer
          </h1>
        </header>

        <section className="space-y-3 text-[15px] leading-[1.75] text-[#324039]">
          <p>
            7LittleWord.com is an independent informational and vocabulary-help website.
            We are <strong>not</strong> the official 7 Little Words website and are not
            affiliated with, sponsored by, endorsed by, or officially connected to Blue
            Ox Family Games, Inc. or any other official publisher of 7 Little Words.
          </p>
          <p>
            All visual designs, letter-tile illustrations, explanations, blog posts, and
            interactive tools on this site are original creations produced for study and
            puzzle companionship. We do not reproduce proprietary game screenshots or
            protected official artwork.
          </p>
          <p>
            Answer sheets and clue notes are editorial reference material. Verified daily
            editions are labeled clearly; editorial or practice sets are distinguished
            from live official solutions. Always treat puzzle help as optional
            assistance—not a substitute for playing the official game.
          </p>
          <p>
            Trademarks and game titles mentioned for identification belong to their
            respective owners. Use of those names does not imply partnership or approval.
          </p>
          <p>
            Related pages:{' '}
            <Link href="/about" className="text-[#176B4D] font-medium hover:underline">
              About
            </Link>
            {' · '}
            <Link href="/terms" className="text-[#176B4D] font-medium hover:underline">
              Terms of Use
            </Link>
            {' · '}
            <Link
              href="/privacy-policy"
              className="text-[#176B4D] font-medium hover:underline"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </section>
      </article>
    </div>
  );
}
