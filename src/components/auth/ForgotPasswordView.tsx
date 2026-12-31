import { CheckCircle2, KeyRound } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../../contexts/useAuth';
import type { AuthTranslationPack } from '../../data/authTranslations';
import { PasswordField } from './PasswordField';

interface ForgotPasswordViewProps {
  t: AuthTranslationPack;
  initialEmail?: string;
  onBackToLogin: () => void;
}

export function ForgotPasswordView({
  t,
  initialEmail = '',
  onBackToLogin,
}: ForgotPasswordViewProps) {
  const { requestPasswordReset, confirmPasswordReset } = useAuth();
  const [step, setStep] = useState<'request' | 'reset' | 'done'>('request');
  const [email, setEmail] = useState(initialEmail);
  const [devResetToken, setDevResetToken] = useState<string | undefined>();
  const [token, setToken] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setError(t.validation.invalidEmail);
      return;
    }
    setError(null);
    setSubmitting(true);
    try {
      const res = await requestPasswordReset(email);
      if (!res.ok) {
        setError(res.error ?? t.validation.required);
        return;
      }
      if (res.devResetToken) {
        setDevResetToken(res.devResetToken);
        setToken(res.devResetToken);
      }
      setStep('reset');
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token.trim()) {
      setError(t.validation.required);
      return;
    }
    if (newPassword.length < 8) {
      setError(t.validation.weakPassword);
      return;
    }
    setError(null);
    setSubmitting(true);
    try {
      const res = await confirmPasswordReset(email, token, newPassword);
      if (!res.ok) {
        setError(res.error ?? t.validation.required);
        return;
      }
      setStep('done');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="view-enter max-w-md mx-auto px-5 sm:px-6 pt-10 sm:pt-16 pb-12">
      <div className="bg-white rounded-2xl p-6 sm:p-7 border border-[#E5EBE7] shadow-card space-y-5">
        {step === 'done' ? (
          <div className="text-center space-y-4 py-3">
            <div className="w-14 h-14 rounded-full bg-[#E6F4EC] border border-[#CFE5D8] text-[#145A32] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-7 h-7" strokeWidth={2.3} />
            </div>
            <p className="text-[14px] font-semibold text-[#18211C] leading-relaxed">
              {t.forgotPassword.resetSuccess}
            </p>
            <button
              type="button"
              onClick={onBackToLogin}
              className="w-full py-3.5 px-5 rounded-2xl bg-[#145A32] hover:bg-[#0F4A28] text-white font-display font-bold text-[14.5px] transition active:scale-[0.98] cursor-pointer"
            >
              {t.forgotPassword.backToLogin}
            </button>
          </div>
        ) : step === 'request' ? (
          <>
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-[#E6F4EC] border border-[#CFE5D8] text-[#145A32] flex items-center justify-center mx-auto">
                <KeyRound className="w-6 h-6" strokeWidth={2} />
              </div>
              <span className="inline-block px-3 py-0.5 rounded-full bg-[#E6F4EC] text-[#145A32] text-[10.5px] font-bold tracking-[0.07em]">
                {t.forgotPassword.eyebrow}
              </span>
              <h1 className="font-display font-extrabold text-[23px] text-[#18211C]">
                {t.forgotPassword.heading}
              </h1>
              <p className="text-[13px] text-[#4A5A50]">
                {t.forgotPassword.subtitle}
              </p>
            </div>

            <form onSubmit={handleRequest} noValidate className="space-y-4">
              {error && (
                <div
                  role="alert"
                  className="p-3 rounded-xl bg-[#FCF2F2] border border-[#F0C8CB] text-[#A8383F] text-[12.5px] font-semibold"
                >
                  {error}
                </div>
              )}

              <div className="space-y-1.5">
                <label
                  htmlFor="forgot-email"
                  className="block text-[12px] font-bold text-[#18211C]"
                >
                  {t.fields.email} *
                </label>
                <input
                  id="forgot-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAF9] border border-[#E5EBE7] focus:border-[#145A32] focus:bg-white text-[13.5px] text-[#18211C] outline-none transition"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 px-5 rounded-2xl bg-[#145A32] hover:bg-[#0F4A28] disabled:bg-[#9BB8A7] text-white font-display font-bold text-[14.5px] transition active:scale-[0.98] cursor-pointer"
              >
                {submitting
                  ? t.forgotPassword.sending
                  : t.forgotPassword.sendBtn}
              </button>
            </form>

            <div className="text-center">
              <button
                type="button"
                onClick={onBackToLogin}
                className="text-[12.5px] font-semibold text-[#4A5A50] hover:text-[#145A32] underline underline-offset-2 cursor-pointer"
              >
                {t.forgotPassword.backToLogin}
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="text-center space-y-1.5">
              <h1 className="font-display font-extrabold text-[22px] text-[#18211C]">
                {t.forgotPassword.resetHeading}
              </h1>
              <p className="text-[13px] text-[#4A5A50]">
                {t.forgotPassword.resetSubtitle}
              </p>
            </div>

            {devResetToken && (
              <div className="rounded-xl bg-[#E6F4EC]/75 border border-[#CFE5D8] px-3.5 py-2.5 text-[12px] text-[#145A32] text-center">
                <span className="font-semibold">
                  {t.forgotPassword.devResetHint}
                </span>{' '}
                <code className="font-mono font-bold bg-white px-2 py-0.5 rounded border border-[#CFE5D8]">
                  {devResetToken}
                </code>
              </div>
            )}

            <form onSubmit={handleReset} noValidate className="space-y-4">
              {error && (
                <div
                  role="alert"
                  className="p-3 rounded-xl bg-[#FCF2F2] border border-[#F0C8CB] text-[#A8383F] text-[12.5px] font-semibold"
                >
                  {error}
                </div>
              )}

              <div className="space-y-1.5">
                <label
                  htmlFor="reset-code"
                  className="block text-[12px] font-bold text-[#18211C]"
                >
                  {t.fields.verificationCode} *
                </label>
                <input
                  id="reset-code"
                  type="text"
                  value={token}
                  onChange={(e) => setToken(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAF9] border border-[#E5EBE7] focus:border-[#145A32] focus:bg-white text-[13.5px] font-mono text-[#18211C] outline-none transition"
                />
              </div>

              <PasswordField
                id="reset-new-password"
                label={t.fields.newPassword}
                value={newPassword}
                onChange={setNewPassword}
                showStrength
                t={t}
              />

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 px-5 rounded-2xl bg-[#145A32] hover:bg-[#0F4A28] disabled:bg-[#9BB8A7] text-white font-display font-bold text-[14.5px] transition active:scale-[0.98] cursor-pointer"
              >
                {submitting
                  ? t.forgotPassword.resetting
                  : t.forgotPassword.resetBtn}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
