import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-20 text-center">
      <p className="font-mono text-[13px] font-medium text-[#176B4D]">404</p>
      <h1 className="mt-2 font-editorial text-[36px] sm:text-[44px] font-bold tracking-tight text-[#17231D]">
        Page not found
      </h1>
      <p className="mt-3 text-[16px] text-[#56635B]">
        That clue, archive date, or guide could not be located. Try searching the clue
        database or returning to the homepage.
      </p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="h-11 px-6 rounded-xl bg-[#176B4D] text-white text-[14px] font-medium inline-flex items-center justify-center hover:bg-[#11523A] transition-colors"
        >
          Back to homepage
        </Link>
        <Link
          href="/clue-finder"
          className="h-11 px-6 rounded-xl border border-[#DCE5DF] bg-white text-[#17231D] text-[14px] font-medium inline-flex items-center gap-1.5 hover:bg-[#F7F9F7] transition-colors"
        >
          Open Clue Finder
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
