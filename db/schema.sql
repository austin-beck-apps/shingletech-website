-- ShingleTech booking system schema. Idempotent: safe to re-run via `npm run db:migrate`.

CREATE TABLE IF NOT EXISTS admin_users (
  id               SERIAL PRIMARY KEY,
  email            TEXT NOT NULL UNIQUE,
  name             TEXT NOT NULL,
  password_hash    TEXT NOT NULL,
  role             TEXT NOT NULL DEFAULT 'staff' CHECK (role IN ('owner', 'staff')),
  -- Bumped on password change / removal so existing session cookies stop working.
  session_version  INTEGER NOT NULL DEFAULT 1,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS availability_blocks (
  id            SERIAL PRIMARY KEY,
  starts_at     TIMESTAMPTZ NOT NULL,
  ends_at       TIMESTAMPTZ NOT NULL,
  slot_minutes  INTEGER NOT NULL DEFAULT 60 CHECK (slot_minutes BETWEEN 15 AND 480),
  note          TEXT,
  created_by    INTEGER REFERENCES admin_users(id) ON DELETE SET NULL,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  CHECK (ends_at > starts_at)
);

CREATE INDEX IF NOT EXISTS availability_blocks_range_idx
  ON availability_blocks (starts_at, ends_at);

CREATE TABLE IF NOT EXISTS appointments (
  id          SERIAL PRIMARY KEY,
  starts_at   TIMESTAMPTZ NOT NULL,
  ends_at     TIMESTAMPTZ NOT NULL,
  name        TEXT NOT NULL,
  phone       TEXT NOT NULL,
  email       TEXT NOT NULL,
  address     TEXT NOT NULL,
  service     TEXT NOT NULL,
  notes       TEXT,
  source      TEXT NOT NULL DEFAULT 'website',
  status      TEXT NOT NULL DEFAULT 'scheduled'
              CHECK (status IN ('scheduled', 'completed', 'no_show', 'cancelled')),
  staff_notes TEXT,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  CHECK (ends_at > starts_at)
);

-- Last line of defense against double-booking a time slot.
CREATE UNIQUE INDEX IF NOT EXISTS appointments_active_start_uniq
  ON appointments (starts_at) WHERE status <> 'cancelled';

CREATE INDEX IF NOT EXISTS appointments_starts_at_idx ON appointments (starts_at);

-- Blog: weekly drafts are written by Claude (app/lib/blog-generator.ts) and
-- stay unpublished until someone approves them in the admin panel.
CREATE TABLE IF NOT EXISTS blog_posts (
  id           SERIAL PRIMARY KEY,
  slug         TEXT NOT NULL UNIQUE,
  title        TEXT NOT NULL,
  description  TEXT NOT NULL,
  body_md      TEXT NOT NULL,
  topic        TEXT,
  status       TEXT NOT NULL DEFAULT 'draft'
               CHECK (status IN ('draft', 'published')),
  generated    BOOLEAN NOT NULL DEFAULT false,
  published_at TIMESTAMPTZ,
  published_by INTEGER REFERENCES admin_users(id) ON DELETE SET NULL,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS blog_posts_published_idx
  ON blog_posts (status, published_at DESC);
