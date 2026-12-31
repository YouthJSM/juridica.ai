import {
  Briefcase,
  Building2,
  ExternalLink,
  FileText,
  HelpCircle,
  Home,
  LayoutGrid,
  MessageCircle,
  ShieldAlert,
  Sparkles,
  X,
} from 'lucide-react';
import { useEffect } from 'react';
import type { AuthTranslationPack } from '../data/authTranslations';
import type { Language, TranslationPack, ViewId } from '../types';
import type { WorkspaceRole } from '../types/auth';
import { WorkspaceSwitcher } from './WorkspaceSwitcher';

interface SideDrawerProps {
  open: boolean;
  lang: Language;
  t: TranslationPack;
  authT: AuthTranslationPack;
  activeView: ViewId;
  onClose: () => void;
  onNavigate: (view: ViewId) => void;
  onSelectLang: (lang: Language) => void;
  onSwitchWorkspace: (workspace: WorkspaceRole) => void;
  onOpenSettings: () => void;
  onLogout: () => void;
  onGoLogin: () => void;
}

const LANGUAGES: Language[] = ['EN', 'PT', 'ZU'];

export function SideDrawer({
  open,
  lang,
  t,
  authT,
  activeView,
  onClose,
  onNavigate,
  onSelectLang,
  onSwitchWorkspace,
  onOpenSettings,
  onLogout,
  onGoLogin,
}: SideDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  const highlightedView: ViewId =
    activeView === 'topicDetail' ? 'topics' : activeView;

  const groups: {
    heading: string;
    items: { id: ViewId; label: string; icon: typeof Home }[];
  }[] = [
    {
      heading: t.drawerGroups.core,
      items: [
        { id: 'welcome', label: authT.welcome.chooseHeading, icon: Sparkles },
        { id: 'home', label: t.nav.home, icon: Home },
        { id: 'navigator', label: t.nav.navigator, icon: MessageCircle },
        { id: 'topics', label: t.nav.topics, icon: LayoutGrid },
      ],
    },
    {
      heading: t.drawerGroups.directories,
      items: [
        { id: 'offices', label: t.nav.offices, icon: Building2 },
        { id: 'lawFirms', label: t.nav.lawFirms, icon: Briefcase },
      ],
    },
    {
      heading: t.drawerGroups.resources,
      items: [
        { id: 'officialLinks', label: t.nav.officialLinks, icon: ExternalLink },
        { id: 'faq', label: t.nav.faq, icon: HelpCircle },
        { id: 'help', label: t.nav.help, icon: FileText },
      ],
    },
  ];

  return (
    <div>
      {/* Dimmed backdrop */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className={`drawer-backdrop fixed inset-0 bg-[#0D3B22]/45 backdrop-blur-[2px] z-40 ${
          open ? 'open' : ''
        }`}
      />

      {/* Slide-out navigation drawer */}
      <aside
        id="side-nav-drawer"
        role="dialog"
        aria-modal={open}
        aria-label="Jurídica.AI navigation"
        className={`side-drawer fixed top-0 left-0 bottom-0 w-[294px] max-w-[85%] bg-white shadow-drawer z-50 flex flex-col ${
          open ? 'open' : ''
        }`}
      >
        {/* Drawer brand header */}
        <div className="px-5 pt-6 pb-5 bg-[#0D3B22] text-white flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span
                className="w-2.5 h-2.5 rounded-full bg-[#6EE7B7] pulse-dot shrink-0"
                aria-hidden="true"
              />
              <span className="font-display font-extrabold text-[20px] tracking-tight">
                Jurídica.AI
              </span>
            </div>
            <p className="text-[11.5px] text-[#D8F3E3] mt-1 font-medium leading-snug">
              {t.brandSubtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.aria.closeMenu}
            className="w-8 h-8 rounded-lg bg-white/12 hover:bg-white/22 text-white flex items-center justify-center transition active:scale-95 shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" strokeWidth={2.4} />
          </button>
        </div>

        {/* Grouped route links */}
        <nav className="flex-1 overflow-y-auto scroll-area px-3 py-3.5 space-y-4">
          {groups.map((group) => (
            <div key={group.heading} className="space-y-1">
              <p className="px-3 pb-1 text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#4A5A50]">
                {group.heading}
              </p>
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = highlightedView === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13.5px] font-semibold transition active:scale-[0.98] cursor-pointer text-left ${
                      isActive
                        ? 'bg-[#E6F4EC] text-[#145A32] border border-[#CFE5D8]'
                        : 'text-[#18211C] hover:bg-[#F8FAF9] border border-transparent'
                    }`}
                  >
                    <Icon
                      className={`w-[18px] h-[18px] shrink-0 ${
                        isActive ? 'text-[#145A32]' : 'text-[#4A5A50]'
                      }`}
                      strokeWidth={isActive ? 2.2 : 1.9}
                    />
                    <span className="leading-snug">{item.label}</span>
                  </button>
                );
              })}
            </div>
          ))}
        </nav>

        {/* Footer: Workspace Switcher + Language + Disclaimer */}
        <div className="p-3.5 border-t border-[#E5EBE7] bg-[#F8FAF9] space-y-3">
          <WorkspaceSwitcher
            t={authT}
            variant="drawer"
            onSwitchWorkspace={(ws) => {
              onClose();
              onSwitchWorkspace(ws);
            }}
            onOpenSettings={() => {
              onClose();
              onOpenSettings();
            }}
            onLogout={() => {
              onClose();
              onLogout();
            }}
            onGoLogin={() => {
              onClose();
              onGoLogin();
            }}
          />

          <div className="grid grid-cols-3 bg-white p-1 rounded-xl border border-[#E5EBE7] gap-1">
            {LANGUAGES.map((code) => {
              const active = lang === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => onSelectLang(code)}
                  aria-pressed={active}
                  className={`py-1.5 rounded-lg text-[11.5px] font-bold transition cursor-pointer ${
                    active
                      ? 'bg-[#145A32] text-white shadow-xs'
                      : 'text-[#4A5A50] hover:text-[#145A32] hover:bg-[#E6F4EC]/60'
                  }`}
                >
                  {code}
                </button>
              );
            })}
          </div>

          <div className="rounded-xl bg-[#FCF2F2] border border-[#F0C8CB] px-3 py-2 flex items-start gap-2">
            <ShieldAlert
              className="w-4 h-4 text-[#A8383F] shrink-0 mt-0.5"
              strokeWidth={2}
            />
            <div className="min-w-0">
              <p className="text-[11px] font-bold text-[#A8383F] leading-tight">
                {t.drawer.badgeTitle}
              </p>
              <p className="text-[10.5px] text-[#4A5A50] leading-snug mt-0.5">
                {t.drawer.badgeDesc}
              </p>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
