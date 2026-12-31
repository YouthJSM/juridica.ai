import { useEffect, useState } from 'react';
import { useAuth } from '../../contexts/useAuth';
import type { AuthTranslationPack } from '../../data/authTranslations';
import type { Language } from '../../types';
import { clearDraft, loadDraft, saveDraft } from '../../utils/drafts';
import { PasswordField } from './PasswordField';

const DRAFT_KEY = 'juridica_draft_organisation_v1';

interface OrgDraft {
  organisationName: string;
  organisationType: string;
  countryOfRegistration: string;
  registrationNumber: string;
  businessEmail: string;
  contactNumber: string;
  address: string;
  adminFullName: string;
  adminEmail: string;
  acceptTerms: boolean;
  acceptPrivacy: boolean;
}

const DEFAULT_DRAFT: OrgDraft = {
  organisationName: '',
  organisationType: 'Private Company',
  countryOfRegistration: 'South Africa',
  registrationNumber: '',
  businessEmail: '',
  contactNumber: '',
  address: '',
  adminFullName: '',
  adminEmail: '',
  acceptTerms: false,
  acceptPrivacy: false,
};

interface OrganisationRegisterViewProps {
  lang: Language;
  t: AuthTranslationPack;
  onSuccessVerify: (email: string, devToken?: string) => void;
  onSignedIn: () => void;
  onGoLogin: () => void;
}

export function OrganisationRegisterView({
  lang,
  t,
  onSuccessVerify,
  onSignedIn,
  onGoLogin,
}: OrganisationRegisterViewProps) {
  const { registerOrganisation } = useAuth();
  const [draft, setDraft] = useState<OrgDraft>(() =>
    loadDraft<OrgDraft>(DRAFT_KEY, DEFAULT_DRAFT)
  );
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    saveDraft(DRAFT_KEY, draft);
  }, [draft]);

  const update = <K extends keyof OrgDraft>(key: K, val: OrgDraft[K]) =>
    setDraft((prev) => ({ ...prev, [key]: val }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (
      !draft.organisationName.trim() ||
      !draft.organisationType.trim() ||
      !draft.countryOfRegistration.trim() ||
      !draft.businessEmail.trim() ||
      !draft.contactNumber.trim() ||
      !draft.address.trim() ||
      !draft.adminFullName.trim() ||
      !draft.adminEmail.trim() ||
      !password ||
      !confirmPassword
    ) {
      setError(t.validation.required);
      return;
    }
    if (
      !emailPattern.test(draft.businessEmail.trim()) ||
      !emailPattern.test(draft.adminEmail.trim())
    ) {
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
      const res = await registerOrganisation({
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
        onSuccessVerify(res.email ?? draft.adminEmail, res.devVerificationToken);
      } else {
        onSignedIn();
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="view-enter max-w-3xl mx-auto px-5 sm:px-6 pt-6 sm:pt-10 pb-12 space-y-5">
      <div className="space-y-1.5">
        <span className="inline-block px-3 py-1 rounded-full bg-[#E6F4EC] border border-[#CFE5D8] text-[#145A32] text-[10.5px] font-bold tracking-[0.07em]">
          {t.orgReg.eyebrow}
        </span>
        <h1 className="font-display font-extrabold text-[24px] sm:text-[28px] text-[#18211C] tracking-tight">
          {t.orgReg.heading}
        </h1>
        <p className="text-[13.5px] sm:text-[14.5px] text-[#4A5A50]">
          {t.orgReg.subtitle}
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="bg-white rounded-2xl p-5 sm:p-7 border border-[#E5EBE7] shadow-card space-y-6"
      >
        {error && (
          <div
            role="alert"
            className="p-3 rounded-xl bg-[#FCF2F2] border border-[#F0C8CB] text-[#A8383F] text-[12.5px] font-semibold"
          >
            {error}
          </div>
        )}

        {/* Organisation Details */}
        <fieldset className="space-y-4">
          <legend className="font-display font-bold text-[15px] text-[#0D3B22] border-b border-[#E5EBE7] pb-2 w-full">
            {t.orgReg.orgSection}
          </legend>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="org-name" className="block text-[12px] font-bold text-[#18211C]">
                {t.fields.organisationName} *
              </label>
              <input
                id="org-name"
                type="text"
                value={draft.organisationName}
                onChange={(e) => update('organisationName', e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAF9] border border-[#E5EBE7] focus:border-[#145A32] focus:bg-white text-[13.5px] text-[#18211C] outline-none transition"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="org-type" className="block text-[12px] font-bold text-[#18211C]">
                {t.fields.organisationType} *
              </label>
              <select
                id="org-type"
                value={draft.organisationType}
                onChange={(e) => update('organisationType', e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAF9] border border-[#E5EBE7] focus:border-[#145A32] focus:bg-white text-[13.5px] text-[#18211C] outline-none transition"
              >
                {t.orgTypes.map((ot) => (
                  <option key={ot} value={ot}>
                    {ot}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="org-country" className="block text-[12px] font-bold text-[#18211C]">
                {t.fields.countryOfRegistration} *
              </label>
              <select
                id="org-country"
                value={draft.countryOfRegistration}
                onChange={(e) => update('countryOfRegistration', e.target.value)}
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
              <label htmlFor="org-reg-num" className="block text-[12px] font-bold text-[#18211C]">
                {t.fields.registrationNumber}{' '}
                <span className="font-normal text-[#4A5A50]">
                  ({t.fields.registrationNumberOptional})
                </span>
              </label>
              <input
                id="org-reg-num"
                type="text"
                value={draft.registrationNumber}
                onChange={(e) => update('registrationNumber', e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAF9] border border-[#E5EBE7] focus:border-[#145A32] focus:bg-white text-[13.5px] text-[#18211C] outline-none transition"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="org-email" className="block text-[12px] font-bold text-[#18211C]">
                {t.fields.businessEmail} *
              </label>
              <input
                id="org-email"
                type="email"
                value={draft.businessEmail}
                onChange={(e) => update('businessEmail', e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAF9] border border-[#E5EBE7] focus:border-[#145A32] focus:bg-white text-[13.5px] text-[#18211C] outline-none transition"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="org-phone" className="block text-[12px] font-bold text-[#18211C]">
                {t.fields.contactNumber} *
              </label>
              <input
                id="org-phone"
                type="tel"
                placeholder="+27 ..."
                value={draft.contactNumber}
                onChange={(e) => update('contactNumber', e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAF9] border border-[#E5EBE7] focus:border-[#145A32] focus:bg-white text-[13.5px] text-[#18211C] outline-none transition"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="org-address" className="block text-[12px] font-bold text-[#18211C]">
              {t.fields.address} *
            </label>
            <input
              id="org-address"
              type="text"
              value={draft.address}
              onChange={(e) => update('address', e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAF9] border border-[#E5EBE7] focus:border-[#145A32] focus:bg-white text-[13.5px] text-[#18211C] outline-none transition"
            />
          </div>
        </fieldset>

        {/* Administrator Account */}
        <fieldset className="space-y-4">
          <legend className="font-display font-bold text-[15px] text-[#0D3B22] border-b border-[#E5EBE7] pb-2 w-full">
            {t.orgReg.adminSection}
          </legend>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="org-admin-name" className="block text-[12px] font-bold text-[#18211C]">
                {t.fields.adminFullName} *
              </label>
              <input
                id="org-admin-name"
                type="text"
                value={draft.adminFullName}
                onChange={(e) => update('adminFullName', e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAF9] border border-[#E5EBE7] focus:border-[#145A32] focus:bg-white text-[13.5px] text-[#18211C] outline-none transition"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="org-admin-email" className="block text-[12px] font-bold text-[#18211C]">
                {t.fields.adminEmail} *
              </label>
              <input
                id="org-admin-email"
                type="email"
                value={draft.adminEmail}
                onChange={(e) => update('adminEmail', e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAF9] border border-[#E5EBE7] focus:border-[#145A32] focus:bg-white text-[13.5px] text-[#18211C] outline-none transition"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <PasswordField
              id="org-password"
              label={t.fields.password}
              value={password}
              onChange={setPassword}
              showStrength
              t={t}
            />
            <PasswordField
              id="org-confirm-password"
              label={t.fields.confirmPassword}
              value={confirmPassword}
              onChange={setConfirmPassword}
              t={t}
            />
          </div>
        </fieldset>

        {/* Checkboxes */}
        <div className="space-y-2">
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
          {submitting ? t.orgReg.submitting : t.orgReg.submit}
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
