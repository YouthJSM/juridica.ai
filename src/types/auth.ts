import type { Language } from '../types';

export type WorkspaceRole = 'community' | 'organisation' | 'provider';

export type AccountStatus = 'active' | 'pending' | 'suspended';

export type VerificationStatus = 'pending' | 'verified' | 'rejected';

export interface AuthUser {
  id: string;
  email: string;
  accountStatus: AccountStatus;
  emailVerified: boolean;
  primaryPortal: WorkspaceRole;
  createdAt: string;
}

export interface UserProfile {
  id: string;
  userId: string;
  fullName: string;
  phone: string;
  countryOfResidence: string;
  preferredLanguage: Language;
  termsAcceptedAt: string;
  privacyAcceptedAt: string;
}

export interface OrganisationRecord {
  id: string;
  name: string;
  organisationType: string;
  countryOfRegistration: string;
  registrationNumber?: string;
  businessEmail: string;
  contactNumber: string;
  address: string;
  verificationStatus: VerificationStatus;
  createdBy: string;
  createdAt: string;
}

export interface ProviderProfileRecord {
  id: string;
  userId: string;
  displayName: string;
  professionalCategory: string;
  countryOfOperation: string;
  businessEmail: string;
  contactNumber: string;
  businessAddress?: string;
  registrationDetails?: string;
  verificationStatus: VerificationStatus;
  createdAt: string;
}

export interface MembershipRecord {
  id: string;
  userId: string;
  roleId: 'community' | 'organisation_admin' | 'organisation_member' | 'service_provider';
  organisationId?: string;
  status: AccountStatus;
}

export interface VerificationRecord {
  id: string;
  userId: string;
  organisationId?: string;
  verificationType: 'email' | 'professional' | 'organisation';
  status: VerificationStatus;
  verifiedAt?: string;
  createdAt: string;
}

export interface AuthSession {
  user: AuthUser;
  profile: UserProfile;
  organisation?: OrganisationRecord;
  providerProfile?: ProviderProfileRecord;
  memberships: MembershipRecord[];
  authorisedWorkspaces: WorkspaceRole[];
  activeWorkspace: WorkspaceRole;
  isLocalFallback: boolean;
}

export interface CommunityRegistrationInput {
  fullName: string;
  email: string;
  phone: string;
  countryOfResidence: string;
  password: string;
  confirmPassword: string;
  preferredLanguage: Language;
  acceptTerms: boolean;
  acceptPrivacy: boolean;
}

export interface OrganisationRegistrationInput {
  organisationName: string;
  organisationType: string;
  countryOfRegistration: string;
  registrationNumber?: string;
  businessEmail: string;
  contactNumber: string;
  address: string;
  adminFullName: string;
  adminEmail: string;
  password: string;
  confirmPassword: string;
  preferredLanguage: Language;
  acceptTerms: boolean;
  acceptPrivacy: boolean;
}

export interface ProviderRegistrationInput {
  displayName: string;
  professionalCategory: string;
  countryOfOperation: string;
  email: string;
  contactNumber: string;
  businessAddress?: string;
  registrationDetails?: string;
  password: string;
  confirmPassword: string;
  preferredLanguage: Language;
  acceptTerms: boolean;
  acceptPrivacy: boolean;
}

export interface AuthActionResult {
  ok: boolean;
  session?: AuthSession;
  requiresEmailVerification?: boolean;
  email?: string;
  devVerificationToken?: string;
  devResetToken?: string;
  error?: string;
}

export interface UpdateProfileInput {
  fullName: string;
  phone: string;
  countryOfResidence: string;
  preferredLanguage: Language;
}

export interface UpdateOrganisationInput {
  name: string;
  organisationType: string;
  countryOfRegistration: string;
  registrationNumber?: string;
  businessEmail: string;
  contactNumber: string;
  address: string;
}
