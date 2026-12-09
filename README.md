# Do Átomo à Célula · Monitoria

Plataforma de estudo da disciplina Do Átomo à Célula (UnB Ceilândia), organizada pelos 4 módulos da disciplina. Cada módulo fecha com uma prova.

## Estrutura

```
index.html          página inicial (escolha do módulo)
core/               motor comum a todos os módulos
  app.js            trilhas, treino, simulado, tutor, revisão espaçada
  nuvem.js          login com Google e salvamento no Supabase
  config.js         dados do Supabase, semestre e lista de módulos
  style.css         visual
modulo-N/           conteúdo de cada prova
  modulo.js         configuração do módulo (nome, provas antigas, recursos, resumo)
  licoes.js         trilhas passo a passo
  questoes.js       V ou F, caça ao erro, múltipla escolha, dissertativas, flashcards, lacunas
  figuras.js        desenhos e moléculas
  tutor.js          explicações do tutor
painel/             painel do monitor (só abre para e-mails da tabela admins)
supabase/schema.sql tabelas e regras de segurança do banco
```

## Regras para não quebrar o histórico

As respostas ficam salvas pelo código da questão (v0, v1, m3…), que vem da posição dela no arquivo. Para manter o painel correto:

- questão nova entra **no fim** da lista;
- questão com erro é corrigida **no lugar**, sem mudar de posição;
- nunca apagar uma questão do meio; se precisar tirar, troque o texto e marque como revisada.

## Privacidade

O login é opcional. Quem entra aceita o aviso: guardamos nome, e-mail, respostas e trilhas feitas, só o monitor vê, e tudo é apagado no fim do semestre pelo botão do painel.

Para retomar o trabalho numa conversa nova com o Claude, leia primeiro o arquivo docs/PROJETO.md.
