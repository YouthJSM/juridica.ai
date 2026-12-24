import {
  CheckCircle2,
  Clock,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { useState } from 'react';
import type { Language, TranslationPack } from '../types';
import { generateReference } from '../utils/storage';

interface GetHelpViewProps {
  lang: Language;
  t: TranslationPack;
  onGoHome: () => void;
}

const LANGUAGES: { code: Language; label: string }[] = [
  { code: 'EN', label: 'English' },
  { code: 'PT', label: 'Português' },
  { code: 'ZU', label: 'IsiZulu' },
];

export function GetHelpView({ lang, t, onGoHome }: GetHelpViewProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('');
  const [preferredLang, setPreferredLang] = useState<Language>(lang);
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !topic || !trimmedMessage) {
      setError(t.help.errorRequired);
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmedEmail)) {
      setError(t.help.errorEmail);
      return;
    }

    setError(null);
    setSubmittedRef(generateReference());
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setTopic('');
    setMessage('');
    setError(null);
    setSubmittedRef(null);
    setPreferredLang(lang);
  };

  const selectedLangLabel =
    LANGUAGES.find((l) => l.code === preferredLang)?.label ?? preferredLang;

  return (
    <div className="view-enter pb-10 lg:pb-16 space-y-5">
      {/* High-contrast Dark Pine (#0D3B22) Header Band — full width, inner max-w-3xl */}
      <div className="w-full bg-[#0D3B22] text-white">
        <div className="max-w-3xl mx-auto px-5 sm:px-6 pt-6 lg:pt-10 pb-11 lg:pb-14 space-y-3">
          <span className="inline-block px-3 py-1 rounded-full bg-white/14 border border-white/20 text-[#D8F3E3] text-[10.5px] font-bold uppercase tracking-[0.07em]">
            {t.help.badge}
          </span>
          <h1 className="font-display font-extrabold text-[24px] sm:text-[30px] lg:text-[34px] leading-[1.15] text-white tracking-tight">
            {t.help.title}
          </h1>
          <p className="text-[13.5px] sm:text-[15px] text-[#E6F4EC] leading-relaxed max-w-2xl">
            {t.help.subtitle}
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/12 text-white text-[11px] font-semibold">
              <Clock className="w-3.5 h-3.5 text-[#6EE7B7]" strokeWidth={2.2} />
              {t.help.responsePill}
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/12 text-white text-[11px] font-semibold">
              <ShieldCheck
                className="w-3.5 h-3.5 text-[#6EE7B7]"
                strokeWidth={2.2}
              />
              {t.help.freePill}
            </span>
          </div>
        </div>
      </div>

      {/* Form or Confirmation Card */}
      <div className="max-w-3xl mx-auto px-5 sm:px-6 -mt-6">
        <div className="bg-white rounded-2xl p-5 sm:p-7 border border-[#E5EBE7] shadow-card">
          {submittedRef ? (
            <div className="py-5 text-center space-y-3.5 max-w-md mx-auto">
              <div className="w-14 h-14 rounded-full bg-[#E6F4EC] border border-[#CFE5D8] text-[#145A32] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" strokeWidth={2.3} />
              </div>
              <div className="space-y-1.5">
                <h2 className="font-display font-extrabold text-[21px] text-[#18211C]">
                  {t.help.confirmTitle}
                </h2>
                <p className="text-[13px] text-[#4A5A50] leading-relaxed">
                  {t.help.confirmSubtitle}
                </p>
              </div>

              <div className="rounded-xl bg-[#E6F4EC] border border-[#CFE5D8] px-4 py-3 space-y-1">
                <p className="text-[10.5px] font-bold uppercase tracking-wider text-[#4A5A50]">
                  {t.help.confirmRefLabel}
                </p>
                <p className="font-display font-extrabold text-[18px] text-[#145A32] tracking-wide">
                  {submittedRef}
                </p>
                <p className="text-[11.5px] text-[#4A5A50] pt-0.5">
                  {t.help.confirmLangLabel}:{' '}
                  <strong className="text-[#18211C]">{selectedLangLabel}</strong>
                </p>
              </div>

              <div className="pt-2 space-y-2">
                <button
                  type="button"
                  onClick={resetForm}
                  className="w-full py-3 rounded-xl bg-[#145A32] hover:bg-[#0F4A28] text-white font-semibold text-[13.5px] transition active:scale-[0.98] cursor-pointer"
                >
                  {t.help.confirmNewRequest}
                </button>
                <button
                  type="button"
                  onClick={onGoHome}
                  className="w-full py-3 rounded-xl bg-[#F8FAF9] hover:bg-[#E6F4EC]/70 text-[#18211C] font-semibold text-[13.5px] border border-[#E5EBE7] transition active:scale-[0.98] cursor-pointer"
                >
                  {t.help.confirmGoHome}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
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
                  <label
                    htmlFor="help-name"
                    className="block text-[12px] font-bold text-[#18211C]"
                  >
                    {t.help.labels.name} *
                  </label>
                  <input
                    id="help-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.help.placeholders.name}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAF9] border border-[#E5EBE7] focus:border-[#145A32] focus:bg-white text-[13.5px] text-[#18211C] placeholder:text-[#63746A] outline-none transition"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="help-email"
                    className="block text-[12px] font-bold text-[#18211C]"
                  >
                    {t.help.labels.email} *
                  </label>
                  <input
                    id="help-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.help.placeholders.email}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAF9] border border-[#E5EBE7] focus:border-[#145A32] focus:bg-white text-[13.5px] text-[#18211C] placeholder:text-[#63746A] outline-none transition"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="help-topic"
                    className="block text-[12px] font-bold text-[#18211C]"
                  >
                    {t.help.labels.topic} *
                  </label>
                  <select
                    id="help-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAF9] border border-[#E5EBE7] focus:border-[#145A32] focus:bg-white text-[13.5px] text-[#18211C] outline-none transition"
                  >
                    <option value="">{t.help.placeholders.topic}</option>
                    {t.topics.map((tp) => (
                      <option key={tp.id} value={tp.id}>
                        {tp.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <span className="block text-[12px] font-bold text-[#18211C]">
                    {t.help.labels.preferredLang}
                  </span>
                  <div className="grid grid-cols-3 gap-1.5">
                    {LANGUAGES.map((item) => {
                      const active = preferredLang === item.code;
                      return (
                        <button
                          key={item.code}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setPreferredLang(item.code)}
                          className={`py-2 px-1.5 rounded-xl text-[12px] font-semibold border transition cursor-pointer ${
                            active
                              ? 'bg-[#E6F4EC] border-[#145A32] text-[#145A32]'
                              : 'bg-[#F8FAF9] border-[#E5EBE7] text-[#4A5A50] hover:border-[#CFE5D8]'
                          }`}
                        >
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="help-message"
                  className="block text-[12px] font-bold text-[#18211C]"
                >
                  {t.help.labels.message} *
                </label>
                <textarea
                  id="help-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.help.placeholders.message}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAF9] border border-[#E5EBE7] focus:border-[#145A32] focus:bg-white text-[13.5px] text-[#18211C] placeholder:text-[#63746A] outline-none resize-none transition"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto sm:min-w-[240px] py-3.5 px-6 rounded-2xl bg-[#145A32] hover:bg-[#0F4A28] text-white font-display font-bold text-[14.5px] shadow-md shadow-[#145A32]/15 transition active:scale-[0.98] cursor-pointer"
              >
                {t.help.submit}
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Coral-tinted Legal Disclaimer */}
      <div className="max-w-3xl mx-auto px-5 sm:px-6">
        <div className="rounded-2xl bg-[#FCF2F2] border border-[#F0C8CB] p-4 flex items-start gap-2.5">
          <ShieldAlert
            className="w-4 h-4 text-[#A8383F] shrink-0 mt-0.5"
            strokeWidth={2.1}
          />
          <p className="text-[12px] leading-relaxed text-[#4A5A50]">
            <strong className="text-[#A8383F]">{t.disclaimerLabel}</strong>{' '}
            {t.disclaimerText}
          </p>
        </div>
      </div>
    </div>
  );
}
