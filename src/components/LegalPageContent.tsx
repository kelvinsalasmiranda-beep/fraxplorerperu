'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CONTACT } from '@/data/site';
import { useLanguage } from '@/context/LanguageContext';

function CheckIcon() {
  return (
    <svg viewBox="0 0 20 20" className="h-4 w-4 shrink-0 text-brand-gold" aria-hidden>
      <path
        fill="currentColor"
        d="M16.7 5.3a1 1 0 0 1 0 1.4l-7.2 7.2a1 1 0 0 1-1.4 0L3.3 9.1a1 1 0 1 1 1.4-1.4l4.1 4.1 6.5-6.5a1 1 0 0 1 1.4 0z"
      />
    </svg>
  );
}

export default function LegalPageContent({ type }: { type: 'privacy' | 'terms' }) {
  const { t } = useLanguage();
  const page = t.pages[type];
  const [open, setOpen] = useState<number | null>(type === 'terms' ? 0 : null);
  const isTerms = type === 'terms';

  const contactAppend = (heading: string, body: string) =>
    /contacto|contact|contato|aceptaci|acceptance|aceita/i.test(heading) || /e-?mail:\s*$/i.test(body) ? (
      <>
        {' '}
        <a href={`mailto:${CONTACT.email}`} className="font-semibold text-brand-accent hover:underline">
          {CONTACT.email}
        </a>
        {' · '}
        <a
          href={`https://wa.me/${CONTACT.whatsapp1}`}
          className="font-semibold text-brand-accent hover:underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          WhatsApp +51 931 536 444
        </a>
      </>
    ) : null;

  if (!isTerms) {
    return (
      <article className="mx-auto max-w-3xl px-4 pb-20 pt-32 prose prose-gray md:pt-36">
        <h1 className="mb-8 font-heading text-4xl font-bold text-brand-dark">{page.title}</h1>
        <p className="mb-4 text-gray-600">{page.intro}</p>
        {page.sections.map((section) => (
          <div key={section.heading}>
            <h2 className="mb-4 mt-8 text-xl font-bold text-brand-dark">{section.heading}</h2>
            {section.body.split('\n\n').map((para, i, arr) => (
              <p key={para.slice(0, 40)} className="mb-4 text-gray-600">
                {para}
                {i === arr.length - 1 ? contactAppend(section.heading, para) : null}
              </p>
            ))}
            {section.bullets && (
              <ul className="mb-4 list-disc pl-5 text-gray-600">
                {section.bullets.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </article>
    );
  }

  return (
    <article>
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-dark via-brand-teal to-brand-accent px-4 pb-16 pt-32 text-center md:pb-20 md:pt-40">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage:
              'repeating-linear-gradient(-45deg, rgba(255,255,255,0.35) 0, rgba(255,255,255,0.35) 1px, transparent 1px, transparent 14px)',
          }}
        />
        <div className="relative mx-auto max-w-4xl">
          {page.badge && (
            <p className="mx-auto mb-5 inline-flex rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-white/90 md:text-xs">
              {page.badge}
            </p>
          )}
          <h1 className="font-heading text-4xl font-black uppercase tracking-wide text-white md:text-6xl">
            {page.title}
          </h1>
          {page.subtitle && (
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-white/85 md:text-base">
              {page.subtitle}
            </p>
          )}
          {page.highlights && page.highlights.length > 0 && (
            <ul className="mx-auto mt-8 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-2">
              {page.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-3 text-sm font-semibold text-white backdrop-blur-sm"
                >
                  <CheckIcon />
                  {item}
                </li>
              ))}
            </ul>
          )}
          {page.updated && <p className="mt-6 text-xs text-white/70">{page.updated}</p>}
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-4 py-14 md:py-16">
        <p className="mb-10 text-center text-[15px] leading-relaxed text-gray-600 md:text-base">
          {page.intro}
        </p>

        <div className="overflow-hidden rounded-2xl border border-black/8 bg-white shadow-[0_12px_40px_rgba(0,45,51,0.08)]">
          {page.sections.map((section, index) => {
            const isOpen = open === index;
            const panelId = `terms-panel-${index}`;
            return (
              <div key={section.heading} className={index > 0 ? 'border-t border-gray-100' : ''}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-gray-50 md:px-6"
                >
                  <span className="text-sm font-bold uppercase tracking-wide text-brand-dark md:text-[15px]">
                    {index + 1}. {section.heading}
                  </span>
                  <svg
                    viewBox="0 0 12 8"
                    className={`h-3 w-3 shrink-0 text-brand-teal transition ${isOpen ? 'rotate-180' : ''}`}
                    aria-hidden
                  >
                    <path d="M1 1.5 6 6.5 11 1.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden"
                    >
                      <div className="space-y-3 px-5 pb-5 pt-1 text-sm leading-relaxed text-gray-600 md:px-6 md:text-[15px]">
                        {section.body.split('\n\n').map((para, i, arr) => (
                          <p key={para.slice(0, 48)}>
                            {para}
                            {i === arr.length - 1 ? contactAppend(section.heading, para) : null}
                          </p>
                        ))}
                        {section.bullets && (
                          <ul className="list-disc space-y-1.5 pl-5">
                            {section.bullets.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        )}
                        {section.note && (
                          <p className="rounded-xl bg-brand-teal/5 px-4 py-3 text-brand-dark">{section.note}</p>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </article>
  );
}
