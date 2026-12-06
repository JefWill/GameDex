create table public.games (
  id text primary key,
  title text not null,
  release_year integer not null,
  summary text not null,
  image_path text
);

create table public.backlog_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  game_id text not null references public.games (id) on delete restrict,
  status text not null default 'want_to_play',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint backlog_entries_user_game_key unique (user_id, game_id),
  constraint backlog_entries_status_check check (status in ('want_to_play', 'playing', 'completed'))
);

create index backlog_entries_game_id_idx on public.backlog_entries (game_id);

create function public.set_backlog_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

revoke execute on function public.set_backlog_updated_at() from public, anon, authenticated;

create trigger backlog_entries_set_updated_at
before update on public.backlog_entries
for each row execute function public.set_backlog_updated_at();

alter table public.games enable row level security;
alter table public.backlog_entries enable row level security;

revoke all on table public.games, public.backlog_entries from public, anon, authenticated;
grant select on table public.games to anon, authenticated;
grant select, insert, update, delete on table public.backlog_entries to authenticated;

create policy games_public_read on public.games
for select to anon, authenticated using (true);

create policy backlog_owner_select on public.backlog_entries
for select to authenticated using ((select auth.uid()) = user_id);

create policy backlog_owner_insert on public.backlog_entries
for insert to authenticated with check ((select auth.uid()) = user_id);

create policy backlog_owner_update on public.backlog_entries
for update to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

create policy backlog_owner_delete on public.backlog_entries
for delete to authenticated using ((select auth.uid()) = user_id);
