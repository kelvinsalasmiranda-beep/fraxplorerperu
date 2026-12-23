'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { LOCALES, type Locale } from '@/i18n';

const LANGUAGES: { code: Locale; name: string }[] = [
  { code: 'es', name: 'Español' },
  { code: 'pt', name: 'Português' },
  { code: 'en', name: 'English' },
];

function Flag({ locale, size = 22 }: { locale: Locale; size?: number }) {
  const uid = useId().replace(/:/g, '');
  if (locale === 'es') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden className="shrink-0 rounded-full shadow-sm ring-1 ring-black/10">
        <circle cx="12" cy="12" r="12" fill="#D91023" />
        <path d="M8 0h8v24H8z" fill="#fff" />
      </svg>
    );
  }
  if (locale === 'pt') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden className="shrink-0 rounded-full shadow-sm ring-1 ring-black/10">
        <circle cx="12" cy="12" r="12" fill="#009B3A" />
        <path d="M12 4.2 20 12l-8 7.8L4 12z" fill="#FEDD00" />
        <circle cx="12" cy="12" r="3.4" fill="#002776" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden className="shrink-0 rounded-full shadow-sm ring-1 ring-black/10">
      <clipPath id={`us-${uid}`}>
        <circle cx="12" cy="12" r="12" />
      </clipPath>
      <g clipPath={`url(#us-${uid})`}>
        <rect width="24" height="24" fill="#B22234" />
        <path d="M0 4h24v2H0zm0 4h24v2H0zm0 4h24v2H0zm0 4h24v2H0z" fill="#fff" />
        <rect width="12" height="12" fill="#3C3B6E" />
      </g>
    </svg>
  );
}

export default function LanguageSwitcher({
  compact,
  dropUp,
}: {
  compact?: boolean;
  dropUp?: boolean;
}) {
  const { locale, setLocale } = useLanguage();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const current = LANGUAGES.find((item) => item.code === locale) ?? LANGUAGES[0];

  useEffect(() => {
    function onDoc(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false);
    }
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDoc);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <div ref={rootRef} className={`relative ${compact ? 'scale-95' : ''}`}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${current.name}`}
        className={`inline-flex items-center gap-2 rounded-full border px-2 py-1 text-[11px] font-bold uppercase tracking-wider transition ${
          compact
            ? 'border-white/20 bg-white/10 text-white hover:bg-white/20'
            : 'border-brand-accent/15 bg-white text-brand-dark hover:border-brand-accent/40'
        }`}
      >
        <Flag locale={current.code} size={compact ? 18 : 22} />
        <span>{current.code}</span>
        <svg viewBox="0 0 12 8" className={`h-2 w-2 ${open ? 'rotate-180' : ''} ${compact ? 'fill-white' : 'fill-brand-dark/50'}`} aria-hidden>
          <path d="M1 1.5 6 6.5 11 1.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.16 }}
            className={`absolute right-0 z-[90] min-w-[176px] overflow-hidden rounded-2xl border border-black/5 bg-white py-1.5 shadow-[0_16px_40px_rgba(0,40,50,0.22)] ${
              dropUp ? 'bottom-full mb-2' : 'mt-2'
            }`}
          >
            {LOCALES.map((code) => {
              const item = LANGUAGES.find((lang) => lang.code === code)!;
              const active = locale === code;
              return (
                <li key={code} role="option" aria-selected={active}>
                  <button
                    type="button"
                    onClick={() => {
                      setLocale(code);
                      setOpen(false);
                    }}
                    className={`flex w-full items-center gap-2.5 px-3 py-2 text-left text-sm font-medium transition ${
                      active ? 'bg-brand-teal/8 text-brand-teal' : 'text-brand-dark hover:bg-gray-50'
                    }`}
                  >
                    <Flag locale={code} size={22} />
                    {item.name}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
