import {
  ArrowRight,
  Building2,
  ClipboardList,
  FileText,
  HelpCircle,
  LayoutGrid,
  MessageCircle,
  UserCog,
} from 'lucide-react';
import { useAuth } from '../../contexts/useAuth';
import type { AuthTranslationPack } from '../../data/authTranslations';
import type { TranslationPack, ViewId } from '../../types';
import { DashboardShell, type DashboardCardSpec } from './DashboardShell';

interface CommunityDashboardViewProps {
  t: TranslationPack;
  authT: AuthTranslationPack;
  onNavigate: (view: ViewId) => void;
}

export function CommunityDashboardView({
  t,
  authT,
  onNavigate,
}: CommunityDashboardViewProps) {
  const { session } = useAuth();
  const displayName = session?.profile.fullName || 'Member';
  const status = session?.user.accountStatus ?? 'active';

  const cards: DashboardCardSpec[] = [
    {
      id: 'documents',
      icon: FileText,
      title: authT.dashboards.community.cards.documents.title,
      description: authT.dashboards.community.cards.documents.desc,
      badge: authT.dashboards.comingSoon,
      muted: true,
    },
    {
      id: 'requests',
      icon: ClipboardList,
      title: authT.dashboards.community.cards.requests.title,
      description: authT.dashboards.community.cards.requests.desc,
      badge: authT.dashboards.comingSoon,
      muted: true,
    },
    {
      id: 'assistant',
      icon: MessageCircle,
      title: authT.dashboards.community.cards.assistant.title,
      description: authT.dashboards.community.cards.assistant.desc,
      badge: authT.dashboards.comingSoon,
      actionLabel: authT.dashboards.openNavigator,
      onAction: () => onNavigate('navigator'),
    },
    {
      id: 'profile',
      icon: UserCog,
      title: authT.dashboards.community.cards.profile.title,
      description: authT.dashboards.community.cards.profile.desc,
      actionLabel: authT.dashboards.manageAccount,
      onAction: () => onNavigate('accountSettings'),
    },
  ];

  const existingTools: { id: ViewId; label: string; icon: typeof LayoutGrid }[] = [
    { id: 'topics', label: t.nav.topics, icon: LayoutGrid },
    { id: 'offices', label: t.nav.offices, icon: Building2 },
    { id: 'faq', label: t.nav.faq, icon: HelpCircle },
    { id: 'help', label: t.nav.help, icon: FileText },
  ];

  return (
    <DashboardShell
      workspaceLabel={authT.dashboards.community.workspaceLabel}
      heading={`${authT.dashboards.community.welcomePrefix} ${displayName}.`}
      subtitle={`${authT.dashboards.community.subtitle} ${authT.dashboards.community.prompt}`}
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
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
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
