# Passagem de projeto · Monitoria Do Átomo à Célula

Documento para retomar o trabalho numa conversa nova. Leia antes de mexer em qualquer arquivo. O README.md da raiz tem a estrutura de pastas e as regras para não quebrar o histórico de respostas.

## O que é

Site de estudo da monitoria de "Do Átomo à Célula" (UnB Ceilândia, prof. Luís Alexandre Muehlmann), semestre 2027.1.

- Endereço: https://atc-unb.github.io
- Repositório: github.com/atc-unb/atc-unb.github.io (GitHub Pages, ramo main)
- Monitor e único administrador: Gabriel
- Login com Google pelo Supabase (projeto lmnkducdizmefwgmkhyz). Tabelas: admins, perfis, progresso, respostas, reportes. As regras de acesso (RLS) estão em supabase/schema.sql e supabase/reportes.sql, já aplicadas.
- Chaves: o config.js só pode ter a chave publicável do Supabase. Nunca colocar chave secret, service_role ou o segredo do OAuth do Google em arquivo do site nem no chat. Quem digita senha e segredo é o Gabriel.

## Situação em 09/12/2026

| Módulo | Prova | Situação |
|---|---|---|
| 1 Química da vida | P1 | falta material |
| 2 Proteínas e enzimas | P2 | publicado; trilha 1 já no estilo didático novo, trilhas 2 a 11 no estilo antigo |
| 3 Carboidratos, lipídeos e membranas | P3 | falta material |
| 4 Ácidos nucleicos e célula | P4 | publicado; todas as trilhas no estilo antigo |

Pendências:

1. Reescrever as trilhas 2 a 11 do Módulo 2 no estilo didático novo (ver abaixo), uma por vez.
2. Depois, as trilhas do Módulo 4 e as explicações do tutor dos dois módulos.
3. Módulos 1 e 3 quando o Gabriel mandar provas antigas, slides e listas.
4. Preencher dataProva em cada modulo-N/modulo.js quando sair o cronograma de 2027.1.
5. Opcional: verificação da marca no Google (Branding) para trocar o endereço do Supabase pelo nome do site na tela de login. Hoje há um aviso explicando o endereço na janela "Antes de entrar" e na página de privacidade.
6. Antes de abrir para a turma: painel, "Apagar os dados do semestre".

## Estilo didático aprovado (trilha 1 do Módulo 2 é o modelo)

O público é quem nunca viu o assunto. O texto precisa ser entendido por um aluno de ensino fundamental, que depois consiga explicar para outro colega.

Em cada passo:

1. Começar pelo que o aluno conhece: uma situação do cotidiano, uma pergunta ou uma comparação (colar de contas, AMOR e ROMA, mão esquerda e mão direita).
2. Explicar a ideia com palavras simples, ainda sem o termo técnico.
3. Só então dar o nome técnico, ligado ao que já foi entendido. Termo novo ganha um passo "Palavra nova" com o significado, a origem da palavra e, se ajudar, como se fala.
4. Mostrar figura: do slide do professor quando existir, ou ilustração própria.
5. Fechar com uma pergunta fácil e, quando houver, como o professor cobra na prova.

Regras de texto:

- Uma ideia por passo. Passos curtos.
- Português sem cara de IA: sem travessões, sem "não é X, é Y", sem listas automáticas de três, sem palavras infladas (crucial, fundamental, vale ressaltar, além disso), sem frases de abertura ou fechamento de chatbot.
- Simplificar sem errar a bioquímica. Toda analogia precisa ser verdadeira no ponto em que é usada. Conferir nomenclatura (α-amino, α-carboxil, KM, Vmax etc.) antes de entregar.
- Gabaritos das provas antigas de P2 foram resolvidos pela monitoria (as provas vieram sem gabarito). Itens discutíveis estão listados no fim deste documento.

Figuras:

- O professor autorizou usar as figuras dos slides dele. Usar só as que ele mesmo fez. Figuras com cara de livro ou de editora (Lehninger etc.) e cliparts não entram; no lugar, fazer ilustração própria.
- Recortar a figura do slide, salvar em WebP leve (largura até 1000 px) em modulo-N/img/ e pôr o crédito "Slide do prof. Luís Alexandre Muehlmann".
- Fotos da internet só de licença aberta (Wikimedia Commons, Servier Medical Art), com crédito.
- Ilustrações próprias em SVG no figuras.js, com volume, brilho e sombra, legíveis no celular (texto com classe sm ou h, evitar xs) e funcionando no tema claro e no escuro.
- Cores das famílias de aminoácidos (usar sempre as mesmas): apolar laranja, aromático roxo, polar verde, positivo azul, negativo vermelho. Ficam na constante FAM do modulo-2/figuras.js.

Tipos de passo nas trilhas (licoes.js):

| k | Para que serve | Campos |
|---|---|---|
| t | texto com título | h, b |
| novo | palavra nova | w (a palavra), b |
| fig | figura desenhada em figuras.js | f, cap |
| img | figura de slide ou foto | src, alt, cap, cred |
| tab | tabela curta | h, c (colunas), r (linhas) |
| dia | no dia a dia | b |
| pega | pegadinha do professor | b |
| prof | como caiu na prova | b |
| q | pergunta de checagem | q: {tipo:"vf", s, a, e, src} ou {tipo:"mc", q, o, a, e} |

Ao mudar títulos de passos, conferir o tutor.js: a função P(trilha, texto) acha o passo pelo título ou pelo texto, e o tutor aponta para ele.

## Como publicar

A sessão não tem acesso de escrita ao GitHub pelo terminal. Até hoje a publicação foi feita de dois jeitos:

1. Pelo navegador embutido do app do Claude, na página de upload do GitHub, uma pasta por vez: https://github.com/atc-unb/atc-unb.github.io/upload/main/PASTA. Arquivos de texto pequenos podem ser montados dentro da própria página (aplicando trocas no arquivo atual baixado pela API do GitHub) e conferidos por SHA-256 antes do commit. Imagens e arquivos grandes gastam muito do limite por esse caminho.
2. Mais barato: o Claude gera um zip com as pastas já na estrutura do site, o Gabriel extrai e arrasta as pastas para https://github.com/atc-unb/atc-unb.github.io/upload/main e clica em "Commit changes". Depois o Claude confere os arquivos pela API do GitHub.

Depois de publicar, o GitHub Pages leva de 1 a 6 minutos para atualizar. Para conferir o que está no repositório na hora, usar a API (api.github.com/repos/atc-unb/atc-unb.github.io/contents/ARQUIVO?ref=main); o raw.githubusercontent.com demora a atualizar.

Se mudar a lista de arquivos de um módulo, atualizar a lista BASE e a VERSAO do sw.js (modo offline).

## Como testar

Os testes estão em dev/testes/. Eles usam Playwright com o Chrome e um servidor local na raiz do site (python3 -m http.server 8765). O mock-supabase.js imita o banco para testar login, painel e avisos de erro sem tocar no Supabase de verdade. O m2.js percorre todas as trilhas, abas, treino e simulado do Módulo 2. Os caminhos do Playwright e do Chrome no começo dos arquivos são os do ambiente do Claude; ajustar se mudar.

## Material de origem do Módulo 2

Provas P2 2022.1, 2022.2, 2023.1, 2023.2 e 2024.1; slides S01 a S06 (aminoácidos, estrutura de proteínas, hemoglobina, enzimas, parâmetros, inibidores, controle); ED02 e ED03; listas de proteínas e de enzimologia. Esses PDFs ficam com o Gabriel e precisam ser enviados de novo numa conversa nova se for preciso recortar figuras.

## Gabaritos que podem gerar discussão (Módulo 2)

- 2023.2: "A MAO catalisa apenas a reação direta... incapaz de catalisar a inversa" marcado F (regra do professor: a enzima acelera os dois sentidos).
- 2024.1: "Em altas concentrações de glicose, a hexocinase I, mas não a IV, será inibida alostericamente" marcado V (mais glicose gera mais glicose-6-fosfato, que só inibe a I).
- Lista de proteínas, Thermus thermophilus a 95 °C: resposta ponte dissulfeto.
- Itens das provas que dependiam de figura (insulina, MT1, α-sinucleína) foram reescritos com a informação no texto.
