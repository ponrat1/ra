import { query } from './db.js'

const DDL = `
CREATE TABLE IF NOT EXISTS accounts (
  id            SERIAL PRIMARY KEY,
  username      TEXT NOT NULL UNIQUE,
  email         TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS characters (
  id          SERIAL PRIMARY KEY,
  account_id  INTEGER REFERENCES accounts(id) ON DELETE CASCADE,
  name        TEXT NOT NULL UNIQUE,
  job_class   TEXT NOT NULL,
  base_level  INTEGER NOT NULL DEFAULT 1,
  job_level   INTEGER NOT NULL DEFAULT 1,
  guild       TEXT,
  zeny        BIGINT NOT NULL DEFAULT 0,
  last_online TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS news (
  id           SERIAL PRIMARY KEY,
  title        TEXT NOT NULL,
  category     TEXT NOT NULL,
  excerpt      TEXT NOT NULL,
  body         TEXT NOT NULL,
  published_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS items (
  id          SERIAL PRIMARY KEY,
  item_id     INTEGER NOT NULL UNIQUE,
  name        TEXT NOT NULL,
  type        TEXT NOT NULL,
  subtype     TEXT,
  description TEXT NOT NULL,
  price       INTEGER NOT NULL DEFAULT 0,
  weight      INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS monsters (
  id         SERIAL PRIMARY KEY,
  monster_id INTEGER NOT NULL UNIQUE,
  name       TEXT NOT NULL,
  level      INTEGER NOT NULL,
  hp         INTEGER NOT NULL,
  race       TEXT NOT NULL,
  element    TEXT NOT NULL,
  exp        INTEGER NOT NULL,
  job_exp    INTEGER NOT NULL,
  is_boss    BOOLEAN NOT NULL DEFAULT false
);

CREATE TABLE IF NOT EXISTS server_status (
  id             INTEGER PRIMARY KEY DEFAULT 1,
  online_players INTEGER NOT NULL DEFAULT 0,
  channels       INTEGER NOT NULL DEFAULT 1,
  uptime_since   TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT server_status_single_row CHECK (id = 1)
);

CREATE INDEX IF NOT EXISTS characters_level_idx ON characters (base_level DESC);
CREATE INDEX IF NOT EXISTS items_name_idx ON items (lower(name));
CREATE INDEX IF NOT EXISTS monsters_name_idx ON monsters (lower(name));
`

export async function ensureSchema() {
  await query(DDL)
}
