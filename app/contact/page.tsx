import Breadcrumbs from '@/components/Breadcrumbs';
import ContactForm from '@/components/ContactForm';
import PageMasthead from '@/components/PageMasthead';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Contact 7LittleWord',
  description:
    'Share clue corrections, editorial feedback, or suggestions with the independent 7LittleWord.com team.',
  pathname: '/contact',
});

export default function ContactPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <Breadcrumbs items={[{ name: 'Contact', path: '/contact' }]} />
      <PageMasthead
        kicker={
          <span className="text-[#F4C44E] font-semibold">
            Corrections &amp; Editorial Notes
          </span>
        }
        title="Contact Us"
        description="Spotted a spelling issue, an unclear word origin, or a clue worth adding to our reference database? Send a note below."
      />
      <ContactForm />
    </div>
  );
}
