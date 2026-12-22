'use client';

import { useLanguage } from '@/context/LanguageContext';

export default function MarqueeBanner() {
  const { t } = useLanguage();
  const doubled = [...t.marquee, ...t.marquee];

  return (
    <div className="relative overflow-hidden border-y border-white/20 bg-transparent py-3.5 backdrop-blur-[2px]">
      <div className="flex animate-marquee whitespace-nowrap">
        {doubled.map((item, i) => (
          <span key={i} className="mx-8 text-sm font-semibold uppercase tracking-[0.2em] text-white drop-shadow-[0_1px_8px_rgba(0,0,0,0.45)]">
            {item}
            <span className="mx-8 text-brand-gold">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
