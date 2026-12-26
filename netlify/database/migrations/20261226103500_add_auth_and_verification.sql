-- PVSG Community — Authentication, Profile Fields & Verification Migration (PostgreSQL 15+)
-- Extends 20261226100000_init_pvsg_schema.sql with login credentials, required signup fields
-- (phone_number, date_of_birth with 10+ minimum age check, address), sessions, and hashed OTP verification codes.

-- ============================================================================
-- 1. ENUM TYPES
-- ============================================================================

CREATE TYPE verification_channel AS ENUM ('email', 'phone');

-- ============================================================================
-- 2. EXTEND USERS TABLE FOR AUTH & PROFILE DETAILS
-- ============================================================================

ALTER TABLE users
  ADD COLUMN IF NOT EXISTS phone_number          VARCHAR(20),
  ADD COLUMN IF NOT EXISTS password_hash         TEXT,
  ADD COLUMN IF NOT EXISTS date_of_birth         DATE,
  ADD COLUMN IF NOT EXISTS address               TEXT NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS email_verified_at     TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS phone_verified_at     TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS failed_login_attempts INTEGER NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS locked_until          TIMESTAMPTZ;

ALTER TABLE users
  ADD CONSTRAINT users_phone_format_check
    CHECK (phone_number IS NULL OR phone_number ~ '^\+[1-9][0-9]{7,14}$'),
  ADD CONSTRAINT users_dob_range_check
    CHECK (date_of_birth IS NULL OR date_of_birth >= DATE '1900-01-01'),
  ADD CONSTRAINT users_address_length_check
    CHECK (char_length(address) <= 500),
  ADD CONSTRAINT users_failed_attempts_check
    CHECK (failed_login_attempts >= 0);

CREATE OR REPLACE FUNCTION enforce_user_min_age_10()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.date_of_birth IS NOT NULL
     AND NEW.date_of_birth > (CURRENT_DATE - INTERVAL '10 years')::date THEN
    RAISE EXCEPTION 'User must be at least 10 years old (dob: %)', NEW.date_of_birth;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER users_enforce_min_age_10
  BEFORE INSERT OR UPDATE OF date_of_birth ON users
  FOR EACH ROW
  EXECUTE FUNCTION enforce_user_min_age_10();

-- Unique normalized E.164 phone number lookup
CREATE UNIQUE INDEX IF NOT EXISTS users_phone_number_uidx
  ON users (phone_number)
  WHERE phone_number IS NOT NULL;

-- ============================================================================
-- 3. VERIFICATION CODES (EMAIL & PHONE 6-DIGIT OTP, HASHED AT REST)
-- ============================================================================

CREATE TABLE IF NOT EXISTS verification_codes (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id      UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  channel      verification_channel NOT NULL,
  destination  VARCHAR(255) NOT NULL,
  code_hash    TEXT NOT NULL,
  attempts     INTEGER NOT NULL DEFAULT 0,
  max_attempts INTEGER NOT NULL DEFAULT 5,
  expires_at   TIMESTAMPTZ NOT NULL,
  consumed_at  TIMESTAMPTZ,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  CONSTRAINT verification_codes_attempts_check
    CHECK (attempts >= 0 AND max_attempts > 0 AND attempts <= max_attempts),
  CONSTRAINT verification_codes_destination_nonempty_check
    CHECK (btrim(destination) <> ''),
  CONSTRAINT verification_codes_expiry_check
    CHECK (expires_at > created_at)
);

-- Fast lookup for the latest active unconsumed code per user & channel
CREATE INDEX IF NOT EXISTS verification_codes_active_idx
  ON verification_codes (user_id, channel, created_at DESC)
  WHERE consumed_at IS NULL;

CREATE INDEX IF NOT EXISTS verification_codes_expires_idx
  ON verification_codes (expires_at)
  WHERE consumed_at IS NULL;

-- ============================================================================
-- 4. SERVER-SIDE SESSIONS (STORED AS TOKEN HASHES)
-- ============================================================================

CREATE TABLE IF NOT EXISTS sessions (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id      UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  token_hash   TEXT NOT NULL UNIQUE,
  expires_at   TIMESTAMPTZ NOT NULL,
  last_seen_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  CONSTRAINT sessions_expiry_check
    CHECK (expires_at > created_at)
);

CREATE INDEX IF NOT EXISTS sessions_user_idx
  ON sessions (user_id, expires_at DESC);

CREATE INDEX IF NOT EXISTS sessions_expires_idx
  ON sessions (expires_at);
