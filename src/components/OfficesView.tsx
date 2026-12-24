import {
  CalendarCheck,
  Clock,
  Mail,
  MapPin,
  Navigation,
  Phone,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { EMBASSY_OFFICES } from '../data/offices';
import type { Language, OfficeCategory, TranslationPack } from '../types';

interface OfficesViewProps {
  lang: Language;
  t: TranslationPack;
}

type OfficeTab = 'all' | OfficeCategory;

export function OfficesView({ lang, t }: OfficesViewProps) {
  const [tab, setTab] = useState<OfficeTab>('all');

  const tabs: { id: OfficeTab; label: string }[] = [
    { id: 'all', label: t.officesView.tabs.all },
    { id: 'sa', label: t.officesView.tabs.sa },
    { id: 'moz', label: t.officesView.tabs.moz },
    { id: 'vfs_dha', label: t.officesView.tabs.vfsDha },
  ];

  const offices = useMemo(() => {
    if (tab === 'all') return EMBASSY_OFFICES;
    if (tab === 'sa') {
      return EMBASSY_OFFICES.filter(
        (o) => o.category === 'sa' || o.category === 'vfs_dha'
      );
    }
    return EMBASSY_OFFICES.filter((o) => o.category === tab);
  }, [tab]);

  return (
    <div className="view-enter max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 pt-5 lg:pt-10 pb-10 lg:pb-16 space-y-5 lg:space-y-6">
      {/* Header */}
      <div className="max-w-2xl">
        <p className="text-[10.5px] lg:text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#145A32]">
          {t.officesView.eyebrow}
        </p>
        <h1 className="font-display font-extrabold text-[23px] sm:text-[28px] lg:text-[32px] text-[#18211C] tracking-tight mt-0.5">
          {t.officesView.title}
        </h1>
        <p className="text-[13px] sm:text-[15px] text-[#4A5A50] leading-relaxed mt-1.5">
          {t.officesView.subtitle}
        </p>
      </div>

      {/* Filter Tabs */}
      <div
        role="tablist"
        aria-label={t.officesView.title}
        className="flex flex-wrap gap-2"
      >
        {tabs.map((item) => {
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(item.id)}
              className={`px-3.5 py-2 rounded-full text-[12px] font-semibold border transition cursor-pointer ${
                active
                  ? 'bg-[#145A32] border-[#145A32] text-white shadow-xs'
                  : 'bg-white border-[#E5EBE7] text-[#4A5A50] hover:border-[#145A32]/40 hover:text-[#145A32]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Offices Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
        {offices.map((office) => {
          const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
            `${office.name.EN}, ${office.address}`
          )}`;

          return (
            <article
              key={office.id}
              className="bg-white rounded-2xl p-5 border border-[#E5EBE7] shadow-card flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                {/* Badges */}
                <div className="flex items-start justify-between gap-2 flex-wrap">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#F8FAF9] border border-[#E5EBE7] text-[#4A5A50] text-[10.5px] font-bold uppercase tracking-wider">
                    {office.countryLabel[lang]}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#E6F4EC] border border-[#CFE5D8] text-[#145A32] text-[10.5px] font-bold">
                    <CalendarCheck className="w-3 h-3" strokeWidth={2.3} />
                    <span>
                      {t.officesView.lastVerifiedPrefix}: {office.lastVerified}
                    </span>
                  </span>
                </div>

                {/* Name */}
                <h2 className="font-display font-bold text-[16px] text-[#18211C] leading-snug">
                  {office.name[lang]}
                </h2>

                {/* Details */}
                <div className="space-y-2 text-[12.5px]">
                  <div className="flex items-start gap-2 text-[#18211C]">
                    <MapPin
                      className="w-4 h-4 text-[#145A32] shrink-0 mt-0.5"
                      strokeWidth={2}
                    />
                    <span className="leading-snug">{office.address}</span>
                  </div>
                  <div className="flex items-start gap-2 text-[#4A5A50]">
                    <Clock
                      className="w-4 h-4 text-[#145A32] shrink-0 mt-0.5"
                      strokeWidth={2}
                    />
                    <span className="leading-snug">
                      <strong className="text-[#18211C]">
                        {t.officesView.hoursLabel}:
                      </strong>{' '}
                      {office.hours[lang]}
                    </span>
                  </div>
                  <div className="flex items-start gap-2 text-[#4A5A50]">
                    <Phone
                      className="w-4 h-4 text-[#145A32] shrink-0 mt-0.5"
                      strokeWidth={2}
                    />
                    <a
                      href={`tel:${office.phone}`}
                      className="hover:text-[#145A32] font-medium"
                    >
                      {office.phone}
                    </a>
                  </div>
                  <div className="flex items-start gap-2 text-[#4A5A50] min-w-0">
                    <Mail
                      className="w-4 h-4 text-[#145A32] shrink-0 mt-0.5"
                      strokeWidth={2}
                    />
                    <a
                      href={`mailto:${office.email}`}
                      className="hover:text-[#145A32] font-medium truncate"
                    >
                      {office.email}
                    </a>
                  </div>
                </div>

                {/* Services */}
                <div className="space-y-1.5 pt-1">
                  <p className="text-[10.5px] font-bold uppercase tracking-wider text-[#4A5A50]">
                    {t.officesView.servicesLabel}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {office.services[lang].map((srv) => (
                      <span
                        key={srv}
                        className="px-2 py-0.5 rounded-lg bg-[#F8FAF9] border border-[#E5EBE7] text-[#18211C] text-[11px] font-medium"
                      >
                        {srv}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Booking note */}
                <p className="text-[11.5px] text-[#4A5A50] bg-[#E6F4EC]/60 border border-[#CFE5D8] rounded-xl px-3 py-2 leading-snug">
                  {office.bookingNote[lang]}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-2 pt-3 border-t border-[#E5EBE7]">
                <a
                  href={`tel:${office.phone}`}
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#145A32] hover:bg-[#0F4A28] text-white text-[12.5px] font-bold transition active:scale-95"
                >
                  <Phone className="w-3.5 h-3.5" strokeWidth={2.2} />
                  <span>{t.officesView.callBtn}</span>
                </a>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#E6F4EC] hover:bg-[#d5ecdf] text-[#145A32] border border-[#CFE5D8] text-[12.5px] font-bold transition active:scale-95"
                >
                  <Navigation className="w-3.5 h-3.5" strokeWidth={2.2} />
                  <span>{t.officesView.directionsBtn}</span>
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
