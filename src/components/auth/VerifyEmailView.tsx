import { CheckCircle2, MailCheck } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../../contexts/useAuth';
import type { AuthTranslationPack } from '../../data/authTranslations';
import type { WorkspaceRole } from '../../types/auth';

interface VerifyEmailViewProps {
  t: AuthTranslationPack;
  email: string;
  devToken?: string;
  onVerified: (workspace: WorkspaceRole) => void;
  onBackToLogin: () => void;
}

export function VerifyEmailView({
  t,
  email,
  devToken,
  onVerified,
  onBackToLogin,
}: VerifyEmailViewProps) {
  const { verifyEmail } = useAuth();
  const [token, setToken] = useState(devToken ?? '');
  const [error, setError] = useState<string | null>(null);
  const [verifiedWorkspace, setVerifiedWorkspace] =
    useState<WorkspaceRole | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await verifyEmail(email, token.trim() || undefined);
      if (!res.ok) {
        setError(res.error ?? t.validation.required);
        return;
      }
      const ws = res.session?.activeWorkspace ?? 'community';
      setVerifiedWorkspace(ws);
      window.setTimeout(() => onVerified(ws), 650);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="view-enter max-w-md mx-auto px-5 sm:px-6 pt-10 sm:pt-16 pb-12">
      <div className="bg-white rounded-2xl p-6 sm:p-7 border border-[#E5EBE7] shadow-card space-y-5 text-center">
        {verifiedWorkspace ? (
          <div className="py-4 space-y-3">
            <div className="w-14 h-14 rounded-full bg-[#E6F4EC] border border-[#CFE5D8] text-[#145A32] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-7 h-7" strokeWidth={2.3} />
            </div>
            <h1 className="font-display font-extrabold text-[22px] text-[#18211C]">
              {t.verifyEmail.successTitle}
            </h1>
          </div>
        ) : (
          <>
            <div className="w-14 h-14 rounded-2xl bg-[#E6F4EC] border border-[#CFE5D8] text-[#145A32] flex items-center justify-center mx-auto">
              <MailCheck className="w-7 h-7" strokeWidth={2} />
            </div>
            <div className="space-y-1.5">
              <span className="inline-block px-3 py-0.5 rounded-full bg-[#E6F4EC] text-[#145A32] text-[10.5px] font-bold tracking-[0.07em]">
                {t.verifyEmail.eyebrow}
              </span>
              <h1 className="font-display font-extrabold text-[23px] text-[#18211C]">
                {t.verifyEmail.heading}
              </h1>
              <p className="text-[13px] text-[#4A5A50] leading-relaxed">
                {t.verifyEmail.subtitle}
              </p>
              <p className="text-[13px] font-bold text-[#145A32] pt-1 break-all">
                {email}
              </p>
            </div>

            {devToken && (
              <div className="rounded-xl bg-[#E6F4EC]/75 border border-[#CFE5D8] px-3.5 py-2.5 text-[12px] text-[#145A32]">
                <span className="font-semibold">{t.verifyEmail.devHint}</span>{' '}
                <code className="font-mono font-bold bg-white px-2 py-0.5 rounded border border-[#CFE5D8]">
                  {devToken}
                </code>
              </div>
            )}

            <form onSubmit={handleVerify} className="space-y-3 text-left">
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
                  htmlFor="verify-code"
                  className="block text-[12px] font-bold text-[#18211C]"
                >
                  {t.fields.verificationCode}
                </label>
                <input
                  id="verify-code"
                  type="text"
                  value={token}
                  onChange={(e) => setToken(e.target.value)}
                  placeholder="VER-123456"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAF9] border border-[#E5EBE7] focus:border-[#145A32] focus:bg-white text-[13.5px] font-mono text-[#18211C] outline-none transition"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 px-5 rounded-2xl bg-[#145A32] hover:bg-[#0F4A28] disabled:bg-[#9BB8A7] text-white font-display font-bold text-[14.5px] transition active:scale-[0.98] cursor-pointer"
              >
                {submitting ? t.verifyEmail.verifying : t.verifyEmail.verifyBtn}
              </button>
            </form>

            <button
              type="button"
              onClick={onBackToLogin}
              className="text-[12.5px] font-semibold text-[#4A5A50] hover:text-[#145A32] underline underline-offset-2 cursor-pointer"
            >
              {t.verifyEmail.backToLogin}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
