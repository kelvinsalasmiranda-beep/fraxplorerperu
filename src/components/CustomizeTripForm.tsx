'use client';

import { useEffect, useState } from 'react';
import { CONTACT } from '@/data/site';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { openWhatsApp, whatsappSpreadsheet } from '@/lib/whatsapp';

const fieldClass =
  'w-full rounded-xl border border-black/10 bg-white px-3 py-2.5 text-sm text-brand-dark outline-none transition focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/20';

export default function CustomizeTripForm() {
  const { t } = useLanguage();
  const { user } = useAuth();
  const c = t.customTrip;

  const [destinations, setDestinations] = useState<string[]>([]);
  const [travelers, setTravelers] = useState(c.travelers[0]?.value ?? '1');
  const [duration, setDuration] = useState(c.durations[2]?.value ?? c.durations[0].value);
  const [month, setMonth] = useState(c.months[0]?.value ?? '');
  const [hotel, setHotel] = useState(c.hotels[2]?.value ?? c.hotels[0].value);
  const [message, setMessage] = useState('');
  const [name, setName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) return;
    const full = [user.givenName, user.familyName].filter(Boolean).join(' ');
    if (full) setName((v) => v || full);
    if (user.email) setEmail((v) => v || user.email);
  }, [user]);

  function toggleDest(item: string) {
    setDestinations((prev) => (prev.includes(item) ? prev.filter((d) => d !== item) : [...prev, item]));
    if (error) setError('');
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (destinations.length === 0) {
      setError(c.errorDest);
      return;
    }
    if (!name.trim()) {
      setError(c.errorName);
      return;
    }
    if (!whatsapp.trim()) {
      setError(c.errorWhatsapp);
      return;
    }

    const f = c.waFields;
    const localeTag = t.locale === 'pt' ? 'pt-BR' : t.locale === 'en' ? 'en-US' : 'es-PE';
    const text = whatsappSpreadsheet(
      c.waTitle,
      [
        { label: f.date, value: new Date().toLocaleString(localeTag) },
        { label: f.source, value: 'www.fraxplorerperu.com' },
        { label: f.dest, value: destinations.join(' · ') },
        { label: f.travelers, value: travelers },
        { label: f.duration, value: duration },
        { label: f.month, value: month },
        { label: f.hotel, value: hotel },
        { label: f.name, value: name },
        { label: f.whatsapp, value: whatsapp },
        { label: f.email, value: email },
        { label: f.message, value: message },
      ],
      c.waAsk,
      { field: c.waColField, value: c.waColValue }
    );

    openWhatsApp(text, CONTACT.whatsapp1);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto w-full max-w-[640px] rounded-3xl bg-[#f6f1e8] px-5 py-8 shadow-[0_16px_50px_rgba(0,45,51,0.08)] ring-1 ring-black/5 sm:px-10 sm:py-10"
    >
      <h1 className="text-center font-heading text-2xl font-black uppercase tracking-wide text-brand-dark sm:text-3xl">
        {c.title}
      </h1>
      <p className="mx-auto mt-3 max-w-md text-center text-sm leading-relaxed text-gray-600">{c.subtitle}</p>
      <p className="mt-2 text-center text-xs font-semibold uppercase tracking-wider text-brand-teal">{c.notes}</p>

      <div className="mt-8">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-teal">{c.tripSection}</p>
        <p className="mt-3 text-sm font-semibold text-brand-dark">{c.destLabel}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {c.destinations.map((item) => {
            const on = destinations.includes(item);
            return (
              <button
                key={item}
                type="button"
                onClick={() => toggleDest(item)}
                aria-pressed={on}
                className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition ${
                  on
                    ? 'border-brand-teal bg-brand-teal text-white'
                    : 'border-black/10 bg-white text-brand-dark hover:border-brand-teal/40'
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="block text-xs font-bold uppercase tracking-wider text-brand-dark">
          {c.travelersLabel}
          <select className={`${fieldClass} mt-2`} value={travelers} onChange={(e) => setTravelers(e.target.value)}>
            {c.travelers.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-xs font-bold uppercase tracking-wider text-brand-dark">
          {c.durationLabel}
          <select className={`${fieldClass} mt-2`} value={duration} onChange={(e) => setDuration(e.target.value)}>
            {c.durations.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-xs font-bold uppercase tracking-wider text-brand-dark">
          {c.monthLabel}
          <select className={`${fieldClass} mt-2`} value={month} onChange={(e) => setMonth(e.target.value)}>
            {c.months.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-xs font-bold uppercase tracking-wider text-brand-dark">
          {c.hotelLabel}
          <select className={`${fieldClass} mt-2`} value={hotel} onChange={(e) => setHotel(e.target.value)}>
            {c.hotels.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="mt-5 block text-xs font-bold uppercase tracking-wider text-brand-dark">
        {c.messageLabel}
        <textarea
          className={`${fieldClass} mt-2 min-h-[110px] resize-y`}
          placeholder={c.messagePlaceholder}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </label>

      <div className="mt-8">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-teal">{c.contactSection}</p>
        <label className="mt-4 block text-xs font-bold uppercase tracking-wider text-brand-dark">
          {c.nameLabel} <span className="text-red-500">*</span>
          <input
            className={`${fieldClass} mt-2`}
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="name"
          />
        </label>
        <label className="mt-4 block text-xs font-bold uppercase tracking-wider text-brand-dark">
          {c.whatsappLabel} <span className="text-red-500">*</span>
          <input
            className={`${fieldClass} mt-2`}
            value={whatsapp}
            onChange={(e) => setWhatsapp(e.target.value)}
            placeholder="+51 999 999 999"
            inputMode="tel"
            autoComplete="tel"
          />
        </label>
        <label className="mt-4 block text-xs font-bold uppercase tracking-wider text-brand-dark">
          {c.emailLabel}
          <input
            className={`${fieldClass} mt-2`}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
          />
        </label>
      </div>

      {error && <p className="mt-4 text-sm font-medium text-red-600">{error}</p>}

      <button type="submit" className="btn-primary mt-6 w-full">
        {c.submit}
      </button>
    </form>
  );
}
