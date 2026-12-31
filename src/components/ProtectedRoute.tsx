import { Lock, LogIn } from 'lucide-react';
import type { ReactNode } from 'react';
import { useAuth } from '../contexts/useAuth';
import type { WorkspaceRole } from '../types/auth';

interface ProtectedRouteProps {
  allowedRoles?: WorkspaceRole[];
  children: ReactNode;
  onRequireLogin: () => void;
  onRedirectWorkspace: (workspace: WorkspaceRole) => void;
  labels: {
    signInRequiredTitle: string;
    signInRequiredDesc: string;
    signInBtn: string;
    unauthorisedTitle: string;
    unauthorisedDesc: string;
    goToWorkspaceBtn: string;
  };
}

export function ProtectedRoute({
  allowedRoles,
  children,
  onRequireLogin,
  onRedirectWorkspace,
  labels,
}: ProtectedRouteProps) {
  const { session, loading, authorisedWorkspaces, activeWorkspace } = useAuth();

  if (loading) {
    return (
      <div className="max-w-lg mx-auto px-5 py-16 text-center">
        <div className="w-8 h-8 rounded-full border-2 border-[#CFE5D8] border-t-[#145A32] animate-spin mx-auto" />
      </div>
    );
  }

  if (!session) {
    return (
      <div className="view-enter max-w-md mx-auto px-5 py-14">
        <div className="bg-white rounded-2xl border border-[#E5EBE7] shadow-card p-6 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-[#E6F4EC] border border-[#CFE5D8] text-[#145A32] flex items-center justify-center mx-auto">
            <Lock className="w-5 h-5" strokeWidth={2.2} />
          </div>
          <div className="space-y-1.5">
            <h1 className="font-display font-extrabold text-[20px] text-[#18211C]">
              {labels.signInRequiredTitle}
            </h1>
            <p className="text-[13.5px] text-[#4A5A50] leading-relaxed">
              {labels.signInRequiredDesc}
            </p>
          </div>
          <button
            type="button"
            onClick={onRequireLogin}
            className="w-full py-3 px-5 rounded-xl bg-[#145A32] hover:bg-[#0F4A28] text-white font-display font-bold text-[14px] inline-flex items-center justify-center gap-2 transition active:scale-[0.98] cursor-pointer"
          >
            <LogIn className="w-4 h-4" strokeWidth={2.3} />
            <span>{labels.signInBtn}</span>
          </button>
        </div>
      </div>
    );
  }

  if (
    allowedRoles &&
    allowedRoles.length > 0 &&
    !allowedRoles.some((r) => authorisedWorkspaces.includes(r))
  ) {
    const fallbackWorkspace = activeWorkspace ?? authorisedWorkspaces[0] ?? 'community';
    return (
      <div className="view-enter max-w-md mx-auto px-5 py-14">
        <div className="bg-white rounded-2xl border border-[#E5EBE7] shadow-card p-6 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-[#FCF2F2] border border-[#F0C8CB] text-[#A8383F] flex items-center justify-center mx-auto">
            <Lock className="w-5 h-5" strokeWidth={2.2} />
          </div>
          <div className="space-y-1.5">
            <h1 className="font-display font-extrabold text-[20px] text-[#18211C]">
              {labels.unauthorisedTitle}
            </h1>
            <p className="text-[13.5px] text-[#4A5A50] leading-relaxed">
              {labels.unauthorisedDesc}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onRedirectWorkspace(fallbackWorkspace)}
            className="w-full py-3 px-5 rounded-xl bg-[#145A32] hover:bg-[#0F4A28] text-white font-display font-bold text-[14px] transition active:scale-[0.98] cursor-pointer"
          >
            {labels.goToWorkspaceBtn}
          </button>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
