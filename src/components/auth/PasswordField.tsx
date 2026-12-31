import { Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';
import type { AuthTranslationPack } from '../../data/authTranslations';
import { evaluatePasswordStrength } from '../../utils/password';

interface PasswordFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  showStrength?: boolean;
  autoComplete?: string;
  placeholder?: string;
  t: AuthTranslationPack;
}

const STRENGTH_COLORS: Record<number, string> = {
  0: 'bg-[#E5EBE7]',
  1: 'bg-[#C84B52]',
  2: 'bg-[#D97706]',
  3: 'bg-[#2E7D4F]',
  4: 'bg-[#145A32]',
};

const STRENGTH_TEXT_COLORS: Record<number, string> = {
  0: 'text-[#4A5A50]',
  1: 'text-[#A8383F]',
  2: 'text-[#B45309]',
  3: 'text-[#145A32]',
  4: 'text-[#0D3B22]',
};

export function PasswordField({
  id,
  label,
  value,
  onChange,
  showStrength = false,
  autoComplete = 'new-password',
  placeholder = '••••••••',
  t,
}: PasswordFieldProps) {
  const [visible, setVisible] = useState(false);
  const strength = evaluatePasswordStrength(value);

  return (
    <div className="space-y-1.5">
      <label
        htmlFor={id}
        className="block text-[12px] font-bold text-[#18211C]"
      >
        {label} *
      </label>
      <div className="relative">
        <input
          id={id}
          type={visible ? 'text' : 'password'}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoComplete={autoComplete}
          placeholder={placeholder}
          className="w-full pl-3.5 pr-11 py-2.5 rounded-xl bg-[#F8FAF9] border border-[#E5EBE7] focus:border-[#145A32] focus:bg-white text-[13.5px] text-[#18211C] placeholder:text-[#63746A] outline-none transition"
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={
            visible
              ? t.passwordStrength.hidePassword
              : t.passwordStrength.showPassword
          }
          className="w-9 h-9 rounded-lg hover:bg-[#E6F4EC] text-[#4A5A50] hover:text-[#145A32] flex items-center justify-center absolute right-1 top-1/2 -translate-y-1/2 transition cursor-pointer"
        >
          {visible ? (
            <EyeOff className="w-4 h-4" strokeWidth={2} />
          ) : (
            <Eye className="w-4 h-4" strokeWidth={2} />
          )}
        </button>
      </div>

      {showStrength && value.length > 0 && (
        <div className="space-y-1 pt-0.5">
          <div className="grid grid-cols-4 gap-1" aria-hidden="true">
            {[1, 2, 3, 4].map((seg) => (
              <div
                key={seg}
                className={`h-1.5 rounded-full transition-colors ${
                  strength.score >= seg
                    ? STRENGTH_COLORS[strength.score]
                    : 'bg-[#E5EBE7]'
                }`}
              />
            ))}
          </div>
          <div className="flex items-center justify-between gap-2 text-[11px]">
            <span className="text-[#4A5A50]">{t.passwordStrength.hint}</span>
            <span
              className={`font-bold shrink-0 ${
                STRENGTH_TEXT_COLORS[strength.score]
              }`}
            >
              {t.passwordStrength.label}:{' '}
              {t.passwordStrength.levels[strength.score]}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
