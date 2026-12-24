import {
  Globe,
  Info,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { LAW_FIRMS } from '../data/lawFirms';
import type { Language, TranslationPack } from '../types';

interface LawFirmsViewProps {
  lang: Language;
  t: TranslationPack;
}

type FilterKey =
  | 'all'
  | 'law_firm'
  | 'agent'
  | 'pro_bono'
  | 'Johannesburg'
  | 'Pretoria'
  | 'Maputo'
  | 'trilingual';

export function LawFirmsView({ lang, t }: LawFirmsViewProps) {
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');

  const chips: { key: FilterKey; label: string }[] = [
    { key: 'all', label: t.lawFirmsView.filters.all },
    { key: 'law_firm', label: t.lawFirmsView.filters.lawFirm },
    { key: 'agent', label: t.lawFirmsView.filters.agent },
    { key: 'Johannesburg', label: 'Johannesburg' },
    { key: 'Pretoria', label: 'Pretoria' },
    { key: 'Maputo', label: 'Maputo' },
    { key: 'pro_bono', label: t.lawFirmsView.filters.proBono },
    { key: 'trilingual', label: t.lawFirmsView.filters.langs },
  ];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return LAW_FIRMS.filter((firm) => {
      if (activeFilter === 'law_firm' && firm.type !== 'law_firm') return false;
      if (activeFilter === 'agent' && firm.type !== 'agent') return false;
      if (activeFilter === 'pro_bono' && firm.type !== 'pro_bono') return false;
      if (
        (activeFilter === 'Johannesburg' ||
          activeFilter === 'Pretoria' ||
          activeFilter === 'Maputo') &&
        firm.city !== activeFilter
      ) {
        return false;
      }
      if (
        activeFilter === 'trilingual' &&
        !(
          firm.languages.includes('EN') &&
          firm.languages.includes('PT') &&
          firm.languages.includes('ZU')
        )
      ) {
        return false;
      }

      if (!q) return true;
      const specialties = firm.specialties[lang].join(' ').toLowerCase();
      return (
        firm.name.toLowerCase().includes(q) ||
        firm.city.toLowerCase().includes(q) ||
        firm.summary[lang].toLowerCase().includes(q) ||
        specialties.includes(q)
      );
    });
  }, [query, activeFilter, lang]);

  return (
    <div className="view-enter max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 pt-5 lg:pt-10 pb-10 lg:pb-16 space-y-5 lg:space-y-6">
      {/* Header */}
      <div className="max-w-2xl">
        <p className="text-[10.5px] lg:text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#145A32]">
          {t.lawFirmsView.eyebrow}
        </p>
        <h1 className="font-display font-extrabold text-[23px] sm:text-[28px] lg:text-[32px] text-[#18211C] tracking-tight mt-0.5">
          {t.lawFirmsView.title}
        </h1>
        <p className="text-[13px] sm:text-[15px] text-[#4A5A50] leading-relaxed mt-1.5">
          {t.lawFirmsView.subtitle}
        </p>
      </div>

      {/* Persistent Non-Endorsement Notice Banner */}
      <div className="rounded-2xl bg-[#FCF2F2] border border-[#F0C8CB] px-4 py-3 flex items-start gap-2.5">
        <Info
          className="w-4 h-4 text-[#A8383F] shrink-0 mt-0.5"
          strokeWidth={2.2}
        />
        <p className="text-[12px] sm:text-[12.5px] text-[#4A5A50] leading-relaxed">
          <strong className="text-[#A8383F]">{t.disclaimerLabel}</strong>{' '}
          {t.lawFirmsView.noticeBanner}
        </p>
      </div>

      {/* Search + Filter Chips */}
      <div className="space-y-3">
        <div className="relative max-w-xl">
          <Search
            className="w-4 h-4 text-[#4A5A50] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            strokeWidth={2.1}
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.lawFirmsView.searchPlaceholder}
            aria-label={t.lawFirmsView.searchPlaceholder}
            className="w-full pl-10 pr-10 py-2.5 rounded-2xl bg-white border border-[#E5EBE7] focus:border-[#145A32] text-[13.5px] text-[#18211C] placeholder:text-[#63746A] shadow-card outline-none transition"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="w-7 h-7 rounded-full hover:bg-[#E6F4EC] text-[#4A5A50] flex items-center justify-center absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" strokeWidth={2.4} />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {chips.map((chip) => {
            const active = activeFilter === chip.key;
            return (
              <button
                key={chip.key}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveFilter(chip.key)}
                className={`px-3 py-1.5 rounded-full text-[11.5px] sm:text-[12px] font-semibold border transition cursor-pointer ${
                  active
                    ? 'bg-[#145A32] border-[#145A32] text-white shadow-xs'
                    : 'bg-white border-[#E5EBE7] text-[#4A5A50] hover:border-[#145A32]/40 hover:text-[#145A32]'
                }`}
              >
                {chip.label}
              </button>
            );
          })}
        </div>

        <p className="text-[11.5px] font-semibold text-[#4A5A50]">
          {t.lawFirmsView.resultsCount(filtered.length)}
        </p>
      </div>

      {/* Cards Grid */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#E5EBE7] shadow-card p-8 text-center space-y-3">
          <p className="text-[14px] text-[#4A5A50]">
            {t.lawFirmsView.emptyState}
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setActiveFilter('all');
            }}
            className="px-4 py-2 rounded-xl bg-[#E6F4EC] text-[#145A32] font-bold text-[12.5px] hover:bg-[#d5ecdf] transition cursor-pointer"
          >
            {t.lawFirmsView.clearFilters}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {filtered.map((firm) => {
            const waNumber = firm.whatsapp?.replace(/[^0-9]/g, '');
            return (
              <article
                key={firm.id}
                className="bg-white rounded-2xl p-5 border border-[#E5EBE7] shadow-card flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  {/* Top meta badges */}
                  <div className="flex items-start justify-between gap-2 flex-wrap">
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#F8FAF9] border border-[#E5EBE7] text-[#4A5A50] text-[10.5px] font-bold uppercase tracking-wider">
                      {t.lawFirmsView.types[firm.type]}
                    </span>
                    {firm.verified && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#E6F4EC] border border-[#CFE5D8] text-[#145A32] text-[10.5px] font-bold">
                        <ShieldCheck className="w-3 h-3" strokeWidth={2.4} />
                        {t.lawFirmsView.verifiedBadge}
                      </span>
                    )}
                  </div>

                  {/* Name & location */}
                  <div>
                    <h2 className="font-display font-bold text-[15.5px] text-[#18211C] leading-snug">
                      {firm.name}
                    </h2>
                    <p className="inline-flex items-center gap-1.5 text-[12px] text-[#4A5A50] mt-1">
                      <MapPin
                        className="w-3.5 h-3.5 text-[#145A32] shrink-0"
                        strokeWidth={2}
                      />
                      <span>
                        {firm.city}, {firm.country === 'SA' ? 'South Africa' : 'Mozambique'}
                      </span>
                    </p>
                  </div>

                  {/* Summary */}
                  <p className="text-[12.5px] text-[#4A5A50] leading-relaxed">
                    {firm.summary[lang]}
                  </p>

                  {/* Specialties */}
                  <div className="flex flex-wrap gap-1.5">
                    {firm.specialties[lang].map((spec) => (
                      <span
                        key={spec}
                        className="px-2 py-0.5 rounded-lg bg-[#F8FAF9] border border-[#E5EBE7] text-[#18211C] text-[11px] font-medium"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>

                  {/* Spoken Languages */}
                  <div className="flex items-center gap-1.5 pt-0.5">
                    {firm.languages.map((code) => (
                      <span
                        key={code}
                        className="px-2 py-0.5 rounded-full bg-[#E6F4EC] text-[#145A32] text-[10.5px] font-bold"
                      >
                        {code}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Contact Actions */}
                <div className="pt-3 border-t border-[#E5EBE7] grid grid-cols-2 gap-2">
                  <a
                    href={`tel:${firm.phone}`}
                    className="inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-[#145A32] hover:bg-[#0F4A28] text-white text-[12px] font-bold transition active:scale-95"
                  >
                    <Phone className="w-3.5 h-3.5" strokeWidth={2.2} />
                    <span>{t.lawFirmsView.callBtn}</span>
                  </a>
                  <a
                    href={`mailto:${firm.email}`}
                    className="inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-[#F8FAF9] hover:bg-[#E6F4EC] text-[#18211C] border border-[#E5EBE7] text-[12px] font-semibold transition active:scale-95"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#145A32]" strokeWidth={2.1} />
                    <span>{t.lawFirmsView.emailBtn}</span>
                  </a>
                  {waNumber && (
                    <a
                      href={`https://wa.me/${waNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-[#E6F4EC] hover:bg-[#d5ecdf] text-[#145A32] border border-[#CFE5D8] text-[12px] font-bold transition active:scale-95"
                    >
                      <MessageCircle className="w-3.5 h-3.5" strokeWidth={2.2} />
                      <span>{t.lawFirmsView.whatsappBtn}</span>
                    </a>
                  )}
                  {firm.website && (
                    <a
                      href={firm.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-white hover:bg-[#F8FAF9] text-[#18211C] border border-[#E5EBE7] text-[12px] font-semibold transition active:scale-95 ${
                        !waNumber ? 'col-span-2' : ''
                      }`}
                    >
                      <Globe className="w-3.5 h-3.5 text-[#145A32]" strokeWidth={2.1} />
                      <span>{t.lawFirmsView.websiteBtn}</span>
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
