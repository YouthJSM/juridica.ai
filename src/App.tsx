import { useCallback, useEffect, useRef, useState } from 'react';
import { FaqView } from './components/FaqView';
import { GetHelpView } from './components/GetHelpView';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { LawFirmsView } from './components/LawFirmsView';
import { NavigatorView } from './components/NavigatorView';
import { OfficesView } from './components/OfficesView';
import { OfficialLinksView } from './components/OfficialLinksView';
import { SideDrawer } from './components/SideDrawer';
import { TopicDetailView } from './components/TopicDetailView';
import { TopicsView } from './components/TopicsView';
import { resolveChatReply } from './data/chatKnowledge';
import { TRANSLATIONS } from './data/translations';
import type { ChatMessage, Language, TopicId, ViewId } from './types';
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

export function App() {
  const [lang, setLang] = useState<Language>(() => loadLanguage());
  const [view, setView] = useState<ViewId>('home');
  const [history, setHistory] = useState<ViewId[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedTopicId, setSelectedTopicId] = useState<TopicId>('passport');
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
        setView(nextView);
      }
      scrollMainToTop();
    },
    [view, scrollMainToTop]
  );

  const handleGoHome = useCallback(() => {
    setDrawerOpen(false);
    setHistory([]);
    setView('home');
    scrollMainToTop();
  }, [scrollMainToTop]);

  const handleBack = useCallback(() => {
    setDrawerOpen(false);
    if (history.length === 0) {
      setView('home');
    } else {
      const next = history[history.length - 1];
      setHistory((prev) => prev.slice(0, -1));
      setView(next);
    }
    scrollMainToTop();
  }, [history, scrollMainToTop]);

  const handleSelectTopic = useCallback(
    (topicId: TopicId) => {
      setSelectedTopicId(topicId);
      setDrawerOpen(false);
      setHistory((prev) => [...prev, view]);
      setView('topicDetail');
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
      setView('navigator');
      handleSendMessage(prompt);
    },
    [view, handleSendMessage]
  );

  return (
    <div className="app-shell bg-[#F8FAF9] flex flex-col overflow-hidden relative">
      <Header
        lang={lang}
        t={t}
        view={view}
        drawerOpen={drawerOpen}
        onToggleDrawer={() => setDrawerOpen((o) => !o)}
        onBack={handleBack}
        onGoHome={handleGoHome}
        onNavigate={navigateTo}
        onSelectLang={setLang}
      />

      <main
        ref={mainRef}
        className={`flex-1 min-h-0 overflow-x-hidden relative bg-[#F8FAF9] ${
          view === 'navigator'
            ? 'overflow-hidden flex flex-col'
            : 'overflow-y-auto scroll-area'
        }`}
      >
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
          <GetHelpView lang={lang} t={t} onGoHome={handleGoHome} />
        )}
      </main>

      <SideDrawer
        open={drawerOpen}
        lang={lang}
        t={t}
        activeView={view}
        onClose={() => setDrawerOpen(false)}
        onNavigate={navigateTo}
        onSelectLang={setLang}
      />
    </div>
  );
}

export default App;
