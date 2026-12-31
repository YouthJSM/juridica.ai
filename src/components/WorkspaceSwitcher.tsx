import {
  Briefcase,
  Building2,
  Check,
  ChevronDown,
  LogOut,
  Settings,
  User,
  Users,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useAuth } from '../contexts/useAuth';
import type { AuthTranslationPack } from '../data/authTranslations';
import type { WorkspaceRole } from '../types/auth';

interface WorkspaceSwitcherProps {
  t: AuthTranslationPack;
  variant?: 'header' | 'drawer';
  onSwitchWorkspace: (workspace: WorkspaceRole) => void;
  onOpenSettings: () => void;
  onLogout: () => void;
  onGoLogin: () => void;
}

function WorkspaceIcon({ role }: { role: WorkspaceRole }) {
  switch (role) {
    case 'community':
      return <Users className="w-4 h-4 shrink-0" strokeWidth={2} />;
    case 'organisation':
      return <Building2 className="w-4 h-4 shrink-0" strokeWidth={2} />;
    case 'provider':
      return <Briefcase className="w-4 h-4 shrink-0" strokeWidth={2} />;
  }
}

export function WorkspaceSwitcher({
  t,
  variant = 'header',
  onSwitchWorkspace,
  onOpenSettings,
  onLogout,
  onGoLogin,
}: WorkspaceSwitcherProps) {
  const { session } = useAuth();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open || variant !== 'header') return;
    const handleClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('mousedown', handleClick);
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('mousedown', handleClick);
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, variant]);

  const workspaceLabel = (ws: WorkspaceRole) =>
    ws === 'community'
      ? t.switcher.communityWorkspace
      : ws === 'organisation'
      ? t.switcher.organisationWorkspace
      : t.switcher.providerWorkspace;

  if (!session) {
    return (
      <button
        type="button"
        onClick={onGoLogin}
        className={`inline-flex items-center justify-center gap-1.5 font-bold transition cursor-pointer ${
          variant === 'drawer'
            ? 'w-full py-2.5 px-3 rounded-xl bg-[#145A32] hover:bg-[#0F4A28] text-white text-[12.5px]'
            : 'px-3 py-1.5 rounded-full bg-[#145A32] hover:bg-[#0F4A28] text-white text-[11.5px] shrink-0'
        }`}
      >
        <User className="w-3.5 h-3.5 shrink-0" strokeWidth={2.2} />
        <span>{t.switcher.signInBtn}</span>
      </button>
    );
  }

  const firstName = session.profile.fullName.split(' ')[0] || t.switcher.accountBtn;

  if (variant === 'drawer') {
    return (
      <div className="rounded-xl bg-white border border-[#E5EBE7] p-3 space-y-2.5">
        <div className="min-w-0">
          <p className="text-[12.5px] font-bold text-[#18211C] truncate">
            {session.profile.fullName}
          </p>
          <p className="text-[11px] text-[#4A5A50] truncate">
            {session.user.email}
          </p>
        </div>

        <div className="space-y-1 pt-1 border-t border-[#E5EBE7]">
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#4A5A50] px-1">
            {t.switcher.workspacesLabel}
          </p>
          {session.authorisedWorkspaces.map((ws) => {
            const active = session.activeWorkspace === ws;
            return (
              <button
                key={ws}
                type="button"
                onClick={() => onSwitchWorkspace(ws)}
                className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-[12px] font-semibold transition cursor-pointer ${
                  active
                    ? 'bg-[#E6F4EC] text-[#145A32]'
                    : 'text-[#18211C] hover:bg-[#F8FAF9]'
                }`}
              >
                <span className="inline-flex items-center gap-2 min-w-0">
                  <WorkspaceIcon role={ws} />
                  <span className="truncate">{workspaceLabel(ws)}</span>
                </span>
                {active && <Check className="w-3.5 h-3.5 shrink-0" strokeWidth={2.6} />}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-2 gap-1.5 pt-1.5 border-t border-[#E5EBE7]">
          <button
            type="button"
            onClick={onOpenSettings}
            className="inline-flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg bg-[#F8FAF9] hover:bg-[#E6F4EC] text-[#18211C] text-[11.5px] font-semibold cursor-pointer"
          >
            <Settings className="w-3.5 h-3.5 text-[#145A32]" strokeWidth={2} />
            <span className="truncate">{t.switcher.accountSettings}</span>
          </button>
          <button
            type="button"
            onClick={onLogout}
            className="inline-flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg bg-[#FCF2F2] hover:bg-[#f9e1e2] text-[#A8383F] text-[11.5px] font-semibold cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" strokeWidth={2} />
            <span className="truncate">{t.switcher.logout}</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div ref={menuRef} className="relative shrink-0">
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen((o) => !o)}
        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-[#F8FAF9] hover:bg-[#E6F4EC] border border-[#E5EBE7] text-[#18211C] text-[12px] font-semibold transition cursor-pointer"
      >
        <span className="w-6 h-6 rounded-full bg-[#0D3B22] text-white text-[10.5px] font-bold flex items-center justify-center shrink-0">
          {firstName.charAt(0).toUpperCase()}
        </span>
        <span className="hidden sm:inline max-w-[84px] truncate">{firstName}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-[#4A5A50] transition-transform ${
            open ? 'rotate-180' : ''
          }`}
          strokeWidth={2.2}
        />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 mt-2 w-64 bg-white rounded-2xl border border-[#E5EBE7] shadow-lg p-2 z-50 space-y-1.5"
        >
          <div className="px-2.5 py-2 border-b border-[#E5EBE7]">
            <p className="text-[13px] font-bold text-[#18211C] truncate">
              {session.profile.fullName}
            </p>
            <p className="text-[11px] text-[#4A5A50] truncate">
              {session.user.email}
            </p>
          </div>

          <div className="space-y-1 py-1">
            <p className="px-2.5 text-[10px] font-bold uppercase tracking-wider text-[#4A5A50]">
              {t.switcher.workspacesLabel}
            </p>
            {session.authorisedWorkspaces.map((ws) => {
              const active = session.activeWorkspace === ws;
              return (
                <button
                  key={ws}
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setOpen(false);
                    onSwitchWorkspace(ws);
                  }}
                  className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl text-[12.5px] font-semibold transition cursor-pointer ${
                    active
                      ? 'bg-[#E6F4EC] text-[#145A32]'
                      : 'text-[#18211C] hover:bg-[#F8FAF9]'
                  }`}
                >
                  <span className="inline-flex items-center gap-2 min-w-0">
                    <WorkspaceIcon role={ws} />
                    <span className="truncate">{workspaceLabel(ws)}</span>
                  </span>
                  {active && <Check className="w-3.5 h-3.5 shrink-0" strokeWidth={2.6} />}
                </button>
              );
            })}
          </div>

          <div className="pt-1 border-t border-[#E5EBE7] space-y-1">
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setOpen(false);
                onOpenSettings();
              }}
              className="w-full flex items-center gap-2 px-2.5 py-2 rounded-xl text-[12.5px] font-semibold text-[#18211C] hover:bg-[#F8FAF9] cursor-pointer"
            >
              <Settings className="w-4 h-4 text-[#145A32]" strokeWidth={2} />
              <span>{t.switcher.accountSettings}</span>
            </button>
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setOpen(false);
                onLogout();
              }}
              className="w-full flex items-center gap-2 px-2.5 py-2 rounded-xl text-[12.5px] font-semibold text-[#A8383F] hover:bg-[#FCF2F2] cursor-pointer"
            >
              <LogOut className="w-4 h-4" strokeWidth={2} />
              <span>{t.switcher.logout}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
