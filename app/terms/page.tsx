import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Terms of Use — 7LittleWord',
  description:
    'Terms governing use of 7LittleWord.com, including acceptable use, content ownership, and liability limits.',
  pathname: '/terms',
  absoluteTitle: true,
});

const LAST_UPDATED = 'March 16, 2026';

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <Breadcrumbs items={[{ name: 'Terms of Use', path: '/terms' }]} />
      <article className="bg-[#FFFDF7] border border-[#D4D1C4] rounded-2xl sheet-shadow p-6 sm:p-10 space-y-8">
        <header>
          <p className="text-[13px] text-[#515F57]">Last updated: {LAST_UPDATED}</p>
          <h1 className="mt-2 font-editorial text-[32px] sm:text-[38px] font-bold tracking-tight text-[#14201A]">
            Terms of Use
          </h1>
          <p className="mt-3 text-[16px] leading-relaxed text-[#515F57]">
            By accessing 7LittleWord.com you agree to these Terms of Use and our{' '}
            <Link href="/privacy-policy" className="text-[#176B4D] font-medium hover:underline">
              Privacy Policy
            </Link>
            .
          </p>
        </header>

        <Section title="Informational use">
          <p>
            Content on 7LittleWord.com is provided for personal, educational, and
            informational reference. Puzzle answers, explanations, and practice tools
            are offered on an as-is basis. We review definitions, spellings, and letter
            counts carefully, but we do not guarantee uninterrupted access or complete
            accuracy for every clue or date.
          </p>
        </Section>

        <Section title="Independent site">
          <p>
            7LittleWord.com is an independent publication. We are not affiliated with,
            sponsored by, or endorsed by the official 7 Little Words publisher. Read the
            full{' '}
            <Link href="/disclaimer" className="text-[#176B4D] font-medium hover:underline">
              Disclaimer
            </Link>
            .
          </p>
        </Section>

        <Section title="Acceptable use">
          <ul className="list-disc pl-5 space-y-2">
            <li>You may read, bookmark, and link to individual pages for personal use.</li>
            <li>
              You may not scrape, mirror, or bulk-republish our original explanations,
              editorial articles, or compiled answer sheets without permission.
            </li>
            <li>
              You may not attempt to disrupt the site, abuse forms, or use automated
              systems in a way that harms service availability.
            </li>
            <li>
              Do not submit unlawful, abusive, or misleading content through Contact or
              other interactive features.
            </li>
          </ul>
        </Section>

        <Section title="Intellectual property">
          <p>
            Original text, layout, illustrations, and tools on this site are owned by
            7LittleWord or used under license. Trademarks, game names, and brand
            identifiers referenced in an informational context belong to their
            respective owners.
          </p>
        </Section>

        <Section title="Advertising">
          <p>
            The site may display third-party advertising, including Google AdSense. Ad
            partners may use cookies and similar technologies as described in our
            Privacy Policy. Ads do not constitute an endorsement of any advertiser.
          </p>
        </Section>

        <Section title="Limitation of liability">
          <p>
            To the maximum extent permitted by law, 7LittleWord and its operators are
            not liable for any indirect, incidental, special, consequential, or punitive
            damages, or any loss of data, profits, or goodwill arising from your use of
            (or inability to use) the site. Puzzle help is entertainment and study
            support—not professional advice.
          </p>
        </Section>

        <Section title="Changes">
          <p>
            We may update these Terms from time to time. The “Last updated” date will
            change when we do. Continued use after changes means you accept the revised
            Terms.
          </p>
        </Section>

        <Section title="Contact">
          <p>
            Questions about these Terms:{' '}
            <Link href="/contact" className="text-[#176B4D] font-medium hover:underline">
              Contact Us
            </Link>
            .
          </p>
        </Section>
      </article>
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-3 text-[15px] leading-[1.75] text-[#324039]">
      <h2 className="font-editorial text-[22px] font-bold text-[#14201A]">{title}</h2>
      {children}
    </section>
  );
}
