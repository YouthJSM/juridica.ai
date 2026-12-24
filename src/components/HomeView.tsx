import { ArrowRight } from 'lucide-react';
import type { TranslationPack, ViewId } from '../types';

interface HomeViewProps {
  t: TranslationPack;
  onNavigate: (view: ViewId) => void;
}

export function HomeView({ t, onNavigate }: HomeViewProps) {
  return (
    <div className="view-enter max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 pt-6 lg:pt-14 pb-10 lg:pb-16 space-y-6 lg:space-y-16">
      {/* Hero Section: stacked on mobile, balanced 2-column split on desktop */}
      <div className="space-y-6 lg:space-y-0 lg:grid lg:grid-cols-12 lg:gap-12 lg:items-center">
        <div className="space-y-5 lg:space-y-6 lg:col-span-7">
          {/* Status Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E6F4EC] border border-[#CFE5D8] text-[#145A32] text-[10.5px] font-bold tracking-[0.06em]">
            <span
              className="w-2 h-2 rounded-full bg-[#145A32] pulse-dot shrink-0"
              aria-hidden="true"
            />
            <span>{t.home.statusPill}</span>
          </div>

          {/* Hero Headline & Subtitle */}
          <div className="space-y-3 lg:space-y-4">
            <h1 className="font-display font-extrabold text-[32px] sm:text-[42px] lg:text-[52px] leading-[1.08] tracking-[-0.025em] text-[#18211C]">
              {t.home.headlineMain}{' '}
              <span className="block text-[#C84B52] mt-1">
                {t.home.headlineAccent}
              </span>
            </h1>
            <p className="text-[14.5px] sm:text-[16px] lg:text-[17px] leading-[1.6] text-[#4A5A50] max-w-2xl">
              {t.home.subtitle}
            </p>
          </div>

          {/* Primary CTAs */}
          <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-3 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('navigator')}
              className="w-full sm:w-auto py-3.5 px-6 lg:px-7 rounded-2xl bg-[#145A32] hover:bg-[#0F4A28] text-white font-display font-bold text-[15px] shadow-md shadow-[#145A32]/15 inline-flex items-center justify-center gap-2 transition active:scale-[0.98] cursor-pointer"
            >
              <span>{t.home.ctaPrimary}</span>
              <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('help')}
              className="w-full sm:w-auto py-3.5 px-6 lg:px-7 rounded-2xl bg-white hover:bg-[#E6F4EC]/60 text-[#18211C] font-semibold text-[14px] border border-[#E5EBE7] shadow-card transition active:scale-[0.98] cursor-pointer"
            >
              {t.home.ctaSecondary}
            </button>
          </div>
        </div>

        {/* 3-Stat Strip (horizontal card on mobile, refined summary panel on desktop) */}
        <div className="lg:col-span-5">
          <div className="grid grid-cols-3 bg-white rounded-2xl lg:rounded-3xl border border-[#E5EBE7] shadow-card divide-x divide-[#E5EBE7] py-4 lg:py-8 lg:px-2">
            {t.home.stats.map((stat) => (
              <div key={stat.label} className="text-center px-1.5 lg:px-3">
                <div className="font-display font-extrabold text-[19px] sm:text-[24px] lg:text-[28px] text-[#145A32] leading-tight">
                  {stat.value}
                </div>
                <div className="text-[10.5px] sm:text-[11.5px] font-semibold uppercase tracking-wide text-[#4A5A50] mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* How It Works: single column on mobile, 3 columns on md+/desktop */}
      <section className="space-y-4 lg:space-y-6 pt-1">
        <div>
          <p className="text-[10.5px] lg:text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#145A32]">
            {t.home.howLabel}
          </p>
          <h2 className="font-display font-extrabold text-[20px] sm:text-[24px] lg:text-[28px] text-[#18211C] mt-0.5 tracking-tight">
            {t.home.howTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 lg:gap-5">
          {t.home.steps.map((step) => (
            <div
              key={step.number}
              className="bg-white rounded-2xl p-4 lg:p-6 border border-[#E5EBE7] shadow-card flex md:flex-col items-start gap-3.5 lg:gap-4"
            >
              <div className="w-9 h-9 lg:w-10 lg:h-10 rounded-xl bg-[#E6F4EC] border border-[#CFE5D8] text-[#145A32] font-display font-extrabold text-[12px] lg:text-[13px] flex items-center justify-center shrink-0">
                {step.number}
              </div>
              <div className="min-w-0">
                <h3 className="font-display font-bold text-[14.5px] lg:text-[16px] text-[#18211C] leading-snug">
                  {step.title}
                </h3>
                <p className="text-[12.5px] lg:text-[13.5px] text-[#4A5A50] leading-relaxed mt-1">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
