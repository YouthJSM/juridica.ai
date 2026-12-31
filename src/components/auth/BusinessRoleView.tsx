import { ArrowLeft, ArrowRight, Building2, UserCheck } from 'lucide-react';
import type { AuthTranslationPack } from '../../data/authTranslations';

interface BusinessRoleViewProps {
  t: AuthTranslationPack;
  onSelectOrganisation: () => void;
  onSelectProvider: () => void;
  onBackToWelcome: () => void;
}

export function BusinessRoleView({
  t,
  onSelectOrganisation,
  onSelectProvider,
  onBackToWelcome,
}: BusinessRoleViewProps) {
  return (
    <div className="view-enter max-w-4xl mx-auto px-5 sm:px-6 lg:px-8 pt-7 sm:pt-12 pb-12 lg:pb-16 space-y-7">
      <div className="text-center max-w-xl mx-auto space-y-2.5">
        <span className="inline-block px-3.5 py-1 rounded-full bg-[#E6F4EC] border border-[#CFE5D8] text-[#145A32] text-[10.5px] font-bold tracking-[0.08em]">
          {t.businessRole.eyebrow}
        </span>
        <h1 className="font-display font-extrabold text-[26px] sm:text-[34px] leading-tight text-[#18211C] tracking-tight">
          {t.businessRole.heading}
        </h1>
        <p className="text-[14px] sm:text-[15px] text-[#4A5A50]">
          {t.businessRole.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        {/* Organisation / Company Card */}
        <article className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E5EBE7] hover:border-[#145A32] shadow-card transition flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-2 flex-wrap">
              <div className="w-12 h-12 rounded-2xl bg-[#E6F4EC] border border-[#CFE5D8] text-[#145A32] flex items-center justify-center shrink-0">
                <Building2 className="w-6 h-6" strokeWidth={2} />
              </div>
              <span className="px-2.5 py-1 rounded-full bg-[#F8FAF9] border border-[#E5EBE7] text-[#4A5A50] text-[10.5px] font-bold">
                {t.businessRole.org.badge}
              </span>
            </div>
            <div className="space-y-2">
              <h2 className="font-display font-extrabold text-[20px] sm:text-[21px] text-[#18211C] leading-tight">
                {t.businessRole.org.title}
              </h2>
              <p className="text-[13.5px] text-[#4A5A50] leading-relaxed">
                {t.businessRole.org.desc}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onSelectOrganisation}
            className="w-full py-3.5 px-5 rounded-2xl bg-[#145A32] hover:bg-[#0F4A28] text-white font-display font-bold text-[12.5px] sm:text-[13px] tracking-wide inline-flex items-center justify-center gap-2 shadow-md shadow-[#145A32]/15 transition active:scale-[0.98] cursor-pointer"
          >
            <span>{t.businessRole.org.cta}</span>
            <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={2.5} />
          </button>
        </article>

        {/* Firm / Independent Agent Card */}
        <article className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E5EBE7] hover:border-[#0D3B22] shadow-card transition flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-2 flex-wrap">
              <div className="w-12 h-12 rounded-2xl bg-[#0D3B22] text-[#E6F4EC] flex items-center justify-center shrink-0">
                <UserCheck className="w-6 h-6" strokeWidth={2} />
              </div>
              <span className="px-2.5 py-1 rounded-full bg-[#E6F4EC] text-[#145A32] text-[10.5px] font-bold">
                {t.businessRole.provider.badge}
              </span>
            </div>
            <div className="space-y-2">
              <h2 className="font-display font-extrabold text-[20px] sm:text-[21px] text-[#18211C] leading-tight">
                {t.businessRole.provider.title}
              </h2>
              <p className="text-[13.5px] text-[#4A5A50] leading-relaxed">
                {t.businessRole.provider.desc}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onSelectProvider}
            className="w-full py-3.5 px-5 rounded-2xl bg-[#0D3B22] hover:bg-[#145A32] text-white font-display font-bold text-[12.5px] sm:text-[13px] tracking-wide inline-flex items-center justify-center gap-2 shadow-md shadow-[#0D3B22]/15 transition active:scale-[0.98] cursor-pointer"
          >
            <span>{t.businessRole.provider.cta}</span>
            <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={2.5} />
          </button>
        </article>
      </div>

      <div className="text-center">
        <button
          type="button"
          onClick={onBackToWelcome}
          className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#4A5A50] hover:text-[#145A32] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={2.2} />
          <span>{t.businessRole.backToWelcome}</span>
        </button>
      </div>
    </div>
  );
}
