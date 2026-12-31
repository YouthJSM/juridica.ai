import {
  ArrowRight,
  Building2,
  ClipboardList,
  ExternalLink,
  FileText,
  Settings,
  Users,
} from 'lucide-react';
import { useAuth } from '../../contexts/useAuth';
import type { AuthTranslationPack } from '../../data/authTranslations';
import type { TranslationPack, ViewId } from '../../types';
import { DashboardShell, type DashboardCardSpec } from './DashboardShell';

interface OrganisationDashboardViewProps {
  t: TranslationPack;
  authT: AuthTranslationPack;
  onNavigate: (view: ViewId) => void;
}

export function OrganisationDashboardView({
  t,
  authT,
  onNavigate,
}: OrganisationDashboardViewProps) {
  const { session } = useAuth();
  const orgName = session?.organisation?.name;
  const status = session?.user.accountStatus ?? 'active';

  const cards: DashboardCardSpec[] = [
    {
      id: 'members',
      icon: Users,
      title: authT.dashboards.organisation.cards.members.title,
      description: authT.dashboards.organisation.cards.members.desc,
      badge: authT.dashboards.comingSoon,
      muted: true,
    },
    {
      id: 'documents',
      icon: FileText,
      title: authT.dashboards.organisation.cards.documents.title,
      description: authT.dashboards.organisation.cards.documents.desc,
      badge: authT.dashboards.comingSoon,
      muted: true,
    },
    {
      id: 'requests',
      icon: ClipboardList,
      title: authT.dashboards.organisation.cards.requests.title,
      description: authT.dashboards.organisation.cards.requests.desc,
      badge: authT.dashboards.comingSoon,
      muted: true,
    },
    {
      id: 'settings',
      icon: Settings,
      title: authT.dashboards.organisation.cards.settings.title,
      description: authT.dashboards.organisation.cards.settings.desc,
      actionLabel: authT.dashboards.manageWorkspace,
      onAction: () => onNavigate('accountSettings'),
    },
  ];

  const existingTools: { id: ViewId; label: string; icon: typeof Building2 }[] = [
    { id: 'topics', label: t.nav.topics, icon: FileText },
    { id: 'offices', label: t.nav.offices, icon: Building2 },
    { id: 'officialLinks', label: t.nav.officialLinks, icon: ExternalLink },
  ];

  return (
    <DashboardShell
      workspaceLabel={authT.dashboards.organisation.workspaceLabel}
      heading={
        orgName
          ? `${authT.dashboards.organisation.heading} — ${orgName}`
          : authT.dashboards.organisation.heading
      }
      subtitle={authT.dashboards.organisation.subtitle}
      statusBadge={
        <span className="px-2.5 py-0.5 rounded-full bg-[#E6F4EC] text-[#145A32] text-[10.5px] font-bold">
          {authT.dashboards.accountStatusLabel}:{' '}
          {authT.dashboards.statusValues[status]}
        </span>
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
