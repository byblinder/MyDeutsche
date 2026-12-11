-- Personal phrase library for the pronunciation section.
create table if not exists pronunciation_phrases (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  text text not null,
  translation text,
  source text not null default 'custom',
  created_at timestamptz not null default now(),
  unique (user_id, text)
);

alter table pronunciation_phrases enable row level security;

drop policy if exists "pronunciation_phrases: owner all" on pronunciation_phrases;
create policy "pronunciation_phrases: owner all" on pronunciation_phrases
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create index if not exists idx_pronunciation_phrases_user
  on pronunciation_phrases (user_id, created_at desc);
