'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import Reveal from '@/components/ui/Reveal';
import SectionBadge from '@/components/ui/SectionBadge';
import { useLanguage } from '@/context/LanguageContext';

export default function LegalSection() {
  const { t } = useLanguage();
  const legal = t.legal;

  return (
    <section className="relative overflow-hidden py-16 md:py-24">
      <div className="absolute inset-0 bg-gradient-to-br from-brand-teal/5 to-brand-accent/5" />
      <div className="relative mx-auto max-w-4xl px-4 text-center">
        <Reveal>
          <SectionBadge>{legal.badge}</SectionBadge>
          <h2 className="section-title mt-4">{legal.title}</h2>
          <p className="mx-auto mb-6 max-w-2xl text-sm leading-relaxed text-gray-500 sm:mb-8 sm:text-base md:text-lg">
            {legal.body}
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <div className="mx-auto grid max-w-xl grid-cols-2 gap-2 sm:gap-3 md:max-w-2xl md:gap-4">
            <motion.div
              whileHover={{ scale: 1.03 }}
              className="glass flex h-[72px] items-center justify-center rounded-2xl px-3 py-2 shadow-md sm:h-[88px] md:h-[100px] md:rounded-3xl"
            >
              <Image
                src="/images/mincetur-comercio-exterior.png"
                alt={legal.minceturAlt}
                width={180}
                height={46}
                className="h-9 w-auto max-w-full object-contain sm:h-11 md:h-12"
              />
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.03 }}
              className="glass flex h-[72px] items-center justify-center rounded-2xl px-3 py-2 shadow-md sm:h-[88px] md:h-[100px] md:rounded-3xl"
            >
              <Image
                src="/images/municipalidad-cusco-escudo.png"
                alt={legal.municipalityAlt}
                width={56}
                height={56}
                className="h-10 w-auto object-contain sm:h-12 md:h-14"
              />
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.03 }}
              className="glass flex h-[72px] items-center justify-center rounded-2xl px-3 py-2 shadow-md sm:h-[88px] md:h-[100px] md:rounded-3xl"
            >
              <Image
                src="/images/WTTC_sello_seguro-1024x569.jpg"
                alt={legal.safeTravelsAlt}
                width={140}
                height={78}
                className="h-9 w-auto max-w-full rounded object-contain sm:h-11 md:h-12"
              />
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.03 }}
              className="glass flex h-[72px] items-center justify-center rounded-2xl px-3 py-2 shadow-md sm:h-[88px] md:h-[100px] md:rounded-3xl"
            >
              <Image
                src="/images/protegeme-turismo-responsable.webp"
                alt={legal.responsibleAlt}
                width={48}
                height={68}
                className="h-10 w-auto object-contain sm:h-12 md:h-14"
              />
            </motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
