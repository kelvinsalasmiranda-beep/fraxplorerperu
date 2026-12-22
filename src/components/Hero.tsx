'use client';

import { FormEvent, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { CONTACT, HERO_AUDIO, HERO_POSTER, HERO_VIDEO, HERO_VIDEO_HD, HERO_YT_ID } from '@/data/site';
import { useLanguage } from '@/context/LanguageContext';
import { bookingWhatsAppText, openWhatsApp } from '@/lib/whatsapp';

type YTPlayer = {
  mute: () => void;
  unMute: () => void;
  playVideo: () => void;
  setVolume: (n: number) => void;
  destroy: () => void;
};

declare global {
  interface Window {
    YT?: {
      Player: new (id: string, opts: Record<string, unknown>) => YTPlayer;
      PlayerState: { ENDED: number };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

export default function Hero() {
  const { t, locale } = useLanguage();
  const search = t.hero.search;
  const [destination, setDestination] = useState(search.destinations[0].value);
  const [tourType, setTourType] = useState(search.types[0].value);
  const [duration, setDuration] = useState(search.durations[0].value);
  const [soundOn, setSoundOn] = useState(false);
  const [ytReady, setYtReady] = useState(false);
  const playerRef = useRef<YTPlayer | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    setDestination(t.hero.search.destinations[0].value);
    setTourType(t.hero.search.types[0].value);
    setDuration(t.hero.search.durations[0].value);
  }, [locale, t.hero.search]);

  useEffect(() => {
    let cancelled = false;

    function createPlayer() {
      if (cancelled || !window.YT?.Player) return;
      playerRef.current = new window.YT.Player('hero-yt-player', {
        videoId: HERO_YT_ID,
        width: '100%',
        height: '100%',
        playerVars: {
          autoplay: 1,
          mute: 1,
          controls: 0,
          rel: 0,
          modestbranding: 1,
          playsinline: 1,
          loop: 1,
          playlist: HERO_YT_ID,
          fs: 0,
          disablekb: 1,
          iv_load_policy: 3,
          cc_load_policy: 0,
          origin: typeof window !== 'undefined' ? window.location.origin : undefined,
          start: 18,
        },
        events: {
          onReady: (event: { target: YTPlayer }) => {
            if (cancelled) return;
            event.target.mute();
            event.target.playVideo();
            event.target.setVolume(55);
          },
          onStateChange: (event: { data: number; target: YTPlayer }) => {
            if (event.data === 1) setYtReady(true);
            if (event.data === window.YT?.PlayerState.ENDED) event.target.playVideo();
          },
          onError: () => {
            if (!cancelled) setYtReady(false);
          },
        },
      });
    }

    if (window.YT?.Player) {
      createPlayer();
    } else {
      const previous = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        previous?.();
        createPlayer();
      };
      if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
        const tag = document.createElement('script');
        tag.src = 'https://www.youtube.com/iframe_api';
        tag.async = true;
        document.head.appendChild(tag);
      }
    }

    return () => {
      cancelled = true;
      audioRef.current?.pause();
      try {
        playerRef.current?.destroy();
      } catch {
        /* already gone */
      }
      playerRef.current = null;
      const host = document.getElementById('hero-yt-host');
      if (host) host.innerHTML = '<div id="hero-yt-player" class="h-full w-full"></div>';
    };
  }, []);

  function toggleSound() {
    const audio = audioRef.current;
    if (!audio) return;
    if (soundOn) {
      audio.pause();
      playerRef.current?.mute();
      setSoundOn(false);
      return;
    }
    audio.volume = 0.42;
    audio.play().catch(() => {});
    setSoundOn(true);
  }

  function sendToWhatsApp(nextDestination = destination) {
    const text = bookingWhatsAppText(search.whatsappIntro, search.whatsappAsk, [
      { label: search.destinationLabel, value: nextDestination },
      { label: search.typeLabel, value: tourType },
      { label: search.durationLabel, value: duration },
    ]);
    openWhatsApp(text);
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    sendToWhatsApp();
  }

  return (
    <section className="relative min-h-[100dvh] w-full overflow-hidden bg-[#041416]">
      <Image
        src={HERO_POSTER}
        alt="Machu Picchu"
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />

      {!ytReady && (
        <video autoPlay muted loop playsInline poster={HERO_POSTER} className="absolute inset-0 h-full w-full object-cover">
          <source src={HERO_VIDEO} type="video/mp4" media="(min-width: 768px)" />
          <source src={HERO_VIDEO_HD} type="video/mp4" />
        </video>
      )}

      <div
        className={`pointer-events-none absolute left-1/2 top-1/2 h-[130%] w-[180%] min-h-[120vw] min-w-[100%] -translate-x-1/2 -translate-y-1/2 scale-[1.18] transition-opacity duration-700 ${
          ytReady ? 'opacity-100' : 'opacity-0'
        }`}
        aria-hidden
      >
        <div id="hero-yt-host" className="h-full w-full">
          <div id="hero-yt-player" className="h-full w-full" />
        </div>
      </div>

      <audio ref={audioRef} src={HERO_AUDIO} loop preload="none" />

      <div className="absolute inset-0 bg-black/25" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/10 to-[#00343a]/55" />

      <div className="relative z-10 mx-auto flex min-h-[100dvh] w-full max-w-6xl flex-col justify-center px-4 pb-24 pt-28 sm:pb-28 sm:pt-32">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto mb-6 inline-flex max-w-full items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/90 sm:px-4 sm:text-xs"
        >
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          {t.hero.badge}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-center font-heading text-[clamp(2rem,8vw,4.6rem)] font-black leading-[1.05] tracking-tight text-white drop-shadow-[0_2px_18px_rgba(0,45,51,0.45)]"
        >
          {t.hero.line1}
          <span className="mt-1 block text-[#f3e6c8]">{t.hero.line2}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mx-auto mt-5 max-w-2xl text-center text-sm text-white/80 sm:text-base md:text-lg"
        >
          {t.hero.subtitleLong}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mx-auto mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[12px] text-white/85 sm:text-sm"
        >
          <span className="inline-flex items-center gap-1.5">
            <span className="text-amber-300">★★★★★</span>
            {search.travelers}
          </span>
          <span>{search.rucLabel}</span>
          <span>{search.safeTravels}</span>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mx-auto mt-8 w-full max-w-5xl rounded-[28px] border border-white/70 bg-white/45 p-4 shadow-[0_18px_50px_rgba(0,45,51,0.18)] backdrop-blur-xl sm:p-5"
        >
          <div className="grid gap-3 md:grid-cols-[1.2fr_1fr_1fr_auto]">
            <label className="block text-left">
              <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-brand-dark/55">
                {search.destinationLabel}
              </span>
              <select
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full rounded-2xl border border-white/80 bg-white/70 px-3 py-3 text-sm text-brand-dark outline-none backdrop-blur-md focus:border-white"
              >
                {search.destinations.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="block text-left">
              <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-brand-dark/55">
                {search.typeLabel}
              </span>
              <select
                value={tourType}
                onChange={(e) => setTourType(e.target.value)}
                className="w-full rounded-2xl border border-white/80 bg-white/70 px-3 py-3 text-sm text-brand-dark outline-none backdrop-blur-md focus:border-white"
              >
                {search.types.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="block text-left">
              <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-brand-dark/55">
                {search.durationLabel}
              </span>
              <select
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full rounded-2xl border border-white/80 bg-white/70 px-3 py-3 text-sm text-brand-dark outline-none backdrop-blur-md focus:border-white"
              >
                {search.durations.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
            </label>

            <button
              type="submit"
              className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-[#c1121f] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-red-900/20 transition hover:bg-[#a40e19] md:mt-[22px]"
            >
              {search.submit}
            </button>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-brand-dark/50">
              {search.suggestedLabel}
            </span>
            {search.suggested.map((route) => (
              <button
                key={route}
                type="button"
                onClick={() => {
                  setDestination(route);
                  sendToWhatsApp(route);
                }}
                className="rounded-full border border-white/70 bg-white/50 px-3 py-1.5 text-xs font-medium text-brand-dark/80 backdrop-blur-md transition hover:bg-white hover:text-brand-dark"
              >
                {route}
              </button>
            ))}
          </div>
        </motion.form>

        <p className="mt-4 text-center text-[11px] text-white/55">
          {t.hero.cta} · WhatsApp {CONTACT.whatsapp1.replace(/^51/, '+51 ')}
        </p>
      </div>

      <button
        type="button"
        onClick={toggleSound}
        aria-pressed={soundOn}
        aria-label={soundOn ? t.hero.soundOff : t.hero.soundOn}
        className="absolute bottom-16 left-3 z-20 inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/45 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-md transition hover:bg-black/60 sm:bottom-[4.5rem] sm:left-6"
      >
        {soundOn ? (
          <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
            <path d="M5 9v6h4l5 5V4L9 9H5zm11.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4z" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
            <path d="M16.5 12a4.5 4.5 0 0 0-2.5-4v2.18l2.45 2.45c.03-.2.05-.41.05-.63zM19 12c0 .94-.2 1.82-.54 2.64l1.51 1.51A8.8 8.8 0 0 0 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3 3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06a8.99 8.99 0 0 0 3.69-1.81L19.73 21 21 19.73 4.27 3zM12 4 9.91 6.09 12 8.18V4z" />
          </svg>
        )}
        {soundOn ? t.hero.soundOff : t.hero.soundOn}
      </button>
    </section>
  );
}
