import { isSupabaseConfigured, supabase } from '../lib/supabase';
import type {
  AuthActionResult,
  AuthSession,
  AuthUser,
  CommunityRegistrationInput,
  MembershipRecord,
  OrganisationRecord,
  OrganisationRegistrationInput,
  ProviderProfileRecord,
  ProviderRegistrationInput,
  UpdateOrganisationInput,
  UpdateProfileInput,
  UserProfile,
  VerificationRecord,
  WorkspaceRole,
} from '../types/auth';
import {
  generateSalt,
  hashPasswordForLocalDev,
} from '../utils/password';

// =============================================================================
// CLEARLY MARKED LOCAL DEV FALLBACK STORE
// Activates ONLY when VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY are absent.
// Stores salted SHA-256 hashes (never plaintext passwords) in localStorage.
// =============================================================================
const LOCAL_DB_KEY = 'juridica_phase1_dev_db_v1';
const LOCAL_SESSION_KEY = 'juridica_phase1_dev_session_v1';

interface LocalUserRecord extends AuthUser {
  passwordHash: string;
  passwordSalt: string;
  verificationToken?: string;
  resetToken?: string;
}

interface LocalDevDB {
  users: LocalUserRecord[];
  profiles: UserProfile[];
  organisations: OrganisationRecord[];
  providerProfiles: ProviderProfileRecord[];
  memberships: MembershipRecord[];
  verificationRecords: VerificationRecord[];
}

interface LocalSessionPointer {
  userId: string;
  activeWorkspace: WorkspaceRole;
}

function emptyDB(): LocalDevDB {
  return {
    users: [],
    profiles: [],
    organisations: [],
    providerProfiles: [],
    memberships: [],
    verificationRecords: [],
  };
}

function loadLocalDB(): LocalDevDB {
  try {
    const raw = localStorage.getItem(LOCAL_DB_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<LocalDevDB>;
      return {
        users: Array.isArray(parsed.users) ? parsed.users : [],
        profiles: Array.isArray(parsed.profiles) ? parsed.profiles : [],
        organisations: Array.isArray(parsed.organisations)
          ? parsed.organisations
          : [],
        providerProfiles: Array.isArray(parsed.providerProfiles)
          ? parsed.providerProfiles
          : [],
        memberships: Array.isArray(parsed.memberships) ? parsed.memberships : [],
        verificationRecords: Array.isArray(parsed.verificationRecords)
          ? parsed.verificationRecords
          : [],
      };
    }
  } catch {
    // Ignore storage read errors
  }
  return emptyDB();
}

function saveLocalDB(db: LocalDevDB): void {
  try {
    localStorage.setItem(LOCAL_DB_KEY, JSON.stringify(db));
  } catch {
    // Ignore storage write errors
  }
}

function loadLocalSessionPointer(): LocalSessionPointer | null {
  try {
    const raw = localStorage.getItem(LOCAL_SESSION_KEY);
    if (raw) return JSON.parse(raw) as LocalSessionPointer;
  } catch {
    // Ignore
  }
  return null;
}

function saveLocalSessionPointer(ptr: LocalSessionPointer | null): void {
  try {
    if (!ptr) localStorage.removeItem(LOCAL_SESSION_KEY);
    else localStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify(ptr));
  } catch {
    // Ignore
  }
}

function createId(prefix: string): string {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

function createShortToken(prefix: string): string {
  return `${prefix}-${Math.floor(100000 + Math.random() * 900000)}`;
}

function deriveWorkspaces(memberships: MembershipRecord[]): WorkspaceRole[] {
  const roles = new Set<WorkspaceRole>();
  for (const m of memberships) {
    if (m.status === 'suspended') continue;
    if (m.roleId === 'community') roles.add('community');
    if (m.roleId === 'organisation_admin' || m.roleId === 'organisation_member') {
      roles.add('organisation');
    }
    if (m.roleId === 'service_provider') roles.add('provider');
  }
  return Array.from(roles);
}

function hydrateLocalSession(
  db: LocalDevDB,
  userId: string,
  preferredWorkspace?: WorkspaceRole
): AuthSession | null {
  const record = db.users.find((u) => u.id === userId);
  if (!record) return null;

  const profile = db.profiles.find((p) => p.userId === userId);
  if (!profile) return null;

  const memberships = db.memberships.filter((m) => m.userId === userId);
  const authorisedWorkspaces = deriveWorkspaces(memberships);
  const orgMembership = memberships.find((m) => m.organisationId);
  const organisation = orgMembership
    ? db.organisations.find((o) => o.id === orgMembership.organisationId)
    : undefined;
  const providerProfile = db.providerProfiles.find((p) => p.userId === userId);

  const activeWorkspace: WorkspaceRole =
    preferredWorkspace && authorisedWorkspaces.includes(preferredWorkspace)
      ? preferredWorkspace
      : authorisedWorkspaces.includes(record.primaryPortal)
      ? record.primaryPortal
      : authorisedWorkspaces[0] ?? 'community';

  const user: AuthUser = {
    id: record.id,
    email: record.email,
    accountStatus: record.accountStatus,
    emailVerified: record.emailVerified,
    primaryPortal: record.primaryPortal,
    createdAt: record.createdAt,
  };

  return {
    user,
    profile,
    organisation,
    providerProfile,
    memberships,
    authorisedWorkspaces,
    activeWorkspace,
    isLocalFallback: true,
  };
}

// =============================================================================
// SUPABASE HYDRATION HELPER
// =============================================================================
async function hydrateSupabaseSession(
  preferredWorkspace?: WorkspaceRole
): Promise<AuthSession | null> {
  if (!supabase) return null;

  const { data: authData, error: authErr } = await supabase.auth.getUser();
  if (authErr || !authData.user) return null;

  const uid = authData.user.id;
  const [userRes, profileRes, memRes, providerRes] = await Promise.all([
    supabase.from('users').select('*').eq('id', uid).maybeSingle(),
    supabase.from('profiles').select('*').eq('user_id', uid).maybeSingle(),
    supabase.from('memberships').select('*').eq('user_id', uid),
    supabase.from('provider_profiles').select('*').eq('user_id', uid).maybeSingle(),
  ]);

  const userRow = userRes.data;
  const profileRow = profileRes.data;

  const memberships: MembershipRecord[] = (memRes.data ?? []).map((m) => ({
    id: m.id,
    userId: m.user_id,
    roleId: m.role_id,
    organisationId: m.organisation_id ?? undefined,
    status: m.status,
  }));

  const orgId = memberships.find((m) => m.organisationId)?.organisationId;
  let organisation: OrganisationRecord | undefined;
  if (orgId) {
    const orgRes = await supabase
      .from('organisations')
      .select('*')
      .eq('id', orgId)
      .maybeSingle();
    if (orgRes.data) {
      organisation = {
        id: orgRes.data.id,
        name: orgRes.data.name,
        organisationType: orgRes.data.organisation_type,
        countryOfRegistration: orgRes.data.country_of_registration,
        registrationNumber: orgRes.data.registration_number ?? undefined,
        businessEmail: orgRes.data.business_email,
        contactNumber: orgRes.data.contact_number,
        address: orgRes.data.address,
        verificationStatus: orgRes.data.verification_status,
        createdBy: orgRes.data.created_by,
        createdAt: orgRes.data.created_at,
      };
    }
  }

  const providerProfile: ProviderProfileRecord | undefined = providerRes.data
    ? {
        id: providerRes.data.id,
        userId: providerRes.data.user_id,
        displayName: providerRes.data.display_name,
        professionalCategory: providerRes.data.professional_category,
        countryOfOperation: providerRes.data.country_of_operation,
        businessEmail: providerRes.data.business_email,
        contactNumber: providerRes.data.contact_number,
        businessAddress: providerRes.data.business_address ?? undefined,
        registrationDetails: providerRes.data.registration_details ?? undefined,
        verificationStatus: providerRes.data.verification_status,
        createdAt: providerRes.data.created_at,
      }
    : undefined;

  const primaryPortal: WorkspaceRole =
    userRow?.primary_portal ??
    (authData.user.user_metadata?.primary_portal as WorkspaceRole | undefined) ??
    'community';

  const authorisedWorkspaces =
    memberships.length > 0 ? deriveWorkspaces(memberships) : [primaryPortal];

  const activeWorkspace =
    preferredWorkspace && authorisedWorkspaces.includes(preferredWorkspace)
      ? preferredWorkspace
      : authorisedWorkspaces.includes(primaryPortal)
      ? primaryPortal
      : authorisedWorkspaces[0] ?? 'community';

  const user: AuthUser = {
    id: uid,
    email: authData.user.email ?? userRow?.email ?? '',
    accountStatus: userRow?.account_status ?? 'active',
    emailVerified: Boolean(
      authData.user.email_confirmed_at || userRow?.email_verified
    ),
    primaryPortal,
    createdAt: userRow?.created_at ?? authData.user.created_at,
  };

  const profile: UserProfile = {
    id: profileRow?.id ?? uid,
    userId: uid,
    fullName:
      profileRow?.full_name ??
      (authData.user.user_metadata?.full_name as string | undefined) ??
      user.email,
    phone: profileRow?.phone ?? '',
    countryOfResidence: profileRow?.country_of_residence ?? '',
    preferredLanguage: profileRow?.preferred_language ?? 'EN',
    termsAcceptedAt: profileRow?.terms_accepted_at ?? user.createdAt,
    privacyAcceptedAt: profileRow?.privacy_accepted_at ?? user.createdAt,
  };

  return {
    user,
    profile,
    organisation,
    providerProfile,
    memberships,
    authorisedWorkspaces,
    activeWorkspace,
    isLocalFallback: false,
  };
}

// =============================================================================
// SHARED PUBLIC AUTH SERVICE
// =============================================================================
export const authService = {
  isLocalFallback: !isSupabaseConfigured,

  async getSession(): Promise<AuthSession | null> {
    if (isSupabaseConfigured && supabase) {
      const savedPtr = loadLocalSessionPointer();
      return hydrateSupabaseSession(savedPtr?.activeWorkspace);
    }
    const ptr = loadLocalSessionPointer();
    if (!ptr) return null;
    const db = loadLocalDB();
    return hydrateLocalSession(db, ptr.userId, ptr.activeWorkspace);
  },

  async registerCommunity(
    input: CommunityRegistrationInput
  ): Promise<AuthActionResult> {
    const email = input.email.trim().toLowerCase();
    const now = new Date().toISOString();

    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase.auth.signUp({
        email,
        password: input.password,
        options: {
          data: {
            full_name: input.fullName.trim(),
            primary_portal: 'community',
          },
        },
      });
      if (error || !data.user) {
        return { ok: false, error: error?.message ?? 'Registration failed.' };
      }

      const uid = data.user.id;
      await supabase.from('users').insert({
        id: uid,
        email,
        account_status: data.session ? 'active' : 'pending',
        email_verified: Boolean(data.user.email_confirmed_at),
        primary_portal: 'community',
      });
      await supabase.from('profiles').insert({
        user_id: uid,
        full_name: input.fullName.trim(),
        phone: input.phone.trim(),
        country_of_residence: input.countryOfResidence.trim(),
        preferred_language: input.preferredLanguage,
        terms_accepted_at: now,
        privacy_accepted_at: now,
      });
      await supabase.from('memberships').insert({
        user_id: uid,
        role_id: 'community',
        status: 'active',
      });
      await supabase.from('verification_records').insert({
        user_id: uid,
        verification_type: 'email',
        status: data.user.email_confirmed_at ? 'verified' : 'pending',
      });

      if (!data.session) {
        return { ok: true, requiresEmailVerification: true, email };
      }
      const session = await hydrateSupabaseSession('community');
      return { ok: true, session: session ?? undefined, email };
    }

    // Local dev fallback
    const db = loadLocalDB();
    if (db.users.some((u) => u.email === email)) {
      return { ok: false, error: 'An account with this email already exists.' };
    }

    const salt = generateSalt();
    const passwordHash = await hashPasswordForLocalDev(input.password, salt);
    const userId = createId('usr');
    const verificationToken = createShortToken('VER');

    db.users.push({
      id: userId,
      email,
      passwordHash,
      passwordSalt: salt,
      accountStatus: 'pending',
      emailVerified: false,
      primaryPortal: 'community',
      createdAt: now,
      verificationToken,
    });
    db.profiles.push({
      id: createId('prf'),
      userId,
      fullName: input.fullName.trim(),
      phone: input.phone.trim(),
      countryOfResidence: input.countryOfResidence.trim(),
      preferredLanguage: input.preferredLanguage,
      termsAcceptedAt: now,
      privacyAcceptedAt: now,
    });
    db.memberships.push({
      id: createId('mem'),
      userId,
      roleId: 'community',
      status: 'active',
    });
    db.verificationRecords.push({
      id: createId('ver'),
      userId,
      verificationType: 'email',
      status: 'pending',
      createdAt: now,
    });
    saveLocalDB(db);

    return {
      ok: true,
      requiresEmailVerification: true,
      email,
      devVerificationToken: verificationToken,
    };
  },

  async registerOrganisation(
    input: OrganisationRegistrationInput
  ): Promise<AuthActionResult> {
    const email = input.adminEmail.trim().toLowerCase();
    const now = new Date().toISOString();

    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase.auth.signUp({
        email,
        password: input.password,
        options: {
          data: {
            full_name: input.adminFullName.trim(),
            primary_portal: 'organisation',
          },
        },
      });
      if (error || !data.user) {
        return { ok: false, error: error?.message ?? 'Registration failed.' };
      }

      const uid = data.user.id;
      await supabase.from('users').insert({
        id: uid,
        email,
        account_status: data.session ? 'active' : 'pending',
        email_verified: Boolean(data.user.email_confirmed_at),
        primary_portal: 'organisation',
      });
      await supabase.from('profiles').insert({
        user_id: uid,
        full_name: input.adminFullName.trim(),
        phone: input.contactNumber.trim(),
        country_of_residence: input.countryOfRegistration.trim(),
        preferred_language: input.preferredLanguage,
        terms_accepted_at: now,
        privacy_accepted_at: now,
      });

      const { data: orgRow } = await supabase
        .from('organisations')
        .insert({
          name: input.organisationName.trim(),
          organisation_type: input.organisationType.trim(),
          country_of_registration: input.countryOfRegistration.trim(),
          registration_number: input.registrationNumber?.trim() || null,
          business_email: input.businessEmail.trim().toLowerCase(),
          contact_number: input.contactNumber.trim(),
          address: input.address.trim(),
          verification_status: 'pending',
          created_by: uid,
        })
        .select()
        .single();

      if (orgRow) {
        await supabase.from('memberships').insert({
          user_id: uid,
          role_id: 'organisation_admin',
          organisation_id: orgRow.id,
          status: 'active',
        });
        await supabase.from('verification_records').insert([
          {
            user_id: uid,
            verification_type: 'email',
            status: data.user.email_confirmed_at ? 'verified' : 'pending',
          },
          {
            user_id: uid,
            organisation_id: orgRow.id,
            verification_type: 'organisation',
            status: 'pending',
          },
        ]);
      }

      if (!data.session) {
        return { ok: true, requiresEmailVerification: true, email };
      }
      const session = await hydrateSupabaseSession('organisation');
      return { ok: true, session: session ?? undefined, email };
    }

    // Local dev fallback
    const db = loadLocalDB();
    if (db.users.some((u) => u.email === email)) {
      return { ok: false, error: 'An account with this email already exists.' };
    }

    const salt = generateSalt();
    const passwordHash = await hashPasswordForLocalDev(input.password, salt);
    const userId = createId('usr');
    const orgId = createId('org');
    const verificationToken = createShortToken('VER');

    db.users.push({
      id: userId,
      email,
      passwordHash,
      passwordSalt: salt,
      accountStatus: 'pending',
      emailVerified: false,
      primaryPortal: 'organisation',
      createdAt: now,
      verificationToken,
    });
    db.profiles.push({
      id: createId('prf'),
      userId,
      fullName: input.adminFullName.trim(),
      phone: input.contactNumber.trim(),
      countryOfResidence: input.countryOfRegistration.trim(),
      preferredLanguage: input.preferredLanguage,
      termsAcceptedAt: now,
      privacyAcceptedAt: now,
    });
    db.organisations.push({
      id: orgId,
      name: input.organisationName.trim(),
      organisationType: input.organisationType.trim(),
      countryOfRegistration: input.countryOfRegistration.trim(),
      registrationNumber: input.registrationNumber?.trim() || undefined,
      businessEmail: input.businessEmail.trim().toLowerCase(),
      contactNumber: input.contactNumber.trim(),
      address: input.address.trim(),
      verificationStatus: 'pending',
      createdBy: userId,
      createdAt: now,
    });
    db.memberships.push({
      id: createId('mem'),
      userId,
      roleId: 'organisation_admin',
      organisationId: orgId,
      status: 'active',
    });
    db.verificationRecords.push(
      {
        id: createId('ver'),
        userId,
        verificationType: 'email',
        status: 'pending',
        createdAt: now,
      },
      {
        id: createId('ver'),
        userId,
        organisationId: orgId,
        verificationType: 'organisation',
        status: 'pending',
        createdAt: now,
      }
    );
    saveLocalDB(db);

    return {
      ok: true,
      requiresEmailVerification: true,
      email,
      devVerificationToken: verificationToken,
    };
  },

  async registerProvider(
    input: ProviderRegistrationInput
  ): Promise<AuthActionResult> {
    const email = input.email.trim().toLowerCase();
    const now = new Date().toISOString();

    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase.auth.signUp({
        email,
        password: input.password,
        options: {
          data: {
            full_name: input.displayName.trim(),
            primary_portal: 'provider',
          },
        },
      });
      if (error || !data.user) {
        return { ok: false, error: error?.message ?? 'Registration failed.' };
      }

      const uid = data.user.id;
      await supabase.from('users').insert({
        id: uid,
        email,
        account_status: data.session ? 'active' : 'pending',
        email_verified: Boolean(data.user.email_confirmed_at),
        primary_portal: 'provider',
      });
      await supabase.from('profiles').insert({
        user_id: uid,
        full_name: input.displayName.trim(),
        phone: input.contactNumber.trim(),
        country_of_residence: input.countryOfOperation.trim(),
        preferred_language: input.preferredLanguage,
        terms_accepted_at: now,
        privacy_accepted_at: now,
      });
      // Separate registration from professional verification: always starts 'pending'
      await supabase.from('provider_profiles').insert({
        user_id: uid,
        display_name: input.displayName.trim(),
        professional_category: input.professionalCategory.trim(),
        country_of_operation: input.countryOfOperation.trim(),
        business_email: email,
        contact_number: input.contactNumber.trim(),
        business_address: input.businessAddress?.trim() || null,
        registration_details: input.registrationDetails?.trim() || null,
        verification_status: 'pending',
      });
      await supabase.from('memberships').insert({
        user_id: uid,
        role_id: 'service_provider',
        status: 'active',
      });
      await supabase.from('verification_records').insert([
        {
          user_id: uid,
          verification_type: 'email',
          status: data.user.email_confirmed_at ? 'verified' : 'pending',
        },
        {
          user_id: uid,
          verification_type: 'professional',
          status: 'pending',
        },
      ]);

      if (!data.session) {
        return { ok: true, requiresEmailVerification: true, email };
      }
      const session = await hydrateSupabaseSession('provider');
      return { ok: true, session: session ?? undefined, email };
    }

    // Local dev fallback
    const db = loadLocalDB();
    if (db.users.some((u) => u.email === email)) {
      return { ok: false, error: 'An account with this email already exists.' };
    }

    const salt = generateSalt();
    const passwordHash = await hashPasswordForLocalDev(input.password, salt);
    const userId = createId('usr');
    const verificationToken = createShortToken('VER');

    db.users.push({
      id: userId,
      email,
      passwordHash,
      passwordSalt: salt,
      // Providers can sign in immediately after email verification with 'pending' credential status
      accountStatus: 'pending',
      emailVerified: false,
      primaryPortal: 'provider',
      createdAt: now,
      verificationToken,
    });
    db.profiles.push({
      id: createId('prf'),
      userId,
      fullName: input.displayName.trim(),
      phone: input.contactNumber.trim(),
      countryOfResidence: input.countryOfOperation.trim(),
      preferredLanguage: input.preferredLanguage,
      termsAcceptedAt: now,
      privacyAcceptedAt: now,
    });
    db.providerProfiles.push({
      id: createId('prv'),
      userId,
      displayName: input.displayName.trim(),
      professionalCategory: input.professionalCategory.trim(),
      countryOfOperation: input.countryOfOperation.trim(),
      businessEmail: email,
      contactNumber: input.contactNumber.trim(),
      businessAddress: input.businessAddress?.trim() || undefined,
      registrationDetails: input.registrationDetails?.trim() || undefined,
      verificationStatus: 'pending',
      createdAt: now,
    });
    db.memberships.push({
      id: createId('mem'),
      userId,
      roleId: 'service_provider',
      status: 'active',
    });
    db.verificationRecords.push(
      {
        id: createId('ver'),
        userId,
        verificationType: 'email',
        status: 'pending',
        createdAt: now,
      },
      {
        id: createId('ver'),
        userId,
        verificationType: 'professional',
        status: 'pending',
        createdAt: now,
      }
    );
    saveLocalDB(db);

    return {
      ok: true,
      requiresEmailVerification: true,
      email,
      devVerificationToken: verificationToken,
    };
  },

  async login(emailRaw: string, password: string): Promise<AuthActionResult> {
    const email = emailRaw.trim().toLowerCase();

    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) {
        if (error.message.toLowerCase().includes('email not confirmed')) {
          return {
            ok: false,
            requiresEmailVerification: true,
            email,
            error: error.message,
          };
        }
        return { ok: false, error: error.message };
      }

      const session = await hydrateSupabaseSession();
      if (!session) {
        return { ok: false, error: 'Unable to load account session.' };
      }
      if (session.user.accountStatus === 'suspended') {
        await supabase.auth.signOut();
        return { ok: false, error: 'This account has been suspended.' };
      }
      saveLocalSessionPointer({
        userId: session.user.id,
        activeWorkspace: session.activeWorkspace,
      });
      return { ok: true, session };
    }

    // Local dev fallback
    const db = loadLocalDB();
    const record = db.users.find((u) => u.email === email);
    if (!record) {
      return { ok: false, error: 'Invalid email or password.' };
    }
    const candidateHash = await hashPasswordForLocalDev(
      password,
      record.passwordSalt
    );
    if (candidateHash !== record.passwordHash) {
      return { ok: false, error: 'Invalid email or password.' };
    }
    if (record.accountStatus === 'suspended') {
      return { ok: false, error: 'This account has been suspended.' };
    }
    if (!record.emailVerified) {
      return {
        ok: false,
        requiresEmailVerification: true,
        email,
        devVerificationToken: record.verificationToken,
        error: 'Please verify your email address before signing in.',
      };
    }

    const session = hydrateLocalSession(db, record.id, record.primaryPortal);
    if (!session) {
      return { ok: false, error: 'Account profile could not be loaded.' };
    }
    saveLocalSessionPointer({
      userId: session.user.id,
      activeWorkspace: session.activeWorkspace,
    });
    return { ok: true, session };
  },

  async verifyEmail(emailRaw: string, token?: string): Promise<AuthActionResult> {
    const email = emailRaw.trim().toLowerCase();

    if (isSupabaseConfigured && supabase) {
      if (token) {
        const { error } = await supabase.auth.verifyOtp({
          email,
          token,
          type: 'signup',
        });
        if (error) return { ok: false, error: error.message };
      }
      const session = await hydrateSupabaseSession();
      if (session?.user.emailVerified) {
        saveLocalSessionPointer({
          userId: session.user.id,
          activeWorkspace: session.activeWorkspace,
        });
        return { ok: true, session };
      }
      return {
        ok: false,
        error: 'Email verification is still pending. Please check your inbox.',
      };
    }

    // Local dev fallback
    const db = loadLocalDB();
    const record = db.users.find((u) => u.email === email);
    if (!record) {
      return { ok: false, error: 'Account not found for this email address.' };
    }
    if (token && record.verificationToken && token.trim() !== record.verificationToken) {
      return { ok: false, error: 'Invalid verification code.' };
    }

    record.emailVerified = true;
    record.accountStatus = 'active';
    record.verificationToken = undefined;
    const verRec = db.verificationRecords.find(
      (v) => v.userId === record.id && v.verificationType === 'email'
    );
    if (verRec) {
      verRec.status = 'verified';
      verRec.verifiedAt = new Date().toISOString();
    }
    saveLocalDB(db);

    const session = hydrateLocalSession(db, record.id, record.primaryPortal);
    if (session) {
      saveLocalSessionPointer({
        userId: session.user.id,
        activeWorkspace: session.activeWorkspace,
      });
    }
    return { ok: true, session: session ?? undefined, email };
  },

  async requestPasswordReset(emailRaw: string): Promise<AuthActionResult> {
    const email = emailRaw.trim().toLowerCase();

    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.auth.resetPasswordForEmail(email);
      if (error) return { ok: false, error: error.message };
      return { ok: true, email };
    }

    const db = loadLocalDB();
    const record = db.users.find((u) => u.email === email);
    if (!record) {
      // Avoid leaking account existence while keeping local dev testing transparent
      return {
        ok: true,
        email,
      };
    }
    const resetToken = createShortToken('RST');
    record.resetToken = resetToken;
    saveLocalDB(db);
    return { ok: true, email, devResetToken: resetToken };
  },

  async confirmPasswordReset(
    emailRaw: string,
    token: string,
    newPassword: string
  ): Promise<AuthActionResult> {
    const email = emailRaw.trim().toLowerCase();

    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.auth.updateUser({
        password: newPassword,
      });
      if (error) return { ok: false, error: error.message };
      return { ok: true, email };
    }

    const db = loadLocalDB();
    const record = db.users.find((u) => u.email === email);
    if (!record || !record.resetToken || record.resetToken !== token.trim()) {
      return { ok: false, error: 'Invalid or expired reset code.' };
    }
    const salt = generateSalt();
    record.passwordSalt = salt;
    record.passwordHash = await hashPasswordForLocalDev(newPassword, salt);
    record.resetToken = undefined;
    saveLocalDB(db);
    return { ok: true, email };
  },

  async logout(): Promise<void> {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    }
    saveLocalSessionPointer(null);
  },

  persistActiveWorkspace(userId: string, workspace: WorkspaceRole): void {
    saveLocalSessionPointer({ userId, activeWorkspace: workspace });
  },

  async updateProfile(
    userId: string,
    input: UpdateProfileInput
  ): Promise<AuthActionResult> {
    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase
        .from('profiles')
        .update({
          full_name: input.fullName.trim(),
          phone: input.phone.trim(),
          country_of_residence: input.countryOfResidence.trim(),
          preferred_language: input.preferredLanguage,
        })
        .eq('user_id', userId);
      if (error) return { ok: false, error: error.message };
      const session = await hydrateSupabaseSession();
      return { ok: true, session: session ?? undefined };
    }

    const db = loadLocalDB();
    const profile = db.profiles.find((p) => p.userId === userId);
    if (!profile) return { ok: false, error: 'Profile not found.' };
    profile.fullName = input.fullName.trim();
    profile.phone = input.phone.trim();
    profile.countryOfResidence = input.countryOfResidence.trim();
    profile.preferredLanguage = input.preferredLanguage;
    saveLocalDB(db);

    const ptr = loadLocalSessionPointer();
    const session = hydrateLocalSession(db, userId, ptr?.activeWorkspace);
    return { ok: true, session: session ?? undefined };
  },

  async updateOrganisation(
    orgId: string,
    userId: string,
    input: UpdateOrganisationInput
  ): Promise<AuthActionResult> {
    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase
        .from('organisations')
        .update({
          name: input.name.trim(),
          organisation_type: input.organisationType.trim(),
          country_of_registration: input.countryOfRegistration.trim(),
          registration_number: input.registrationNumber?.trim() || null,
          business_email: input.businessEmail.trim().toLowerCase(),
          contact_number: input.contactNumber.trim(),
          address: input.address.trim(),
        })
        .eq('id', orgId);
      if (error) return { ok: false, error: error.message };
      const session = await hydrateSupabaseSession('organisation');
      return { ok: true, session: session ?? undefined };
    }

    const db = loadLocalDB();
    const org = db.organisations.find((o) => o.id === orgId);
    if (!org) return { ok: false, error: 'Organisation not found.' };
    org.name = input.name.trim();
    org.organisationType = input.organisationType.trim();
    org.countryOfRegistration = input.countryOfRegistration.trim();
    org.registrationNumber = input.registrationNumber?.trim() || undefined;
    org.businessEmail = input.businessEmail.trim().toLowerCase();
    org.contactNumber = input.contactNumber.trim();
    org.address = input.address.trim();
    saveLocalDB(db);

    const ptr = loadLocalSessionPointer();
    const session = hydrateLocalSession(db, userId, ptr?.activeWorkspace);
    return { ok: true, session: session ?? undefined };
  },
};
