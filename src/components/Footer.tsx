'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { CONTACT } from '@/data/site';
import { useLanguage } from '@/context/LanguageContext';
import Reveal from '@/components/ui/Reveal';
import { openCookieSettings } from '@/lib/cookie-consent';

const SOCIALS = [
  {
    label: 'Facebook',
    href: CONTACT.facebook,
    className: 'bg-[#1877F2]/90 hover:bg-[#1877F2]',
    icon: (
      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path d="M22 12.07C22 6.5 17.52 2 12 2S2 6.5 2 12.07c0 5.02 3.66 9.18 8.44 9.93v-7.03H7.9v-2.9h2.54V9.85c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.87h2.78l-.44 2.9h-2.34V22c4.78-.75 8.44-4.91 8.44-9.93z" />
      </svg>
    ),
  },
  {
    label: 'WhatsApp',
    href: `https://wa.me/${CONTACT.whatsapp1}`,
    className: 'bg-[#25D366]/90 hover:bg-[#25D366]',
    icon: (
      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    href: CONTACT.instagram,
    className: 'bg-gradient-to-br from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] hover:brightness-110',
    icon: (
      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5M12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10m0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
      </svg>
    ),
  },
  {
    label: 'TikTok',
    href: CONTACT.tiktok,
    className: 'bg-black hover:bg-[#111]',
    icon: (
      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.81-2.5 2.89 2.89 0 0 1 2.88-2.88c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.16 15.7a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.73a8.18 8.18 0 0 0 4.76 1.52V6.8a4.84 4.84 0 0 1-1.01-.11z" />
      </svg>
    ),
  },
  {
    label: 'YouTube',
    href: CONTACT.youtube,
    className: 'bg-[#FF0000]/90 hover:bg-[#FF0000]',
    icon: (
      <svg className="h-[18px] w-[18px]" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path d="M23.5 6.2a3.02 3.02 0 0 0-2.13-2.14C19.54 3.7 12 3.7 12 3.7s-7.54 0-9.37.36A3.02 3.02 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3.02 3.02 0 0 0 2.13 2.14c1.83.36 9.37.36 9.37.36s7.54 0 9.37-.36a3.02 3.02 0 0 0 2.13-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.8zM9.75 15.57V8.43L15.84 12l-6.09 3.57z" />
      </svg>
    ),
  },
];

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="relative bg-brand-dark text-white overflow-hidden">
      <div className="absolute inset-0 gradient-mesh opacity-20" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-gold/30 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <Reveal>
            <Image
              src="/images/cropped-FRAXPLORER-scaled-1-113x68.png"
              alt="Fraxplorer Peru"
              width={113}
              height={68}
              className="mb-5 brightness-0 invert"
            />
            <p className="text-sm text-white/60 leading-relaxed">
              {CONTACT.company} — {t.footer.tagline}
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <h3 className="mb-5 font-heading text-sm font-bold uppercase tracking-[0.2em] text-brand-gold">
              {t.footer.navigation}
            </h3>
            <ul className="space-y-2.5">
              {t.footer.links.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-white/60 hover:text-brand-gold transition-colors inline-flex items-center gap-1 group">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity text-brand-gold">→</span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.2}>
            <h3 className="mb-5 font-heading text-sm font-bold uppercase tracking-[0.2em] text-brand-gold">
              {t.footer.contacts}
            </h3>
            <ul className="space-y-2.5 text-sm text-white/60">
              <li><a href={`tel:+${CONTACT.whatsapp1}`} className="hover:text-brand-gold transition">✆ +51 931 536 444</a></li>
              <li><a href={`tel:+${CONTACT.whatsapp2}`} className="hover:text-brand-gold transition">✆ +51 900 567 224</a></li>
              <li>⚲ {CONTACT.address}</li>
              <li><a href={`mailto:${CONTACT.email}`} className="hover:text-brand-gold transition">✉ {CONTACT.email}</a></li>
              <li>√ RUC: {CONTACT.ruc}</li>
            </ul>
          </Reveal>

          <Reveal delay={0.3}>
            <h3 className="mb-5 font-heading text-sm font-bold uppercase tracking-[0.2em] text-brand-gold">
              {t.footer.schedule}
            </h3>
            <p className="text-sm text-white/60 mb-6">{t.footer.officeHours}</p>
            <p className="text-xs text-brand-gold mb-3 uppercase tracking-wider">{t.footer.paymentMethods}</p>
            <Image src="/images/pagos-1-1536x473-4-1024x315.png" alt="Pagos" width={220} height={68} className="rounded-xl opacity-80" />
          </Reveal>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-8">
          <p className="text-xs text-white/40">
            © Fraxplorer Peru {new Date().getFullYear()} · {t.footer.rights} ·{' '}
            <button
              type="button"
              onClick={openCookieSettings}
              className="underline underline-offset-4 hover:text-brand-gold transition-colors"
            >
              {t.cookies.settingsLabel}
            </button>
          </p>
          <div className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-2.5 py-2 backdrop-blur-md">
            {SOCIALS.map((item, i) => (
              <motion.a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.label}
                initial={{ y: 0 }}
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.18, ease: 'easeInOut' }}
                whileHover={{ scale: 1.18, y: -6, rotate: -8 }}
                whileTap={{ scale: 0.92 }}
                className={`flex h-10 w-10 items-center justify-center rounded-full text-white shadow-md transition-colors ${item.className}`}
              >
                {item.icon}
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
