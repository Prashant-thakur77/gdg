-- ============================================================
-- GDG NIT Hamirpur — Supabase Schema
-- Table 1: members (community membership)
-- Table 2: sophomore_interviews (interview form submissions)
-- ============================================================

-- ─────────────────────────────────────────────
-- TABLE 1: members
-- ─────────────────────────────────────────────
CREATE TABLE if not exist members (
  id            UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id       UUID REFERENCES auth.users(id) NOT NULL UNIQUE,
  name          TEXT NOT NULL,
  linkedin      TEXT,
  github        TEXT,
  rollno        TEXT,
  branch        TEXT,
  year          TEXT,
  contact_no    TEXT,
  created_at    TIMESTAMPTZ DEFAULT now() NOT NULL
);

-- Enable RLS
ALTER TABLE members ENABLE ROW LEVEL SECURITY;

-- NOTE (2026-07-30): the insert/update policies that used to be here were
-- dropped (see MIGRATION 3). With Google sign-in live, they would have let
-- any signed-in applicant write to this table. The table is read-only from
-- the client; membership will be rebuilt from auth.users if needed later.

-- Allow public read on members
CREATE POLICY "Allow public read on members"
  ON members FOR SELECT
  TO public
  USING (true);


-- ─────────────────────────────────────────────
-- TABLE 2: sophomore_interviews
-- ─────────────────────────────────────────────
CREATE TABLE if not exist sophomore_interviews (
  id                      UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  submitted_at            TIMESTAMPTZ DEFAULT now() NOT NULL,
  user_id                 UUID REFERENCES auth.users(id) UNIQUE,  -- one application per Google account

  -- Personal Info
  email                   TEXT NOT NULL,
  name                    TEXT NOT NULL,
  roll_no                 TEXT NOT NULL,
  contact_no              TEXT NOT NULL,
  github_url              TEXT,                      -- optional profile link
  linkedin_url            TEXT,                      -- optional profile link

  -- Domain Preferences
  technical_domains       TEXT[] NOT NULL,          -- multi-select → array
  non_technical_domain    TEXT NOT NULL,             -- single select

  -- Skills & Experience
  skills                  TEXT,                      -- free-text list of skills/tools
  technical_proficiency   INTEGER CHECK (technical_proficiency BETWEEN 1 AND 10),
  prior_experience        TEXT,                      -- projects / experience description
  achievements            TEXT,                      -- hackathon wins, OSS, competitions
  hackathon_participation BOOLEAN DEFAULT false,
  hackathon_details       TEXT,                      -- event names & role/achievement

  -- Motivation
  why_join_gdg            TEXT NOT NULL,
  why_take_you            TEXT,                      -- required in the form, nullable for legacy rows
  additional_info         TEXT,                      -- optional "anything else that boosts your chances"
  -- DEPRECATED (2026-07-30): replaced by additional_info, retained for old rows
  expectations            TEXT,

  -- Availability & History
  available_year_round    BOOLEAN DEFAULT true,
  -- DEPRECATED: no longer collected by the form, retained for existing submissions
  attended_gdg_events     BOOLEAN DEFAULT false,
  attended_events_list    TEXT,                      -- which events attended
  part_of_other_clubs     BOOLEAN DEFAULT false,
  other_clubs_details     TEXT,                      -- club names & responsibilities

  -- Resume
  resume_url              TEXT,                      -- URL to uploaded resume file

  -- Confirmation
  confirmed_accurate      BOOLEAN DEFAULT false NOT NULL,

  created_at              TIMESTAMPTZ DEFAULT now() NOT NULL
);

-- Enable RLS
ALTER TABLE sophomore_interviews ENABLE ROW LEVEL SECURITY;

-- Applicants must be signed in with a college Google account,
-- may only insert a row for themselves, and only with their verified email
CREATE POLICY "Allow own insert on sophomore_interviews"
  ON sophomore_interviews FOR INSERT
  TO authenticated
  WITH CHECK (
    auth.uid() = user_id
    AND lower(email) = lower(auth.jwt() ->> 'email')
    AND lower(auth.jwt() ->> 'email') LIKE '%@nith.ac.in'
  );

-- Applicants can only read their own application (used for the
-- "already applied" check). Admin review happens via the Supabase
-- dashboard, which uses the service role and bypasses RLS.
CREATE POLICY "Allow own read on sophomore_interviews"
  ON sophomore_interviews FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- ─────────────────────────────────────────────
-- MIGRATION: run this on an existing project
-- (2026-07-30 — GitHub/LinkedIn, achievements, why_take_you)
-- Safe to re-run; existing rows get NULL for the new columns.
-- ─────────────────────────────────────────────
ALTER TABLE sophomore_interviews
  ADD COLUMN IF NOT EXISTS github_url   TEXT,
  ADD COLUMN IF NOT EXISTS linkedin_url TEXT,
  ADD COLUMN IF NOT EXISTS achievements TEXT,
  ADD COLUMN IF NOT EXISTS why_take_you TEXT;

-- ─────────────────────────────────────────────
-- MIGRATION 2: Google sign-in
-- (2026-07-30 — user_id, one-application-per-account, tightened RLS)
-- Run in the SQL Editor BEFORE deploying the Google sign-in build.
-- ─────────────────────────────────────────────
ALTER TABLE sophomore_interviews
  ADD COLUMN IF NOT EXISTS user_id UUID REFERENCES auth.users(id);

-- One application per Google account (existing rows have NULL user_id,
-- which the unique index ignores)
CREATE UNIQUE INDEX IF NOT EXISTS sophomore_interviews_user_id_key
  ON sophomore_interviews (user_id);

-- Replace the open policies with per-user ones
DROP POLICY IF EXISTS "Allow public insert on sophomore_interviews" ON sophomore_interviews;
DROP POLICY IF EXISTS "Allow authenticated read on sophomore_interviews" ON sophomore_interviews;

CREATE POLICY "Allow own insert on sophomore_interviews"
  ON sophomore_interviews FOR INSERT
  TO authenticated
  WITH CHECK (
    auth.uid() = user_id
    AND lower(email) = lower(auth.jwt() ->> 'email')
    AND lower(auth.jwt() ->> 'email') LIKE '%@nith.ac.in'
  );

CREATE POLICY "Allow own read on sophomore_interviews"
  ON sophomore_interviews FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- ─────────────────────────────────────────────
-- MIGRATION 3: lock down members table
-- (2026-07-30 — Google sign-in made these policies reachable by any
-- signed-in applicant; the site has no membership feature, so client
-- writes are removed entirely. Public read stays for a future count.)
-- ─────────────────────────────────────────────
DROP POLICY IF EXISTS "Allow authenticated insert on members" ON members;
DROP POLICY IF EXISTS "Allow authenticated update on members" ON members;

-- ─────────────────────────────────────────────
-- MIGRATION 4: step-3 rework
-- (2026-07-30 — prior_experience / achievements / expectations replaced
-- by a single optional additional_info question; old columns retained)
-- ─────────────────────────────────────────────
ALTER TABLE sophomore_interviews
  ADD COLUMN IF NOT EXISTS additional_info TEXT;
