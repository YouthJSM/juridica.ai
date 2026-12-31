import { useCallback, useEffect, useRef, useState } from 'react';
import { BusinessRoleView } from './components/auth/BusinessRoleView';
import { CommunityRegisterView } from './components/auth/CommunityRegisterView';
import { ForgotPasswordView } from './components/auth/ForgotPasswordView';
import { LoginView } from './components/auth/LoginView';
import { OrganisationRegisterView } from './components/auth/OrganisationRegisterView';
import { ProviderRegisterView } from './components/auth/ProviderRegisterView';
import { VerifyEmailView } from './components/auth/VerifyEmailView';
import { WelcomePortalView } from './components/auth/WelcomePortalView';
import { AccountSettingsView } from './components/dashboards/AccountSettingsView';
import { CommunityDashboardView } from './components/dashboards/CommunityDashboardView';
import { OrganisationDashboardView } from './components/dashboards/OrganisationDashboardView';
import { ProviderDashboardView } from './components/dashboards/ProviderDashboardView';
import { FaqView } from './components/FaqView';
import { GetHelpView } from './components/GetHelpView';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { LawFirmsView } from './components/LawFirmsView';
import { NavigatorView } from './components/NavigatorView';
import { OfficesView } from './components/OfficesView';
import { OfficialLinksView } from './components/OfficialLinksView';
import { ProtectedRoute } from './components/ProtectedRoute';
import { SideDrawer } from './components/SideDrawer';
import { TopicDetailView } from './components/TopicDetailView';
import { TopicsView } from './components/TopicsView';
import { useAuth } from './contexts/useAuth';
import { AUTH_TRANSLATIONS } from './data/authTranslations';
import { resolveChatReply } from './data/chatKnowledge';
import { TRANSLATIONS } from './data/translations';
import type { ChatMessage, Language, TopicId, ViewId } from './types';
import type { WorkspaceRole } from './types/auth';
import {
  formatTime,
  loadCheckedItems,
  loadCompletedSteps,
  loadLanguage,
  loadMessages,
  saveCheckedItems,
  saveCompletedSteps,
  saveLanguage,
  saveMessages,
} from './utils/storage';

function createWelcomeMessage(): ChatMessage {
  return {
    id: `welcome_${Date.now()}`,
    role: 'ai',
    text: '',
    isWelcome: true,
    timestamp: formatTime(),
  };
}

function workspaceToView(workspace: WorkspaceRole): ViewId {
  switch (workspace) {
    case 'organisation':
      return 'dashboardOrganisation';
    case 'provider':
      return 'dashboardProvider';
    default:
      return 'dashboardCommunity';
  }
}

export function App() {
  const { session, loading: authLoading, isLocalFallback, logout, switchWorkspace } =
    useAuth();

  const [lang, setLang] = useState<Language>(() => loadLanguage());
  const [manualView, setManualView] = useState<ViewId | null>(null);
  const [history, setHistory] = useState<ViewId[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedTopicId, setSelectedTopicId] = useState<TopicId>('passport');
  const [authEmailCtx, setAuthEmailCtx] = useState<string>('');
  const [devVerifyToken, setDevVerifyToken] = useState<string | undefined>();
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>(
    () => loadCheckedItems()
  );
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>(
    () => loadCompletedSteps()
  );
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    const saved = loadMessages();
    return saved.length > 0 ? saved : [createWelcomeMessage()];
  });
  const [isTyping, setIsTyping] = useState(false);

  const mainRef = useRef<HTMLElement>(null);
  const replyTimerRef = useRef<number | null>(null);

  const t = TRANSLATIONS[lang];
  const authT = AUTH_TRANSLATIONS[lang];

  // Derive default landing view cleanly (no synchronous setState inside useEffect)
  const view: ViewId =
    manualView ??
    (authLoading
      ? 'welcome'
      : session
      ? workspaceToView(session.activeWorkspace)
      : 'welcome');

  useEffect(() => {
    saveLanguage(lang);
    document.documentElement.lang =
      lang === 'PT' ? 'pt' : lang === 'ZU' ? 'zu' : 'en';
  }, [lang]);

  useEffect(() => {
    saveCheckedItems(checkedItems);
  }, [checkedItems]);

  useEffect(() => {
    saveCompletedSteps(completedSteps);
  }, [completedSteps]);

  useEffect(() => {
    saveMessages(messages);
  }, [messages]);

  useEffect(() => {
    return () => {
      if (replyTimerRef.current !== null) {
        window.clearTimeout(replyTimerRef.current);
      }
    };
  }, []);

  const scrollMainToTop = useCallback(() => {
    if (mainRef.current) {
      mainRef.current.scrollTop = 0;
    }
  }, []);

  const navigateTo = useCallback(
    (nextView: ViewId) => {
      setDrawerOpen(false);
      if (nextView !== view) {
        setHistory((prev) => [...prev, view]);
        setManualView(nextView);
      }
      scrollMainToTop();
    },
    [view, scrollMainToTop]
  );

  const handleGoWelcome = useCallback(() => {
    setDrawerOpen(false);
    setHistory([]);
    setManualView('welcome');
    scrollMainToTop();
  }, [scrollMainToTop]);

  const handleBack = useCallback(() => {
    setDrawerOpen(false);
    if (history.length === 0) {
      setManualView('welcome');
    } else {
      const next = history[history.length - 1];
      setHistory((prev) => prev.slice(0, -1));
      setManualView(next);
    }
    scrollMainToTop();
  }, [history, scrollMainToTop]);

  const handleWorkspaceRedirect = useCallback(
    (workspace: WorkspaceRole) => {
      setDrawerOpen(false);
      setHistory([]);
    setManualView(workspaceToView(workspace));
      scrollMainToTop();
    },
    [scrollMainToTop]
  );

  const handleSwitchWorkspace = useCallback(
    (workspace: WorkspaceRole) => {
      if (switchWorkspace(workspace)) {
        handleWorkspaceRedirect(workspace);
      }
    },
    [switchWorkspace, handleWorkspaceRedirect]
  );

  const handleLogout = useCallback(async () => {
    await logout();
    setDrawerOpen(false);
    setHistory([]);
    setManualView('welcome');
    scrollMainToTop();
  }, [logout, scrollMainToTop]);

  const handleRequireVerify = useCallback(
    (email: string, devToken?: string) => {
      setAuthEmailCtx(email);
      setDevVerifyToken(devToken);
      navigateTo('verifyEmail');
    },
    [navigateTo]
  );

  const handleForgotPassword = useCallback(
    (email = '') => {
      setAuthEmailCtx(email);
      navigateTo('forgotPassword');
    },
    [navigateTo]
  );

  const handleSelectTopic = useCallback(
    (topicId: TopicId) => {
      setSelectedTopicId(topicId);
      setDrawerOpen(false);
      setHistory((prev) => [...prev, view]);
      setManualView('topicDetail');
      scrollMainToTop();
    },
    [view, scrollMainToTop]
  );

  const handleToggleCheck = useCallback((key: string) => {
    setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  }, []);

  const handleToggleStep = useCallback((key: string) => {
    setCompletedSteps((prev) => ({ ...prev, [key]: !prev[key] }));
  }, []);

  const handleResetTopicChecks = useCallback(
    (topicId: TopicId, total: number) => {
      setCheckedItems((prev) => {
        const next = { ...prev };
        for (let i = 0; i < total; i += 1) {
          delete next[`${topicId}_${i}`];
        }
        return next;
      });
    },
    []
  );

  const handleSendMessage = useCallback(
    (text: string) => {
      const trimmed = text.trim();
      if (!trimmed) return;

      const userMsg: ChatMessage = {
        id: `user_${Date.now()}`,
        role: 'user',
        text: trimmed,
        timestamp: formatTime(),
      };

      setMessages((prev) => [...prev, userMsg]);
      setIsTyping(true);

      if (replyTimerRef.current !== null) {
        window.clearTimeout(replyTimerRef.current);
      }

      replyTimerRef.current = window.setTimeout(() => {
        const { knowledgeId, topicId } = resolveChatReply(trimmed, lang);
        const aiMsg: ChatMessage = {
          id: `ai_${Date.now()}`,
          role: 'ai',
          text: '',
          knowledgeId,
          topicId,
          timestamp: formatTime(),
        };
        setMessages((prev) => [...prev, aiMsg]);
        setIsTyping(false);
        replyTimerRef.current = null;
      }, 600);
    },
    [lang]
  );

  const handleClearChat = useCallback(() => {
    if (replyTimerRef.current !== null) {
      window.clearTimeout(replyTimerRef.current);
      replyTimerRef.current = null;
    }
    setIsTyping(false);
    setMessages([createWelcomeMessage()]);
  }, []);

  const handleAskNavigatorFromTopic = useCallback(
    (prompt: string) => {
      setDrawerOpen(false);
      setHistory((prev) => [...prev, view]);
      setManualView('navigator');
      handleSendMessage(prompt);
    },
    [view, handleSendMessage]
  );

  return (
    <div className="app-shell bg-[#F8FAF9] flex flex-col overflow-hidden relative">
      <Header
        lang={lang}
        t={t}
        authT={authT}
        view={view}
        drawerOpen={drawerOpen}
        onToggleDrawer={() => setDrawerOpen((o) => !o)}
        onBack={handleBack}
        onGoHome={handleGoWelcome}
        onNavigate={navigateTo}
        onSelectLang={setLang}
        onSwitchWorkspace={handleSwitchWorkspace}
        onOpenSettings={() => navigateTo('accountSettings')}
        onLogout={handleLogout}
        onGoLogin={() => navigateTo('login')}
      />

      <main
        ref={mainRef}
        className={`flex-1 min-h-0 overflow-x-hidden relative bg-[#F8FAF9] ${
          view === 'navigator'
            ? 'overflow-hidden flex flex-col'
            : 'overflow-y-auto scroll-area'
        }`}
      >
        {/* Phase 1 Portal Selection & Authentication Views */}
        {view === 'welcome' && (
          <WelcomePortalView
            t={authT}
            isLocalFallback={isLocalFallback}
            onSelectCommunity={() => navigateTo('registerCommunity')}
            onSelectBusiness={() => navigateTo('businessRole')}
            onSignIn={() => navigateTo('login')}
            onExploreGuides={() => navigateTo('home')}
          />
        )}
        {view === 'businessRole' && (
          <BusinessRoleView
            t={authT}
            onSelectOrganisation={() => navigateTo('registerOrganisation')}
            onSelectProvider={() => navigateTo('registerProvider')}
            onBackToWelcome={handleGoWelcome}
          />
        )}
        {view === 'registerCommunity' && (
          <CommunityRegisterView
            lang={lang}
            t={authT}
            onSuccessVerify={handleRequireVerify}
            onSignedIn={() => handleWorkspaceRedirect('community')}
            onGoLogin={() => navigateTo('login')}
            onForgotPassword={() => handleForgotPassword('')}
          />
        )}
        {view === 'registerOrganisation' && (
          <OrganisationRegisterView
            lang={lang}
            t={authT}
            onSuccessVerify={handleRequireVerify}
            onSignedIn={() => handleWorkspaceRedirect('organisation')}
            onGoLogin={() => navigateTo('login')}
          />
        )}
        {view === 'registerProvider' && (
          <ProviderRegisterView
            lang={lang}
            t={authT}
            onSuccessVerify={handleRequireVerify}
            onSignedIn={() => handleWorkspaceRedirect('provider')}
            onGoLogin={() => navigateTo('login')}
          />
        )}
        {view === 'login' && (
          <LoginView
            t={authT}
            isLocalFallback={isLocalFallback}
            initialEmail={authEmailCtx}
            onAuthenticated={handleWorkspaceRedirect}
            onRequireVerify={handleRequireVerify}
            onForgotPassword={handleForgotPassword}
            onGoWelcome={handleGoWelcome}
          />
        )}
        {view === 'verifyEmail' && (
          <VerifyEmailView
            t={authT}
            email={authEmailCtx}
            devToken={devVerifyToken}
            onVerified={handleWorkspaceRedirect}
            onBackToLogin={() => navigateTo('login')}
          />
        )}
        {view === 'forgotPassword' && (
          <ForgotPasswordView
            t={authT}
            initialEmail={authEmailCtx}
            onBackToLogin={() => navigateTo('login')}
          />
        )}

        {/* Protected Workspace Dashboards */}
        {view === 'dashboardCommunity' && (
          <ProtectedRoute
            allowedRoles={['community']}
            onRequireLogin={() => navigateTo('login')}
            onRedirectWorkspace={handleWorkspaceRedirect}
            labels={authT.protectedRoute}
          >
            <CommunityDashboardView
              t={t}
              authT={authT}
              onNavigate={navigateTo}
            />
          </ProtectedRoute>
        )}
        {view === 'dashboardOrganisation' && (
          <ProtectedRoute
            allowedRoles={['organisation']}
            onRequireLogin={() => navigateTo('login')}
            onRedirectWorkspace={handleWorkspaceRedirect}
            labels={authT.protectedRoute}
          >
            <OrganisationDashboardView
              t={t}
              authT={authT}
              onNavigate={navigateTo}
            />
          </ProtectedRoute>
        )}
        {view === 'dashboardProvider' && (
          <ProtectedRoute
            allowedRoles={['provider']}
            onRequireLogin={() => navigateTo('login')}
            onRedirectWorkspace={handleWorkspaceRedirect}
            labels={authT.protectedRoute}
          >
            <ProviderDashboardView
              t={t}
              authT={authT}
              onNavigate={navigateTo}
            />
          </ProtectedRoute>
        )}
        {view === 'accountSettings' && (
          <ProtectedRoute
            onRequireLogin={() => navigateTo('login')}
            onRedirectWorkspace={handleWorkspaceRedirect}
            labels={authT.protectedRoute}
          >
            <AccountSettingsView
              lang={lang}
              t={authT}
              onSwitchWorkspace={handleSwitchWorkspace}
              onForgotPassword={handleForgotPassword}
            />
          </ProtectedRoute>
        )}

        {/* Existing Public Views (Preserved Intact) */}
        {view === 'home' && <HomeView t={t} onNavigate={navigateTo} />}
        {view === 'navigator' && (
          <NavigatorView
            lang={lang}
            t={t}
            messages={messages}
            isTyping={isTyping}
            onSendMessage={handleSendMessage}
            onClearChat={handleClearChat}
            onOpenTopic={handleSelectTopic}
          />
        )}
        {view === 'topics' && (
          <TopicsView
            t={t}
            checkedItems={checkedItems}
            onSelectTopic={handleSelectTopic}
          />
        )}
        {view === 'topicDetail' && (
          <TopicDetailView
            lang={lang}
            t={t}
            topicId={selectedTopicId}
            checkedItems={checkedItems}
            completedSteps={completedSteps}
            onToggleCheck={handleToggleCheck}
            onToggleStep={handleToggleStep}
            onResetTopicChecks={handleResetTopicChecks}
            onAskNavigator={handleAskNavigatorFromTopic}
          />
        )}
        {view === 'offices' && <OfficesView lang={lang} t={t} />}
        {view === 'lawFirms' && <LawFirmsView lang={lang} t={t} />}
        {view === 'officialLinks' && <OfficialLinksView lang={lang} t={t} />}
        {view === 'faq' && (
          <FaqView
            lang={lang}
            t={t}
            onAskNavigator={() => navigateTo('navigator')}
          />
        )}
        {view === 'help' && (
          <GetHelpView lang={lang} t={t} onGoHome={handleGoWelcome} />
        )}
      </main>

      <SideDrawer
        open={drawerOpen}
        lang={lang}
        t={t}
        authT={authT}
        activeView={view}
        onClose={() => setDrawerOpen(false)}
        onNavigate={navigateTo}
        onSelectLang={setLang}
        onSwitchWorkspace={handleSwitchWorkspace}
        onOpenSettings={() => navigateTo('accountSettings')}
        onLogout={handleLogout}
        onGoLogin={() => navigateTo('login')}
      />
    </div>
  );
}

export default App;
