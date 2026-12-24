import { ArrowRight, ChevronDown, Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { FAQ_ITEMS } from '../data/faq';
import type { FaqCategory, Language, TranslationPack } from '../types';

interface FaqViewProps {
  lang: Language;
  t: TranslationPack;
  onAskNavigator: () => void;
}

type CategoryFilter = 'all' | FaqCategory;

export function FaqView({ lang, t, onAskNavigator }: FaqViewProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const tabs: { key: CategoryFilter; label: string }[] = [
    { key: 'all', label: t.faqView.categories.all },
    { key: 'passports', label: t.faqView.categories.passports },
    { key: 'visas', label: t.faqView.categories.visas },
    { key: 'multa', label: t.faqView.categories.multa },
    { key: 'travel', label: t.faqView.categories.travel },
    { key: 'pr', label: t.faqView.categories.pr },
  ];

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (!q) return true;
      return (
        item.question[lang].toLowerCase().includes(q) ||
        item.answer[lang].toLowerCase().includes(q)
      );
    });
  }, [query, category, lang]);

  return (
    <div className="view-enter max-w-4xl mx-auto px-5 sm:px-6 lg:px-8 pt-5 lg:pt-10 pb-10 lg:pb-16 space-y-5 lg:space-y-6">
      {/* Header */}
      <div className="max-w-2xl">
        <p className="text-[10.5px] lg:text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#145A32]">
          {t.faqView.eyebrow}
        </p>
        <h1 className="font-display font-extrabold text-[23px] sm:text-[28px] lg:text-[32px] text-[#18211C] tracking-tight mt-0.5">
          {t.faqView.title}
        </h1>
        <p className="text-[13px] sm:text-[15px] text-[#4A5A50] leading-relaxed mt-1.5">
          {t.faqView.subtitle}
        </p>
      </div>

      {/* Search + Categories */}
      <div className="space-y-3">
        <div className="relative">
          <Search
            className="w-4 h-4 text-[#4A5A50] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            strokeWidth={2.1}
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.faqView.searchPlaceholder}
            aria-label={t.faqView.searchPlaceholder}
            className="w-full pl-10 pr-10 py-2.5 rounded-2xl bg-white border border-[#E5EBE7] focus:border-[#145A32] text-[13.5px] text-[#18211C] placeholder:text-[#63746A] shadow-card outline-none transition"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label={t.faqView.clearSearch}
              className="w-7 h-7 rounded-full hover:bg-[#E6F4EC] text-[#4A5A50] flex items-center justify-center absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" strokeWidth={2.4} />
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => {
            const active = category === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(tab.key)}
                className={`px-3 py-1.5 rounded-full text-[11.5px] sm:text-[12px] font-semibold border transition cursor-pointer ${
                  active
                    ? 'bg-[#145A32] border-[#145A32] text-white shadow-xs'
                    : 'bg-white border-[#E5EBE7] text-[#4A5A50] hover:border-[#145A32]/40 hover:text-[#145A32]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Accordion List */}
      {items.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#E5EBE7] shadow-card p-8 text-center space-y-3">
          <p className="text-[14px] text-[#4A5A50]">{t.faqView.emptyState}</p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCategory('all');
            }}
            className="px-4 py-2 rounded-xl bg-[#E6F4EC] text-[#145A32] font-bold text-[12.5px] hover:bg-[#d5ecdf] transition cursor-pointer"
          >
            {t.faqView.clearSearch}
          </button>
        </div>
      ) : (
        <div className="space-y-2.5">
          {items.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`bg-white rounded-2xl border transition shadow-card ${
                  isOpen ? 'border-[#CFE5D8]' : 'border-[#E5EBE7]'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`panel-${item.id}`}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left cursor-pointer"
                >
                  <span className="font-display font-bold text-[14.5px] sm:text-[15.5px] text-[#18211C] leading-snug">
                    {item.question[lang]}
                  </span>
                  <ChevronDown
                    className={`w-4.5 h-4.5 text-[#145A32] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    strokeWidth={2.4}
                  />
                </button>

                <div
                  id={`panel-${item.id}`}
                  className="accordion-panel"
                  data-open={isOpen}
                >
                  <div className="accordion-inner">
                    <div className="px-5 pb-4 pt-0.5 text-[13.5px] text-[#4A5A50] leading-relaxed border-t border-[#E5EBE7]/70">
                      <p className="pt-3">{item.answer[lang]}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Ask Navigator Callout */}
      <div className="rounded-2xl bg-[#0D3B22] text-white p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="font-display font-extrabold text-[18px] text-white">
            {t.faqView.askCtaTitle}
          </h2>
          <p className="text-[13px] text-[#D8F3E3] mt-1">
            {t.faqView.askCtaSubtitle}
          </p>
        </div>
        <button
          type="button"
          onClick={onAskNavigator}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-[#E6F4EC] text-[#0D3B22] font-display font-bold text-[13.5px] shrink-0 transition active:scale-95 cursor-pointer"
        >
          <span>{t.faqView.askCtaBtn}</span>
          <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
        </button>
      </div>
    </div>
  );
}
