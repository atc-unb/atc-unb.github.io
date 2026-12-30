-- Reforço de segurança do banco da plataforma "Do Átomo à Célula".
-- Como usar: Supabase > SQL Editor > New query > colar tudo > Run.
-- Pode rodar de novo sem estragar nada. Não apaga nenhum dado.
-- Ou entra tudo, ou não entra nada: se der erro, o banco fica como estava.
-- Se um dia rodar de novo o schema.sql ou o reportes.sql, rode este arquivo depois deles.

begin;

-- 1) Fim do semestre: além das respostas, do progresso e dos cadastros,
--    apaga também a conta de login de cada aluno (nome e e-mail).
--    As contas dos administradores continuam.
create or replace function public.limpar_semestre()
returns void
language plpgsql security definer
set search_path = ''
as $$
begin
  if not public.eh_admin() then raise exception 'apenas o administrador'; end if;
  delete from public.respostas where true;
  delete from public.progresso where true;
  delete from public.perfis where true;
  update public.reportes set user_id = null where user_id is not null;
  delete from auth.users u
   where not exists (select 1 from public.admins a where lower(a.email) = lower(u.email));
end;
$$;
revoke all on function public.limpar_semestre() from public, anon;
grant execute on function public.limpar_semestre() to authenticated;

-- 2) O aluno só preenche os campos que o site usa. Data, autor e "resolvido"
--    ficam por conta do banco, então não dá para falsificar.
revoke insert, update on public.reportes from anon, authenticated;
grant insert (modulo, item, tipo, texto, trecho) on public.reportes to anon, authenticated;
grant update (resolvido) on public.reportes to authenticated;
revoke insert, update on public.respostas from authenticated;
grant insert (user_id, modulo, item, trilha, ok, como) on public.respostas to authenticated;

-- 3) "Achei um erro": no máximo 30 avisos por dia para quem está logado,
--    60 por hora somando todos os visitantes sem login e 5000 guardados no total.
create or replace function public.limite_reportes()
returns trigger
language plpgsql security definer
set search_path = ''
as $$
begin
  perform pg_advisory_xact_lock(727101);
  if (select count(*) from public.reportes) >= 5000 then
    raise exception 'limite de avisos atingido';
  end if;
  if new.user_id is null then
    if (select count(*) from public.reportes
         where user_id is null and criado_em > now() - interval '1 hour') >= 60 then
      raise exception 'muitos avisos em pouco tempo';
    end if;
  elsif (select count(*) from public.reportes
          where user_id = new.user_id and criado_em > now() - interval '1 day') >= 30 then
    raise exception 'muitos avisos em pouco tempo';
  end if;
  return new;
end;
$$;
revoke all on function public.limite_reportes() from public, anon, authenticated;
drop trigger if exists limite_reportes on public.reportes;
create trigger limite_reportes before insert on public.reportes
  for each row execute function public.limite_reportes();

-- 4) Respostas: no máximo 5000 por dia e 50000 no total por aluno
--    (a conta do semestre é de umas 2000 por aluno).
create or replace function public.limite_respostas()
returns trigger
language plpgsql security definer
set search_path = ''
as $$
declare quem uuid;
begin
  for quem in select distinct user_id from novas loop
    perform pg_advisory_xact_lock(727102, hashtext(quem::text));
    if (select count(*) from public.respostas
         where user_id = quem and criado_em > now() - interval '1 day') > 5000
       or (select count(*) from public.respostas where user_id = quem) > 50000 then
      raise exception 'limite de respostas atingido';
    end if;
  end loop;
  return null;
end;
$$;
revoke all on function public.limite_respostas() from public, anon, authenticated;
drop trigger if exists limite_respostas on public.respostas;
create trigger limite_respostas after insert on public.respostas
  referencing new table as novas
  for each statement execute function public.limite_respostas();

-- 5) Tamanho máximo do que cada aluno guarda. O progresso de um módulo inteiro
--    ocupa uns 32 KB; o limite é 300 KB. "not valid" = vale daqui para a frente.
alter table public.progresso drop constraint if exists progresso_tamanho;
alter table public.progresso add constraint progresso_tamanho
  check (octet_length(estado::text) <= 300000) not valid;
alter table public.perfis drop constraint if exists perfis_tamanho;
alter table public.perfis add constraint perfis_tamanho
  check (length(email) <= 320 and coalesce(length(nome), 0) <= 200 and coalesce(length(semestre), 0) <= 20) not valid;

-- 6) Confere se a limpeza vai conseguir apagar as contas. Se não, para aqui.
do $$
begin
  if not has_table_privilege(current_user, 'auth.users', 'DELETE') then
    raise exception 'Sem permissão para apagar contas em auth.users. Nada foi alterado: mande esta mensagem para o Claude.';
  end if;
end;
$$;

commit;

select 'Tudo certo: reforço de segurança aplicado.' as resultado;
