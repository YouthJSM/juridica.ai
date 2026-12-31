import {
  ArrowLeft,
  Briefcase,
  Building2,
  FileText,
  HelpCircle,
  Home,
  LayoutGrid,
  MessageCircle,
} from 'lucide-react';
import type { AuthTranslationPack } from '../data/authTranslations';
import type { Language, TranslationPack, ViewId } from '../types';
import type { WorkspaceRole } from '../types/auth';
import { WorkspaceSwitcher } from './WorkspaceSwitcher';

interface HeaderProps {
  lang: Language;
  t: TranslationPack;
  authT: AuthTranslationPack;
  view: ViewId;
  drawerOpen: boolean;
  onToggleDrawer: () => void;
  onBack: () => void;
  onGoHome: () => void;
  onNavigate: (view: ViewId) => void;
  onSelectLang: (lang: Language) => void;
  onSwitchWorkspace: (workspace: WorkspaceRole) => void;
  onOpenSettings: () => void;
  onLogout: () => void;
  onGoLogin: () => void;
}

const LANGUAGES: Language[] = ['EN', 'PT', 'ZU'];

export function Header({
  lang,
  t,
  authT,
  view,
  drawerOpen,
  onToggleDrawer,
  onBack,
  onGoHome,
  onNavigate,
  onSelectLang,
  onSwitchWorkspace,
  onOpenSettings,
  onLogout,
  onGoLogin,
}: HeaderProps) {
  const showBack = view !== 'welcome' && view !== 'home';
  const highlightedView: ViewId = view === 'topicDetail' ? 'topics' : view;

  const desktopNavItems: { id: ViewId; label: string; icon: typeof Home }[] = [
    { id: 'home', label: t.nav.home, icon: Home },
    { id: 'navigator', label: t.nav.navigator, icon: MessageCircle },
    { id: 'topics', label: t.nav.topics, icon: LayoutGrid },
    {
      id: 'offices',
      label:
        lang === 'EN' ? 'Offices' : lang === 'PT' ? 'Escritórios' : 'Amahhovisi',
      icon: Building2,
    },
    {
      id: 'lawFirms',
      label:
        lang === 'EN' ? 'Law Firms' : lang === 'PT' ? 'Advogados' : 'Abammeli',
      icon: Briefcase,
    },
    { id: 'faq', label: 'FAQ', icon: HelpCircle },
    { id: 'help', label: t.nav.help, icon: FileText },
  ];

  return (
    <header className="sticky top-0 shrink-0 w-full bg-white/95 backdrop-blur-md border-b border-[#E5EBE7] z-30">
      <div className="max-w-6xl mx-auto h-[62px] lg:h-[68px] px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2 lg:gap-4">
        {/* Left: Hamburger + Back / Brand */}
        <div className="flex items-center gap-1 lg:gap-2.5 min-w-0 shrink-0">
          <button
            type="button"
            onClick={onToggleDrawer}
            aria-expanded={drawerOpen}
            aria-controls="side-nav-drawer"
            aria-label={drawerOpen ? t.aria.closeMenu : t.aria.openMenu}
            className="hamburger-btn w-9 h-9 rounded-xl hover:bg-[#E6F4EC] text-[#145A32] flex flex-col items-center justify-center gap-[4px] transition active:scale-95 shrink-0 cursor-pointer"
          >
            <span className="hamburger-line line-1" />
            <span className="hamburger-line line-2" />
            <span className="hamburger-line line-3" />
          </button>

          {showBack ? (
            <button
              type="button"
              onClick={onBack}
              aria-label={t.aria.back}
              className="lg:hidden inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#E6F4EC] hover:bg-[#d5ecdf] text-[#145A32] text-[12px] font-bold transition active:scale-95 shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5 shrink-0" strokeWidth={2.5} />
              <span className="truncate max-w-[58px]">{t.backLabel}</span>
            </button>
          ) : null}

          <button
            type="button"
            onClick={onGoHome}
            className={`${
              showBack ? 'hidden lg:flex' : 'flex'
            } items-center gap-1.5 pl-0.5 pr-1 py-1 select-none min-w-0 cursor-pointer`}
          >
            <span
              className="w-2 h-2 rounded-full bg-[#145A32] pulse-dot shrink-0"
              aria-hidden="true"
            />
            <span className="font-display font-extrabold text-[16.5px] lg:text-[18.5px] tracking-tight truncate">
              <span className="text-[#145A32]">Jurídica</span>
              <span className="text-[#18211C]">.AI</span>
            </span>
          </button>

          {view === 'topicDetail' && (
            <button
              type="button"
              onClick={onBack}
              aria-label={t.aria.back}
              className="hidden lg:inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-[#E6F4EC] hover:bg-[#d5ecdf] text-[#145A32] text-[11.5px] font-bold transition active:scale-95 shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5 shrink-0" strokeWidth={2.5} />
              <span>{t.backLabel}</span>
            </button>
          )}
        </div>

        {/* Center: Clean desktop navigation bar */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-0.5 min-w-0"
        >
          {desktopNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = highlightedView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[12px] font-semibold transition whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-[#E6F4EC] text-[#145A32] border border-[#CFE5D8]'
                    : 'text-[#4A5A50] hover:text-[#145A32] hover:bg-[#F8FAF9] border border-transparent'
                }`}
              >
                <Icon
                  className="w-3.5 h-3.5 shrink-0"
                  strokeWidth={isActive ? 2.2 : 1.9}
                />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right: EN | PT | ZU toggle + Account / Workspace Switcher */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <div
            role="group"
            aria-label={t.aria.langSelector}
            className="flex items-center bg-[#E6F4EC] p-0.5 rounded-full border border-[#CFE5D8] shrink-0"
          >
            {LANGUAGES.map((code) => {
              const active = lang === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => onSelectLang(code)}
                  aria-pressed={active}
                  className={`px-2 sm:px-2.5 py-1 rounded-full text-[10.5px] sm:text-[11px] font-bold leading-none transition cursor-pointer ${
                    active
                      ? 'bg-[#145A32] text-white shadow-xs'
                      : 'text-[#4A5A50] hover:text-[#145A32]'
                  }`}
                >
                  {code}
                </button>
              );
            })}
          </div>

          <div className="hidden sm:block">
            <WorkspaceSwitcher
              t={authT}
              variant="header"
              onSwitchWorkspace={onSwitchWorkspace}
              onOpenSettings={onOpenSettings}
              onLogout={onLogout}
              onGoLogin={onGoLogin}
            />
          </div>
        </div>
      </div>
    </header>
  );
}
