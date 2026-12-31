-- =============================================================================
-- Jurídica.AI — Phase 1: Portal Selection & Account Architecture Schema
-- Relational model separating user identity from organisation membership
-- Includes Row-Level Security (RLS) policies for Supabase PostgreSQL
-- =============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- -----------------------------------------------------------------------------
-- Helper: auto-update updated_at columns
-- -----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- -----------------------------------------------------------------------------
-- 1. roles — centralised permissions & access definitions
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.roles (
  id          TEXT PRIMARY KEY,
  name        TEXT NOT NULL,
  description TEXT NOT NULL,
  permissions JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO public.roles (id, name, description, permissions) VALUES
  ('community',           'Community Member',       'Personal documentation access',                    '["workspace:community", "profile:write", "guides:read"]'::jsonb),
  ('organisation_admin',  'Organisation Admin',     'Full management of an organisation workspace',     '["workspace:organisation", "org:manage", "members:manage", "profile:write"]'::jsonb),
  ('organisation_member', 'Organisation Member',    'Standard member of an organisation workspace',     '["workspace:organisation", "org:read", "profile:write"]'::jsonb),
  ('service_provider',    'Service Provider',       'Firm or independent immigration agent workspace',  '["workspace:provider", "provider:write", "profile:write"]'::jsonb)
ON CONFLICT (id) DO NOTHING;

-- -----------------------------------------------------------------------------
-- 2. users — core identity record linked 1:1 to auth.users
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.users (
  id             UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email          TEXT NOT NULL UNIQUE,
  account_status TEXT NOT NULL DEFAULT 'active' CHECK (account_status IN ('active', 'pending', 'suspended')),
  email_verified BOOLEAN NOT NULL DEFAULT FALSE,
  primary_portal TEXT NOT NULL DEFAULT 'community' CHECK (primary_portal IN ('community', 'organisation', 'provider')),
  created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER trg_users_updated_at
  BEFORE UPDATE ON public.users
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- -----------------------------------------------------------------------------
-- 3. profiles — personal user profile (separate from auth & org records)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.profiles (
  id                   UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id              UUID NOT NULL UNIQUE REFERENCES public.users(id) ON DELETE CASCADE,
  full_name            TEXT NOT NULL,
  phone                TEXT NOT NULL DEFAULT '',
  country_of_residence TEXT NOT NULL DEFAULT '',
  preferred_language   TEXT NOT NULL DEFAULT 'EN' CHECK (preferred_language IN ('EN', 'PT', 'ZU')),
  terms_accepted_at    TIMESTAMPTZ,
  privacy_accepted_at  TIMESTAMPTZ,
  created_at           TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at           TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER trg_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- -----------------------------------------------------------------------------
-- 4. organisations — business / institutional records
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.organisations (
  id                      UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name                    TEXT NOT NULL,
  organisation_type       TEXT NOT NULL,
  country_of_registration TEXT NOT NULL,
  registration_number     TEXT,
  business_email          TEXT NOT NULL,
  contact_number          TEXT NOT NULL,
  address                 TEXT NOT NULL,
  verification_status     TEXT NOT NULL DEFAULT 'pending' CHECK (verification_status IN ('pending', 'verified', 'rejected')),
  created_by              UUID REFERENCES public.users(id) ON DELETE SET NULL,
  created_at              TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at              TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER trg_organisations_updated_at
  BEFORE UPDATE ON public.organisations
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- -----------------------------------------------------------------------------
-- 5. provider_profiles — firm / independent agent professional records
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.provider_profiles (
  id                       UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id                  UUID NOT NULL UNIQUE REFERENCES public.users(id) ON DELETE CASCADE,
  display_name             TEXT NOT NULL,
  professional_category    TEXT NOT NULL,
  country_of_operation     TEXT NOT NULL,
  business_email           TEXT NOT NULL,
  contact_number           TEXT NOT NULL,
  business_address         TEXT,
  registration_details     TEXT,
  verification_status      TEXT NOT NULL DEFAULT 'pending' CHECK (verification_status IN ('pending', 'verified', 'rejected')),
  created_at               TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at               TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER trg_provider_profiles_updated_at
  BEFORE UPDATE ON public.provider_profiles
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- -----------------------------------------------------------------------------
-- 6. memberships — many-to-many link between users, roles, and organisations
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.memberships (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  role_id         TEXT NOT NULL REFERENCES public.roles(id),
  organisation_id UUID REFERENCES public.organisations(id) ON DELETE CASCADE,
  status          TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'pending', 'suspended')),
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE NULLS NOT DISTINCT (user_id, role_id, organisation_id)
);

CREATE INDEX IF NOT EXISTS idx_memberships_user ON public.memberships(user_id);
CREATE INDEX IF NOT EXISTS idx_memberships_org  ON public.memberships(organisation_id);

CREATE TRIGGER trg_memberships_updated_at
  BEFORE UPDATE ON public.memberships
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- -----------------------------------------------------------------------------
-- 7. verification_records — email & professional credential verification log
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.verification_records (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id           UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  organisation_id   UUID REFERENCES public.organisations(id) ON DELETE CASCADE,
  verification_type TEXT NOT NULL CHECK (verification_type IN ('email', 'professional', 'organisation')),
  status            TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'verified', 'rejected')),
  submitted_details JSONB NOT NULL DEFAULT '{}'::jsonb,
  verified_at       TIMESTAMPTZ,
  notes             TEXT,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_verifications_user ON public.verification_records(user_id);

CREATE TRIGGER trg_verifications_updated_at
  BEFORE UPDATE ON public.verification_records
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- -----------------------------------------------------------------------------
-- 8. sessions — application session metadata
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.sessions (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id          UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  active_workspace TEXT NOT NULL DEFAULT 'community' CHECK (active_workspace IN ('community', 'organisation', 'provider')),
  user_agent       TEXT,
  last_active_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_sessions_user ON public.sessions(user_id);

-- =============================================================================
-- ROW-LEVEL SECURITY (RLS)
-- =============================================================================
ALTER TABLE public.roles                ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.users                ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles             ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.organisations        ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.provider_profiles    ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.memberships          ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.verification_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sessions             ENABLE ROW LEVEL SECURITY;

-- roles: readable by authenticated users
CREATE POLICY "roles_read_authenticated"
  ON public.roles FOR SELECT
  TO authenticated
  USING (TRUE);

-- users: users can read/update only their own record
CREATE POLICY "users_select_own"
  ON public.users FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "users_insert_own"
  ON public.users FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

CREATE POLICY "users_update_own"
  ON public.users FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- profiles: users manage only their own personal profile
CREATE POLICY "profiles_select_own"
  ON public.profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "profiles_insert_own"
  ON public.profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "profiles_update_own"
  ON public.profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- organisations: members can read their orgs; admins can update
CREATE POLICY "orgs_select_member"
  ON public.organisations FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.memberships m
      WHERE m.organisation_id = organisations.id
        AND m.user_id = auth.uid()
        AND m.status = 'active'
    )
    OR created_by = auth.uid()
  );

CREATE POLICY "orgs_insert_creator"
  ON public.organisations FOR INSERT
  TO authenticated
  WITH CHECK (created_by = auth.uid());

CREATE POLICY "orgs_update_admin"
  ON public.organisations FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.memberships m
      WHERE m.organisation_id = organisations.id
        AND m.user_id = auth.uid()
        AND m.role_id = 'organisation_admin'
        AND m.status = 'active'
    )
  );

-- provider_profiles: owner reads/updates own professional record
-- (verification_status updates should be restricted to service_role / admin edge functions)
CREATE POLICY "provider_select_own"
  ON public.provider_profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "provider_insert_own"
  ON public.provider_profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id AND verification_status = 'pending');

CREATE POLICY "provider_update_own"
  ON public.provider_profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- memberships: users can see and create their own initial memberships
CREATE POLICY "memberships_select_own"
  ON public.memberships FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "memberships_insert_own"
  ON public.memberships FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- verification_records: users can view and submit their own verification requests
CREATE POLICY "verifications_select_own"
  ON public.verification_records FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "verifications_insert_own"
  ON public.verification_records FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id AND status = 'pending');

-- sessions: users manage only their own session metadata
CREATE POLICY "sessions_all_own"
  ON public.sessions FOR ALL
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);
