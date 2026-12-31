import { useState } from 'react';
import { useAuth } from '../../contexts/useAuth';
import type { AuthTranslationPack } from '../../data/authTranslations';
import type { WorkspaceRole } from '../../types/auth';
import { PasswordField } from './PasswordField';

interface LoginViewProps {
  t: AuthTranslationPack;
  isLocalFallback: boolean;
  initialEmail?: string;
  onAuthenticated: (workspace: WorkspaceRole) => void;
  onRequireVerify: (email: string, devToken?: string) => void;
  onForgotPassword: (email: string) => void;
  onGoWelcome: () => void;
}

export function LoginView({
  t,
  isLocalFallback,
  initialEmail = '',
  onAuthenticated,
  onRequireVerify,
  onForgotPassword,
  onGoWelcome,
}: LoginViewProps) {
  const { login } = useAuth();
  const [email, setEmail] = useState(initialEmail);
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [unverifiedEmail, setUnverifiedEmail] = useState<{
    email: string;
    devToken?: string;
  } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      setError(t.validation.required);
      return;
    }

    setError(null);
    setUnverifiedEmail(null);
    setSubmitting(true);
    try {
      const res = await login(email, password);
      if (!res.ok) {
        if (res.requiresEmailVerification) {
          setUnverifiedEmail({
            email: res.email ?? email.trim(),
            devToken: res.devVerificationToken,
          });
        }
        setError(res.error ?? t.validation.required);
        return;
      }
      if (res.session) {
        onAuthenticated(res.session.activeWorkspace);
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="view-enter max-w-md mx-auto px-5 sm:px-6 pt-8 sm:pt-14 pb-12 space-y-5">
      <div className="text-center space-y-2">
        <span className="inline-block px-3 py-1 rounded-full bg-[#E6F4EC] border border-[#CFE5D8] text-[#145A32] text-[10.5px] font-bold tracking-[0.07em]">
          {t.login.eyebrow}
        </span>
        <h1 className="font-display font-extrabold text-[26px] sm:text-[30px] text-[#18211C] tracking-tight">
          {t.login.heading}
        </h1>
        <p className="text-[13.5px] text-[#4A5A50]">{t.login.subtitle}</p>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="bg-white rounded-2xl p-5 sm:p-7 border border-[#E5EBE7] shadow-card space-y-4"
      >
        {error && (
          <div
            role="alert"
            className="p-3 rounded-xl bg-[#FCF2F2] border border-[#F0C8CB] text-[#A8383F] text-[12.5px] font-semibold space-y-2"
          >
            <p>{error}</p>
            {unverifiedEmail && (
              <button
                type="button"
                onClick={() =>
                  onRequireVerify(
                    unverifiedEmail.email,
                    unverifiedEmail.devToken
                  )
                }
                className="underline font-bold cursor-pointer"
              >
                {t.login.verifyNowBtn} →
              </button>
            )}
          </div>
        )}

        <div className="space-y-1.5">
          <label
            htmlFor="login-email"
            className="block text-[12px] font-bold text-[#18211C]"
          >
            {t.fields.email} *
          </label>
          <input
            id="login-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAF9] border border-[#E5EBE7] focus:border-[#145A32] focus:bg-white text-[13.5px] text-[#18211C] outline-none transition"
          />
        </div>

        <PasswordField
          id="login-password"
          label={t.fields.password}
          value={password}
          onChange={setPassword}
          autoComplete="current-password"
          t={t}
        />

        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => onForgotPassword(email.trim())}
            className="text-[12px] font-semibold text-[#145A32] hover:underline cursor-pointer"
          >
            {t.login.forgotPassword}
          </button>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full py-3.5 px-5 rounded-2xl bg-[#145A32] hover:bg-[#0F4A28] disabled:bg-[#9BB8A7] text-white font-display font-bold text-[14.5px] shadow-md shadow-[#145A32]/15 transition active:scale-[0.98] cursor-pointer"
        >
          {submitting ? t.login.submitting : t.login.submit}
        </button>

        <p className="text-center text-[13px] text-[#4A5A50] pt-1">
          {t.login.noAccount}{' '}
          <button
            type="button"
            onClick={onGoWelcome}
            className="font-bold text-[#145A32] underline underline-offset-2 cursor-pointer"
          >
            {t.login.createAccount}
          </button>
        </p>
      </form>

      {isLocalFallback && (
        <div className="px-3.5 py-2 rounded-xl bg-[#E6F4EC]/70 border border-[#CFE5D8] text-[11px] text-[#145A32] font-medium text-center">
          {t.devModeNotice}
        </div>
      )}
    </div>
  );
}
