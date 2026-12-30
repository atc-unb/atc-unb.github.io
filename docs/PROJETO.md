# Passagem de projeto · Monitoria Do Átomo à Célula

Documento para retomar o trabalho numa conversa nova. Leia antes de mexer em qualquer arquivo. O README.md da raiz tem a estrutura de pastas e as regras para não quebrar o histórico de respostas.

## Regra de trabalho: simulação antes de toda mudança visível (Gabriel, 14/12/2026)

Toda mudança que o aluno vê passa antes por uma simulação com 5 alunos diferentes (por exemplo: calouro na primeira semana, quem tem prova amanhã, repetente, quem usa só o celular com pressa, aluno de outro curso) e com o professor da disciplina olhando a plataforma. O consenso entre eles define a versão final. Na resposta ao Gabriel, mandar um resumo curto do que cada um achou, o consenso e as telas que mudaram.

## O que é

Site de estudo da monitoria de "Do Átomo à Célula" (UnB Ceilândia, prof. Luís Alexandre Muehlmann), semestre 2027.1.

- Endereço: https://atc-unb.github.io
- Repositório: github.com/atc-unb/atc-unb.github.io (GitHub Pages, ramo main)
- Nome da plataforma: fica como está (decisão do Gabriel, 28/12/2026)
- Monitor e único administrador: Gabriel
- Login com Google pelo Supabase (projeto lmnkducdizmefwgmkhyz). Tabelas: admins, perfis, progresso, respostas, reportes. As regras de acesso (RLS) estão em supabase/schema.sql e supabase/reportes.sql, e os limites em supabase/seguranca.sql, todos já aplicados (rodar o seguranca.sql de novo se um dia rodar os outros dois). No login do Supabase só o Google fica ligado.
- Chaves: o config.js só pode ter a chave publicável do Supabase. Nunca colocar chave secret, service_role ou o segredo do OAuth do Google em arquivo do site nem no chat. Quem digita senha e segredo é o Gabriel.

## Situação em 28/12/2026

| Módulo | Prova | Situação |
|---|---|---|
| 1 Química da vida | P1 | publicado em 09/12/2026: 11 trilhas, 132 V/F das provas 2022.1 a 2025.1 e da atividade de treino, tutor, véspera, 21 figuras dos slides 01 a 04 e laboratório (modulo-1/lab.js) |
| 2 Proteínas e enzimas | P2 | publicado; trilhas 1 e 2 no ar no estilo novo; trilhas 1 a 11 no estilo novo, publicadas em 09/12/2026 |
| 3 Carboidratos, lipídeos e membranas | P3 | publicado em 14/12/2026: 12 trilhas no estilo novo (carboidratos t1 a t5, lipídeos t6 a t9, membranas e transporte t10 a t12), 180 V/F das provas 2022.1, 2022.2, 2023.2, 2024.1 e 2025.2 e dos slides, 20 de completar, 27 de múltipla escolha, 17 abertas, 36 cartões, tutor, véspera, 14 figuras dos slides do professor e 40 ilustrações próprias (20 em modulo-3/figuras.js e 20 em modulo-3/figuras2.js, acrescentadas a pedido do Gabriel para que toda trilha tenha desenho próprio). Aprovado pelo Gabriel em 28/12/2026 |
| 4 Ácidos nucleicos e célula | P4 | publicado; as 12 trilhas no estilo novo, publicadas em 09/12/2026; 12 figuras do slide de ácidos nucleicos. As figuras do Alberts ficaram fora do site público (direitos da editora). No lugar delas entraram 11 ilustrações próprias em modulo-4/figuras2.js (célula com organelas numeradas, RE rugoso e liso, proteassomo, vesícula, exocitose e endocitose, lisossomo, cadeia transportadora, microtúbulo e motores, actina T e D, filamento intermediário, desmossomo) |

Pendências:

1. (Resolvida em 28/12/2026) Módulo 3 aprovado pelo Gabriel.
2. (Resolvida em 28/12/2026) Slides de ácidos e bases do Módulo 1: o Gabriel considera o assunto tranquilo; não é mais pendência.
3. Módulo 1: as provas não têm gabarito. As respostas foram resolvidas a partir dos slides; um item ambíguo da P1 2022.1 ("A trigonelina é um íon", zwitterion) ficou fora do banco.
4. Quando o professor mandar o plano de ensino de 2027.1: preencher dataProva em cada modulo-N/modulo.js. A liberação dos módulos é manual, feita pelo Gabriel (decisão de 28/12/2026), pelo campo pronto de cada módulo em core/config.js ("Disponível" ou "Em breve"). Por enquanto os quatro módulos ficam disponíveis. A ideia para o semestre continua: começar com o Módulo 1, liberar o próximo ao terminar cada um e manter os anteriores abertos.
5. Opcional: verificação da marca no Google (Branding) para trocar o endereço do Supabase pelo nome do site na tela de login. Hoje há um aviso explicando o endereço na janela "Antes de entrar" e na página de privacidade.
6. Antes de abrir para a turma: painel, "Apagar os dados do semestre".
7. "Para hoje", busca e ligação com o laboratório publicados em 28/12/2026; aguardando o feedback do Gabriel.
8. Página inicial "área do aluno" publicada em 28/12/2026. Opcional: trocar as capas pelas originais de 1K do Google Flow (só o Gabriel consegue baixar), com dev/capas/gerar.py, e subir a VERSAO do sw.js.
9. Redesign "Atlas da célula": ajustes do primeiro feedback e do teste de usabilidade publicados; aguardando nova revisão do Gabriel (telas em /mnt/project-files/redesign/atlas/).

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

Desde 09/12/2026 o caminho principal é o git: na conversa, adicionar o repositório com acesso de escrita (add_repo com access "push"), fazer o commit num ramo, enviar o ramo e depois avançar o main (git push origin HEAD:main, só quando o main ainda é ancestral do ramo). O gh do terminal não tem token válido, então nada de PR pela linha de comando.

Caminhos antigos, para quando o git não puder escrever:

1. Pelo navegador embutido do app do Claude, na página de upload do GitHub, uma pasta por vez: https://github.com/atc-unb/atc-unb.github.io/upload/main/PASTA. Arquivos de texto pequenos podem ser montados dentro da própria página (aplicando trocas no arquivo atual baixado pela API do GitHub) e conferidos por SHA-256 antes do commit. Imagens e arquivos grandes gastam muito do limite por esse caminho.
2. Mais barato: o Claude gera um zip com as pastas já na estrutura do site, o Gabriel extrai e arrasta as pastas para https://github.com/atc-unb/atc-unb.github.io/upload/main e clica em "Commit changes". Depois o Claude confere os arquivos pela API do GitHub.

Depois de publicar, o GitHub Pages leva de 1 a 6 minutos para atualizar. Para conferir o que está no repositório na hora, usar a API (api.github.com/repos/atc-unb/atc-unb.github.io/contents/ARQUIVO?ref=main); o raw.githubusercontent.com demora a atualizar.

Se mudar a lista de arquivos de um módulo, atualizar a lista BASE e a VERSAO do sw.js (modo offline). Toda figura nova em modulo-N/img/ também entra na BASE, para a trilha abrir sem internet mesmo antes de ser vista.

## Como testar

Os testes estão em dev/testes/. Eles usam Playwright com o Chrome e um servidor local na raiz do site (python3 -m http.server 8765). O mock-supabase.js imita o banco para testar login, painel e avisos de erro sem tocar no Supabase de verdade. O m2.js percorre todas as trilhas, abas, treino e simulado do Módulo 2; o m3.js faz o mesmo no Módulo 3. Revisão geral (feita em 14/12/2026, sem nenhum problema no site): o revisao.js abre todas as telas dos 4 módulos, mais início, perfil, painel e privacidade, no celular e no computador, nos temas claro e escuro, e percorre todas as trilhas; ele acusa erro de JavaScript, arquivo 404, imagem quebrada, rolagem lateral e página sem h1. O t10.js testa a janela de confirmar o nome e o t13.js o "Para hoje", a busca e o convite para o laboratório. O dados.js confere os dados sem navegador: figuras e imagens citadas existem, arquivos no sw.js, gabaritos válidos, trechos da caça ao erro, V/F repetidos, tutor apontando para passos que existem e CHAVES do mesmo tamanho que OPEN. Em 14/12/2026 os caminhos antigos (/home/claude/...) dos testes t1 a t9 e conselho.js foram trocados por caminhos relativos, e o t6 passou a abrir o menu de aparência antes de escolher o tema. Os caminhos do Playwright e do Chrome no começo dos arquivos são os do ambiente do Claude; ajustar se mudar.

## Material de origem do Módulo 3

Slides Carboidratos (37 p.), Lipídeos (52 p.), Biomembranas (53 p.) e História da D-Glicose; provas P3 2022.1 (açúcares, lipídeos e transporte), 2022.2 (cevada e cerveja), 2023.1 (sistema ABO, só questões abertas e de desenho), 2023.2 (câncer), 2024.1 (sêmen humano) e 2025.2 (pão com manteiga). Ficam com o Gabriel em C:\Users\gabri\Downloads\mod3. Não há lista de exercícios do Módulo 3. Figuras do Alberts e do Lehninger nos slides ficaram fora; no lugar, ilustrações próprias (Haworth, Fischer, maltose, colar de glicose para amido e celulose, mosaico fluido, FRAP, permeabilidade, canal e transportador, bomba Na⁺/K⁺, enterócito, gradiente eletroquímico e outras).

Convenções do professor seguidas: carbono anomérico é o C1 nas aldoses e o C2 nas cetoses; açúcar redutor tem carbono anomérico livre; epímeros diferem em um carbono quiral que não é o último; oligossacarídeo de 2 a 20 unidades, polissacarídeo acima de 20; TAG rende cerca de 9 kcal/g contra 4 de carboidrato; proteína presa por âncora de GPI conta como periférica (sai com fosfolipase, sem detergente). As figuras do Módulo 3 usam a classe svg.fg.g3 (textos sm e xs maiores, em core/style.css).

## Gabaritos que podem gerar discussão (Módulo 3)

- Ficaram fora do banco: 2023.2 "Esta âncora de GPI possui dois radicais acil graxos, um poli-insaturado e outro saturado" (a figura da prova mostra três cadeias) e 2024.1 "flip-flop ... catalisado por enzimas denominadas flopases" (a resposta esperada pode ser escramblase).
- CD55 presa por GPI tratada como periférica, pela definição do professor.

## Material de origem do Módulo 2

Provas P2 2022.1, 2022.2, 2023.1, 2023.2 e 2024.1; slides S01 a S06 (aminoácidos, estrutura de proteínas, hemoglobina, enzimas, parâmetros, inibidores, controle); ED02 e ED03; listas de proteínas e de enzimologia. Esses PDFs ficam com o Gabriel e precisam ser enviados de novo numa conversa nova se for preciso recortar figuras.

## Gabaritos que podem gerar discussão (Módulo 2)

- 2023.2: "A MAO catalisa apenas a reação direta... incapaz de catalisar a inversa" marcado F (regra do professor: a enzima acelera os dois sentidos).
- 2024.1: "Em altas concentrações de glicose, a hexocinase I, mas não a IV, será inibida alostericamente" marcado V (mais glicose gera mais glicose-6-fosfato, que só inibe a I).
- Lista de proteínas, Thermus thermophilus a 95 °C: resposta ponte dissulfeto.
- Itens das provas que dependiam de figura (insulina, MT1, α-sinucleína) foram reescritos com a informação no texto.

## Recursos acrescentados em 09/12/2026

- Ampliar figura: toque em qualquer figura (SVG ou slide) abre a janela de zoom com rolagem; Enter ou espaço também abrem; Esc fecha (abreZoom em core/app.js).
- Laboratório por módulo: se o módulo carrega um lab.js que define window.LABMOD {desc, render(main, api)}, a tela #lab usa esse laboratório; sem LABMOD, fica o laboratório de sequências do Módulo 4. O do Módulo 1 tem régua do pKa (ácidos das provas), perguntas geradas (quem predomina, faixa de tampão, tampona ou não, ácido mais forte, pH = pKa) e "toque na molécula" (δ−, δ+ e doadores de ligação de hidrogênio, com a convenção do professor de que C–H é apolar). Não usar o atributo data-l1 no elemento main: ele colide com os seletores do laboratório.
- Tutor do Módulo 4 acha o passo pelo título ou texto, com P(trilha, texto), igual aos Módulos 1 e 2 (dentro de uma função para não criar variável global).

## Visual "Atlas da célula" (14/12/2026)

O Gabriel recusou uma primeira proposta de redesign e, entre três alternativas (A caderno de laboratório, B atlas da célula, C minimalista), escolheu a B. Rascunhos em /mnt/project-files/redesign/alternativas/. O que ficou valendo:

- Tema escuro é o padrão quando o aluno não escolheu nada. A opção "Sistema" do menu agora fica guardada como 'auto' em atc-tema (core/menu.js e o script do head de cada página HTML).
- A camada "ATLAS DA CÉLULA" fica no fim de core/style.css: fundo noite azul com brilho na cor do módulo (--mod), cartões de vidro (--glass, --gline), botão principal em degradê azul→violeta (--grad), acento violeta (--acc), barra de progresso com brilho, resposta certa com brilho verde. O tema claro segue a mesma ideia com fundo lavanda.
- Início (index.html): título, "Continuar de onde parei" logo no topo e a lista dos 4 módulos (.modc, usada pelos testes). A célula clicável da primeira versão foi retirada a pedido do Gabriel (achou confusa para quem entra e repetia a lista).
- Trilha em modo foco (body.foco, ligado em go() do core/app.js): sem a barra de baixo; no celular some também o topo. Cabeçalho com ✕ (volta às trilhas), barra e contador. A trilha ocupa a altura da tela: o cartão cresce e os botões ← e Continuar ficam no pé, sem espaço vazio embaixo.
- O cartão da trilha é sólido (--bg2) e redefine --bg, para o contorno dos rótulos das figuras ter a mesma cor do fundo. Quadros de moléculas (.molrow) não têm fundo próprio. Assim nenhuma figura fica com dois tons de fundo.
- Figura ampliada (abreZoom no core/app.js): abre inteira, cabendo na tela; o botão "Ampliar" dobra o tamanho para arrastar e "Ver inteira" volta. Vale para todas as figuras e slides.
- O cartão da trilha fica do tamanho do conteúdo, com um degradê leve (nada de cor chapada); o resto da tela mostra o degradê do fundo e os botões ficam no pé. Os slides mantêm a moldura escura justa em volta (figure.slide).
- Perfil: cartões dos módulos sem a faixa colorida grossa à esquerda (a cor do módulo fica numa linha fina no topo). O calendário de "Dias de estudo" ocupa a largura do cartão no celular; no computador fica ao lado do texto (.diasbox).
- Menu da conta (.cmenu): fundo opaco, largura até 320 px e botões do mesmo tamanho, centralizados e sem quebrar linha.
- Perfil > "Começar do zero" (14/12/2026): botão "Apagar meu progresso": o aluno escolhe os módulos (um, alguns ou todos) e depois confirma, na própria página. Apaga, só desses módulos, as respostas e o progresso do aluno no Supabase (as regras já deixam cada um apagar o que é seu) e as chaves atc-mN-v1 desses módulos (mais atc-onde e a fila atc-fila, quando são deles) no navegador. O cadastro (perfis) fica. Já o "Apagar os dados do semestre" do painel (função limpar_semestre) apaga respostas, progresso e cadastros de TODOS os alunos; o que está salvo no navegador de cada um não é apagado.
- Arte do topo de cada módulo (helix() no core/app.js), uma por conteúdo: M1 moléculas de água com ligações de hidrogênio e átomos; M2 cadeia de aminoácidos; M3 bicamada lipídica com proteínas e açúcares; M4 dupla hélice.
- Início do módulo: o anel "domínio geral" e os números aparecem sempre, mesmo para quem ainda não começou; "Como estudar aqui" aparece embaixo deles enquanto o aluno não começou.
- Fim da trilha: três caminhos, "Treinar esta trilha", "Rever a trilha do começo" (ACT.rever) e "Próxima". No mapa de progresso, trilha concluída tem o botão ↺ (rever) ao lado de "Treinar".
- Flashcard gira ao virar (animação vira).
- Acessibilidade: ficaram alto contraste, texto ampliado e foco reforçado. "Fonte de leitura facilitada" e "Reduzir movimento" foram retiradas a pedido do Gabriel; quem tinha ligado perde a opção sozinho (menu.js apaga as chaves). Quem tem "reduzir movimento" ligado no aparelho continua sem animações (prefers-reduced-motion).

## Teste de usabilidade e casos extremos (14/12/2026)

Simulação com 5 perfis de aluno (celular, computador, primeira visita, pressa, quem erra muito) e casos extremos: celular de 320 px, texto ampliado, tablet no tema claro, leitor de tela (axe-core nos dois temas), sem internet depois da primeira visita, sair no meio da trilha e voltar, errar tudo, cliques rápidos e duplos no treino e navegação só pelo teclado. Scripts de apoio ficaram fora do repositório; os testes do repositório continuam os de dev/testes.

Mudanças que saíram disso:
- Computador: a trilha fica numa coluna de até 760 px, com os botões logo abaixo do cartão (no celular continuam presos no pé da tela).
- Trilha: o cabeçalho mostra "faltam ~N min" (ou "último passo"). Ao sair pelo ✕ no meio, aparece "Seu lugar ficou salvo no passo X" e o "Continuar de onde parei" da página inicial continua apontando para a trilha (antes passava a apontar para a lista de trilhas).
- Início: abertura de boas-vindas (pedido do Gabriel, que achou "Estude cada prova passo a passo" chato e focado demais em prova): "Boas-vindas à monitoria de Do Átomo à Célula" e um resumo em três itens do que o site oferece (trilhas, questões das provas antigas, flashcards/simulado/véspera); o Gabriel achou genérico um texto descrevendo a disciplina. Versão definitiva depois de simular 5 alunos lendo a abertura: "Um módulo para cada prova da disciplina. Em cada um:" + três itens curtos, e o aviso de primeira visita reduzido a uma frase; o selo dos módulos sem progresso diz "Comece pela trilha 1".
- Treino rápido: botão "Começar 10 questões" no topo; os filtros ficam abaixo, para quem quiser.
- Flashcard: "(ou aperte espaço)" só aparece em aparelho com mouse.
- Correções: perfil sem rolagem lateral em celular pequeno com texto ampliado; seletor do laboratório do Módulo 1 cabe na tela; seletor de assunto dos flashcards com nome para leitor de tela; aviso (toast) mais largo.
- Conferido sem problema: modo offline (páginas, trilhas e imagens abrem), clique duplo no Continuar do treino não pula questão, quem erra tudo vê o caderno de erros e a revisão preenchidos.

## Sem porcentagem de cobrança; "Por que isso importa" (14/12/2026)

A pedido do Gabriel saíram de todos os módulos o ranking "O que mais cai na prova?" e as porcentagens por trilha (levavam o aluno a pular assunto). Regra: nunca marcar um assunto como pouco cobrado. O único sinal das provas que ficou é positivo: o selo "Caiu em todas as provas", quando a trilha aparece em todas as provas antigas do banco (freqChip em core/app.js). Cada trilha tem o campo pq no modulo-N/licoes.js, mostrado no primeiro passo como "Por que isso importa": uma ou duas frases ligando o tema ao resto da matéria. Trilha nova precisa ganhar o seu pq. Na simulação, o professor pediu frases exatas (ficou "mantém a água líquida em temperatura ambiente" e saiu "febre alta" da desnaturação) e os alunos preferiram o texto só dentro da trilha, sem alongar os cartões da lista.

## Nome confirmado depois do login (15/12/2026)

Pedido do Gabriel: o nome do Google de um monitor era um apelido aleatório. No primeiro login aparece a janela "Qual é o seu nome?", já preenchida com o nome do Google, e o aluno confirma ou troca (mínimo de 3 letras). O nome vai para o user_metadata da conta (nome_atc, vale em qualquer aparelho), para o navegador (atc-nome-<id>) e para perfis.nome, que é o que o painel mostra. Em cada login o upsert de perfis usa o nome confirmado; o do Google só entra enquanto o aluno não confirmou. O menu da conta tem "Trocar meu nome". Não precisou mudar o banco: a regra perfis_editar já deixa o aluno editar o próprio perfil. Quem já tinha conta (Gabriel e o monitor) vê a janela no próximo login. Teste: dev/testes/t10.js (o mock agora aceita updateUser e a edição do próprio perfil; nos outros testes o usuário simulado já vem com nome confirmado, e MOCKNOVO=1 simula um aluno novo). Simulação: os alunos pediram para saber que dá para trocar depois e o professor pediu "nome e sobrenome" no campo.

## Figuras junto das questões (15/12/2026)

Pedido do Gabriel: questões que falam de uma molécula, tabela ou gráfico precisam mostrar a figura. Os PDFs das provas não estavam disponíveis, então as figuras foram refeitas: 58 estruturas desenhadas com RDKit (cafeína, ácido cafeico e o-quinona com carbonos numerados, ácidos cítrico, pantotênico e hialurônico, fosfatidilcolina, esfingomielina, seminolipídeo, colesterol, ácidos graxos, aciclovir, gemcitabina e outras), projeções de Fischer da D-glicose e da D-frutose, a tabela das hexocinases I e IV (valores da P2 2024.1), a fase preparatória da glicólise com as reações numeradas e algumas ilustrações já existentes (insulina, encefalinas, Lineweaver-Burk, maltose, GPI, açúcares do DNA). 340 questões dos 4 módulos mostram figura (treino, provas, simulado, caderno; nas trilhas não, porque elas já têm as figuras dos passos).

Como funciona: modulo-N/visuais.js tem as regras (palavra da questão → figura) e modulo-N/qmol.js tem os desenhos, gerados por dev/visuais/gerar.py (pip install rdkit; rodar de novo se mudar uma molécula). core/app.js monta a figura com qvis(). Questão nova que cite uma molécula: acrescentar a molécula em gerar.py e a regra em visuais.js. ATC.abrirQuestoes(['v21']) abre questões pelo código, útil para testar e tirar prints.

Ficaram sem figura (precisam do print da prova, com o Gabriel): estruturas em fita da MAO e da VAP2B (P2 2022.1 e 2022.2), figura do espermatozoide (P3 2024.1, a questão foi reescrita para não depender dela). A tabela da cerveja e da cevada (P3 2022.2) foi refeita como quadro (QTAB cerveja em modulo-3/visuais.js). Simulação: os alunos de celular pediram figuras duplas menores e a dica "toque para ampliar"; o professor pediu a numeração usual dos carbonos e a tabela das hexocinases sem a linha da inibição pela glicose-6-fosfato, que entregaria a resposta.

## "Mais contexto" nas trilhas (15/12/2026)

Um monitor avisou que "Mais contexto" às vezes não abria nada. Causa: dentro da trilha o tutor só aparece quando a pergunta casa com um conceito específico do tutor.js; quando não casava, o botão aparecia mesmo assim e abria vazio (11 das 148 perguntas de trilha). Agora, nesses casos, "Mais contexto" mostra "Para relembrar": o passo de texto anterior que explicou o assunto, com o botão "Voltar ao passo N" (função relembre em core/app.js). Se o aluno erra, esse quadro já aparece aberto. Conferido clicando em todas as 148 perguntas das trilhas dos 4 módulos.

## Régua do pKa do laboratório do Módulo 1 (15/12/2026)

O Gabriel achou que arrastar o pH "toda hora dava errado": a régua inteira era redesenhada a cada movimento e o arraste se perdia. Agora o controle é desenhado uma vez e só o resultado muda (setPH em modulo-1/lab.js). Há botões − e + de 0,1, atalhos para sangue 7,4 e estômago 2 e um desafio por ácido ("deixe metade e metade", "90% em A⁻", "90% em HA", "tampona com mais A⁻") que só conta quando o aluno aperta "Confirmar pH X". Para pKa fora de 0 a 14 (etanol) o desafio explica que o pH nunca chega ao pKa. Simulação: o professor pediu para tirar o atalho "pH = pKa" (entregava a resposta) e pôs o desafio antes do controle; os alunos de celular pediram a barra logo abaixo do controle, para ver o efeito enquanto mexem.

Segunda versão (15/12/2026, Gabriel achou confuso): sem botão "Confirmar". O desafio confere sozinho quando o aluno solta a barra ou toca em − e + (evento change); fora do alvo aparece só "Ainda não: suba/desça o pH", sem vermelho. Alvos com folga (metade: pKa ± 0,15; 90%: pKa ± 0,8 a 1,2). O quadro de resultado não fica mais verde/vermelho: mostra as porcentagens grandes, o nome de cada forma com "com H⁺ · protonada" e "sem H⁺ · desprotonada", a barra sem letras dentro e um selo "Tampona aqui". Acima da barra deslizante aparecem o pKa marcado e a faixa de tampão. O resultado fica logo abaixo da régua para o aluno ver a barra enquanto arrasta.

## Atualização do site no celular (14/12/2026)

O sw.js busca os arquivos do site com cache:'no-cache' (confere com o servidor se mudou), porque o GitHub Pages deixa o navegador guardar cada arquivo por até 10 minutos e o aluno via a versão velha logo depois de publicar. Quando uma versão nova do sw.js assume uma página já aberta, o menu.js mostra o aviso "Tem uma versão nova do site" com o botão Atualizar (não recarrega sozinho, para não interromper uma resposta). Continua valendo: a cada publicação, subir a VERSAO do sw.js. O repositório tem .nojekyll: o GitHub Pages publica os arquivos como estão, sem passar pelo Jekyll (em 14/12/2026 uma publicação falhou porque o Jekyll consulta a API do GitHub, que deu erro 503 naquela hora). Se chegar e-mail de "pages build and deployment" com falha, conferir em Actions se a execução mais recente passou.

## Convite para entrar (15/12/2026)

Pedido do Gabriel: quem abre o site sem login vê, 1,2 s depois de carregar, uma janela "Oi! Quer guardar o seu progresso?" (convidar() em core/nuvem.js) com "Entrar com Google" (abre a tela de privacidade, que continua obrigatória antes do login) e "Agora não" (fecha, mostra "Quando quiser, é só tocar em Entrar, no alto da tela" e guarda atc-convite-ate: o convite só volta depois de 3 dias). Não aparece para quem já está logado, na volta do login do Google (?code=) nem quando outra janela já está aberta. Nos testes, o mock-supabase.js desliga o convite; dev/testes/t11.js testa o convite com MOCKCONVITE=1.

## Laboratório nos Módulos 2 e 3 (15/12/2026)

Pedido do Gabriel: o 1 tinha a régua do pKa e o 4 as montagens, mas o 2 e o 3 não tinham nada para "brincar". Criados modulo-2/lab.js e modulo-3/lab.js (mesmo formato LABMOD do Módulo 1; 'lab' entrou nos recursos dos dois módulos, no index.html e na BASE do sw.js).
- Módulo 2: Curva da enzima (gráfico v × [S] com Vmax e KM; botões sem inibidor, competitivo, não competitivo e incompetitivo; a curva sem inibidor fica tracejada para comparar; desafios de achar o KM e de escolher o inibidor certo), Carga do peptídeo (peptídeo sorteado em pH 1, 7 ou 14; o aluno marca +1, 0 ou −1 em cada grupo que ganha ou perde H⁺; pKa aproximados: NH₃⁺ 9, COOH 2, Asp 4, Glu 4,2, His 6, Lys 10,5, Arg 12,5; pH longe dos pKa para não ter resposta ambígua) e Contas e inibidores (KM e afinidade, kcat = Vmax/[E], v com [S] = KM, 3 KM, 9 KM, efeito de cada inibidor).
- Módulo 3: Monte o ácido graxo (o aluno toca nas ligações para virar dupla; a notação X:Y(Δ) e o ômega aparecem ao vivo; desafios pela notação ou "ômega-3 com 18 carbonos e 3 duplas"; duplas vizinhas são recusadas com explicação), Atravessa como? (14 situações reais: O₂, aquaporina, GLUT1/2/5, SGLT1, Na⁺/K⁺-ATPase, V-ATPase, trocador Na⁺/Ca²⁺...) e Ligações dos açúcares (redutor ou não, carbonos da ligação, ligações de amilose, amilopectina, glicogênio e celulose).
- Segunda rodada (Gabriel, 15/12/2026): no Módulo 3, cada desafio do ácido graxo traz um quadro "Como ler" que decodifica a notação (carbonos, número de duplas, Δ → qual ligação tocar) ou explica como achar um ômega-N; os saturados saíram do "monte" (não havia o que marcar). No Módulo 2 entrou a aba "Sítios da enzima" (primeira aba): quebra-cabeça de tocar numa peça e depois num sítio (sítio ativo e sítio alostérico); peças: substrato, inibidor competitivo, incompetitivo (só encaixa com o substrato já no sítio), não competitivo, modulador alostérico negativo e positivo; o sítio ativo muda de forma (deformado ou mais aberto) conforme o que está no alostérico; botão "Deixar a enzima trabalhar" mostra o resultado; cinco desafios que conferem sozinhos.
- Terceira rodada do Módulo 3 (Gabriel, 15/12/2026, achou o quadro "Como ler" confuso): aba renomeada "Monte os lipídeos". Cada cadeia é um cartão em ordem fixa: notação grande, "como ler" com uma linha por parte (carbonos; :N duplas; cada Δ → "toque em 9–10", com ✓ quando marcada; dupla errada aparece em laranja com "toque de novo para desfazer"), desenho e as ligações. Entraram triacilglicerídeos (3 cadeias, incluindo o da P3 2023.2: 16:0, 18:1(Δ⁹), 18:3(Δ⁹,¹²,¹⁵)) e fosfolipídeos (fosfatidilcolina, fosfatidiletanolamina, fosfatidilserina, 2 cadeias), com um esquema do glicerol mostrando C1, C2, C3 e o que vai em cada um. Desafio de ômega saiu; o ômega aparece no resultado.
- Lições aplicadas: desafio confere sozinho, sem botão de confirmar; fora do alvo só dica de direção; nos desafios de achar o KM, a linha e o número do KM ficam escondidos até acertar (antes entregavam a resposta); o controle fica logo abaixo do gráfico; "Conferir" da carga com grupos em branco só avisa quantos faltam; testado em 320 e 390 px, claro e escuro, sem vazar e sem erro.

- Sítios da enzima, versão atual (28/12/2026; Gabriel pediu perguntas e respostas mais didáticas e mais tranquilas de resolver). O quebra-cabeça com 6 peças de uma vez virou 6 etapas guiadas, uma ideia por vez: substrato, inibidor competitivo, modulador positivo, modulador negativo, não competitivo e incompetitivo. Cada etapa tem uma explicação curta, um passo por vez ("Passo 1 de 3"), só as peças daquela etapa e uma pergunta de duas opções no fim; a resposta errada explica o motivo e deixa tentar de novo. A etapa 7, "Sem ajuda", sorteia desafios com 3 peças e tem "Ver uma dica". Os números no alto deixam pular ou voltar. As peças ficam embaixo da enzima, para caber na tela do celular. O inibidor incompetitivo é desenhado ao lado do substrato, preso no complexo ES, porque no slide do professor ele não ocupa o sítio ativo. Textos em ETAPAS e PZDES no modulo-2/lab.js; teste em dev/testes/t12.js.

## Próxima trilha e degraus do dia (15/12/2026)

- Fim do treino de uma trilha (Treinar esta trilha): o botão principal agora é "Próxima trilha: nome →" (na última, "Ir para o simulado"), seguido de "Refazer só os erros" e "Mais questões desta trilha". Sessão marcada com opt.trilha em ACT.treinoT.
- A meta fixa (10, 20 ou 40) virou "degraus do dia": 10, 25, 50 e 100 respostas (DEGRAUS em core/app.js). Cada degrau alcançado dá um aviso com o próximo ("10 respostas hoje! Próximo degrau: 25. Bora?") e a barra mede até o próximo degrau. Motivo (Gabriel): a meta de 10 fazia o aluno parar ao bater a meta. Na simulação, os alunos acharam que a barra voltando a zero parecia perda de progresso, então ela conta desde zero até o próximo degrau. O campo ST.meta ficou sem uso.

## Revisão geral (15/12/2026)

O Gabriel pediu uma revisão de problemas simples que deveriam ter sido vistos antes. Feito e documentado aqui para repetir em toda etapa:
- Textos que citam algo que não aparece: questões que dependiam da anterior ("Nesse paciente..."), de um experimento não descrito ("No experimento com EDTA...", "segundo o experimento com o soro") ou de uma figura ausente ("O enunciado mostra", "Na figura do espermatozoide") foram reescritas para se explicar sozinhas. Passos de trilha que mandavam "olhar a figura" longe da figura também (M4 t3, M2 t3). O ácido úrico (M1) agora diz o que são as formas A, B e C.
- Botões: script clicou os 293 botões de todas as telas dos 4 módulos; todos respondem. "Próxima" fica desativado até responder, de propósito.
- Lacunas: "Conferir" sem nada marcado revelava todas as respostas; agora avisa para escolher antes. No celular de 320 px, pares com palavras longas (M4) vazavam para o lado; agora quebram em duas linhas.
- Questões: nenhuma com opções repetidas, gabarito fora das opções, explicação vazia ou enunciado repetido dentro do mesmo tipo.
- Checklist para as próximas etapas: rodar dev/testes/revisao.js e dados.js, procurar "figura/enunciado/experimento/nesse" em questões novas, abrir cada tela em 320 px nos dois temas e clicar todos os botões.

## Para hoje, busca e trilha ligada ao laboratório (28/12/2026)

Pedido do Gabriel: melhorar a experiência do aluno. As três peças:

- **Para hoje** (core/parahoje.js, cartão na página inicial e rota #hoje de cada módulo): junta flashcards vencidos, questões vencidas e erros para refazer dos quatro módulos. Rodada de até 10 questões e 5 flashcards por módulo; no fim, o botão segue para o próximo módulo com pendência. Só entra item que o aluno ainda não viu hoje, ou questão que errou e ainda não acertou de novo, para a lista acabar no mesmo dia. Por isso o número pode ser menor que o "para revisar agora" de dentro do módulo, que conta tudo o que venceu. As rodadas feitas no dia ficam em atc-hoje (só no navegador). O cartão não aparece para quem nunca respondeu nada. Com login, a página inicial traz da conta o progresso mais novo (baixarTodos em core/nuvem.js: primeiro só a data de cada módulo, depois só o que mudou).
- **Busca** (core/busca.js; lupa no topo, campo na página inicial, tecla /): procura nos passos das trilhas, nas atividades, nas questões e nos flashcards dos módulos com pronto:true. O índice é montado na hora a partir de licoes.js e questoes.js, então conteúdo novo entra sozinho. Ignora acento, plural e gênero, entende letra grega (ω = ômega) e índices (H₂O = H2O), e sugere a palavra parecida quando há erro de digitação. Sinônimos ficam na lista SIN. O passo abre numa janela, sem mudar o lugar salvo na trilha. O botão Voltar do celular traz a busca de volta. No simulado a busca some.
- **Trilha → laboratório** (core/atividades.js): no fim da trilha aparece "Quer testar isso na prática?" com a atividade do mesmo assunto, já no exercício certo quando dá (LABMOD.abrir(aba, trilha) em cada lab.js). Têm convite: M1 t4, t5, t8 e t9; M2 t2, t9, t10 e t11; M3 t4 a t8 e t12; M4 t1 a t3 e t5 a t8. As outras não têm atividade do assunto. Atividade nova: acrescentar em core/atividades.js, que ela entra no convite e na busca.
- Endereços novos: #hoje, #lab/aba, #montar/aba, #passo-t9-5 (trilha 9, passo 5) e #questoes-v1.m3.
- De passagem: o menu de cima não some mais ao trocar de aba no laboratório, e o "hoje: N de 20 respostas" da página inicial (sobra da meta antiga) virou "N respostas hoje".

Simulação (cinco perfis e o professor, encenados pelo Claude): quem tem pressa no celular não via o botão da revisão sem rolar, então quem já respondeu algo não vê mais o parágrafo e os três itens de apresentação da página inicial (o aluno novo continua vendo); o repetente achou desanimador ver uma pilha grande, daí a rodada curta; quem usa só celular pediu atalhos para cada grupo de resultados; o aluno de outro curso escreve "lipídio" e "triglicerídeo", daí os sinônimos; o professor pediu a busca fora do simulado e as questões sem mostrar a resposta. Teste: dev/testes/t13.js.

## Página inicial "área do aluno" (28/12/2026)

Pedido do Gabriel: cara de Hotmart e plataforma de cursinho. Ele aprovou o rascunho e as capas. De cima para baixo:

- **Próxima trilha** (#aula): a trilha em que o aluno parou, com passo e minutos; se já terminou, a primeira que falta no módulo dele; com todas concluídas, vira "Hora do simulado". Aluno novo vê "Comece por aqui".
- **Atalhos** (.atal): Questões, Simulado e Véspera do módulo que o aluno usou por último.
- **Para hoje**: num cartão só, mostrando a primeira rodada; o resto aparece como "Depois, mais N".
- **Seu progresso**: trilhas concluídas e questões respondidas nos módulos abertos. O anel só aparece depois da primeira trilha concluída.
- **Busca** e **capas dos módulos** (.capa.modc), com uma linha de assuntos (campo curto em core/config.js) e barra de trilhas.

core/trilhas.js guarda título, passos e minutos das trilhas, para a página inicial não carregar os quatro licoes.js. É gerado: ao mudar uma trilha, rodar node dev/trilhas.js (o dados.js acusa se estiver velho).

Capas: core/capas/capa-N.webp, geradas no Google Flow (Nano Banana 3), na conta do Gabriel, e conferidas: água com ligação de hidrogênio de H para O; cadeia de aminoácidos com as cores das famílias; bicamada com duas caudas por fosfolipídeo e açúcar só do lado de fora; DNA girando para a direita, com pares verde/coral e azul/âmbar. As atuais têm 491 px (captura de tela). Com as originais: python3 dev/capas/gerar.py core/capas agua proteina membrana dna (corta, corrige dois pares de cor do DNA e gera os webp).

Simulação (cinco perfis e o professor, encenados pelo Claude, com a página aberta em cada situação): o calouro e o professor pediram os assuntos de cada módulo na capa; quem tem prova amanhã só tinha a trilha 1 como caminho e via "0% das trilhas", daí os atalhos e o anel escondido; o repetente via "26 questões", daí mostrar só a primeira rodada; quem tem pressa no celular pequeno pediu o "Para hoje" antes do progresso; o aluno de outro curso não achava a busca no fim da página, que subiu para antes dos módulos. Também saíram daí o arranjo em tablet, texto ampliado e alto contraste. Teste: dev/testes/t13.js.

## Capacidade do Supabase (conta feita em 14/12/2026)

Plano gratuito (supabase.com/pricing, dez/2026): banco de 500 MB, 5 GB de egress por mês, 50 mil usuários ativos por mês, requisições à API sem limite, projeto pausa depois de 1 semana sem uso.

Uso do site, medido no código (core/nuvem.js): o progresso de um módulo vai num upsert a cada 3 s de atividade (no máximo uns 32 KB por módulo, com todas as questões feitas); as respostas vão em lotes a cada 4 s ou 20 respostas; ao abrir um módulo há 1 leitura do progresso; o perfil lê as respostas da pessoa (3 colunas); o painel lê as respostas do módulo inteiro.

Conta para 100 alunos: banco no fim do semestre por volta de 45 MB (13 MB de progresso e 30 MB de respostas, com 2 mil respostas por aluno), menos de 10% do limite. Véspera de prova com os 100 ao mesmo tempo: uns 50 pedidos por segundo, pequenos, o que a máquina gratuita aguenta. Egress: cerca de 100 MB num dia de véspera e de 1,5 a 2 GB no mês de mais uso, contando o painel aberto todo dia; cabe nos 5 GB.

Teste de carga real não foi feito: o ambiente do Claude não alcança o endereço do Supabase (bloqueado pela rede) e as contas só entram pelo Google. Nada foi rodado contra o GitHub Pages nem contra o banco real.

Pontos de atenção: (1) o projeto pausa depois de 7 dias sem uso, por exemplo nas férias; antes do semestre, abrir o painel do Supabase e reativar se estiver pausado (enquanto pausado, o login não funciona, mas o site abre e salva no navegador). (2) Se o egress apertar, o primeiro a cortar é o painel ler tudo de novo a cada visita (ler só as respostas novas). (3) Se o banco crescer, apagar respostas antigas no fim do semestre já resolve (limpar_semestre).

## Flashcards (14/12/2026)

Os 224 flashcards dos quatro módulos (CARDS em modulo-N/questoes.js) foram reescritos a pedido do Gabriel: a frente é sempre uma pergunta completa (nada de palavra solta) e o verso responde em frase, com exemplo quando ajuda. A ordem e a trilha de cada cartão não mudaram, porque o progresso da repetição espaçada fica guardado pela posição (c0, c1…). Cartão novo entra no fim da lista. Na tela, a pergunta aparece na cor do texto e a resposta abaixo de uma linha, alinhada à esquerda.

## Quadros no celular (14/12/2026)

No celular (até 600 px), as tabelas das trilhas (classe stack, em core/style.css) viram uma ficha por linha: a primeira coluna vira o título da ficha, em negrito, e as outras aparecem como "Rótulo: valor", uma por linha. Antes o rótulo ficava numa coluna fixa de 7em e se sobrepunha ao valor quando era longo (ex.: "Glicerofosfolipídeo"). Vale para todos os módulos.

## Revisão de experiência (09/12/2026)

Feita com o plugin ux-ui-audit (sondas de contraste, toque, títulos e heurísticas em 15 rotas, celular e computador, claro e escuro) e com cinco perfis de estudante navegando: caloura no celular, aluno na véspera fazendo simulado, aluna com zoom de 200% e teclado no tema escuro, aluno sem internet no ônibus e aluna revisando no computador. Decisões que ficam valendo:

- Texto colorido usa variáveis do style.css (contraste de pelo menos 4,5:1 nos dois temas). Não usar cor fixa em texto.
- A página de uma trilha tem h1 (o título da trilha, com cara de etiqueta, classe lh1). Subtítulos dentro de cartão usam h2.csub, nunca h3 solto.
- Dentro das trilhas, o tutor só aparece quando a pergunta casa com um conceito específico (rx do tutor.js). Sem casamento, a explicação do próprio passo basta.
- Quem ainda não começou (nenhuma trilha concluída e menos de 10 respostas) vê "Como estudar aqui" abaixo dos números e do anel de domínio (desde 14/12/2026 o anel aparece sempre, a pedido do Gabriel).
- O botão de sessão curta se chama "Treinar 15 minutos" (estudar = trilha; treinar = questões).
- O resumo da véspera ganhou um sumário com atalhos para cada parte.
- Todas as páginas têm ícone, apple-touch-icon, manifest e theme-color.

## Material de origem do Módulo 1

Slides 01 (breve histórico da teoria atômica), 02 (configuração eletrônica), 03 (ligações covalentes em biomoléculas) e 04 (interações intermoleculares em sistemas aquosos); atividade de treino do tópico 1; provas P1 2022.1 (café), 2022.2 (frutas cítricas), 2023.1 (urina), 2023.2 (bebidas alcoólicas), 2024.1 (ácido hialurônico) e 2025.1 (ácido pantotênico). Convenções do professor seguidas no site: C–H, C–S e S–H são apolares; ordem de eletronegatividade HPSCNO; ligação de hidrogênio só com H ligado a N ou O; faixa de tampão pKa ± 1; nomes das interações (íon-dipolo, íon-dipolo induzido, dipolo-dipolo induzido, forças de dispersão).

Recortes do M1 (fundo preto): /home/claude/tools/corte-m1.py. Recortes do M4 (fundo branco) feitos com o mesmo método, apagando título e rodapé.

## Proteções do site (30/12/2026)

Pedido do Gabriel. Nada muda na aparência.

- Biblioteca de login guardada no site: core/lib/supabase.js é a cópia sem alterações do supabase-js 2.121.0 (dist/umd/supabase.js do npm). O site não usa mais o cdn.jsdelivr.net. Para atualizar: `npm pack @supabase/supabase-js@VERSAO`, copiar dist/umd/supabase.js mantendo a linha de comentário do topo com a versão nova, subir a VERSAO do sw.js e rodar t2, t10 e t14.
- Regra de segurança (CSP) na tag meta do head de cada HTML: só roda código que está em arquivo do próprio site. Por isso, não escrever código dentro do HTML (`<script>…</script>`), nem `onclick="…"` em texto montado no JavaScript, nem eval/new Function: o navegador bloqueia. Ligar o clique com .onclick ou addEventListener. Página nova copia a tag meta de uma página existente. Se o endereço do Supabase mudar, trocar também na CSP (connect-src) dos 9 HTML.
- O código que ficava dentro das páginas foi para core/tema.js (tema, no head de todas), core/inicio.js (página inicial) e core/404.js.
- A busca (core/busca.js) lê os módulos num iframe invisível, no lugar do new Function.
- Planilha do painel: texto que começa com = + - ou @ ganha um apóstrofo, para o Excel não executar como fórmula.
- Testes: t14.js usa a biblioteca de verdade com o Supabase simulado (login completo), confere a CSP, a planilha e a busca. O dados.js acusa código dentro do HTML ou de servidor externo. Nos testes, interceptar **/core/lib/supabase.js e abrir a página com serviceWorkers:'block' (senão o service worker entrega a biblioteca guardada).
- Banco (supabase/seguranca.sql, aplicado em 30/12/2026): "Apagar os dados do semestre" apaga também as contas de login dos alunos (as dos administradores ficam); limites de avisos (30 por dia com login, 60 por hora somando os visitantes), de respostas (5000 por dia por aluno) e de tamanho (progresso até 300 KB por módulo). O aluno só preenche as colunas que o site usa: se o site passar a gravar uma coluna nova em respostas ou reportes, liberar a coluna no grant insert desse arquivo.
- Assuntos de segurança em aberto não entram neste documento, porque o repositório é público; ficam na conversa com o Gabriel.
