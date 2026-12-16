import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Privacy Policy — 7LittleWord',
  description:
    'How 7LittleWord.com collects and uses data, including cookies, analytics, and Google advertising disclosures required for AdSense.',
  pathname: '/privacy-policy',
  absoluteTitle: true,
});

const LAST_UPDATED = 'March 16, 2026';

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <Breadcrumbs items={[{ name: 'Privacy Policy', path: '/privacy-policy' }]} />
      <article className="bg-[#FFFDF7] border border-[#D4D1C4] rounded-2xl sheet-shadow p-6 sm:p-10 space-y-8">
        <header>
          <p className="text-[13px] text-[#515F57]">Last updated: {LAST_UPDATED}</p>
          <h1 className="mt-2 font-editorial text-[32px] sm:text-[38px] font-bold tracking-tight text-[#14201A]">
            Privacy Policy
          </h1>
          <p className="mt-3 text-[16px] leading-relaxed text-[#515F57]">
            This policy explains how 7LittleWord.com (“we”, “us”, or “our”) handles
            information when you visit our independent word-puzzle reference site.
          </p>
        </header>

        <Section title="Who we are">
          <p>
            Our website address is{' '}
            <a
              href="https://7littleword.com/"
              className="text-[#176B4D] font-medium hover:underline"
            >
              https://7littleword.com/
            </a>
            . We operate an informational answers hub, clue finder, practice puzzles,
            and editorial blog. We are not affiliated with the official 7 Little Words
            publisher. See our{' '}
            <Link href="/disclaimer" className="text-[#176B4D] font-medium hover:underline">
              Disclaimer
            </Link>
            .
          </p>
        </Section>

        <Section title="Information we collect">
          <p>
            You do not need an account to browse answers, search clues, or use most
            tools. Depending on how you use the site, we may process:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Usage data:</strong> pages viewed, referring URLs, approximate
              location derived from IP, device/browser type, and timestamps.
            </li>
            <li>
              <strong>Contact messages:</strong> name, email, and message content you
              voluntarily submit through our{' '}
              <Link href="/contact" className="text-[#176B4D] font-medium hover:underline">
                Contact
              </Link>{' '}
              form so we can reply.
            </li>
            <li>
              <strong>Local browser storage:</strong> puzzle progress or preferences
              stored on your device for practice modes (not sent to us as a user
              profile).
            </li>
            <li>
              <strong>Cookies and similar technologies:</strong> small files or
              identifiers used for site function, analytics, and advertising as
              described below.
            </li>
          </ul>
        </Section>

        <Section title="Cookies">
          <p>
            Cookies are small text files stored on your device. We and our partners may
            use first-party and third-party cookies, pixels, web beacons, and similar
            technologies to operate the site, measure traffic, and serve ads.
          </p>
          <p>
            You can control cookies through your browser settings. Blocking cookies may
            limit some features. Rejecting personalized advertising cookies generally
            does not remove ads; it may result in less relevant ads.
          </p>
        </Section>

        <Section title="Advertising and Google AdSense">
          <p>
            This site may display advertisements served by Google AdSense and related
            Google advertising products, and may work with other certified ad partners
            in the future. When ads are enabled:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              Third-party vendors, including Google, use cookies to serve ads based on
              a user&apos;s prior visits to your website or other websites.
            </li>
            <li>
              Google&apos;s use of advertising cookies enables it and its partners to
              serve ads to your users based on their visit to your sites and/or other
              sites on the Internet.
            </li>
            <li>
              Users may opt out of personalized advertising by visiting{' '}
              <a
                href="https://www.google.com/settings/ads"
                className="text-[#176B4D] font-medium hover:underline"
                rel="noopener noreferrer"
                target="_blank"
              >
                Google Ads Settings
              </a>
              . Alternatively, you can opt out of some third-party vendors&apos; use of
              cookies for personalized advertising by visiting{' '}
              <a
                href="https://www.aboutads.info/choices/"
                className="text-[#176B4D] font-medium hover:underline"
                rel="noopener noreferrer"
                target="_blank"
              >
                www.aboutads.info
              </a>
              .
            </li>
          </ul>
          <p>
            Third parties may place and read cookies on your browser, or use web
            beacons or IP addresses to collect information as a result of ad serving on
            this website. Learn more about{' '}
            <a
              href="https://policies.google.com/technologies/partner-sites"
              className="text-[#176B4D] font-medium hover:underline"
              rel="noopener noreferrer"
              target="_blank"
            >
              how Google uses data when you use our partners&apos; sites or apps
            </a>
            .
          </p>
          <p>
            If additional ad networks serve ads on this site, we will identify them here
            or via linked partner policies and provide available opt-out links.
          </p>
        </Section>

        <Section title="Analytics">
          <p>
            We may use Google Analytics or similar tools to understand aggregate traffic
            (for example, which pages are popular). These tools may set cookies and
            collect usage data subject to their own policies. Google&apos;s privacy
            policy is available at{' '}
            <a
              href="https://policies.google.com/privacy"
              className="text-[#176B4D] font-medium hover:underline"
              rel="noopener noreferrer"
              target="_blank"
            >
              policies.google.com/privacy
            </a>
            .
          </p>
        </Section>

        <Section title="How we use information">
          <ul className="list-disc pl-5 space-y-2">
            <li>Operate, maintain, and improve the website and tools</li>
            <li>Respond to contact messages and correction reports</li>
            <li>Measure performance and diagnose technical issues</li>
            <li>Display advertising (when enabled) and measure ad performance</li>
            <li>Comply with legal obligations and protect the site from abuse</li>
          </ul>
        </Section>

        <Section title="Sharing of information">
          <p>
            We do not sell your personal information. We may share data with service
            providers that help us run the site (hosting, analytics, advertising,
            email/contact delivery) under agreements that limit use to providing those
            services. We may also disclose information if required by law or to protect
            rights, safety, and security.
          </p>
        </Section>

        <Section title="Data retention">
          <p>
            Contact messages are retained as long as needed to respond and keep a
            reasonable support record. Analytics and advertising logs are retained
            according to each provider&apos;s settings. Browser-local puzzle progress
            remains on your device until you clear site data.
          </p>
        </Section>

        <Section title="Your choices and rights">
          <p>
            Depending on your location, you may have rights to access, correct, delete,
            or restrict certain personal data, or to object to certain processing. To
            make a request related to information you sent us, use the{' '}
            <Link href="/contact" className="text-[#176B4D] font-medium hover:underline">
              Contact
            </Link>{' '}
            page. For advertising opt-outs, use the links in the Advertising section
            above.
          </p>
        </Section>

        <Section title="Children">
          <p>
            This site is a general audience informational resource. We do not knowingly
            collect personal information from children under 13. If you believe a child
            provided personal information to us, contact us and we will take appropriate
            steps to delete it.
          </p>
        </Section>

        <Section title="International visitors">
          <p>
            Our hosting and service providers may process data in countries other than
            your own. By using the site, you understand that information may be
            transferred to and processed in those locations subject to applicable law.
          </p>
        </Section>

        <Section title="Changes to this policy">
          <p>
            We may update this Privacy Policy from time to time. The “Last updated” date
            at the top will change when we do. Continued use of the site after an update
            means you acknowledge the revised policy.
          </p>
        </Section>

        <Section title="Contact">
          <p>
            Questions about privacy:{' '}
            <Link href="/contact" className="text-[#176B4D] font-medium hover:underline">
              Contact Us
            </Link>
            . Related pages:{' '}
            <Link href="/terms" className="text-[#176B4D] font-medium hover:underline">
              Terms of Use
            </Link>
            {' · '}
            <Link href="/disclaimer" className="text-[#176B4D] font-medium hover:underline">
              Disclaimer
            </Link>
            {' · '}
            <Link href="/about" className="text-[#176B4D] font-medium hover:underline">
              About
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
