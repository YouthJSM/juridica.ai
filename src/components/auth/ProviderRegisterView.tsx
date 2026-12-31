import { ShieldCheck } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useAuth } from '../../contexts/useAuth';
import type { AuthTranslationPack } from '../../data/authTranslations';
import type { Language } from '../../types';
import { clearDraft, loadDraft, saveDraft } from '../../utils/drafts';
import { PasswordField } from './PasswordField';

const DRAFT_KEY = 'juridica_draft_provider_v1';

interface ProviderDraft {
  displayName: string;
  professionalCategory: string;
  countryOfOperation: string;
  email: string;
  contactNumber: string;
  businessAddress: string;
  registrationDetails: string;
  acceptTerms: boolean;
  acceptPrivacy: boolean;
}

const DEFAULT_DRAFT: ProviderDraft = {
  displayName: '',
  professionalCategory: 'Immigration Law Firm',
  countryOfOperation: 'South Africa',
  email: '',
  contactNumber: '',
  businessAddress: '',
  registrationDetails: '',
  acceptTerms: false,
  acceptPrivacy: false,
};

interface ProviderRegisterViewProps {
  lang: Language;
  t: AuthTranslationPack;
  onSuccessVerify: (email: string, devToken?: string) => void;
  onSignedIn: () => void;
  onGoLogin: () => void;
}

export function ProviderRegisterView({
  lang,
  t,
  onSuccessVerify,
  onSignedIn,
  onGoLogin,
}: ProviderRegisterViewProps) {
  const { registerProvider } = useAuth();
  const [draft, setDraft] = useState<ProviderDraft>(() =>
    loadDraft<ProviderDraft>(DRAFT_KEY, DEFAULT_DRAFT)
  );
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    saveDraft(DRAFT_KEY, draft);
  }, [draft]);

  const update = <K extends keyof ProviderDraft>(
    key: K,
    val: ProviderDraft[K]
  ) => setDraft((prev) => ({ ...prev, [key]: val }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (
      !draft.displayName.trim() ||
      !draft.professionalCategory.trim() ||
      !draft.countryOfOperation.trim() ||
      !draft.email.trim() ||
      !draft.contactNumber.trim() ||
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
      const res = await registerProvider({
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
          {t.providerReg.eyebrow}
        </span>
        <h1 className="font-display font-extrabold text-[24px] sm:text-[28px] text-[#18211C] tracking-tight">
          {t.providerReg.heading}
        </h1>
        <p className="text-[13.5px] sm:text-[14.5px] text-[#4A5A50]">
          {t.providerReg.subtitle}
        </p>
      </div>

      {/* Registration vs Verification Separation Notice */}
      <div className="rounded-2xl bg-[#E6F4EC] border border-[#CFE5D8] px-4 py-3 flex items-start gap-2.5 text-[12.5px] text-[#18211C]">
        <ShieldCheck
          className="w-4 h-4 text-[#145A32] shrink-0 mt-0.5"
          strokeWidth={2.2}
        />
        <p className="leading-relaxed">{t.providerReg.separationNote}</p>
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
            <label htmlFor="prv-name" className="block text-[12px] font-bold text-[#18211C]">
              {t.fields.firmOrFullName} *
            </label>
            <input
              id="prv-name"
              type="text"
              value={draft.displayName}
              onChange={(e) => update('displayName', e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAF9] border border-[#E5EBE7] focus:border-[#145A32] focus:bg-white text-[13.5px] text-[#18211C] outline-none transition"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="prv-cat" className="block text-[12px] font-bold text-[#18211C]">
              {t.fields.professionalCategory} *
            </label>
            <select
              id="prv-cat"
              value={draft.professionalCategory}
              onChange={(e) => update('professionalCategory', e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAF9] border border-[#E5EBE7] focus:border-[#145A32] focus:bg-white text-[13.5px] text-[#18211C] outline-none transition"
            >
              {t.providerCategories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="prv-country" className="block text-[12px] font-bold text-[#18211C]">
              {t.fields.countryOfOperation} *
            </label>
            <select
              id="prv-country"
              value={draft.countryOfOperation}
              onChange={(e) => update('countryOfOperation', e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAF9] border border-[#E5EBE7] focus:border-[#145A32] focus:bg-white text-[13.5px] text-[#18211C] outline-none transition"
            >
              {t.countries.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="prv-email" className="block text-[12px] font-bold text-[#18211C]">
              {t.fields.email} *
            </label>
            <input
              id="prv-email"
              type="email"
              value={draft.email}
              onChange={(e) => update('email', e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAF9] border border-[#E5EBE7] focus:border-[#145A32] focus:bg-white text-[13.5px] text-[#18211C] outline-none transition"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="prv-phone" className="block text-[12px] font-bold text-[#18211C]">
              {t.fields.contactNumber} *
            </label>
            <input
              id="prv-phone"
              type="tel"
              placeholder="+27 ..."
              value={draft.contactNumber}
              onChange={(e) => update('contactNumber', e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAF9] border border-[#E5EBE7] focus:border-[#145A32] focus:bg-white text-[13.5px] text-[#18211C] outline-none transition"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="prv-address" className="block text-[12px] font-bold text-[#18211C]">
              {t.fields.businessAddress}{' '}
              <span className="font-normal text-[#4A5A50]">
                ({t.fields.businessAddressOptional})
              </span>
            </label>
            <input
              id="prv-address"
              type="text"
              value={draft.businessAddress}
              onChange={(e) => update('businessAddress', e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAF9] border border-[#E5EBE7] focus:border-[#145A32] focus:bg-white text-[13.5px] text-[#18211C] outline-none transition"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="prv-reg" className="block text-[12px] font-bold text-[#18211C]">
            {t.fields.registrationDetails}{' '}
            <span className="font-normal text-[#4A5A50]">
              ({t.fields.registrationDetailsOptional})
            </span>
          </label>
          <input
            id="prv-reg"
            type="text"
            placeholder="e.g. LPC / Bar Council / Practice Number"
            value={draft.registrationDetails}
            onChange={(e) => update('registrationDetails', e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAF9] border border-[#E5EBE7] focus:border-[#145A32] focus:bg-white text-[13.5px] text-[#18211C] outline-none transition"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <PasswordField
            id="prv-password"
            label={t.fields.password}
            value={password}
            onChange={setPassword}
            showStrength
            t={t}
          />
          <PasswordField
            id="prv-confirm-password"
            label={t.fields.confirmPassword}
            value={confirmPassword}
            onChange={setConfirmPassword}
            t={t}
          />
        </div>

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
          className="w-full py-3.5 px-5 rounded-2xl bg-[#0D3B22] hover:bg-[#145A32] disabled:bg-[#9BB8A7] text-white font-display font-bold text-[14.5px] shadow-md shadow-[#0D3B22]/15 transition active:scale-[0.98] cursor-pointer"
        >
          {submitting ? t.providerReg.submitting : t.providerReg.submit}
        </button>

        <p className="text-center text-[12.5px] text-[#4A5A50]">
          {t.communityReg.haveAccount}{' '}
          <button
            type="button"
            onClick={onGoLogin}
            className="font-bold text-[#145A32] underline underline-offset-2 cursor-pointer"
          >
            {t.communityReg.signIn}
          </button>
        </p>
      </form>
    </div>
  );
}
