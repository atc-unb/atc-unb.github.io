-- Avisos de erro nas questões ("Achei um erro"). Rode uma vez no SQL Editor do Supabase.
create table if not exists public.reportes (
  id bigint generated always as identity primary key,
  criado_em timestamptz not null default now(),
  user_id uuid default auth.uid() references auth.users(id) on delete set null,
  modulo smallint not null check (modulo between 1 and 4),
  item text not null check (length(item) <= 40),
  tipo text check (tipo in ('gabarito','confuso','digitacao','outro')),
  texto text check (length(texto) <= 1000),
  trecho text check (length(trecho) <= 500),
  resolvido boolean not null default false
);
create index if not exists reportes_modulo on public.reportes (modulo, resolvido, criado_em desc);
alter table public.reportes enable row level security;

drop policy if exists reportes_criar on public.reportes;
drop policy if exists reportes_ver on public.reportes;
drop policy if exists reportes_editar on public.reportes;
drop policy if exists reportes_apagar on public.reportes;
-- qualquer visitante pode avisar um erro; só o administrador lê, marca como resolvido ou apaga
create policy reportes_criar  on public.reportes for insert to anon, authenticated
  with check (resolvido = false and (user_id is null or user_id = auth.uid()));
create policy reportes_ver    on public.reportes for select to authenticated using (public.eh_admin());
create policy reportes_editar on public.reportes for update to authenticated using (public.eh_admin()) with check (public.eh_admin());
create policy reportes_apagar on public.reportes for delete to authenticated using (public.eh_admin());

grant usage on schema public to anon;
grant insert on public.reportes to anon;
grant select, insert, update, delete on public.reportes to authenticated;

-- No fim do semestre os avisos ficam (servem para corrigir o conteúdo), mas sem dizer quem mandou.
create or replace function public.limpar_semestre()
returns void
language plpgsql security definer
set search_path = public
as $$
begin
  if not public.eh_admin() then raise exception 'apenas o administrador'; end if;
  delete from public.respostas where true;
  delete from public.progresso where true;
  delete from public.perfis where true;
  update public.reportes set user_id = null where user_id is not null;
end;
$$;
revoke all on function public.limpar_semestre() from public;
grant execute on function public.limpar_semestre() to authenticated;
