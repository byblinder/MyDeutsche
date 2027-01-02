-- In-app feedback: bug reports, ideas and opinions from signed-in users.
create table if not exists feedback (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  kind text not null check (kind in ('bug', 'idea', 'opinion')),
  message text not null check (char_length(message) between 3 and 2000),
  locale text check (char_length(locale) <= 10),
  user_agent text check (char_length(user_agent) <= 400),
  created_at timestamptz not null default now()
);

alter table feedback enable row level security;

-- Users can send feedback but not read it back; it is read from the dashboard.
drop policy if exists "feedback: insert own" on feedback;
create policy "feedback: insert own" on feedback
  for insert to authenticated with check ((select auth.uid()) = user_id);

create index if not exists idx_feedback_created on feedback (created_at desc);
