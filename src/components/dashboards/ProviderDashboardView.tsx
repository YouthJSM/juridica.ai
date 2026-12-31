import {
  ArrowRight,
  Briefcase,
  Building2,
  Clock,
  FileText,
  FolderKanban,
  ShieldCheck,
  UserCog,
  Users,
} from 'lucide-react';
import { useAuth } from '../../contexts/useAuth';
import type { AuthTranslationPack } from '../../data/authTranslations';
import type { TranslationPack, ViewId } from '../../types';
import { DashboardShell, type DashboardCardSpec } from './DashboardShell';

interface ProviderDashboardViewProps {
  t: TranslationPack;
  authT: AuthTranslationPack;
  onNavigate: (view: ViewId) => void;
}

export function ProviderDashboardView({
  t,
  authT,
  onNavigate,
}: ProviderDashboardViewProps) {
  const { session } = useAuth();
  const verificationStatus =
    session?.providerProfile?.verificationStatus ?? 'pending';
  const isVerified = verificationStatus === 'verified';

  const cards: DashboardCardSpec[] = [
    {
      id: 'clients',
      icon: Users,
      title: authT.dashboards.provider.cards.clients.title,
      description: authT.dashboards.provider.cards.clients.desc,
      badge: authT.dashboards.comingSoon,
      muted: true,
    },
    {
      id: 'cases',
      icon: FolderKanban,
      title: authT.dashboards.provider.cards.cases.title,
      description: authT.dashboards.provider.cards.cases.desc,
      badge: authT.dashboards.comingSoon,
      muted: true,
    },
    {
      id: 'documents',
      icon: FileText,
      title: authT.dashboards.provider.cards.documents.title,
      description: authT.dashboards.provider.cards.documents.desc,
      badge: authT.dashboards.comingSoon,
      muted: true,
    },
    {
      id: 'profile',
      icon: UserCog,
      title: authT.dashboards.provider.cards.profile.title,
      description: authT.dashboards.provider.cards.profile.desc,
      actionLabel: authT.dashboards.manageAccount,
      onAction: () => onNavigate('accountSettings'),
    },
  ];

  const existingTools: { id: ViewId; label: string; icon: typeof Building2 }[] = [
    { id: 'lawFirms', label: t.nav.lawFirms, icon: Briefcase },
    { id: 'offices', label: t.nav.offices, icon: Building2 },
    { id: 'topics', label: t.nav.topics, icon: FileText },
  ];

  return (
    <DashboardShell
      workspaceLabel={authT.dashboards.provider.workspaceLabel}
      heading={
        session?.providerProfile?.displayName
          ? `${authT.dashboards.provider.heading} — ${session.providerProfile.displayName}`
          : authT.dashboards.provider.heading
      }
      subtitle={authT.dashboards.provider.subtitle}
      statusBadge={
        isVerified ? (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#E6F4EC] text-[#145A32] text-[10.5px] font-bold">
            <ShieldCheck className="w-3 h-3" strokeWidth={2.4} />
            {authT.dashboards.verifiedBadge}
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FEF3C7] text-[#92400E] text-[10.5px] font-bold">
            <Clock className="w-3 h-3" strokeWidth={2.4} />
            {authT.dashboards.pendingVerificationBadge}
          </span>
        )
      }
      banner={
        !isVerified ? (
          <div className="rounded-2xl bg-[#FFFBEB] border border-[#FDE68A] px-4 py-3.5 flex items-start gap-3">
            <Clock
              className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5"
              strokeWidth={2.2}
            />
            <p className="text-[13px] text-[#78350F] leading-relaxed font-medium">
              {authT.dashboards.pendingVerificationBanner}
            </p>
          </div>
        ) : undefined
      }
      cards={cards}
      footerSection={
        <section className="space-y-3">
          <h2 className="font-display font-bold text-[15px] text-[#18211C]">
            {authT.dashboards.quickResourcesTitle}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {existingTools.map((tool) => {
              const Icon = tool.icon;
              return (
                <button
                  key={tool.id}
                  type="button"
                  onClick={() => onNavigate(tool.id)}
                  className="bg-white rounded-2xl p-4 border border-[#E5EBE7] hover:border-[#145A32]/45 shadow-card flex items-center justify-between gap-2 transition active:scale-[0.98] cursor-pointer text-left"
                >
                  <span className="inline-flex items-center gap-2.5 min-w-0">
                    <Icon
                      className="w-4 h-4 text-[#145A32] shrink-0"
                      strokeWidth={2.1}
                    />
                    <span className="text-[13px] font-semibold text-[#18211C] truncate">
                      {tool.label}
                    </span>
                  </span>
                  <ArrowRight
                    className="w-3.5 h-3.5 text-[#4A5A50] shrink-0"
                    strokeWidth={2.2}
                  />
                </button>
              );
            })}
          </div>
        </section>
      }
    />
  );
}
