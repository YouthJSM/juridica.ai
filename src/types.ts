export type Language = 'EN' | 'PT' | 'ZU';

export type ViewId =
  | 'welcome'
  | 'login'
  | 'verifyEmail'
  | 'forgotPassword'
  | 'registerCommunity'
  | 'businessRole'
  | 'registerOrganisation'
  | 'registerProvider'
  | 'dashboardCommunity'
  | 'dashboardOrganisation'
  | 'dashboardProvider'
  | 'accountSettings'
  | 'home'
  | 'navigator'
  | 'topics'
  | 'topicDetail'
  | 'offices'
  | 'lawFirms'
  | 'officialLinks'
  | 'faq'
  | 'help';

export type TopicId = 'passport' | 'visa' | 'multa' | 'pr' | 'offices' | 'laws';

export type LocalizedText = Record<Language, string>;

export interface TopicOffice {
  name: string;
  address: string;
  hours: string;
}

export interface TopicItem {
  id: TopicId;
  title: string;
  shortDesc: string;
  fullDesc: string;
  timeline: string;
  costEstimate: string;
  prompt: string;
  checklist: string[];
  offices: TopicOffice[];
  tip: string;
}

export interface GuideStep {
  title: LocalizedText;
  detail: LocalizedText;
  duration: LocalizedText;
}

export type LawFirmType = 'law_firm' | 'agent' | 'pro_bono';
export type LawFirmCity = 'Johannesburg' | 'Pretoria' | 'Maputo';

export interface LawFirmListing {
  id: string;
  name: string;
  type: LawFirmType;
  city: LawFirmCity;
  country: 'SA' | 'MZ';
  address: string;
  specialties: Record<Language, string[]>;
  summary: LocalizedText;
  languages: Language[];
  verified: boolean;
  phone: string;
  email: string;
  whatsapp?: string;
  website?: string;
}

export type OfficeCategory = 'sa' | 'moz' | 'vfs_dha';

export interface EmbassyOffice {
  id: string;
  name: LocalizedText;
  category: OfficeCategory;
  countryLabel: LocalizedText;
  address: string;
  hours: LocalizedText;
  phone: string;
  email: string;
  lastVerified: string;
  services: Record<Language, string[]>;
  bookingNote: LocalizedText;
}

export type OfficialLinkCategory = 'sa_gov' | 'moz_missions' | 'legislation';

export interface OfficialLinkItem {
  id: string;
  category: OfficialLinkCategory;
  title: LocalizedText;
  description: LocalizedText;
  url: string;
  domain: string;
}

export type FaqCategory = 'passports' | 'visas' | 'multa' | 'travel' | 'pr';

export interface FaqItem {
  id: string;
  category: FaqCategory;
  question: LocalizedText;
  answer: LocalizedText;
}

export interface ChatKnowledgeEntry {
  id: string;
  topicId: TopicId;
  keywords: string[];
  title: LocalizedText;
  summary: LocalizedText;
  location: LocalizedText;
  docs: Record<Language, string[]>;
  costAndTimeline: LocalizedText;
  stepsHint: LocalizedText;
}

export interface ChatMessage {
  id: string;
  role: 'ai' | 'user';
  text: string;
  topicId?: TopicId;
  knowledgeId?: string;
  isWelcome?: boolean;
  timestamp: string;
}

export interface QuickPrompt {
  label: string;
  query: string;
}

export interface TranslationPack {
  languageName: string;
  brandSubtitle: string;
  nav: {
    home: string;
    navigator: string;
    topics: string;
    offices: string;
    lawFirms: string;
    officialLinks: string;
    faq: string;
    help: string;
  };
  drawerGroups: {
    core: string;
    directories: string;
    resources: string;
  };
  aria: {
    openMenu: string;
    closeMenu: string;
    back: string;
    langSelector: string;
    sendMessage: string;
    clearChat: string;
  };
  backLabel: string;
  drawer: {
    languageLabel: string;
    badgeTitle: string;
    badgeDesc: string;
  };
  home: {
    statusPill: string;
    headlineMain: string;
    headlineAccent: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    stats: { value: string; label: string }[];
    howLabel: string;
    howTitle: string;
    steps: { number: string; title: string; desc: string }[];
  };
  navigator: {
    headerTitle: string;
    headerStatus: string;
    knowledgeUpdatedPrefix: string;
    clearLabel: string;
    welcomeMessage: string;
    inputPlaceholder: string;
    replyLead: (topicTitle: string) => string;
    labelLocation: string;
    labelDocs: string;
    labelCostTime: string;
    labelNextStep: string;
    labelDisclaimer: string;
    bannerNote: string;
    viewChecklistCta: string;
    quickPrompts: QuickPrompt[];
  };
  topicsView: {
    eyebrow: string;
    title: string;
    subtitle: string;
    itemsCountLabel: (done: number, total: number) => string;
  };
  topicDetail: {
    approxBadge: string;
    timelineLabel: string;
    costLabel: string;
    stepperTitle: string;
    stepperSubtitle: (done: number, total: number) => string;
    stepPrefix: string;
    markDone: string;
    completed: string;
    checklistTitle: string;
    progressLabel: (done: number, total: number) => string;
    resetChecklist: string;
    officesTitle: string;
    tipLabel: string;
    askCta: (topicTitle: string) => string;
  };
  lawFirmsView: {
    eyebrow: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    noticeBanner: string;
    verifiedBadge: string;
    callBtn: string;
    emailBtn: string;
    whatsappBtn: string;
    websiteBtn: string;
    emptyState: string;
    clearFilters: string;
    resultsCount: (count: number) => string;
    types: Record<LawFirmType, string>;
    filters: {
      all: string;
      lawFirm: string;
      agent: string;
      proBono: string;
      langs: string;
    };
  };
  officesView: {
    eyebrow: string;
    title: string;
    subtitle: string;
    lastVerifiedPrefix: string;
    hoursLabel: string;
    phoneLabel: string;
    emailLabel: string;
    servicesLabel: string;
    callBtn: string;
    directionsBtn: string;
    tabs: {
      all: string;
      sa: string;
      moz: string;
      vfsDha: string;
    };
  };
  officialLinksView: {
    eyebrow: string;
    title: string;
    subtitle: string;
    visitPortal: string;
    noticeBanner: string;
    categories: Record<OfficialLinkCategory, string>;
  };
  faqView: {
    eyebrow: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    emptyState: string;
    clearSearch: string;
    categories: {
      all: string;
      passports: string;
      visas: string;
      multa: string;
      travel: string;
      pr: string;
    };
    askCtaTitle: string;
    askCtaSubtitle: string;
    askCtaBtn: string;
  };
  help: {
    badge: string;
    title: string;
    subtitle: string;
    responsePill: string;
    freePill: string;
    labels: {
      name: string;
      email: string;
      topic: string;
      preferredLang: string;
      message: string;
    };
    placeholders: {
      name: string;
      email: string;
      topic: string;
      message: string;
    };
    submit: string;
    errorRequired: string;
    errorEmail: string;
    confirmTitle: string;
    confirmSubtitle: string;
    confirmRefLabel: string;
    confirmLangLabel: string;
    confirmNewRequest: string;
    confirmGoHome: string;
  };
  disclaimerLabel: string;
  disclaimerText: string;
  topics: TopicItem[];
}
