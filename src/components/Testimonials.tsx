'use client';

import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import { TESTIMONIALS } from '@/data/testimonials';
import Reveal from '@/components/ui/Reveal';
import SectionBadge from '@/components/ui/SectionBadge';
import { useLanguage } from '@/context/LanguageContext';
import 'swiper/css';
import 'swiper/css/navigation';

export default function Testimonials() {
  const { t, locale } = useLanguage();
  const ui = t.testimonialsUi;
  const lang = locale === 'en' ? 'en' : 'es';

  return (
    <section className="relative overflow-hidden py-14 md:py-20">
      <div className="absolute inset-0 gradient-mesh opacity-30" />
      <div className="relative mx-auto max-w-6xl px-4">
        <Reveal className="mb-8 text-center">
          <SectionBadge>{ui.badge}</SectionBadge>
          <h2 className="mt-3 px-2 font-display text-3xl font-bold leading-[1.15] tracking-normal text-brand-dark sm:text-4xl md:text-5xl">
            {t.sections.testimonials}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-gray-600 md:text-base">
            {ui.subtitle}
          </p>
        </Reveal>

        <Swiper
          modules={[Navigation, Autoplay]}
          spaceBetween={14}
          slidesPerView={1}
          navigation
          autoplay={{ delay: 7000, disableOnInteraction: true }}
          breakpoints={{ 640: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
          className="testimonials-swiper !px-10 !pb-2 sm:!px-12"
        >
          {TESTIMONIALS.map((item) => (
            <SwiperSlide key={item.name} className="h-auto">
              <motion.article
                whileHover={{ y: -3 }}
                className="flex h-full flex-col rounded-2xl bg-white p-4 shadow-[0_10px_28px_-16px_rgba(0,45,51,0.22)] ring-1 ring-black/5 sm:p-5"
              >
                <p className="font-display text-2xl leading-none text-brand-gold" aria-hidden>
                  “
                </p>
                <p className="mt-1 font-display text-sm leading-snug text-brand-dark md:text-[15px]">
                  {item.quote[lang]}
                </p>
                <div className="mt-auto pt-4">
                  <p className="text-sm tracking-wide text-brand-gold" aria-label="5 de 5">
                    ★★★★★
                  </p>
                  <p className="mt-1 text-sm font-bold text-brand-dark">{item.name}</p>
                  <p className="text-xs text-gray-500">{item.from[lang]}</p>
                  <p className="mt-0.5 text-xs font-medium text-brand-teal">
                    {item.tour[lang]} · {ui.viaLabel}
                  </p>
                </div>
              </motion.article>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
