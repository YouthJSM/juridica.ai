import type { Language } from '../types';

/**
 * Single source of truth for the Navigator knowledge base version timestamp.
 * Replace or hydrate this value from the backend API whenever immigration laws change.
 */
export const KNOWLEDGE_LAST_UPDATED_ISO = '2026-12-15';

export const KNOWLEDGE_LAST_UPDATED: Record<Language, string> = {
  EN: 'Dec 2026',
  PT: 'Dez 2026',
  ZU: 'Dis 2026',
};
