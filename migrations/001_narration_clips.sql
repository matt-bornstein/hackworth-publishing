-- One immutable recording per exact passage, timing layout and production voice.
-- Never store the submitted text, credentials or the reader's identity.
create table narration_clips (
  fingerprint text primary key check (length(fingerprint) = 64),
  mp3 bytea not null check (octet_length(mp3) between 1 and 4200000),
  starts double precision[] not null check (cardinality(starts) between 1 and 48 and starts[1] = 0),
  created_at timestamptz not null default now()
);
