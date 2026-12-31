import { createContext } from 'react';
import type {
  AuthActionResult,
  AuthSession,
  CommunityRegistrationInput,
  OrganisationRegistrationInput,
  ProviderRegistrationInput,
  UpdateOrganisationInput,
  UpdateProfileInput,
  WorkspaceRole,
} from '../types/auth';

export interface AuthContextValue {
  session: AuthSession | null;
  loading: boolean;
  isAuthenticated: boolean;
  isLocalFallback: boolean;
  activeWorkspace: WorkspaceRole | null;
  authorisedWorkspaces: WorkspaceRole[];
  login: (email: string, password: string) => Promise<AuthActionResult>;
  logout: () => Promise<void>;
  registerCommunity: (
    input: CommunityRegistrationInput
  ) => Promise<AuthActionResult>;
  registerOrganisation: (
    input: OrganisationRegistrationInput
  ) => Promise<AuthActionResult>;
  registerProvider: (
    input: ProviderRegistrationInput
  ) => Promise<AuthActionResult>;
  verifyEmail: (email: string, token?: string) => Promise<AuthActionResult>;
  requestPasswordReset: (email: string) => Promise<AuthActionResult>;
  confirmPasswordReset: (
    email: string,
    token: string,
    newPassword: string
  ) => Promise<AuthActionResult>;
  switchWorkspace: (workspace: WorkspaceRole) => boolean;
  updateProfile: (input: UpdateProfileInput) => Promise<AuthActionResult>;
  updateOrganisation: (
    input: UpdateOrganisationInput
  ) => Promise<AuthActionResult>;
  refreshSession: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextValue | null>(null);
