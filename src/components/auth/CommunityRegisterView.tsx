import { useEffect, useState } from 'react';
import { useAuth } from '../../contexts/useAuth';
import type { AuthTranslationPack } from '../../data/authTranslations';
import type { Language } from '../../types';
import { clearDraft, loadDraft, saveDraft } from '../../utils/drafts';
import { PasswordField } from './PasswordField';

const DRAFT_KEY = 'juridica_draft_community_v1';

interface CommunityDraft {
  fullName: string;
  email: string;
  phone: string;
  countryOfResidence: string;
  acceptTerms: boolean;
  acceptPrivacy: boolean;
}

const DEFAULT_DRAFT: CommunityDraft = {
  fullName: '',
  email: '',
  phone: '',
  countryOfResidence: 'South Africa',
  acceptTerms: false,
  acceptPrivacy: false,
};

interface CommunityRegisterViewProps {
  lang: Language;
  t: AuthTranslationPack;
  onSuccessVerify: (email: string, devToken?: string) => void;
  onSignedIn: () => void;
  onGoLogin: () => void;
  onForgotPassword: () => void;
}

export function CommunityRegisterView({
  lang,
  t,
  onSuccessVerify,
  onSignedIn,
  onGoLogin,
  onForgotPassword,
}: CommunityRegisterViewProps) {
  const { registerCommunity } = useAuth();
  const [draft, setDraft] = useState<CommunityDraft>(() =>
    loadDraft<CommunityDraft>(DRAFT_KEY, DEFAULT_DRAFT)
  );
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    saveDraft(DRAFT_KEY, draft);
  }, [draft]);

  const update = <K extends keyof CommunityDraft>(
    key: K,
    val: CommunityDraft[K]
  ) => setDraft((prev) => ({ ...prev, [key]: val }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (
      !draft.fullName.trim() ||
      !draft.email.trim() ||
      !draft.phone.trim() ||
      !draft.countryOfResidence.trim() ||
      !password ||
      !confirmPassword
    ) {
      setError(t.validation.required);
      return;
    }
    if (!emailPattern.test(draft.email.trim())) {
      setError(t.validation.invalidEmail);
      return;
    }
    if (password.length < 8) {
      setError(t.validation.weakPassword);
      return;
    }
    if (password !== confirmPassword) {
      setError(t.validation.passwordMismatch);
      return;
    }
    if (!draft.acceptTerms || !draft.acceptPrivacy) {
      setError(t.validation.acceptPolicies);
      return;
    }

    setError(null);
    setSubmitting(true);
    try {
      const res = await registerCommunity({
        ...draft,
        password,
        confirmPassword,
        preferredLanguage: lang,
      });
      if (!res.ok) {
        setError(res.error ?? t.validation.required);
        return;
      }
      clearDraft(DRAFT_KEY);
      if (res.requiresEmailVerification) {
        onSuccessVerify(res.email ?? draft.email, res.devVerificationToken);
      } else {
        onSignedIn();
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="view-enter max-w-2xl mx-auto px-5 sm:px-6 pt-6 sm:pt-10 pb-12 space-y-5">
      <div className="space-y-1.5">
        <span className="inline-block px-3 py-1 rounded-full bg-[#E6F4EC] border border-[#CFE5D8] text-[#145A32] text-[10.5px] font-bold tracking-[0.07em]">
          {t.communityReg.eyebrow}
        </span>
        <h1 className="font-display font-extrabold text-[24px] sm:text-[28px] text-[#18211C] tracking-tight">
          {t.communityReg.heading}
        </h1>
        <p className="text-[13.5px] sm:text-[14.5px] text-[#4A5A50]">
          {t.communityReg.subtitle}
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="bg-white rounded-2xl p-5 sm:p-7 border border-[#E5EBE7] shadow-card space-y-4"
      >
        {error && (
          <div
            role="alert"
            className="p-3 rounded-xl bg-[#FCF2F2] border border-[#F0C8CB] text-[#A8383F] text-[12.5px] font-semibold"
          >
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="comm-name" className="block text-[12px] font-bold text-[#18211C]">
              {t.fields.fullName} *
            </label>
            <input
              id="comm-name"
              type="text"
              autoComplete="name"
              value={draft.fullName}
              onChange={(e) => update('fullName', e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAF9] border border-[#E5EBE7] focus:border-[#145A32] focus:bg-white text-[13.5px] text-[#18211C] outline-none transition"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="comm-email" className="block text-[12px] font-bold text-[#18211C]">
              {t.fields.email} *
            </label>
            <input
              id="comm-email"
              type="email"
              autoComplete="email"
              value={draft.email}
              onChange={(e) => update('email', e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAF9] border border-[#E5EBE7] focus:border-[#145A32] focus:bg-white text-[13.5px] text-[#18211C] outline-none transition"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="comm-phone" className="block text-[12px] font-bold text-[#18211C]">
              {t.fields.phone} *
            </label>
            <input
              id="comm-phone"
              type="tel"
              autoComplete="tel"
              placeholder="+27 ..."
              value={draft.phone}
              onChange={(e) => update('phone', e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAF9] border border-[#E5EBE7] focus:border-[#145A32] focus:bg-white text-[13.5px] text-[#18211C] outline-none transition"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="comm-country" className="block text-[12px] font-bold text-[#18211C]">
              {t.fields.countryOfResidence} *
            </label>
            <select
              id="comm-country"
              value={draft.countryOfResidence}
              onChange={(e) => update('countryOfResidence', e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAF9] border border-[#E5EBE7] focus:border-[#145A32] focus:bg-white text-[13.5px] text-[#18211C] outline-none transition"
            >
              {t.countries.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <PasswordField
            id="comm-password"
            label={t.fields.password}
            value={password}
            onChange={setPassword}
            showStrength
            t={t}
          />
          <PasswordField
            id="comm-confirm-password"
            label={t.fields.confirmPassword}
            value={confirmPassword}
            onChange={setConfirmPassword}
            t={t}
          />
        </div>

        {/* Legal Checkboxes */}
        <div className="space-y-2 pt-1">
          <label className="flex items-start gap-2.5 text-[12.5px] text-[#18211C] cursor-pointer">
            <input
              type="checkbox"
              checked={draft.acceptTerms}
              onChange={(e) => update('acceptTerms', e.target.checked)}
              className="mt-0.5 w-4 h-4 accent-[#145A32] rounded shrink-0"
            />
            <span>{t.fields.acceptTerms} *</span>
          </label>
          <label className="flex items-start gap-2.5 text-[12.5px] text-[#18211C] cursor-pointer">
            <input
              type="checkbox"
              checked={draft.acceptPrivacy}
              onChange={(e) => update('acceptPrivacy', e.target.checked)}
              className="mt-0.5 w-4 h-4 accent-[#145A32] rounded shrink-0"
            />
            <span>{t.fields.acceptPrivacy} *</span>
          </label>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full py-3.5 px-5 rounded-2xl bg-[#145A32] hover:bg-[#0F4A28] disabled:bg-[#9BB8A7] text-white font-display font-bold text-[14.5px] shadow-md shadow-[#145A32]/15 transition active:scale-[0.98] cursor-pointer"
        >
          {submitting ? t.communityReg.submitting : t.communityReg.submit}
        </button>

        <div className="flex items-center justify-between flex-wrap gap-2 pt-2 text-[12.5px] text-[#4A5A50]">
          <span>
            {t.communityReg.haveAccount}{' '}
            <button
              type="button"
              onClick={onGoLogin}
              className="font-bold text-[#145A32] underline underline-offset-2 cursor-pointer"
            >
              {t.communityReg.signIn}
            </button>
          </span>
          <button
            type="button"
            onClick={onForgotPassword}
            className="font-semibold text-[#145A32] hover:underline cursor-pointer"
          >
            {t.communityReg.forgotPassword}
          </button>
        </div>
      </form>
    </div>
  );
}
