import { CheckCircle2, Clock, KeyRound, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../../contexts/useAuth';
import type { AuthTranslationPack } from '../../data/authTranslations';
import type { Language } from '../../types';
import type { WorkspaceRole } from '../../types/auth';

interface AccountSettingsViewProps {
  lang: Language;
  t: AuthTranslationPack;
  onSwitchWorkspace: (workspace: WorkspaceRole) => void;
  onForgotPassword: (email: string) => void;
}

export function AccountSettingsView({
  lang,
  t,
  onSwitchWorkspace,
  onForgotPassword,
}: AccountSettingsViewProps) {
  const { session, updateProfile, updateOrganisation } = useAuth();
  const [tab, setTab] = useState<'profile' | 'org'>('profile');

  const [fullName, setFullName] = useState(session?.profile.fullName ?? '');
  const [phone, setPhone] = useState(session?.profile.phone ?? '');
  const [country, setCountry] = useState(
    session?.profile.countryOfResidence ?? 'South Africa'
  );
  const [preferredLang, setPreferredLang] = useState<Language>(
    session?.profile.preferredLanguage ?? lang
  );

  const [orgName, setOrgName] = useState(session?.organisation?.name ?? '');
  const [orgType, setOrgType] = useState(
    session?.organisation?.organisationType ?? ''
  );
  const [orgCountry, setOrgCountry] = useState(
    session?.organisation?.countryOfRegistration ?? 'South Africa'
  );
  const [orgRegNum, setOrgRegNum] = useState(
    session?.organisation?.registrationNumber ?? ''
  );
  const [orgEmail, setOrgEmail] = useState(
    session?.organisation?.businessEmail ?? ''
  );
  const [orgPhone, setOrgPhone] = useState(
    session?.organisation?.contactNumber ?? ''
  );
  const [orgAddress, setOrgAddress] = useState(
    session?.organisation?.address ?? ''
  );

  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (!session) return null;

  const workspaceLabel = (ws: WorkspaceRole) =>
    ws === 'community'
      ? t.switcher.communityWorkspace
      : ws === 'organisation'
      ? t.switcher.organisationWorkspace
      : t.switcher.providerWorkspace;

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSavedMsg(null);
    setSaving(true);
    try {
      const res = await updateProfile({
        fullName,
        phone,
        countryOfResidence: country,
        preferredLanguage: preferredLang,
      });
      if (!res.ok) setError(res.error ?? t.validation.required);
      else setSavedMsg(t.settings.savedMsg);
    } finally {
      setSaving(false);
    }
  };

  const handleSaveOrg = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSavedMsg(null);
    setSaving(true);
    try {
      const res = await updateOrganisation({
        name: orgName,
        organisationType: orgType,
        countryOfRegistration: orgCountry,
        registrationNumber: orgRegNum,
        businessEmail: orgEmail,
        contactNumber: orgPhone,
        address: orgAddress,
      });
      if (!res.ok) setError(res.error ?? t.validation.required);
      else setSavedMsg(t.settings.savedMsg);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="view-enter max-w-4xl mx-auto px-5 sm:px-6 lg:px-8 pt-6 lg:pt-10 pb-12 space-y-6">
      <div>
        <span className="inline-block px-3 py-1 rounded-full bg-[#E6F4EC] border border-[#CFE5D8] text-[#145A32] text-[10.5px] font-bold tracking-[0.07em]">
          {t.settings.eyebrow}
        </span>
        <h1 className="font-display font-extrabold text-[24px] sm:text-[30px] text-[#18211C] tracking-tight mt-1">
          {t.settings.heading}
        </h1>
        <p className="text-[13.5px] text-[#4A5A50] mt-1">
          {t.settings.subtitle}
        </p>
      </div>

      {/* Status & Verification Summary */}
      <div className="bg-white rounded-2xl p-5 border border-[#E5EBE7] shadow-card space-y-3">
        <h2 className="font-display font-bold text-[15px] text-[#18211C]">
          {t.settings.statusSection}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-[12.5px]">
          <div className="bg-[#F8FAF9] border border-[#E5EBE7] rounded-xl p-3">
            <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#4A5A50] block">
              {t.dashboards.accountStatusLabel}
            </span>
            <span className="font-bold text-[#145A32] mt-1 inline-block">
              {t.dashboards.statusValues[session.user.accountStatus]}
            </span>
          </div>

          <div className="bg-[#F8FAF9] border border-[#E5EBE7] rounded-xl p-3">
            <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#4A5A50] block">
              {t.settings.emailVerifiedLabel}
            </span>
            <span
              className={`mt-1 inline-flex items-center gap-1 font-bold ${
                session.user.emailVerified
                  ? 'text-[#145A32]'
                  : 'text-[#B45309]'
              }`}
            >
              {session.user.emailVerified ? (
                <ShieldCheck className="w-3.5 h-3.5" strokeWidth={2.3} />
              ) : (
                <Clock className="w-3.5 h-3.5" strokeWidth={2.3} />
              )}
              {session.user.emailVerified
                ? t.settings.verified
                : t.settings.unverified}
            </span>
          </div>

          <div className="bg-[#F8FAF9] border border-[#E5EBE7] rounded-xl p-3 flex items-center justify-between gap-2">
            <div className="min-w-0">
              <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#4A5A50] block">
                {t.fields.email}
              </span>
              <span className="font-semibold text-[#18211C] truncate block mt-0.5">
                {session.user.email}
              </span>
            </div>
            <button
              type="button"
              onClick={() => onForgotPassword(session.user.email)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#E6F4EC] text-[#145A32] text-[11px] font-bold shrink-0 hover:bg-[#d5ecdf] transition cursor-pointer"
            >
              <KeyRound className="w-3 h-3" strokeWidth={2.2} />
              <span>{t.settings.resetPasswordBtn}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Tabs if user also has an Organisation */}
      {session.organisation && (
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => {
              setTab('profile');
              setSavedMsg(null);
              setError(null);
            }}
            className={`px-4 py-2 rounded-full text-[12.5px] font-semibold border transition cursor-pointer ${
              tab === 'profile'
                ? 'bg-[#145A32] border-[#145A32] text-white'
                : 'bg-white border-[#E5EBE7] text-[#4A5A50] hover:border-[#145A32]/40'
            }`}
          >
            {t.settings.profileTab}
          </button>
          <button
            type="button"
            onClick={() => {
              setTab('org');
              setSavedMsg(null);
              setError(null);
            }}
            className={`px-4 py-2 rounded-full text-[12.5px] font-semibold border transition cursor-pointer ${
              tab === 'org'
                ? 'bg-[#145A32] border-[#145A32] text-white'
                : 'bg-white border-[#E5EBE7] text-[#4A5A50] hover:border-[#145A32]/40'
            }`}
          >
            {t.settings.orgTab}
          </button>
        </div>
      )}

      {/* Forms */}
      {tab === 'profile' ? (
        <form
          onSubmit={handleSaveProfile}
          className="bg-white rounded-2xl p-5 sm:p-6 border border-[#E5EBE7] shadow-card space-y-4"
        >
          {error && (
            <div className="p-3 rounded-xl bg-[#FCF2F2] border border-[#F0C8CB] text-[#A8383F] text-[12.5px] font-semibold">
              {error}
            </div>
          )}
          {savedMsg && (
            <div className="p-3 rounded-xl bg-[#E6F4EC] border border-[#CFE5D8] text-[#145A32] text-[12.5px] font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" strokeWidth={2.3} />
              <span>{savedMsg}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="set-name" className="block text-[12px] font-bold text-[#18211C]">
                {t.fields.fullName}
              </label>
              <input
                id="set-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAF9] border border-[#E5EBE7] focus:border-[#145A32] text-[13.5px] outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="set-phone" className="block text-[12px] font-bold text-[#18211C]">
                {t.fields.phone}
              </label>
              <input
                id="set-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAF9] border border-[#E5EBE7] focus:border-[#145A32] text-[13.5px] outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="set-country" className="block text-[12px] font-bold text-[#18211C]">
                {t.fields.countryOfResidence}
              </label>
              <select
                id="set-country"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAF9] border border-[#E5EBE7] focus:border-[#145A32] text-[13.5px] outline-none"
              >
                {t.countries.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="set-lang" className="block text-[12px] font-bold text-[#18211C]">
                Language
              </label>
              <select
                id="set-lang"
                value={preferredLang}
                onChange={(e) => setPreferredLang(e.target.value as Language)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAF9] border border-[#E5EBE7] focus:border-[#145A32] text-[13.5px] outline-none"
              >
                <option value="EN">English (EN)</option>
                <option value="PT">Português (PT)</option>
                <option value="ZU">IsiZulu (ZU)</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="px-6 py-3 rounded-xl bg-[#145A32] hover:bg-[#0F4A28] text-white font-display font-bold text-[13.5px] transition cursor-pointer"
          >
            {saving ? t.settings.saving : t.settings.saveBtn}
          </button>
        </form>
      ) : (
        <form
          onSubmit={handleSaveOrg}
          className="bg-white rounded-2xl p-5 sm:p-6 border border-[#E5EBE7] shadow-card space-y-4"
        >
          {error && (
            <div className="p-3 rounded-xl bg-[#FCF2F2] border border-[#F0C8CB] text-[#A8383F] text-[12.5px] font-semibold">
              {error}
            </div>
          )}
          {savedMsg && (
            <div className="p-3 rounded-xl bg-[#E6F4EC] border border-[#CFE5D8] text-[#145A32] text-[12.5px] font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" strokeWidth={2.3} />
              <span>{savedMsg}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="set-org-name" className="block text-[12px] font-bold text-[#18211C]">
                {t.fields.organisationName}
              </label>
              <input
                id="set-org-name"
                type="text"
                value={orgName}
                onChange={(e) => setOrgName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAF9] border border-[#E5EBE7] focus:border-[#145A32] text-[13.5px] outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="set-org-type" className="block text-[12px] font-bold text-[#18211C]">
                {t.fields.organisationType}
              </label>
              <select
                id="set-org-type"
                value={orgType}
                onChange={(e) => setOrgType(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAF9] border border-[#E5EBE7] focus:border-[#145A32] text-[13.5px] outline-none"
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
              <label htmlFor="set-org-country" className="block text-[12px] font-bold text-[#18211C]">
                {t.fields.countryOfRegistration}
              </label>
              <input
                id="set-org-country"
                type="text"
                value={orgCountry}
                onChange={(e) => setOrgCountry(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAF9] border border-[#E5EBE7] focus:border-[#145A32] text-[13.5px] outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="set-org-reg" className="block text-[12px] font-bold text-[#18211C]">
                {t.fields.registrationNumber}
              </label>
              <input
                id="set-org-reg"
                type="text"
                value={orgRegNum}
                onChange={(e) => setOrgRegNum(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAF9] border border-[#E5EBE7] focus:border-[#145A32] text-[13.5px] outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="set-org-email" className="block text-[12px] font-bold text-[#18211C]">
                {t.fields.businessEmail}
              </label>
              <input
                id="set-org-email"
                type="email"
                value={orgEmail}
                onChange={(e) => setOrgEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAF9] border border-[#E5EBE7] focus:border-[#145A32] text-[13.5px] outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="set-org-phone" className="block text-[12px] font-bold text-[#18211C]">
                {t.fields.contactNumber}
              </label>
              <input
                id="set-org-phone"
                type="tel"
                value={orgPhone}
                onChange={(e) => setOrgPhone(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAF9] border border-[#E5EBE7] focus:border-[#145A32] text-[13.5px] outline-none"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="set-org-address" className="block text-[12px] font-bold text-[#18211C]">
              {t.fields.address}
            </label>
            <input
              id="set-org-address"
              type="text"
              value={orgAddress}
              onChange={(e) => setOrgAddress(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAF9] border border-[#E5EBE7] focus:border-[#145A32] text-[13.5px] outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            className="px-6 py-3 rounded-xl bg-[#145A32] hover:bg-[#0F4A28] text-white font-display font-bold text-[13.5px] transition cursor-pointer"
          >
            {saving ? t.settings.saving : t.settings.saveBtn}
          </button>
        </form>
      )}

      {/* Authorised Workspaces Overview */}
      <div className="bg-white rounded-2xl p-5 border border-[#E5EBE7] shadow-card space-y-3">
        <h2 className="font-display font-bold text-[15px] text-[#18211C]">
          {t.settings.workspacesSection}
        </h2>
        <div className="space-y-2">
          {session.authorisedWorkspaces.map((ws) => {
            const isCurrent = session.activeWorkspace === ws;
            return (
              <div
                key={ws}
                className={`rounded-xl px-4 py-3 border flex items-center justify-between gap-2 ${
                  isCurrent
                    ? 'bg-[#E6F4EC] border-[#CFE5D8]'
                    : 'bg-[#F8FAF9] border-[#E5EBE7]'
                }`}
              >
                <span className="font-semibold text-[13.5px] text-[#18211C]">
                  {workspaceLabel(ws)}
                </span>
                {isCurrent ? (
                  <span className="px-2.5 py-0.5 rounded-full bg-[#145A32] text-white text-[10.5px] font-bold">
                    {t.settings.currentBadge}
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => onSwitchWorkspace(ws)}
                    className="px-3 py-1 rounded-lg bg-white border border-[#CFE5D8] text-[#145A32] text-[12px] font-bold hover:bg-[#E6F4EC] cursor-pointer"
                  >
                    {t.settings.switchToBtn}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
