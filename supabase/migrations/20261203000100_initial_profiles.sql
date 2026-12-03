-- Vista Livre: perfil mínimo associado ao Supabase Auth.
-- Aplicar apenas num projeto Supabase controlado pela equipa.
-- Nenhum papel administrativo é criado nesta fase.

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text,
  created_at timestamptz not null default pg_catalog.now(),
  updated_at timestamptz not null default pg_catalog.now(),
  constraint profiles_display_name_length
    check (
      display_name is null
      or (
        pg_catalog.char_length(display_name) <= 80
        and pg_catalog.length(pg_catalog.btrim(display_name)) > 0
      )
    )
);

comment on table public.profiles is
  'Perfil básico do utilizador autenticado no Vista Livre. Não contém papéis nem permissões administrativas.';
comment on column public.profiles.id is
  'Mesmo UUID de auth.users.id; a identidade é gerida exclusivamente pelo Supabase Auth.';

alter table public.profiles enable row level security;

revoke all on table public.profiles from anon;
revoke all on table public.profiles from authenticated;
grant select on table public.profiles to authenticated;
grant insert (id, display_name) on table public.profiles to authenticated;
grant update (display_name) on table public.profiles to authenticated;

drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own"
  on public.profiles
  for select
  to authenticated
  using ((select auth.uid()) = id);

drop policy if exists "profiles_insert_own" on public.profiles;
create policy "profiles_insert_own"
  on public.profiles
  for insert
  to authenticated
  with check ((select auth.uid()) = id);

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own"
  on public.profiles
  for update
  to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

create or replace function public.set_profile_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := pg_catalog.now();
  return new;
end;
$$;

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at
  before update on public.profiles
  for each row
  execute function public.set_profile_updated_at();

-- Cria automaticamente o perfil mínimo quando Supabase Auth cria uma identidade.
create or replace function public.handle_new_auth_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  requested_name text;
begin
  requested_name := nullif(
    pg_catalog.btrim(
      pg_catalog.left(
        coalesce(new.raw_user_meta_data ->> 'display_name', ''),
        80
      )
    ),
    ''
  );

  insert into public.profiles (id, display_name)
  values (new.id, requested_name)
  on conflict (id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row
  execute function public.handle_new_auth_user();
