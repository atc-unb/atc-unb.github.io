-- Banco de dados da plataforma "Do Átomo à Célula".
-- Rodar uma vez no Supabase: SQL Editor > New query > colar tudo > Run.
-- Pode rodar de novo sem estragar nada.

-- 1) Quem é administrador (só o monitor responsável)
create table if not exists public.admins (
  email text primary key
);

-- 2) Alunos que entraram com o Google
create table if not exists public.perfis (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  nome text,
  semestre text,
  consentiu_em timestamptz,
  criado_em timestamptz not null default now(),
  ultimo_acesso timestamptz not null default now()
);

-- 3) Progresso de cada aluno em cada módulo (o mesmo que fica salvo no navegador)
create table if not exists public.progresso (
  user_id uuid not null references auth.users(id) on delete cascade,
  modulo smallint not null check (modulo between 1 and 4),
  estado jsonb not null,
  atualizado_em timestamptz not null default now(),
  primary key (user_id, modulo)
);

-- 4) Cada resposta dada (base do painel: adesão, acertos, questões mais erradas)
create table if not exists public.respostas (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  modulo smallint not null check (modulo between 1 and 4),
  item text not null check (length(item) <= 40),
  trilha text check (length(trilha) <= 20),
  ok boolean not null,
  como text check (como in ('chute','parcial')),
  criado_em timestamptz not null default now()
);
create index if not exists respostas_modulo_item on public.respostas (modulo, item);
create index if not exists respostas_user on public.respostas (user_id, criado_em);

-- Função que diz se quem está logado é administrador
create or replace function public.eh_admin()
returns boolean
language sql stable security definer
set search_path = public
as $$
  select exists (select 1 from public.admins a where lower(a.email) = lower(auth.jwt() ->> 'email'));
$$;
revoke all on function public.eh_admin() from public;
grant execute on function public.eh_admin() to authenticated;

-- Regras de segurança: cada aluno só vê e grava o que é dele; o admin vê tudo.
alter table public.admins    enable row level security;
alter table public.perfis    enable row level security;
alter table public.progresso enable row level security;
alter table public.respostas enable row level security;

drop policy if exists admins_ver on public.admins;
create policy admins_ver on public.admins for select to authenticated using (public.eh_admin());

drop policy if exists perfis_ver on public.perfis;
drop policy if exists perfis_criar on public.perfis;
drop policy if exists perfis_editar on public.perfis;
drop policy if exists perfis_apagar on public.perfis;
create policy perfis_ver    on public.perfis for select to authenticated using (id = auth.uid() or public.eh_admin());
create policy perfis_criar  on public.perfis for insert to authenticated with check (id = auth.uid());
create policy perfis_editar on public.perfis for update to authenticated using (id = auth.uid()) with check (id = auth.uid());
create policy perfis_apagar on public.perfis for delete to authenticated using (id = auth.uid() or public.eh_admin());

drop policy if exists progresso_ver on public.progresso;
drop policy if exists progresso_criar on public.progresso;
drop policy if exists progresso_editar on public.progresso;
drop policy if exists progresso_apagar on public.progresso;
create policy progresso_ver    on public.progresso for select to authenticated using (user_id = auth.uid() or public.eh_admin());
create policy progresso_criar  on public.progresso for insert to authenticated with check (user_id = auth.uid());
create policy progresso_editar on public.progresso for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy progresso_apagar on public.progresso for delete to authenticated using (user_id = auth.uid() or public.eh_admin());

drop policy if exists respostas_ver on public.respostas;
drop policy if exists respostas_criar on public.respostas;
drop policy if exists respostas_apagar on public.respostas;
create policy respostas_ver    on public.respostas for select to authenticated using (user_id = auth.uid() or public.eh_admin());
create policy respostas_criar  on public.respostas for insert to authenticated with check (user_id = auth.uid());
create policy respostas_apagar on public.respostas for delete to authenticated using (user_id = auth.uid() or public.eh_admin());

-- Permissões de uso pela API (as regras acima decidem QUAIS linhas cada um vê)
grant usage on schema public to authenticated;
grant select on public.admins to authenticated;
grant select, insert, update, delete on public.perfis    to authenticated;
grant select, insert, update, delete on public.progresso to authenticated;
grant select, insert, delete         on public.respostas to authenticated;

-- Visitantes sem login não acessam nenhuma tabela
revoke all on public.admins, public.perfis, public.progresso, public.respostas from anon;

-- Fim de semestre: apaga as respostas, o progresso e os perfis (só o admin consegue rodar).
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
end;
$$;
revoke all on function public.limpar_semestre() from public;
grant execute on function public.limpar_semestre() to authenticated;

-- 5) Administrador: o e-mail do monitor responsável
-- (Gabriel, monitor responsável)
insert into public.admins (email) values ('gabrielgoulart12238@gmail.com') on conflict do nothing;
