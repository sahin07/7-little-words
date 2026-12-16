'use client';

import { useEffect, useState } from 'react';

export type BlogTocItem = {
  id: string;
  heading: string;
};

/** Scroll-spy TOC — highlights the section currently in view. */
export default function BlogTableOfContents({
  items,
  variant = 'sidebar',
}: {
  items: BlogTocItem[];
  variant?: 'sidebar' | 'inline';
}) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? '');

  useEffect(() => {
    if (items.length === 0) return;

    const OFFSET = 140;

    const updateActive = () => {
      const elements = items
        .map((item) => document.getElementById(item.id))
        .filter((el): el is HTMLElement => Boolean(el));

      if (elements.length === 0) return;

      let current = elements[0].id;
      for (const el of elements) {
        if (el.getBoundingClientRect().top - OFFSET <= 0) {
          current = el.id;
        }
      }
      setActiveId(current);
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive);
    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, [items]);

  if (items.length === 0) return null;

  const isSidebar = variant === 'sidebar';

  return (
    <nav
      aria-label="Table of contents"
      className={
        isSidebar
          ? 'hidden lg:block bg-[#FFFDF7] border border-[#D4D1C4] rounded-2xl sheet-shadow p-4 sm:p-5'
          : 'mt-8 rounded-2xl border border-[#EAE7DC] bg-[#FAF8F2] p-5 sm:p-6 lg:hidden'
      }
    >
      {isSidebar ? (
        <h2 className="font-editorial text-[17px] font-bold text-[#14201A] mb-3">
          In this article
        </h2>
      ) : (
        <p className="text-[12px] font-semibold tracking-[0.08em] uppercase text-[#176B4D]">
          In this article
        </p>
      )}
      <ol className={isSidebar ? 'space-y-1' : 'mt-3 space-y-1'}>
        {items.map((item, index) => {
          const active = item.id === activeId;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={active ? 'true' : undefined}
                onClick={() => setActiveId(item.id)}
                className={`block rounded-lg px-2.5 py-2 leading-snug transition-colors border-l-[3px] ${
                  isSidebar ? 'text-[13px]' : 'text-[14px]'
                } ${
                  active
                    ? 'bg-[#E6F4EC] text-[#176B4D] font-semibold border-[#176B4D]'
                    : 'text-[#14201A] hover:bg-[#F6F5F0] hover:text-[#176B4D] border-transparent'
                }`}
              >
                <span
                  className={`font-mono text-[11px] mr-1.5 ${
                    active ? 'text-[#176B4D]' : 'text-[#8A9890]'
                  }`}
                >
                  {index + 1}.
                </span>
                {item.heading}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
