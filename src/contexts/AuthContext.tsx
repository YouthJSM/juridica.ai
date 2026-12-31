import {
  useCallback,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { authService } from '../services/authService';
import type {
  AuthSession,
  CommunityRegistrationInput,
  OrganisationRegistrationInput,
  ProviderRegistrationInput,
  UpdateOrganisationInput,
  UpdateProfileInput,
  WorkspaceRole,
} from '../types/auth';
import { AuthContext } from './authContextDef';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<AuthSession | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshSession = useCallback(async () => {
    try {
      const next = await authService.getSession();
      setSession(next);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    authService
      .getSession()
      .then((next) => {
        if (active) setSession(next);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const res = await authService.login(email, password);
    if (res.ok && res.session) {
      setSession(res.session);
    }
    return res;
  }, []);

  const logout = useCallback(async () => {
    await authService.logout();
    setSession(null);
  }, []);

  const registerCommunity = useCallback(
    async (input: CommunityRegistrationInput) => {
      const res = await authService.registerCommunity(input);
      if (res.ok && res.session) {
        setSession(res.session);
      }
      return res;
    },
    []
  );

  const registerOrganisation = useCallback(
    async (input: OrganisationRegistrationInput) => {
      const res = await authService.registerOrganisation(input);
      if (res.ok && res.session) {
        setSession(res.session);
      }
      return res;
    },
    []
  );

  const registerProvider = useCallback(
    async (input: ProviderRegistrationInput) => {
      const res = await authService.registerProvider(input);
      if (res.ok && res.session) {
        setSession(res.session);
      }
      return res;
    },
    []
  );

  const verifyEmail = useCallback(async (email: string, token?: string) => {
    const res = await authService.verifyEmail(email, token);
    if (res.ok && res.session) {
      setSession(res.session);
    }
    return res;
  }, []);

  const requestPasswordReset = useCallback(async (email: string) => {
    return authService.requestPasswordReset(email);
  }, []);

  const confirmPasswordReset = useCallback(
    async (email: string, token: string, newPassword: string) => {
      return authService.confirmPasswordReset(email, token, newPassword);
    },
    []
  );

  const switchWorkspace = useCallback(
    (workspace: WorkspaceRole) => {
      if (!session || !session.authorisedWorkspaces.includes(workspace)) {
        return false;
      }
      authService.persistActiveWorkspace(session.user.id, workspace);
      setSession({ ...session, activeWorkspace: workspace });
      return true;
    },
    [session]
  );

  const updateProfile = useCallback(
    async (input: UpdateProfileInput) => {
      if (!session) return { ok: false, error: 'Not authenticated.' };
      const res = await authService.updateProfile(session.user.id, input);
      if (res.ok && res.session) setSession(res.session);
      return res;
    },
    [session]
  );

  const updateOrganisation = useCallback(
    async (input: UpdateOrganisationInput) => {
      if (!session?.organisation) {
        return { ok: false, error: 'No organisation linked.' };
      }
      const res = await authService.updateOrganisation(
        session.organisation.id,
        session.user.id,
        input
      );
      if (res.ok && res.session) setSession(res.session);
      return res;
    },
    [session]
  );

  return (
    <AuthContext.Provider
      value={{
        session,
        loading,
        isAuthenticated: Boolean(session),
        isLocalFallback: authService.isLocalFallback,
        activeWorkspace: session?.activeWorkspace ?? null,
        authorisedWorkspaces: session?.authorisedWorkspaces ?? [],
        login,
        logout,
        registerCommunity,
        registerOrganisation,
        registerProvider,
        verifyEmail,
        requestPasswordReset,
        confirmPasswordReset,
        switchWorkspace,
        updateProfile,
        updateOrganisation,
        refreshSession,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
