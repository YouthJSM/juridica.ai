import type { ChatMessage, Language } from '../types';

const KEYS = {
  lang: 'juridica_lang_v1',
  checked: 'juridica_checked_v1',
  steps: 'juridica_steps_v1',
  messages: 'juridica_messages_v1',
} as const;

export function loadLanguage(): Language {
  try {
    const val = localStorage.getItem(KEYS.lang);
    if (val === 'EN' || val === 'PT' || val === 'ZU') return val;
  } catch {
    // Ignore storage errors
  }
  return 'EN';
}

export function saveLanguage(lang: Language): void {
  try {
    localStorage.setItem(KEYS.lang, lang);
  } catch {
    // Ignore storage errors
  }
}

export function loadCheckedItems(): Record<string, boolean> {
  try {
    const raw = localStorage.getItem(KEYS.checked);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') return parsed;
    }
  } catch {
    // Ignore storage errors
  }
  return {};
}

export function saveCheckedItems(items: Record<string, boolean>): void {
  try {
    localStorage.setItem(KEYS.checked, JSON.stringify(items));
  } catch {
    // Ignore storage errors
  }
}

export function loadCompletedSteps(): Record<string, boolean> {
  try {
    const raw = localStorage.getItem(KEYS.steps);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') return parsed;
    }
  } catch {
    // Ignore storage errors
  }
  return {};
}

export function saveCompletedSteps(steps: Record<string, boolean>): void {
  try {
    localStorage.setItem(KEYS.steps, JSON.stringify(steps));
  } catch {
    // Ignore storage errors
  }
}

export function loadMessages(): ChatMessage[] {
  try {
    const raw = localStorage.getItem(KEYS.messages);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed.slice(-30);
    }
  } catch {
    // Ignore storage errors
  }
  return [];
}

export function saveMessages(messages: ChatMessage[]): void {
  try {
    localStorage.setItem(KEYS.messages, JSON.stringify(messages.slice(-30)));
  } catch {
    // Ignore storage errors
  }
}

export function formatTime(date = new Date()): string {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export function generateReference(): string {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `JUR-2026-${randomDigits}`;
}
