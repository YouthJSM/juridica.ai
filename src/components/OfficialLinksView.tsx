import {
  BookOpen,
  ExternalLink,
  Globe,
  Landmark,
  ShieldCheck,
} from 'lucide-react';
import { OFFICIAL_LINKS } from '../data/officialLinks';
import type {
  Language,
  OfficialLinkCategory,
  TranslationPack,
} from '../types';

interface OfficialLinksViewProps {
  lang: Language;
  t: TranslationPack;
}

const CATEGORY_ORDER: OfficialLinkCategory[] = [
  'sa_gov',
  'moz_missions',
  'legislation',
];

function CategoryIcon({ category }: { category: OfficialLinkCategory }) {
  switch (category) {
    case 'sa_gov':
      return <Landmark className="w-4 h-4 text-[#145A32]" strokeWidth={2.2} />;
    case 'moz_missions':
      return <Globe className="w-4 h-4 text-[#145A32]" strokeWidth={2.2} />;
    case 'legislation':
      return <BookOpen className="w-4 h-4 text-[#145A32]" strokeWidth={2.2} />;
  }
}

export function OfficialLinksView({ lang, t }: OfficialLinksViewProps) {
  return (
    <div className="view-enter max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 pt-5 lg:pt-10 pb-10 lg:pb-16 space-y-6 lg:space-y-8">
      {/* Header */}
      <div className="max-w-2xl">
        <p className="text-[10.5px] lg:text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#145A32]">
          {t.officialLinksView.eyebrow}
        </p>
        <h1 className="font-display font-extrabold text-[23px] sm:text-[28px] lg:text-[32px] text-[#18211C] tracking-tight mt-0.5">
          {t.officialLinksView.title}
        </h1>
        <p className="text-[13px] sm:text-[15px] text-[#4A5A50] leading-relaxed mt-1.5">
          {t.officialLinksView.subtitle}
        </p>
      </div>

      {/* Security Verification Tip */}
      <div className="rounded-2xl bg-[#E6F4EC] border border-[#CFE5D8] px-4 py-3 flex items-start gap-2.5">
        <ShieldCheck
          className="w-4 h-4 text-[#145A32] shrink-0 mt-0.5"
          strokeWidth={2.2}
        />
        <p className="text-[12px] sm:text-[12.5px] text-[#18211C] leading-relaxed">
          {t.officialLinksView.noticeBanner}
        </p>
      </div>

      {/* Categorized Link Sections */}
      <div className="space-y-7">
        {CATEGORY_ORDER.map((category) => {
          const items = OFFICIAL_LINKS.filter((l) => l.category === category);
          return (
            <section key={category} className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#E6F4EC] border border-[#CFE5D8] flex items-center justify-center shrink-0">
                  <CategoryIcon category={category} />
                </div>
                <h2 className="font-display font-bold text-[17px] lg:text-[19px] text-[#18211C]">
                  {t.officialLinksView.categories[category]}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 lg:gap-4">
                {items.map((link) => (
                  <a
                    key={link.id}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group bg-white rounded-2xl p-4 sm:p-5 border border-[#E5EBE7] hover:border-[#145A32]/45 shadow-card transition active:scale-[0.99] flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-display font-bold text-[14.5px] text-[#18211C] group-hover:text-[#145A32] leading-snug transition">
                          {link.title[lang]}
                        </h3>
                        <ExternalLink
                          className="w-4 h-4 text-[#145A32] shrink-0 mt-0.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          strokeWidth={2.2}
                        />
                      </div>
                      <p className="text-[12.5px] text-[#4A5A50] leading-relaxed">
                        {link.description[lang]}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#E5EBE7]">
                      <span className="text-[11px] font-semibold text-[#4A5A50] truncate">
                        {link.domain}
                      </span>
                      <span className="text-[11.5px] font-bold text-[#145A32] shrink-0">
                        {t.officialLinksView.visitPortal} →
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
