-- PVSG Community — Initial Relational Database Schema (PostgreSQL 15+)
-- Compatible with Netlify Database auto-migrations (netlify/database/migrations/)
-- and any standard PostgreSQL 15+ server (uses built-in gen_random_uuid()).

-- ============================================================================
-- 1. ENUM TYPES
-- ============================================================================

CREATE TYPE reaction_target_type AS ENUM ('post', 'comment');

CREATE TYPE reaction_type AS ENUM ('like', 'love', 'gg', 'fire', 'laugh', 'helpful');

CREATE TYPE notification_type AS ENUM ('comment', 'reaction', 'mention', 'role_update');

-- ============================================================================
-- 2. TRIGGER HELPERS
-- ============================================================================

CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- ============================================================================
-- 3. USERS & PROFILES
-- ============================================================================

CREATE TABLE users (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  username     VARCHAR(32) NOT NULL,
  email        VARCHAR(255) NOT NULL,
  display_name VARCHAR(64) NOT NULL,
  avatar_url   TEXT,
  bio          TEXT NOT NULL DEFAULT '',
  joined_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  CONSTRAINT users_username_format_check
    CHECK (username ~ '^[A-Za-z0-9_.-]{3,32}$'),
  CONSTRAINT users_email_format_check
    CHECK (btrim(email) <> '' AND position('@' IN email) > 1),
  CONSTRAINT users_display_name_nonempty_check
    CHECK (btrim(display_name) <> ''),
  CONSTRAINT users_bio_length_check
    CHECK (char_length(bio) <= 500)
);

-- Case-insensitive uniqueness and fast handle/email lookups
CREATE UNIQUE INDEX users_username_lower_uidx ON users (LOWER(username));
CREATE UNIQUE INDEX users_email_lower_uidx    ON users (LOWER(email));

CREATE TRIGGER users_set_updated_at
  BEFORE UPDATE ON users
  FOR EACH ROW
  EXECUTE FUNCTION set_updated_at();

-- ============================================================================
-- 4. POSTS, COMMENTS & REACTIONS
-- ============================================================================

CREATE TABLE posts (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  author_id      UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title          VARCHAR(200) NOT NULL,
  content        TEXT NOT NULL,
  image_url      TEXT,
  comment_count  INTEGER NOT NULL DEFAULT 0,
  reaction_count INTEGER NOT NULL DEFAULT 0,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  CONSTRAINT posts_title_nonempty_check    CHECK (btrim(title) <> ''),
  CONSTRAINT posts_content_nonempty_check  CHECK (btrim(content) <> ''),
  CONSTRAINT posts_comment_count_check     CHECK (comment_count >= 0),
  CONSTRAINT posts_reaction_count_check    CHECK (reaction_count >= 0)
);

-- Fast global feed pagination (newest first) and per-author profile feeds
CREATE INDEX posts_feed_created_idx   ON posts (created_at DESC, id DESC);
CREATE INDEX posts_author_created_idx ON posts (author_id, created_at DESC);

CREATE TRIGGER posts_set_updated_at
  BEFORE UPDATE ON posts
  FOR EACH ROW
  EXECUTE FUNCTION set_updated_at();

CREATE TABLE comments (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id           UUID NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
  author_id         UUID REFERENCES users(id) ON DELETE SET NULL,
  parent_comment_id UUID,
  content           TEXT NOT NULL,
  reaction_count    INTEGER NOT NULL DEFAULT 0,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  CONSTRAINT comments_content_nonempty_check CHECK (btrim(content) <> ''),
  CONSTRAINT comments_reaction_count_check   CHECK (reaction_count >= 0),
  CONSTRAINT comments_no_self_parent_check
    CHECK (parent_comment_id IS NULL OR parent_comment_id <> id),
  -- Supports composite FK below so replies always belong to the same post
  CONSTRAINT comments_post_id_id_unique UNIQUE (post_id, id),
  CONSTRAINT comments_parent_same_post_fk
    FOREIGN KEY (post_id, parent_comment_id)
    REFERENCES comments (post_id, id)
    ON DELETE CASCADE
);

-- Fast chronological comment loading per post and reply tree expansion
CREATE INDEX comments_post_created_idx ON comments (post_id, created_at ASC, id ASC);
CREATE INDEX comments_parent_created_idx
  ON comments (parent_comment_id, created_at ASC)
  WHERE parent_comment_id IS NOT NULL;
CREATE INDEX comments_author_idx
  ON comments (author_id)
  WHERE author_id IS NOT NULL;

CREATE TRIGGER comments_set_updated_at
  BEFORE UPDATE ON comments
  FOR EACH ROW
  EXECUTE FUNCTION set_updated_at();

-- Prevent reparenting a comment across posts (preserves reply tree & cached counts)
CREATE OR REPLACE FUNCTION prevent_comment_post_move()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.post_id <> OLD.post_id THEN
    RAISE EXCEPTION 'Cannot move comment % to a different post', OLD.id;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER comments_prevent_post_move
  BEFORE UPDATE OF post_id ON comments
  FOR EACH ROW
  EXECUTE FUNCTION prevent_comment_post_move();

-- Maintain cached posts.comment_count automatically on insert/delete (incl. cascades)
CREATE OR REPLACE FUNCTION sync_post_comment_count()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    UPDATE posts
       SET comment_count = comment_count + 1
     WHERE id = NEW.post_id;
    RETURN NEW;
  ELSIF TG_OP = 'DELETE' THEN
    UPDATE posts
       SET comment_count = GREATEST(comment_count - 1, 0)
     WHERE id = OLD.post_id;
    RETURN OLD;
  END IF;
  RETURN NULL;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER comments_sync_post_count
  AFTER INSERT OR DELETE ON comments
  FOR EACH ROW
  EXECUTE FUNCTION sync_post_comment_count();

CREATE TABLE reactions (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id       UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  target_type   reaction_target_type NOT NULL,
  target_id     UUID NOT NULL,
  post_id       UUID REFERENCES posts(id) ON DELETE CASCADE,
  comment_id    UUID REFERENCES comments(id) ON DELETE CASCADE,
  reaction_type reaction_type NOT NULL,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  -- Enforce real FK integrity while keeping a clean polymorphic target_type / target_id pair
  CONSTRAINT reactions_target_arc_check CHECK (
    (target_type = 'post'    AND post_id    IS NOT NULL AND comment_id IS NULL AND target_id = post_id) OR
    (target_type = 'comment' AND comment_id IS NOT NULL AND post_id    IS NULL AND target_id = comment_id)
  ),
  -- One user cannot react multiple times with the same reaction type on the same target
  CONSTRAINT reactions_user_target_type_unique
    UNIQUE (user_id, target_type, target_id, reaction_type)
);

CREATE INDEX reactions_target_type_idx ON reactions (target_type, target_id, reaction_type);
CREATE INDEX reactions_user_created_idx ON reactions (user_id, created_at DESC);
CREATE INDEX reactions_post_id_idx
  ON reactions (post_id)
  WHERE post_id IS NOT NULL;
CREATE INDEX reactions_comment_id_idx
  ON reactions (comment_id)
  WHERE comment_id IS NOT NULL;

-- Prevent reassigning a reaction to a different target (delete + insert instead)
CREATE OR REPLACE FUNCTION prevent_reaction_target_change()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.target_type <> OLD.target_type
     OR NEW.target_id <> OLD.target_id
     OR NEW.post_id IS DISTINCT FROM OLD.post_id
     OR NEW.comment_id IS DISTINCT FROM OLD.comment_id THEN
    RAISE EXCEPTION 'Cannot change target of reaction %', OLD.id;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER reactions_prevent_target_change
  BEFORE UPDATE ON reactions
  FOR EACH ROW
  EXECUTE FUNCTION prevent_reaction_target_change();

-- Maintain cached reaction_count on posts and comments automatically
CREATE OR REPLACE FUNCTION sync_target_reaction_count()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    IF NEW.target_type = 'post' THEN
      UPDATE posts
         SET reaction_count = reaction_count + 1
       WHERE id = NEW.post_id;
    ELSE
      UPDATE comments
         SET reaction_count = reaction_count + 1
       WHERE id = NEW.comment_id;
    END IF;
    RETURN NEW;
  ELSIF TG_OP = 'DELETE' THEN
    IF OLD.target_type = 'post' THEN
      UPDATE posts
         SET reaction_count = GREATEST(reaction_count - 1, 0)
       WHERE id = OLD.post_id;
    ELSE
      UPDATE comments
         SET reaction_count = GREATEST(reaction_count - 1, 0)
       WHERE id = OLD.comment_id;
    END IF;
    RETURN OLD;
  END IF;
  RETURN NULL;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER reactions_sync_target_count
  AFTER INSERT OR DELETE ON reactions
  FOR EACH ROW
  EXECUTE FUNCTION sync_target_reaction_count();

-- ============================================================================
-- 5. ROLES & PERMISSIONS (RBAC)
-- ============================================================================

CREATE TABLE roles (
  id          SERIAL PRIMARY KEY,
  name        VARCHAR(50) NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  CONSTRAINT roles_name_nonempty_check CHECK (btrim(name) <> '')
);

CREATE UNIQUE INDEX roles_name_lower_uidx ON roles (LOWER(name));

CREATE TRIGGER roles_set_updated_at
  BEFORE UPDATE ON roles
  FOR EACH ROW
  EXECUTE FUNCTION set_updated_at();

CREATE TABLE permissions (
  id          SERIAL PRIMARY KEY,
  name        VARCHAR(80) NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  CONSTRAINT permissions_name_nonempty_check CHECK (btrim(name) <> '')
);

CREATE UNIQUE INDEX permissions_name_lower_uidx ON permissions (LOWER(name));

CREATE TABLE role_permissions (
  role_id       INTEGER NOT NULL REFERENCES roles(id) ON DELETE CASCADE,
  permission_id INTEGER NOT NULL REFERENCES permissions(id) ON DELETE CASCADE,
  granted_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  PRIMARY KEY (role_id, permission_id)
);

CREATE INDEX role_permissions_permission_idx ON role_permissions (permission_id);

CREATE TABLE user_roles (
  user_id     UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  role_id     INTEGER NOT NULL REFERENCES roles(id) ON DELETE CASCADE,
  assigned_by UUID REFERENCES users(id) ON DELETE SET NULL,
  assigned_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  PRIMARY KEY (user_id, role_id)
);

CREATE INDEX user_roles_role_idx ON user_roles (role_id);
CREATE INDEX user_roles_assigned_by_idx
  ON user_roles (assigned_by)
  WHERE assigned_by IS NOT NULL;

-- ============================================================================
-- 6. NOTIFICATIONS
-- ============================================================================

CREATE TABLE notifications (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  recipient_user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  actor_user_id     UUID REFERENCES users(id) ON DELETE SET NULL,
  type              notification_type NOT NULL,
  post_id           UUID REFERENCES posts(id) ON DELETE CASCADE,
  comment_id        UUID REFERENCES comments(id) ON DELETE CASCADE,
  message           TEXT NOT NULL,
  is_read           BOOLEAN NOT NULL DEFAULT FALSE,
  read_at           TIMESTAMPTZ,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  CONSTRAINT notifications_message_nonempty_check CHECK (btrim(message) <> ''),
  CONSTRAINT notifications_read_state_check
    CHECK ((is_read = FALSE AND read_at IS NULL) OR is_read = TRUE),
  CONSTRAINT notifications_role_update_refs_check
    CHECK (type <> 'role_update' OR (post_id IS NULL AND comment_id IS NULL))
);

-- Partial index for ultra-fast unread badge counts & unread feed queries per user
CREATE INDEX notifications_recipient_unread_idx
  ON notifications (recipient_user_id, created_at DESC, id DESC)
  WHERE is_read = FALSE;

-- Full notification inbox pagination per user
CREATE INDEX notifications_recipient_created_idx
  ON notifications (recipient_user_id, created_at DESC, id DESC);

CREATE INDEX notifications_actor_idx
  ON notifications (actor_user_id)
  WHERE actor_user_id IS NOT NULL;
CREATE INDEX notifications_post_idx
  ON notifications (post_id)
  WHERE post_id IS NOT NULL;
CREATE INDEX notifications_comment_idx
  ON notifications (comment_id)
  WHERE comment_id IS NOT NULL;

-- Keep read_at automatically aligned when is_read changes
CREATE OR REPLACE FUNCTION sync_notification_read_at()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.is_read = TRUE AND NEW.read_at IS NULL THEN
    NEW.read_at = NOW();
  ELSIF NEW.is_read = FALSE THEN
    NEW.read_at = NULL;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER notifications_sync_read_at
  BEFORE INSERT OR UPDATE OF is_read ON notifications
  FOR EACH ROW
  EXECUTE FUNCTION sync_notification_read_at();

-- ============================================================================
-- 7. DEFAULT RBAC SEED DATA (IDEMPOTENT)
-- ============================================================================

INSERT INTO roles (name, description) VALUES
  ('admin',     'Full administrative control over PVSG Community, roles, and moderation.'),
  ('moderator', 'Moderates community posts, comments, and member conduct.'),
  ('vip',       'Recognized community member with standard member permissions.'),
  ('member',    'Standard registered member able to post, comment, and react.')
ON CONFLICT DO NOTHING;

INSERT INTO permissions (name, description) VALUES
  ('create_post',        'Publish new community posts.'),
  ('edit_own_post',      'Edit posts authored by the current user.'),
  ('delete_own_post',    'Delete posts authored by the current user.'),
  ('delete_any_post',    'Delete any user post for moderation.'),
  ('create_comment',     'Post comments and replies.'),
  ('delete_any_comment', 'Delete any comment or reply for moderation.'),
  ('ban_user',           'Suspend or ban users from participating.'),
  ('manage_roles',       'Assign, revoke, and modify roles and permissions.')
ON CONFLICT DO NOTHING;

-- Assign baseline permissions to each role
INSERT INTO role_permissions (role_id, permission_id)
SELECT r.id, p.id
FROM roles r
JOIN permissions p ON (
  (r.name = 'admin')
  OR (r.name = 'moderator' AND p.name IN (
        'create_post', 'edit_own_post', 'delete_own_post',
        'delete_any_post', 'create_comment', 'delete_any_comment', 'ban_user'
      ))
  OR (r.name IN ('member', 'vip') AND p.name IN (
        'create_post', 'edit_own_post', 'delete_own_post', 'create_comment'
      ))
)
ON CONFLICT DO NOTHING;
