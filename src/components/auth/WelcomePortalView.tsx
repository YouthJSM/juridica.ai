import { ArrowRight, Briefcase, Scale, Users } from 'lucide-react';
import type { AuthTranslationPack } from '../../data/authTranslations';

interface WelcomePortalViewProps {
  t: AuthTranslationPack;
  isLocalFallback: boolean;
  onSelectCommunity: () => void;
  onSelectBusiness: () => void;
  onSignIn: () => void;
  onExploreGuides: () => void;
}

export function WelcomePortalView({
  t,
  isLocalFallback,
  onSelectCommunity,
  onSelectBusiness,
  onSignIn,
  onExploreGuides,
}: WelcomePortalViewProps) {
  return (
    <div className="view-enter max-w-5xl mx-auto px-5 sm:px-6 lg:px-8 pt-8 sm:pt-12 lg:pt-16 pb-12 lg:pb-20 space-y-8 lg:space-y-10">
      {/* Brand Lockup + Hero Heading */}
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <div className="inline-flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[#0D3B22] flex items-center justify-center shadow-md shadow-[#145A32]/15 relative">
            <Scale className="w-6 h-6 text-[#E6F4EC]" strokeWidth={2.1} />
            <span
              className="w-2.5 h-2.5 rounded-full bg-[#6EE7B7] absolute -top-0.5 -right-0.5 ring-2 ring-[#F8FAF9]"
              aria-hidden="true"
            />
          </div>
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E6F4EC] border border-[#CFE5D8] text-[#145A32] text-[10.5px] font-bold tracking-[0.09em]">
            {t.welcome.eyebrow}
          </span>
        </div>

        <h1 className="font-display font-extrabold text-[32px] sm:text-[42px] lg:text-[48px] leading-[1.08] tracking-[-0.025em] text-[#18211C]">
          {t.welcome.heading}
        </h1>
        <p className="text-[15px] sm:text-[16.5px] text-[#4A5A50] leading-relaxed">
          {t.welcome.subtitle}
        </p>
      </div>

      {/* Subheading */}
      <div className="text-center space-y-1 pt-1">
        <h2 className="font-display font-extrabold text-[20px] sm:text-[23px] text-[#18211C]">
          {t.welcome.chooseHeading}
        </h2>
        <p className="text-[13.5px] sm:text-[14.5px] text-[#4A5A50]">
          {t.welcome.chooseSubtitle}
        </p>
      </div>

      {/* Two Upwork-Style Portal Selection Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 max-w-4xl mx-auto">
        {/* Community Portal Card */}
        <article className="group bg-white rounded-3xl p-6 sm:p-8 border border-[#E5EBE7] hover:border-[#145A32] shadow-card transition flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#E6F4EC] border border-[#CFE5D8] text-[#145A32] flex items-center justify-center shrink-0">
                <Users className="w-6 h-6" strokeWidth={2} />
              </div>
              <span className="px-3 py-1 rounded-full bg-[#E6F4EC] text-[#145A32] text-[11px] font-bold">
                {t.welcome.community.badge}
              </span>
            </div>
            <div className="space-y-2">
              <h3 className="font-display font-extrabold text-[21px] sm:text-[22px] text-[#18211C] leading-tight">
                {t.welcome.community.title}
              </h3>
              <p className="text-[13.5px] sm:text-[14px] text-[#4A5A50] leading-relaxed">
                {t.welcome.community.desc}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onSelectCommunity}
            className="w-full py-3.5 px-5 rounded-2xl bg-[#145A32] hover:bg-[#0F4A28] text-white font-display font-bold text-[13px] sm:text-[13.5px] tracking-wide inline-flex items-center justify-center gap-2 shadow-md shadow-[#145A32]/15 transition active:scale-[0.98] cursor-pointer"
          >
            <span>{t.welcome.community.cta}</span>
            <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={2.5} />
          </button>
        </article>

        {/* Business Portal Card */}
        <article className="group bg-white rounded-3xl p-6 sm:p-8 border border-[#E5EBE7] hover:border-[#0D3B22] shadow-card transition flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#0D3B22] text-[#E6F4EC] flex items-center justify-center shrink-0">
                <Briefcase className="w-6 h-6" strokeWidth={2} />
              </div>
              <span className="px-3 py-1 rounded-full bg-[#F8FAF9] border border-[#E5EBE7] text-[#0D3B22] text-[11px] font-bold">
                {t.welcome.business.badge}
              </span>
            </div>
            <div className="space-y-2">
              <h3 className="font-display font-extrabold text-[21px] sm:text-[22px] text-[#18211C] leading-tight">
                {t.welcome.business.title}
              </h3>
              <p className="text-[13.5px] sm:text-[14px] text-[#4A5A50] leading-relaxed">
                {t.welcome.business.desc}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onSelectBusiness}
            className="w-full py-3.5 px-5 rounded-2xl bg-[#0D3B22] hover:bg-[#145A32] text-white font-display font-bold text-[13px] sm:text-[13.5px] tracking-wide inline-flex items-center justify-center gap-2 shadow-md shadow-[#0D3B22]/15 transition active:scale-[0.98] cursor-pointer"
          >
            <span>{t.welcome.business.cta}</span>
            <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={2.5} />
          </button>
        </article>
      </div>

      {/* Footer Sign-in Link + Public Guides Access */}
      <div className="text-center space-y-3 pt-1">
        <p className="text-[14px] text-[#4A5A50]">
          {t.welcome.alreadyAccount}{' '}
          <button
            type="button"
            onClick={onSignIn}
            className="font-bold text-[#145A32] underline underline-offset-2 hover:text-[#0D3B22] cursor-pointer"
          >
            {t.welcome.signInLink}
          </button>
        </p>

        <button
          type="button"
          onClick={onExploreGuides}
          className="text-[12.5px] font-semibold text-[#4A5A50] hover:text-[#145A32] underline underline-offset-2 cursor-pointer"
        >
          {t.welcome.exploreGuidesLink} →
        </button>

        {isLocalFallback && (
          <div className="max-w-xl mx-auto mt-4 px-3.5 py-2 rounded-xl bg-[#E6F4EC]/70 border border-[#CFE5D8] text-[11px] text-[#145A32] font-medium">
            {t.devModeNotice}
          </div>
        )}
      </div>
    </div>
  );
}
