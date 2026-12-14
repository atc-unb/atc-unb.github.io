/* Trilhas de aprendizagem: cada card é um passo. k = tipo do card
   t = texto | dia = no dia a dia | pega = pegadinha do professor | prof = como caiu na prova
   tab = tabela curta | fig = figura | q = pergunta de checagem (precisa responder para seguir) */
window.PARTES = [
  {n:1, nome:"Ácidos nucleicos", cor:"p1"},
  {n:2, nome:"Organelas", cor:"p2"},
  {n:3, nome:"Citoesqueleto, adesão e casos", cor:"p3"}
];

window.TRILHAS = [
/* ============ T1 ============ */
{id:"t1", parte:1, titulo:"Nucleotídeos: os tijolos", sub:"O dogma central, as três partes do nucleotídeo, purinas, pirimidinas e os nomes.", pq:"O DNA guarda a receita de todas as proteínas que você estudou. Os nucleotídeos são as letras dessa receita.", min:16, cards:[
 {k:"t", h:"Comece por aqui", b:"Pense numa biblioteca com um livro de receitas raro. O livro original nunca sai de lá. Quem quer cozinhar tira uma <b>xerox</b> da página certa e leva para a cozinha.<br><br>Na célula, o livro é o <b>DNA</b>, guardado no núcleo. A xerox é o <b>RNA</b>. O bolo pronto é a <b>proteína</b>. Este módulo inteiro é sobre esse caminho."},
 {k:"novo", w:"Dogma central", b:"É o nome do caminho da informação na célula: <b>DNA → RNA → proteína</b>.<ul><li>Copiar o DNA inteiro é a <b>replicação</b>.</li><li>Copiar um trecho do DNA em RNA é a <b>transcrição</b>.</li><li>Ler o RNA e montar a proteína é a <b>tradução</b>.</li></ul>"},
 {k:"fig", f:"dogma", cap:"Setas cheias: o caminho de toda célula. Tracejada: caso especial de alguns vírus, como o HIV, que fazem DNA a partir de RNA."},
{k:"img", src:"img/n-dogma.webp", alt:"Esquema do dogma central: DNA se replica, é transcrito em RNA, que é traduzido em proteína; seta roxa de transcrição reversa de RNA para DNA", cap:"O mesmo mapa no slide do professor. A seta roxa (transcrição reversa) é a que só alguns vírus fazem.", cred:"Slide do prof. Luís Alexandre Muehlmann"},
 {k:"tab", h:"Os processos do dogma", c:["Processo","De → para","Quem faz","Onde (célula humana)"], r:[
   ["Replicação","DNA → DNA","DNA polimerase","núcleo (fase S)"],
   ["Transcrição","DNA → RNA","RNA polimerase","núcleo"],
   ["Tradução","RNA → proteína","ribossomo","citosol (livre ou no RER)"],
   ["Transcrição reversa","RNA → DNA","transcriptase reversa","vírus como o HIV"]]},
 {k:"q", q:{tipo:"mc", q:"Um hepatócito precisa fabricar mais albumina (uma proteína). Qual processo transforma o mRNA da albumina em proteína?", o:["Replicação","Transcrição","Tradução","Transcrição reversa"], a:2, e:"Tradução: o ribossomo lê o mRNA e monta a cadeia de aminoácidos. Transcrição é DNA → RNA."}},
 {k:"t", h:"Ácidos nucleicos são correntes", b:"Lembra que a proteína é um colar de aminoácidos? DNA e RNA também são colares muito longos. A conta que se repete se chama <b>nucleotídeo</b>."},
 {k:"novo", w:"Nucleotídeo", b:"É o tijolo do DNA e do RNA. Todo nucleotídeo tem <b>três partes</b>:<ul><li>um <b>fosfato</b>, com carga negativa;</li><li>um <b>açúcar de 5 carbonos</b> (pentose): ribose ou desoxirribose;</li><li>uma <b>base nitrogenada</b>: A, G, C, T ou U. É a parte que muda, como as letras de um texto.</li></ul>"},
 {k:"t", h:"Os carbonos com linha", b:"Para não confundir os carbonos do açúcar com os da base, os do açúcar ganham uma <b>linha</b> (um apóstrofo): 1′, 2′, 3′, 4′ e 5′. Lê-se \"um linha\", \"dois linha\"…<br><br>A base fica presa ao <b>C1′</b> do açúcar. O fosfato fica no <b>C5′</b>."},
 {k:"fig", f:"nucleotideo", cap:"AMP (adenosina 5′-monofosfato): fosfato no C5′, adenina no C1′."},
{k:"img", src:"img/n-nucleotideo.webp", alt:"À esquerda, um esquema com fosfato (círculo amarelo), pentose (pentágono vermelho) e base (hexágono verde); à direita, a fórmula do AMP", cap:"Do jeito que o professor desenha: fosfato, açúcar no meio e base. À direita, o mesmo desenho em fórmula, no AMP.", cred:"Slide do prof. Luís Alexandre Muehlmann"},
 {k:"tab", h:"Base, nucleosídeo e nucleotídeo", c:["Nome","O que tem","Exemplo"], r:[
   ["Base nitrogenada","só o anel com nitrogênios","adenina"],
   ["Nucleosídeo","base + pentose (sem fosfato)","adenosina"],
   ["Nucleotídeo","base + pentose + fosfato(s)","AMP, ATP, dGTP"]]},
 {k:"dia", b:"Truque: nucleo<b>T</b>ídeo tem <b>T</b> de \"tem fosfato\". E o ATP, a moeda de energia da célula, é um nucleotídeo: adenosina com três fosfatos."},
 {k:"pega", b:"O professor troca uma palavra e espera você ver. Prova 2022.2: \"Nucleotídeos possuem pentose, fosfato e base <s>oxigenada</s>\" foi <b>F</b>. A base é <b>nitrogenada</b>."},
 {k:"t", h:"Bases grandes e bases pequenas", b:"As cinco bases se dividem em dois grupos pelo tamanho:<ul><li>as <b>grandes</b>, com <b>dois anéis</b> grudados: adenina (A) e guanina (G);</li><li>as <b>pequenas</b>, com <b>um anel</b>: citosina (C), timina (T) e uracila (U).</li></ul>"},
 {k:"novo", w:"Purinas e pirimidinas", b:"<b>Purinas</b> (ou bases púricas) são as de dois anéis: A e G.<br><b>Pirimidinas</b> (ou bases pirimídicas) são as de um anel: C, T e U.<br><br>Para decorar: pirimidinas são as do \"<b>CUT</b>\" (cortar, em inglês): <b>C</b>itosina, <b>U</b>racila, <b>T</b>imina. Cortadas, menores, um anel só. Purinas: \"<b>PU</b>ro <b>AG</b>ora\", A e G."},
 {k:"fig", f:"bases", cap:"Pirimidinas têm um anel. Purinas têm dois anéis grudados (6 + 5)."},
 {k:"tab", h:"Purinas e pirimidinas", c:["Grupo","Anel","Bases","Onde"], r:[
   ["Purinas (púricas)","2 anéis","Adenina, Guanina","DNA e RNA"],
   ["Pirimidinas (pirimídicas)","1 anel","Citosina, Timina, Uracila","C nos dois; T só no DNA; U só no RNA"]]},
 {k:"q", q:{tipo:"vf", s:"Uracila, timina e citosina são bases púricas.", a:false, e:"São pirimídicas (um anel). Púricas são adenina e guanina.", src:"P4 2022.2"}},
 {k:"t", h:"Ribose ou desoxirribose dá o nome", b:"A diferença entre os açúcares está num único ponto, o <b>carbono 2′</b>:<ul><li>a <b>ribose</b> tem um <b>OH</b> no C2′;</li><li>a <b>desoxirribose</b> tem só um <b>H</b> no C2′. \"Desoxi\" quer dizer \"sem oxigênio\".</li></ul>RNA = ácido <b>ribo</b>nucleico, com ribose. DNA = ácido <b>desoxirribo</b>nucleico, com desoxirribose. Esse OH a mais deixa o RNA menos estável, e por isso a informação permanente fica no DNA."},
 {k:"fig", f:"acucares", cap:"A única diferença está no carbono 2′: OH na ribose, H na desoxirribose."},
 {k:"novo", w:"Ligação N-β-glicosídica", b:"É a ligação que prende a base ao C1′ do açúcar. Ela é feita por um nitrogênio da base (o N1 nas pirimidinas e o N9 nas purinas). O fosfato, por outro lado, fica preso ao C5′ por uma ligação éster."},
 {k:"pega", b:"Prova 2023.1: \"a característica distintiva de ribonucleotídeos é a OH no carbono <s>2</s>\" foi <b>F</b>. O certo é <b>carbono 2′</b> (dois linha). O carbono 2 sem linha é da base. O professor cobra o apóstrofo."},
 {k:"t", h:"Como dar nome a cada um", b:"Os nomes seguem uma regra:<ul><li>nucleosídeo de pirimidina termina em <b>-idina</b>: citidina, uridina, timidina;</li><li>nucleosídeo de purina termina em <b>-osina</b>: adenosina, guanosina;</li><li>no DNA, acrescente \"desoxi\" e a letra <b>d</b>: desoxiadenosina, dAMP, dGTP.</li></ul>"},
 {k:"tab", h:"Os nomes (regra do professor)", c:["Base","Nucleosídeo","Nucleotídeo RNA","Nucleotídeo DNA"], r:[
   ["Adenina","adenosina","AMP · adenilato","dAMP · desoxiadenilato"],
   ["Guanina","guanosina","GMP · guanilato","dGMP · desoxiguanilato"],
   ["Citosina","citidina","CMP · citidilato","dCMP · desoxicitidilato"],
   ["Timina","(desoxi)timidina","não existe no RNA","dTMP · desoxitimidilato"],
   ["Uracila","uridina","UMP · uridilato","não existe no DNA"]]},
 {k:"q", q:{tipo:"mc", q:"Uma molécula tem guanina ligada a uma 2′-desoxirribose e nenhum fosfato. O nome dela é:", o:["guanosina","desoxiguanosina","dGMP","guanilato"], a:1, e:"Sem fosfato = nucleosídeo; purina = -osina; com desoxirribose = desoxi. Desoxiguanosina."}},
 {k:"q", q:{tipo:"vf", s:"Uma ligação N-β-glicosídica une o resíduo de pentose ao fosfato em nucleotídeos.", a:false, e:"A N-β-glicosídica une a base (pelo N) ao C1′ da pentose. O fosfato fica no C5′ por ligação éster.", src:"P4 2022.2"}}
]},

/* ============ T2 ============ */
{id:"t2", parte:1, titulo:"Dupla hélice, RNA e cromossomos", sub:"Fosfodiéster, pontas 5′ e 3′, pareamento, tipos de RNA, gene e cromossomo.", pq:"O pareamento das bases é o que permite copiar o DNA e ler um gene. Explica também os tipos de RNA usados na tradução.", min:16, cards:[
 {k:"t", h:"Comece por aqui", b:"Um zíper tem dois lados. Cada dente de um lado se encaixa num dente do outro lado, e o zíper fecha.<br><br>O DNA é parecido: duas fitas de nucleotídeos, encaixadas pelas bases, como os dentes de um zíper. E depois o conjunto se enrola, formando a famosa <b>dupla hélice</b>."},
 {k:"t", h:"A fita: ligação 3′,5′-fosfodiéster", b:"Numa fita, os nucleotídeos se prendem assim: o fosfato de um nucleotídeo faz uma ponte entre o <b>C3′</b> do açúcar anterior e o <b>C5′</b> do seu próprio açúcar. O resultado é um corrimão de açúcar e fosfato, açúcar e fosfato…, com as bases para o lado."},
 {k:"novo", w:"Ligação fosfodiéster", b:"É essa ponte de fosfato entre dois açúcares. \"Di-éster\" porque o fosfato faz <b>duas</b> ligações éster: uma com o C3′ de um açúcar e outra com o C5′ do açúcar seguinte."},
 {k:"fig", f:"fita", cap:"O corrimão de açúcar e fosfato é igual em toda a fita. As bases variam, como letras."},
 {k:"novo", w:"Extremidades 5′ e 3′", b:"Toda fita tem duas pontas diferentes:<ul><li>a <b>5′</b>, onde sobra um <b>fosfato livre</b> no C5′;</li><li>a <b>3′</b>, onde sobra um <b>OH livre</b> no C3′.</li></ul>Sequências são sempre escritas de <b>5′ para 3′</b>, como uma palavra lida da esquerda para a direita."},
{k:"img", src:"img/n-fita-dupla.webp", alt:"Duas fitas de DNA em escada, com pares C–G, A–T, G–C, T–A, C–G, C–G e as pontas 5′ e 3′ marcadas em lados opostos", cap:"Repare nas pontas: onde uma fita começa em 5′, a outra termina em 3′. É isso que quer dizer antiparalelas.", cred:"Slide do prof. Luís Alexandre Muehlmann"},
 {k:"prof", b:"Prova 2025.2: \"O que são extremidades 5′ e 3′ em ácidos nucleicos lineares?\" Resposta do gabarito: são os terminais de cada fita. A 5′ tem um grupo fosfato livre; a 3′ tem uma hidroxila livre."},
 {k:"t", h:"Pareamento de bases", b:"As duas fitas do DNA se prendem pelas bases, por <b>ligações de hidrogênio</b>:<ul><li><b>A</b> sempre com <b>T</b>, por 2 ligações de hidrogênio;</li><li><b>G</b> sempre com <b>C</b>, por 3 ligações de hidrogênio.</li></ul>Repare que sempre fica uma base grande (purina) com uma pequena (pirimidina). Por isso a largura da hélice é igual em todo lugar, cerca de 2 nm."},
 {k:"fig", f:"helice", cap:"A com T (2 ligações de H). G com C (3 ligações de H). As fitas correm em sentidos opostos."},
 {k:"novo", w:"Antiparalelas", b:"Quer dizer \"paralelas, mas em sentidos opostos\", como as duas pistas de uma estrada de mão dupla. Diante da ponta 5′ de uma fita fica a ponta 3′ da outra.<br><br>Isso vale para toda fita dupla, de DNA ou de RNA."},
 {k:"t", h:"O que fica dentro e o que fica fora", b:"O corrimão de açúcar e fosfato tem carga negativa e gosta de água, então fica <b>por fora</b> da hélice. As bases, achatadas e pouco polares, ficam <b>por dentro</b>, empilhadas umas sobre as outras como moedas. Esse empilhamento também ajuda a segurar a hélice."},
 {k:"pega", b:"As trocas preferidas do professor neste ponto: ligações <s>dissulfeto</s>, <s>interações iônicas</s>, pareamento <s>pelas pentoses</s>, adenina com <s>tirosina</s> (tirosina é aminoácido!), fitas <s>paralelas</s>. O certo é sempre: <b>ligações de hidrogênio entre as bases</b>, A com T, G com C, <b>antiparalelas</b>."},
 {k:"t", h:"Receita: escrever a fita complementar", b:"<ol><li>Escreva a fita dada com as pontas: 5′-ATGCCA-3′.</li><li>Embaixo de cada letra ponha o par: A↔T, G↔C → TACGGT.</li><li>As pontas ficam ao contrário: 3′-TACGGT-5′.</li><li>Se pedirem no sentido 5′→3′, leia de trás para frente: <b>5′-TGGCAT-3′</b>.</li></ol>"},
 {k:"q", q:{tipo:"mc", q:"Qual a fita complementar de 5′-GATTC-3′, escrita no sentido 5′→3′?", o:["5′-CTAAG-3′","5′-GAATC-3′","5′-GATTC-3′","5′-CUAAG-3′"], a:1, e:"Pares: 3′-CTAAG-5′. Lendo de 5′ para 3′: 5′-GAATC-3′. A opção CTAAG esqueceu de inverter (erro clássico); CUAAG usou U, que não existe no DNA."}},
 {k:"tab", h:"DNA × RNA", c:["","DNA","RNA"], r:[
   ["Açúcar","2′-desoxirribose","ribose"],
   ["Bases","A, G, C, T","A, G, C, U"],
   ["Fitas","quase sempre dupla","quase sempre simples (dobra sobre si)"],
   ["Pares","A–T, G–C","A–U, G–C"],
   ["Função","guardar a informação","levar e executar a informação"]]},
 {k:"pega", b:"O professor adora <b>\"sempre\"</b>. Na natureza existe RNA fita dupla (rotavírus) e DNA fita simples (alguns vírus). Logo \"RNA sempre é fita simples\" e \"DNA sempre é fita dupla\" são <b>F</b>. O que é sempre verdade: os dois <b>sempre</b> são polímeros de nucleotídeos e o pareamento é <b>sempre antiparalelo</b>."},
 {k:"tab", h:"Os três RNAs principais", c:["Tipo","Função","Na cozinha"], r:[
   ["mRNA (mensageiro)","leva a informação do gene; é traduzido","a xerox da receita"],
   ["tRNA (transportador)","traz o aminoácido; tem anticódon","quem traz cada ingrediente"],
   ["rRNA (ribossômico)","forma o ribossomo; não é traduzido","a própria cozinha"]]},
 {k:"dia", b:"Os três tipos são feitos por transcrição de <b>genes</b>. Só o mRNA vira proteína. Prova 2023.1: \"tRNAs e rRNAs não são codificados por genes\" foi F."},
 {k:"t", h:"Como 2 metros cabem no núcleo", b:"Cada célula tem cerca de <b>2 metros</b> de DNA, e o núcleo tem poucos milésimos de milímetro. Para caber, o DNA se enrola em proteínas chamadas <b>histonas</b>, como linha num carretel, e os carretéis se dobram de novo várias vezes."},
 {k:"fig", f:"compact", cap:"O DNA se enrola nas histonas e se dobra várias vezes até caber no núcleo."},
 {k:"novo", w:"Cromossomo e gene", b:"<b>Cromossomo</b>: uma molécula de DNA junto com proteínas (histonas). DNA com proteínas é a <b>cromatina</b>. Humanos têm 23 pares, 46 cromossomos nas células diploides.<br><br><b>Gene</b> (definição do professor): segmento do DNA que pode ser transcrito a RNA por uma RNA polimerase."},
 {k:"t", h:"Mesmos genes, células diferentes", b:"Um neurônio e uma célula do fígado têm <b>os mesmos genes</b>. Mesmo assim, são muito diferentes.<br><br>É como uma biblioteca igual em todas as casas: cada casa usa só os livros de que precisa. Cada tipo de célula <b>expressa</b> (usa) só um conjunto dos seus genes."},
 {k:"q", q:{tipo:"vf", s:"Cada célula do nosso corpo expressa todos os seus genes.", a:false, e:"Todas têm os mesmos genes, mas cada tipo celular expressa apenas um conjunto deles.", src:"P4 2022.2"}},
 {k:"q", q:{tipo:"vf", s:"O gene APOE localiza-se em um cromossomo, o qual contém uma molécula de DNA associada a proteínas.", a:true, e:"Definição de cromossomo: DNA + proteínas.", src:"P4 2023.2"}}
]},

/* ============ T3 ============ */
{id:"t3", parte:1, titulo:"Replicação do DNA", sub:"Semiconservativa, origem, forquilha, enzimas, fita líder e fita atrasada.", pq:"Antes de se dividir, a célula precisa copiar todo o DNA sem erro. Muitos remédios contra vírus e câncer agem aqui.", min:16, cards:[
 {k:"t", h:"Comece por aqui", b:"Antes de uma célula se dividir em duas, cada célula-filha precisa receber o DNA inteiro. Então a célula tira uma cópia completa de todo o seu DNA: 3 bilhões de pares de bases, com pouquíssimos erros.<br><br>Isso acontece na <b>fase S</b> do ciclo celular, no <b>núcleo</b>. A mitocôndria também copia o próprio DNA."},
 {k:"t", h:"Cada fita vira molde", b:"Abra o zíper do DNA. Cada metade sozinha tem toda a informação, porque A só combina com T e G só com C. Então cada fita velha serve de <b>molde</b> para montar uma fita nova.<br><br>No fim, cada DNA-filho tem <b>uma fita velha e uma nova</b>."},
 {k:"novo", w:"Semiconservativa", b:"É o nome desse jeito de copiar: cada DNA novo conserva <b>metade</b> (\"semi\") do DNA antigo, uma das fitas."},
{k:"img", src:"img/n-semiconservativa.webp", alt:"Uma dupla hélice original gera duas, e depois quatro, com as fitas antigas em azul e as novas em vermelho", cap:"Em cada geração, toda molécula filha guarda uma fita velha (azul) e ganha uma nova (vermelha).", cred:"Slide do prof. Luís Alexandre Muehlmann"},
 {k:"t", h:"Começa na origem e vai para os dois lados", b:"A cópia começa em pontos chamados <b>origens de replicação</b>. Ali as fitas se abrem e formam uma bolha. Cada lado da bolha tem uma <b>forquilha de replicação</b>, o ponto em Y onde o DNA está sendo aberto. As duas forquilhas andam em sentidos opostos.<br><br>Nossos cromossomos têm milhares de origens, para a cópia terminar a tempo. O conjunto de mais de 20 proteínas que trabalha na forquilha é o <b>replicossomo</b> (replissomo)."},
 {k:"t", h:"A regra de ouro da DNA polimerase", b:"A <b>DNA polimerase</b> é a enzima que monta a fita nova. Ela segue regras fixas:<ul><li><b>lê</b> a fita molde no sentido <b>3′→5′</b>;</li><li><b>monta</b> a fita nova no sentido <b>5′→3′</b>, sempre pendurando o nucleotídeo novo no <b>OH da ponta 3′</b>;</li><li>usa <b>desoxinucleotídeos trifosfato</b> (dATP, dGTP, dCTP, dTTP); dois fosfatos saem como <b>pirofosfato (PPi)</b>, e isso dá a energia da ligação.</li></ul>"},
 {k:"novo", w:"Primer (iniciador)", b:"A DNA polimerase <b>não consegue começar do zero</b>: ela só alonga uma fita que já existe. Por isso, outra enzima, a <b>primase</b>, faz antes um pedacinho curto de RNA, o <b>primer</b>. É como o pé de apoio de quem começa uma escada."},
 {k:"fig", f:"forquilha", cap:"A forquilha de replicação e as enzimas do replicossomo."},
{k:"img", src:"img/n-forquilha.webp", alt:"Forquilha de replicação com a fita nova contínua de um lado e, do outro, pedaços curtos com primer de RNA em verde", cap:"No slide: de um lado a fita nova cresce sem parar; do outro, sai em pedaços (Okazaki), cada um começando num primer verde de RNA.", cred:"Slide do prof. Luís Alexandre Muehlmann"},
 {k:"tab", h:"Quem faz o quê na forquilha", c:["Enzima","Faz","Analogia"], r:[
   ["DNA helicase","abre a dupla hélice (quebra as ligações de H)","o zíper do casaco"],
   ["SSB","segura as fitas simples abertas","prendedor de varal"],
   ["DNA topoisomerase","corta e reemenda à frente, aliviando a torção","desenrolar o fio do telefone"],
   ["DNA primase","faz o primer de RNA","o pé de apoio"],
   ["DNA polimerase III","alonga as fitas novas","o copista"],
   ["DNA polimerase I","remove o primer de RNA e põe DNA","trocar lápis por caneta"],
   ["DNA ligase","une os fragmentos (última ligação fosfodiéster)","a cola"]]},
{k:"img", src:"img/n-replicossomo.webp", alt:"Replicossomo: helicase, topoisomerase, polimerase III, primase, polimerase I e ligase montadas na forquilha", cap:"O replicossomo inteiro. Vale treinar: cubra os nomes e tente dizer o que cada peça faz.", cred:"Slide do prof. Luís Alexandre Muehlmann"},
 {k:"t", h:"Por que torce", b:"Tente separar os dois fios de uma corda trançada puxando no meio: a parte da frente se enrola cada vez mais. Com o DNA é igual. A <b>helicase</b> abre a hélice e <b>cria</b> torção à frente. A <b>topoisomerase</b> corta o DNA, deixa a torção se soltar e emenda de novo: ela <b>alivia</b> a torção."},
 {k:"pega", b:"Quem <b>gera</b> o estresse torcional é a abertura feita pela <b>helicase</b>. Quem <b>alivia</b> é a <b>topoisomerase</b>. A prova 2022.2 inverteu os dois duas vezes (F). E quem faz o primer é a <b>primase</b>, nunca a DNA polimerase."},
 {k:"q", q:{tipo:"mc", q:"Na figura da forquilha, uma seta aponta para a enzima que fica à frente da forquilha e alivia a torção. Qual é?", o:["DNA helicase","DNA topoisomerase","DNA ligase","DNA primase"], a:1, e:"Topoisomerase: corta e reemenda o DNA para aliviar a torção criada pela abertura.", src:"P4 2023.1"}},
 {k:"t", h:"Por que uma fita sai em pedaços", b:"As duas fitas-molde correm em sentidos opostos, mas a polimerase só monta no sentido 5′→3′. Resultado:<ul><li>numa fita, a polimerase anda no mesmo sentido em que a forquilha abre, e monta tudo de uma vez: é a <b>fita líder</b>;</li><li>na outra, ela anda no sentido contrário e precisa voltar várias vezes, montando <b>pedaços curtos</b>: é a <b>fita atrasada</b>.</li></ul>"},
 {k:"novo", w:"Fragmentos de Okazaki", b:"São os pedaços curtos da fita atrasada. Cada pedaço precisa de um primer novo. Depois, a DNA polimerase I troca o primer de RNA por DNA e a <b>ligase</b> cola os pedaços."},
{k:"img", src:"img/n-lider-atrasada.webp", alt:"Forquilha com a fita líder contínua em cima e a fita atrasada em fragmentos embaixo; seta laranja mostra o sentido da forquilha", cap:"As duas fitas novas crescem de 5′ para 3′. Só a líder anda no mesmo sentido da forquilha.", cred:"Slide do prof. Luís Alexandre Muehlmann"},
 {k:"q", q:{tipo:"vf", s:"Ambas as fitas líder e atrasada do DNA são sintetizadas no sentido 5′→3′.", a:true, e:"Toda síntese de ácido nucleico é 5′→3′. A atrasada só é feita em pedaços.", src:"P4 2022.2"}},
 {k:"t", h:"A polimerase corrige os próprios erros", b:"A DNA polimerase erra cerca de 1 nucleotídeo a cada 10 milhões. Quando percebe um par que não encaixa, ela volta, tira o nucleotídeo errado e põe o certo, como quem apaga uma letra errada na hora. Com essa revisão, o erro cai para cerca de 1 em 10 bilhões. O que escapa é consertado depois (próxima trilha)."},
 {k:"prof", b:"Prova 2023.1, questão 5: um <b>didesoxirribonucleotídeo</b> trifosfato não serve para a DNA polimerase. Por quê? Resposta: ele <b>não tem OH no carbono 3′</b>, grupo necessário para formar a ligação fosfodiéster com o próximo nucleotídeo. A síntese para ali. É a mesma lógica do AZT e do aciclovir."},
 {k:"dia", b:"O antibiótico <b>levofloxacino</b> inibe a topoisomerase das bactérias. Sem alívio da torção, a helicase não consegue continuar abrindo a hélice e a replicação do DNA bacteriano para (prova 2019.2)."},
 {k:"q", q:{tipo:"mc", q:"Um fármaco experimental bloqueia a DNA ligase. Qual etapa da replicação fica sem ser feita?", o:["Abertura da dupla hélice","União dos fragmentos de Okazaki","Síntese dos primers de RNA","Alívio do estresse torcional"], a:1, e:"A ligase faz a última ligação fosfodiéster entre os fragmentos."}}
]},

/* ============ T4 ============ */
{id:"t4", parte:1, titulo:"Danos e reparo do DNA", sub:"Oxidação, desaminação, dímeros de pirimidina e os sistemas de conserto.", pq:"O DNA sofre danos todos os dias. Quando o conserto falha, surgem mutações e câncer.", min:10, cards:[
 {k:"t", h:"O DNA se estraga o tempo todo", b:"Sol forte, fumaça de cigarro e até a água dentro da célula atacam o DNA todos os dias. Cada dano é como uma letra borrada numa receita.<br><br>Se o dano não for consertado antes da próxima cópia, a letra errada passa para as células-filhas: vira uma <b>mutação</b>."},
 {k:"tab", h:"Os quatro danos do slide", c:["Dano","O que vira","Pareia com","Causa"], r:[
   ["Oxidação da guanina","8-oxoguanina","A (em vez de C)","radicais livres, fumaça"],
   ["Desaminação da adenina","hipoxantina","C (em vez de T)","espontânea"],
   ["Desaminação da citosina","uracila","A (em vez de G)","a mais comum"],
   ["Dímero de pirimidina","duas T (ou C) vizinhas soldadas","dobra a hélice","luz ultravioleta"]]},
 {k:"novo", w:"Desaminação", b:"É a perda do grupo amino (–NH₂) de uma base. A citosina que perde o grupo amino vira <b>uracila</b>, e a adenina vira <b>hipoxantina</b>. A base muda de \"letra\" e passa a parear com a base errada."},
{k:"img", src:"img/n-desaminacao-c.webp", alt:"Citosina ganha água, perde NH3 e vira uracila; a citosina pareia com G e a uracila com A", cap:"Sai o grupo amino, entra um oxigênio. A letra muda de C para U e passa a parear com A.", cred:"Slide do prof. Luís Alexandre Muehlmann"},
 {k:"dia", b:"Protetor solar previne câncer de pele porque a luz <b>ultravioleta</b> solda duas pirimidinas vizinhas, formando <b>dímeros de pirimidina</b>. Só bases <b>pirimídicas</b> (T, C, U) sofrem isso. Prova 2019.2 pediu para marcar as moléculas com base suscetível ao UV."},
 {k:"t", h:"Reparo: achar, cortar, preencher, selar", b:"Todo sistema de conserto segue a mesma ideia de quem conserta um texto:<ol><li><b>acha</b> o erro;</li><li><b>corta</b> o trecho estragado;</li><li><b>preenche</b> o buraco usando a outra fita como molde (DNA polimerase I);</li><li><b>sela</b> a emenda (DNA ligase).</li></ol>Isso só funciona porque a informação está guardada em dobro, uma em cada fita."},
 {k:"tab", h:"Sistemas de reparo", c:["Sistema","Para qual problema"], r:[
   ["Correção de malpareamento","base errada que a revisão deixou passar"],
   ["Excinuclease (UvrABC)","danos que distorcem a hélice, como dímeros"],
   ["DNA glicosilase","base danificada (8-oxoG, hipoxantina)"],
   ["Uracila DNA glicosilase","U no DNA (citosina desaminada)"]]},
 {k:"t", h:"Como saber qual fita está errada", b:"Depois da cópia, há um par que não encaixa. Qual das duas letras está errada? Quem errou foi a fita <b>nova</b>.<br><br>A fita-mãe tem pequenas etiquetas químicas, grupos <b>metila</b> (CH₃); a fita nova ainda não ganhou essas etiquetas. O sistema corta sempre a fita <b>sem metila</b>. Nas suas anotações: \"a fita molde é metilada, o que permite identificá-la e corrigir apenas a fita sintetizada\"."},
{k:"img", src:"img/n-semimetilado.webp", alt:"DNA semimetilado: na fita mãe a sequência GATC tem um grupo metil; na fita filha recém-feita, ainda não", cap:"A fita mãe tem a \"etiqueta\" CH₃ no GATC. A fita filha ainda não ganhou a dela, e é nela que o erro é corrigido.", cred:"Slide do prof. Luís Alexandre Muehlmann"},
 {k:"dia", b:"Por que o DNA usa T e não U? A citosina vira uracila sozinha (desaminação). Se o DNA usasse U, a célula não saberia se um U era original ou uma C estragada. Com T, todo U no DNA é sinal de dano."},
 {k:"q", q:{tipo:"vf", s:"Eventuais malpareamentos de bases formados durante a replicação do DNA podem ser corrigidos pela própria DNA polimerase.", a:true, e:"A DNA polimerase faz revisão durante a síntese.", src:"P4 2022.2"}},
 {k:"q", q:{tipo:"mc", q:"Novos alelos surgem por mutação. Qual proteína da replicação, se falhar, pode causar diretamente uma mutação na sequência do DNA?", o:["DNA helicase","SSB","DNA polimerase","DNA topoisomerase"], a:2, e:"A DNA polimerase é quem escolhe e liga os nucleotídeos: um erro dela muda a sequência.", src:"P4 2023.2"}}
]},

/* ============ T5 ============ */
{id:"t5", parte:1, titulo:"Gene, transcrição e processamento", sub:"RNA polimerase, fita codificante, promotor, quepe, splicing e cauda poli-A.", pq:"É o primeiro passo para transformar um gene numa proteína. Mostra como a célula escolhe o que ler e prepara o RNA.", min:18, cards:[
 {k:"t", h:"Comece por aqui", b:"Volte à biblioteca: o livro de receitas (DNA) não sai do núcleo. Para cozinhar, alguém tira a xerox de <b>uma página</b>, ou seja, de um gene.<br><br>Tirar essa xerox, copiando um gene em RNA, é a <b>transcrição</b>. Quem faz a cópia é a <b>RNA polimerase</b>, dentro do núcleo."},
 {k:"t", h:"Transcrição: copiar um gene em RNA", b:"A RNA polimerase abre um trechinho do DNA, lê <b>uma</b> das fitas e monta um RNA que combina com ela:<ul><li>lê a fita no sentido <b>3′→5′</b> e monta o RNA no sentido <b>5′→3′</b>;</li><li>usa ribonucleotídeos (ATP, GTP, CTP, UTP), com <b>U</b> no lugar de T;</li><li><b>não precisa de primer</b>;</li><li>começa no <b>promotor</b> do gene.</li></ul>"},
 {k:"fig", f:"transcricao", cap:"A RNA polimerase abre um trecho, copia uma das fitas e fecha a hélice atrás de si."},
{k:"img", src:"img/n-transcrito.webp", alt:"Duas fitas de DNA e o RNA transcrito: o RNA tem a mesma sequência da fita não molde, com U no lugar de T", cap:"Compare o RNA com a fita de cima: mesma sequência, só que com U no lugar de T. A fita de baixo é a molde, que o professor chama de codificante.", cred:"Slide do prof. Luís Alexandre Muehlmann"},
 {k:"novo", w:"Promotor", b:"É o trecho de DNA logo antes do gene, onde a RNA polimerase se encaixa para começar. Funciona como a marcação \"comece aqui\" no topo da receita."},
 {k:"pega", b:"<b>A palavra \"codificante\" na prova do professor.</b> Gabarito 2022.2 e 2024.1: \"(V) A RNA polimerase lê a fita <b>codificante</b> de um gene, no sentido 3′→5′, produzindo RNA no sentido 5′→3′.\" Gabarito 2023.2: o gene tem <b>apenas uma</b> fita codificante. Para ele, <b>codificante = a fita que a RNA polimerase lê</b> (a molde). Muitos livros usam outro nome; na prova, siga a convenção dele."},
 {k:"tab", h:"Comparando as polimerases", c:["","DNA polimerase","RNA polimerase"], r:[
   ["Copia","o DNA inteiro","um gene, de uma fita"],
   ["Usa","dNTP (com T)","NTP (com U)"],
   ["Primer?","precisa","não precisa"],
   ["Sentido de síntese","5′→3′","5′→3′"],
   ["Começa em","origem de replicação","promotor"]]},
 {k:"q", q:{tipo:"vf", s:"A síntese do RNA ocorre no sentido 3′→5′, e a síntese do DNA no sentido 5′→3′.", a:false, e:"As duas sínteses são 5′→3′. O que é 3′→5′ é a leitura da fita molde.", src:"P4 2022.2"}},
 {k:"tab", h:"Três RNA polimerases nos eucariontes", c:["Enzima","Faz"], r:[["RNA polimerase I","rRNA"],["RNA polimerase II","mRNA"],["RNA polimerase III","tRNA"]]},
 {k:"t", h:"Quem liga e desliga um gene", b:"Um gene não fica copiando o tempo todo. Vários controles funcionam como o interruptor e o dimmer de uma lâmpada:<ul><li>no promotor se prendem os <b>fatores de transcrição</b>, proteínas que deixam a RNA polimerase começar e podem aumentar ou diminuir a cópia;</li><li>trechos distantes também ajudam: <b>enhancers</b> aumentam e <b>silencers</b> diminuem;</li><li>DNA muito enrolado (cromatina <b>compactada</b>) e promotor com <b>metila</b> nas citosinas ficam difíceis de ler, e a transcrição diminui.</li></ul>"},
 {k:"q", q:{tipo:"vf", s:"A metilação do promotor do gene e a compactação da cromatina afetam a transcrição do APOE.", a:true, e:"As duas dificultam o acesso da RNA polimerase e dos fatores de transcrição.", src:"P4 2023.2"}},
 {k:"t", h:"O primeiro RNA ainda não está pronto", b:"O RNA que sai da RNA polimerase II é um rascunho, o <b>transcrito primário</b> (pré-mRNA). Antes de sair do núcleo, ele recebe três acabamentos:<ol><li>um <b>quepe</b> na ponta 5′;</li><li>o <b>splicing</b>, que corta trechos do meio;</li><li>uma <b>cauda poli-A</b> na ponta 3′.</li></ol>"},
 {k:"novo", w:"Quepe 5′", b:"É uma <b>7-metilguanosina</b> (com carga positiva) presa à ponta 5′ do RNA por uma ligação 5′–5′, como um boné (\"quepe\") na cabeça do RNA. Ela é colocada enquanto o RNA ainda está sendo feito: é <b>cotranscricional</b>."},
 {k:"novo", w:"Éxons e íntrons", b:"O gene tem trechos que vão ficar no mRNA, os <b>éxons</b> (de \"exportado\"), e trechos que serão jogados fora, os <b>íntrons</b> (de \"interno\").<br><br>O <b>splicing</b> corta os íntrons e emenda os éxons, como quem edita um vídeo e cola as partes boas."},
 {k:"novo", w:"Cauda poli-A", b:"A ponta 3′ do RNA é cortada e a <b>poli(A) polimerase</b> acrescenta uma fila de muitos adenilatos (AAAA…).<br><br>Quepe e cauda protegem as pontas contra as enzimas que destroem RNA e ajudam o ribossomo a reconhecer o mRNA."},
 {k:"fig", f:"processamento", cap:"Quepe 5′, splicing e cauda poli-A. Embaixo: splicing alternativo."},
{k:"img", src:"img/n-splicing.webp", alt:"Pré-mRNA com éxons azuis e íntrons verdes; depois da emenda sobra só o mRNA maduro com os quatro éxons", cap:"Splicing: os íntrons (verdes) saem e os éxons (azuis) são emendados.", cred:"Slide do prof. Luís Alexandre Muehlmann"},
 {k:"pega", b:"Três armadilhas que já caíram:<ul><li>Quepe <s>pós-transcricional</s> → <b>cotranscricional</b> (2023.1).</li><li>Quepe na extremidade <s>3′</s> → <b>5′</b> (2023.1).</li><li>\"RNA polimerase adiciona à 5′ uma cauda poli-A\" → a cauda vai na <b>3′</b>, feita pela <b>poli(A) polimerase</b> (2023.2).</li></ul>E escreva 7-metilguanosina sem linha (2025.2 colocou \"7′-metilguanosina\" como opção errada)."},
 {k:"t", h:"Splicing alternativo", b:"O mesmo rascunho pode ser editado de jeitos diferentes, guardando um éxon numa versão e pulando o mesmo éxon em outra. Cada edição dá um mRNA maduro diferente e, no fim, uma proteína diferente (uma <b>isoforma</b>).<br><br>É assim que cerca de 20 mil genes humanos dão origem a muito mais proteínas."},
{k:"img", src:"img/n-splicing-alt.webp", alt:"O mesmo pré-mRNA gera três mRNAs maduros diferentes, cada um com uma combinação de éxons", cap:"Um pré-mRNA, três mRNAs maduros. Cada combinação de éxons gera uma proteína diferente.", cred:"Slide do prof. Luís Alexandre Muehlmann"},
 {k:"prof", b:"Prova 2023.2: alelos do gene APOE diferem nos <b>éxons</b>. Por que isso muda a proteína? Porque éxons ficam no mRNA e são traduzidos: diferenças neles mudam a <b>estrutura primária</b> (sequência de aminoácidos). Se a diferença estivesse só em íntrons, as proteínas seriam idênticas. Os mRNAs das isoformas diferem na <b>sequência de códons</b>."},
 {k:"t", h:"Saída do núcleo", b:"O mRNA pronto sai do núcleo pelos <b>poros nucleares</b> e vai para o citosol, onde será lido. O mRNA nunca é produzido no citosol."},
 {k:"q", q:{tipo:"mc", q:"A fita lida pela RNA polimerase é 3′-TACGGA-5′. Qual RNA é produzido?", o:["5′-AUGCCU-3′","5′-TACGGA-3′","5′-ATGCCT-3′","3′-AUGCCU-5′"], a:0, e:"Pares: T→A, A→U, C→G, G→C, G→C, A→U. O RNA é antiparalelo à fita lida: 5′-AUGCCU-3′. ATGCCT tem T, logo é DNA."}}
]},

/* ============ T6 ============ */
{id:"t6", parte:1, titulo:"Tradução e código genético", sub:"Códons, tRNA, ribossomo, sítios A, P e E.", pq:"Aqui a receita do DNA vira a corrente de aminoácidos do Módulo 2. O código genético liga os dois módulos.", min:16, cards:[
 {k:"t", h:"Comece por aqui", b:"O mRNA chegou ao citosol. Ele é uma fila de letras (A, U, G, C), mas a proteína é uma fila de aminoácidos. Como transformar uma coisa na outra?<br><br>É como traduzir um texto de uma língua para outra. A célula tem um dicionário fixo, o <b>código genético</b>, e uma máquina que lê e monta, o <b>ribossomo</b>."},
 {k:"novo", w:"Códon", b:"O ribossomo lê o mRNA de <b>três em três letras</b>. Cada trinca é um <b>códon</b>, e cada códon é uma \"palavra\" do código. Um códon pode significar:<ul><li>um <b>aminoácido</b>;</li><li>o <b>início</b> da tradução: <b>AUG</b> (metionina);</li><li>o <b>fim</b> da tradução: <b>UAA, UAG, UGA</b> (parada, sem aminoácido).</li></ul>"},
 {k:"t", h:"O código genético", b:"Com 4 letras em trincas há 4×4×4 = <b>64 códons</b> para só 20 aminoácidos. Por isso quase todo aminoácido tem mais de um códon (a leucina tem seis). Diz-se que o código é <b>degenerado</b>.<br><br>O código também é <b>universal</b>: vírus, bactérias e humanos usam o mesmo dicionário."},
 {k:"q", q:{tipo:"vf", s:"Os códons do mRNA de um vírus são traduzidos da mesma maneira que os códons de mRNA humano.", a:true, e:"O código genético é universal. Por isso o vírus usa nossos ribossomos e tRNAs.", src:"P4 2023.1"}},
 {k:"novo", w:"tRNA e anticódon", b:"O <b>tRNA</b> é o entregador. Numa ponta ele carrega um <b>aminoácido</b>. Na outra tem o <b>anticódon</b>, uma trinca de ribonucleotídeos que combina com um códon do mRNA.<br><br>Assim, cada tRNA só entrega o seu aminoácido quando encontra o códon certo."},
 {k:"fig", f:"ribossomo", cap:"O ribossomo lendo o mRNA de 5′ para 3′, com os tRNAs nos sítios."},
 {k:"t", h:"Ribossomo", b:"<ul><li>É feito de <b>rRNA e proteínas</b>, em duas partes (subunidades). É uma organela <b>sem membrana</b>.</li><li>Lê o mRNA no sentido <b>5′→3′</b>.</li><li>Tem três vagas para tRNAs: <b>A</b> (chega o tRNA com aminoácido), <b>P</b> (segura a cadeia que está crescendo) e <b>E</b> (sai o tRNA vazio). Para lembrar: A de <b>a</b>minoacil-tRNA (o que chega com aminoácido), P de <b>p</b>eptidil-tRNA (o que segura o peptídeo) e E de <i><b>e</b>xit</i>, \"saída\" em inglês.</li><li>É ele que <b>forma a ligação peptídica</b>. O aminoácido novo entra na ponta <b>C-terminal</b>, e a cadeia cresce de N para C.</li></ul>"},
 {k:"t", h:"As etapas", b:"<ol><li><b>Iniciação</b>: a subunidade menor, o mRNA e o tRNA iniciador se juntam no AUG; depois entra a subunidade maior.</li><li><b>Chegada</b>: o tRNA cujo anticódon combina com o próximo códon entra no sítio A.</li><li><b>Ligação peptídica</b>: a cadeia passa para o aminoácido que acabou de chegar.</li><li><b>Translocação</b>: o ribossomo anda um códon; o tRNA vazio sai pelo E.</li><li><b>Término</b>: quando um códon de parada chega ao sítio A, entra um <b>fator de liberação</b> (não um tRNA) e a cadeia é solta.</li></ol>"},
 {k:"pega", b:"Erros que já caíram: anticódon de <s>2′-desoxirribonucleotídeos</s> (é de ribonucleotídeos); ribossomo lê códons do <s>rRNA</s> (é do mRNA); códon com <s>quatro</s> nucleotídeos (são três); tradução no <s>núcleo</s> (é no citosol); códons delimitam o peptídeo da <s>transcrição</s> (é tradução); ribossomos fazem <s>transcrição</s> (fazem tradução)."},
 {k:"t", h:"Onde acontece", b:"A tradução <b>sempre começa no citosol</b>. Os ribossomos podem ficar <b>soltos no citosol</b> ou <b>presos à membrana do RER</b>. São os mesmos ribossomos: quem decide é a proteína que está sendo feita (trilha 7).<br><br>A <b>mitocôndria</b> também traduz, porque tem ribossomos e tRNAs próprios."},
 {k:"dia", b:"Vacinas de mRNA contra COVID-19 entregam um mRNA que nossos próprios ribossomos traduzem. O SARS-CoV-2 tem RNA fita simples positiva: funciona direto como mRNA no citosol (prova 2025.2). Vários antibióticos (tetraciclina, eritromicina) travam o ribossomo bacteriano."},
 {k:"t", h:"Receita: traduzir um mRNA", b:"<ol><li>Procure o primeiro <b>AUG</b>, lendo de 5′ para 3′.</li><li>A partir dele, separe de três em três.</li><li>Consulte o código para cada trinca.</li><li>Pare no primeiro códon de parada (UAA, UAG ou UGA).</li></ol>O que vem antes do AUG e depois da parada não é traduzido."},
 {k:"q", q:{tipo:"mc", q:"Traduza o mRNA 5′-GCAUGUUCGGAUGGUAAGC-3′.", o:["Met-Phe-Gly-Trp","Ala-Cys-Ser-Asp","Met-Phe-Gly-Trp-Lys","Tyr-Lys-Pro-Thr"], a:0, e:"Comece no primeiro AUG: AUG (Met) UUC (Phe) GGA (Gly) UGG (Trp) UAA (parada). O que vem antes do AUG e depois da parada não é traduzido."}},
 {k:"q", q:{tipo:"vf", s:"Um mesmo aminoácido pode ser codificado por mais de um códon.", a:true, e:"Código degenerado: a leucina tem 6 códons, por exemplo.", src:"P4 2022.2"}}
]},

/* ============ T7 ============ */
{id:"t7", parte:2, titulo:"O endereço das proteínas e o RE", sub:"Sequência sinal, SRP, entrada cotraducional, RER, REL e proteínas de membrana.", pq:"Cada proteína precisa chegar ao lugar certo para funcionar. A sequência sinal funciona como um endereço.", min:18, cards:[
 {k:"t", h:"Comece por aqui", b:"Pense na célula como uma cidade. O <b>núcleo</b> é a prefeitura, com o arquivo das leis (o DNA). O <b>retículo endoplasmático</b> (RE) é a fábrica. O <b>complexo de Golgi</b> é a agência dos Correios. As <b>vesículas</b> são os caminhões de entrega. O <b>lisossomo</b> é a usina de reciclagem. A <b>mitocôndria</b> é a usina de energia.<br><br>Cada prédio tem paredes próprias, as membranas. Esta trilha mostra como cada proteína chega ao prédio certo."},
 {k:"fig", f:"celula", cap:"Uma célula animal desenhada com as organelas que aparecem nesta parte do módulo. Toque para ampliar e use os números da lista."},
 {k:"novo", w:"Lúmen e citosol", b:"<b>Citosol</b> é o líquido da célula, fora das organelas. <b>Lúmen</b> é o espaço de dentro de uma organela com membrana, como o interior do RE ou do Golgi.<br><br>A membrana da organela separa os dois."},
 {k:"fig", f:"rotas", cap:"As rotas das proteínas. Tudo começa nos ribossomos do citosol."},
 {k:"t", h:"Toda tradução começa no citosol", b:"Quase toda proteína começa a ser feita num ribossomo no citosol. Como ela sabe para onde ir? Pelo próprio texto: um trecho de aminoácidos da proteína funciona como o <b>CEP</b> numa carta.<br><br>Proteína <b>sem CEP</b> fica no citosol."},
 {k:"novo", w:"Sequência sinal", b:"É esse trecho de aminoácidos que funciona como endereço. Cada destino tem o seu tipo de sinal, e proteínas de transporte reconhecem cada um."},
 {k:"tab", h:"Sinais (exemplos do slide)", c:["Destino","Sinal"], r:[
   ["Núcleo","trecho com aminoácidos positivos (Lys, Arg)"],
   ["Mitocôndria","hélice positiva no início (N-terminal)"],
   ["Peroxissomo","Ser-Lys-Leu no final"],
   ["Retículo endoplasmático","5 a 10 aminoácidos hidrofóbicos no início"],
   ["Voltar ao RE","KDEL no final"]]},
 {k:"tab", h:"Três jeitos de entrar numa organela", c:["Jeito","Para onde","Quando"], r:[
   ["Pelo poro (proteína dobrada)","núcleo","depois de traduzida"],
   ["Translocador (proteína desenrolada)","RE, mitocôndria, peroxissomo","RE: durante; outros: depois"],
   ["Por vesículas","RE → Golgi → lisossomo, membrana, fora","depois do RE"]]},
 {k:"t", h:"Entrada no RER passo a passo", b:"<ol><li>O ribossomo começa a traduzir no citosol. A primeira parte que sai é o <b>peptídeo sinal</b> do RE, hidrofóbico.</li><li>A <b>SRP</b> (partícula de reconhecimento do sinal) agarra esse sinal, <b>pausa</b> a tradução e leva o conjunto até um receptor na membrana do RE.</li><li>O ribossomo se encaixa num <b>translocador</b>, um canal na membrana. A tradução continua, e a cadeia vai entrando no lúmen enquanto é feita.</li><li>Uma enzima corta o peptídeo sinal.</li></ol>"},
 {k:"fig", f:"srp", cap:"A SRP leva o ribossomo até o RE, e a cadeia entra no lúmen enquanto é traduzida."},
 {k:"novo", w:"Cotraducional e pós-traducional", b:"<b>Cotraducional</b>: a proteína entra na organela <b>durante</b> a tradução, como no RER.<br><b>Pós-traducional</b>: a proteína é feita inteira no citosol e só <b>depois</b> entra. É o caso do núcleo, da mitocôndria e do peroxissomo."},
 {k:"tab", h:"A regra que resolve metade da prova", c:["Passa pelo RER → Golgi","Fica nos ribossomos livres (citosol)"], r:[
   ["proteínas secretadas (insulina, colágeno, anticorpos, enzimas digestivas)","proteínas do citosol"],
   ["proteínas de membrana plasmática (receptores, canais, glicoproteínas)","proteínas nucleares (DNA polimerase, RNA polimerase, histonas, fatores de transcrição)"],
   ["proteínas do lisossomo (hidrolases)","maioria das mitocondriais e todas as peroxissomais"],
   ["proteínas do RE, Golgi e endossomos","proteínas do citoesqueleto"]]},
 {k:"pega", b:"\"Proteínas transmembranares da membrana plasmática são produzidas <s>integralmente no citosol</s>\" é F (2019.2, 2022.2, 2024.1). E \"ribossomos do RER são de um tipo diferente\" é F: é o mesmo estoque."},
 {k:"t", h:"O que o RER faz com as proteínas", b:"Dentro do RER, a proteína recebe acabamento:<ul><li><b>N-glicosilação</b>: um açúcar pronto, com 14 unidades, é preso a uma asparagina;</li><li><b>pontes dissulfeto</b> entre cisteínas;</li><li><b>dobramento</b>, com ajuda de proteínas chamadas <b>chaperonas</b> (BiP, calnexina);</li><li>montagem de proteínas com várias cadeias.</li></ul>"},
 {k:"novo", w:"Chaperona", b:"É uma proteína que ajuda outras proteínas a se dobrarem direito, como alguém que segura o tecido enquanto você dobra um lençol grande. O RER tem muitas chaperonas."},
 {k:"t", h:"Controle de qualidade", b:"Só sai do RE a proteína bem dobrada. A que fica mal dobrada volta para o citosol, ganha uma etiqueta chamada <b>ubiquitina</b> e é destruída no <b>proteassomo</b>, um triturador de proteínas."},
 {k:"fig", f:"proteas", cap:"A proteína mal dobrada volta ao citosol, ganha uma corrente de ubiquitina e é picada pelo proteassomo."},
 {k:"dia", b:"Na <b>fibrose cística</b>, a proteína CFTR (canal de cloreto) sai mal dobrada. O controle de qualidade do RE a retém e ela vai ao proteassomo. Sem o canal na membrana, o muco do pulmão engrossa."},
 {k:"t", h:"Proteínas de membrana", b:"Uma proteína que atravessa a membrana precisa de trechos de cerca de 20 aminoácidos <b>hidrofóbicos</b>, que ficam dentro da camada de gordura da membrana. Esses trechos são colocados na membrana no <b>RER</b>, durante a tradução.<br><br>Os açúcares ficam sempre do lado do lúmen. Como o lúmen corresponde ao lado de fora da célula depois que a vesícula se funde com a membrana, os açúcares das glicoproteínas ficam na <b>face não citosólica</b> (de fora)."},
 {k:"pega", b:"Prova 2023.2: \"a inserção da APP envolve aminoácidos <s>hidrofílicos</s> durante a tradução no <s>complexo de Golgi</s>\" → <b>hidrofóbicos</b>, no <b>RER</b>. E \"porções glicosiladas na face <s>citosólica</s>\" → <b>não citosólica</b>."},
 {k:"tab", h:"RE liso e RE rugoso", c:["","RE rugoso","RE liso"], r:[
   ["Ribossomos","sim, na face citosólica","não"],
   ["Faz","proteínas de secreção, membrana, lisossomo","lipídeos, desintoxicação, estoque de Ca²⁺"],
   ["Célula típica","pâncreas exócrino (60% da membrana)","hepatócito (16%)"]]},
 {k:"fig", f:"rerel", cap:"O rugoso tem esse nome por causa dos ribossomos presos do lado de fora. O liso é uma rede de tubos sem ribossomos."},
 {k:"q", q:{tipo:"vf", s:"O início da tradução do mRNA da APP expõe um peptídeo sinal, que liga a SRP e direciona o complexo de tradução ao retículo endoplasmático rugoso.", a:true, e:"É a entrada cotraducional no RER.", src:"P4 2023.2"}},
 {k:"q", q:{tipo:"mc", q:"Qual destas proteínas é traduzida inteira em ribossomos livres no citosol?", o:["Insulina","Colágeno","DNA polimerase nuclear","Receptor da membrana plasmática"], a:2, e:"Proteínas nucleares são feitas no citosol e entram no núcleo pelo poro. As outras passam pelo RER."}}
]},

/* ============ T8 ============ */
{id:"t8", parte:2, titulo:"Golgi, vesículas, endossomos e lisossomos", sub:"Glicosilação, secreção, endocitose e digestão dentro da célula.", pq:"É o caminho das proteínas que saem da célula e a forma como a célula come e digere o que entra.", min:18, cards:[
 {k:"t", h:"Comece por aqui", b:"A proteína saiu do RER. Agora ela precisa chegar ao destino final: a membrana, o lado de fora da célula ou o lisossomo. Quem faz essa entrega são as <b>vesículas</b>, e quem separa os pacotes é o <b>complexo de Golgi</b>, a agência dos Correios da célula."},
 {k:"novo", w:"Vesícula", b:"É uma bolinha de membrana que carrega carga de um lugar a outro. Ela brota de uma membrana, viaja e se funde com a membrana de destino. O que estava dentro dela continua do lado de dentro (no lúmen) durante toda a viagem."},
 {k:"t", h:"Os caminhões andam em trilhos", b:"As vesículas viajam <b>sobre microtúbulos</b>, puxadas por proteínas motoras (trilha 10). Para brotar, a vesícula ganha uma capa de proteína (clatrina, COPI ou COPII).<br><br>Do RER para o Golgi, as proteínas vão <b>dentro de vesículas</b>. Nunca soltas no citosol."},
 {k:"fig", f:"vesic", cap:"A vida de uma vesícula em quatro passos: brota com uma capa de proteínas, perde a capa, viaja sobre o microtúbulo e se funde com a membrana de destino."},
 {k:"fig", f:"golgi", cap:"A face cis recebe do RE. A face trans despacha."},
 {k:"t", h:"Complexo de Golgi", b:"É uma pilha de sacos achatados (cisternas), cada um com suas enzimas, como as estações de uma linha de montagem. A carga entra pela face <b>cis</b> e sai pela face <b>trans</b>.<br><br>O Golgi é o principal lugar de <b>fabricação de açúcares</b> da célula. Nele acontecem:<ul><li><b>O-glicosilação</b> (açúcar preso a serina ou treonina);</li><li>edição dos açúcares que vieram do RE;</li><li><b>sulfatação</b> e <b>fosforilação</b> (a manose-6-fosfato é a etiqueta das enzimas que vão para o lisossomo);</li><li><b>separação e envio</b> para o lisossomo, a membrana ou as vesículas de secreção.</li></ul>"},
 {k:"pega", b:"<ul><li>N-glicosilação começa no <b>RER</b>; O-glicosilação é no <b>Golgi</b>. \"RER faz O-glicosilação\" = F.</li><li>Golgi <b>não tem ribossomos</b> e não traduz nada.</li><li>Golgi <b>não</b> manda proteínas para o citosol nem para o núcleo, e <b>não</b> produz ácidos nucleicos.</li></ul>"},
 {k:"t", h:"Secreção", b:"Mandar uma proteína para fora da célula pode ser feito de dois jeitos:<ul><li><b>Regulada</b>: a proteína fica guardada em <b>vesículas secretórias</b> até chegar um sinal. A insulina fica guardada até o açúcar do sangue subir.</li><li><b>Constitutiva</b>: vesículas saem do Golgi e se fundem com a membrana o tempo todo, sem guardar nada. Por isso existem proteínas secretadas que não passam por vesículas secretórias (2019.2, V).</li></ul>"},
 {k:"tab", h:"Entrar e sair da célula", c:["Processo","Direção","Exemplo"], r:[
   ["Exocitose","vesícula funde e solta o conteúdo para fora","insulina, neurotransmissor"],
   ["Endocitose","membrana dobra para dentro e forma vesícula","LDL, entrada de vírus"],
   ["Fagocitose","endocitose de partícula grande","neutrófilo engolindo bactéria"]]},
 {k:"fig", f:"exoendo", cap:"Na exocitose a vesícula se funde e a carga sai. Na endocitose a membrana afunda, ganha uma capa e se fecha numa vesícula que segue para o endossomo."},
 {k:"dia", b:"A formação das vesículas de endocitose depende dos <b>filamentos de actina</b> logo abaixo da membrana (prova 2025.2). Depois a vesícula viaja sobre <b>microtúbulos</b>."},
 {k:"novo", w:"Endossomo", b:"É uma estação de triagem: um conjunto de vesículas entre a membrana e o Golgi. O <b>endossomo inicial</b> recebe o que entrou por endocitose e o que veio do Golgi, e decide o destino de cada coisa."},
 {k:"fig", f:"endossomo", cap:"O endossomo inicial recebe de fora e do Golgi e decide o destino."},
 {k:"t", h:"Três destinos no endossomo", b:"<ol><li>seguir para o <b>endossomo tardio</b> e depois para o <b>lisossomo</b>, onde é digerido;</li><li>voltar ao <b>Golgi</b>;</li><li>voltar para a <b>membrana plasmática</b> (reciclagem): receptores e transportadores são reaproveitados.</li></ol>"},
 {k:"pega", b:"Prova 2023.1: \"o sistema endossomal recebe vesículas de endocitose, mas <s>não envia</s> vesículas à membrana plasmática\" é F: ele envia (reciclagem). Prova 2023.2: a APP chega ao endossomo vindo do <b>Golgi</b>, não direto do RE."},
 {k:"t", h:"Lisossomos", b:"O lisossomo é o estômago da célula. Lá dentro ficam as <b>hidrolases ácidas</b>, enzimas que quebram quase tudo usando água: proteases, nucleases, lipases, glicosidases, fosfatases.<br><br>Essas enzimas só funcionam em <b>pH ácido (cerca de 5)</b>. Uma <b>bomba de H⁺</b>, que gasta ATP, mantém o lisossomo ácido. Se uma enzima vazar para o citosol (pH 7,2), ela quase não funciona: é uma proteção para a célula."},
 {k:"t", h:"De onde vêm as enzimas do lisossomo", b:"As hidrolases são feitas no <b>RER</b>, ganham a etiqueta de manose-6-fosfato no <b>Golgi</b> e chegam ao lisossomo pelo endossomo. O material a ser digerido chega por endocitose, fagocitose e autofagia (a célula digerindo partes velhas dela mesma)."},
 {k:"fig", f:"lisos", cap:"A bomba de prótons gasta ATP para encher o lisossomo de H⁺. Com o pH perto de 5, as hidrolases ácidas trabalham e cortam o que chega."},
 {k:"pega", b:"pH do lisossomo <s>básico</s> → ácido. Lisossomo <s>tem cadeia transportadora</s> / <s>produz ATP</s> → isso é mitocôndria. E na prova 2019.2 \"enzimas lisossomais podem ser secretadas\" foi marcado F: no esquema dele, elas vão do Golgi ao lisossomo."},
 {k:"dia", b:"Doenças de depósito lisossômico: falta uma hidrolase e o material se acumula. Na <b>doença de Tay-Sachs</b>, um gangliosídeo se acumula nos neurônios."},
 {k:"q", q:{tipo:"vf", s:"Moléculas da membrana plasmática podem ser endocitadas, enviadas aos endossomos iniciais e retornarem à membrana plasmática.", a:true, e:"É a reciclagem pelo sistema endossomal.", src:"P4 2019.2"}},
 {k:"q", q:{tipo:"mc", q:"Uma glicoproteína viral precisa ganhar O-glicosilação e sulfatação. Onde isso acontece?", o:["No citosol","No RER","No complexo de Golgi","No lisossomo"], a:2, e:"O-glicosilação, sulfatação e fosforilação de proteínas são feitas por enzimas do Golgi."}}
]},

/* ============ T9 ============ */
{id:"t9", parte:2, titulo:"Núcleo, mitocôndria e peroxissomo", sub:"Envelope nuclear, poros, produção de ATP e DNA mitocondrial.", pq:"O núcleo guarda o DNA e a mitocôndria produz o ATP. Liga o DNA à energia da célula.", min:14, cards:[
 {k:"t", h:"Comece por aqui", b:"Três organelas desta trilha têm papéis bem diferentes: o <b>núcleo</b> guarda o DNA, a <b>mitocôndria</b> produz a maior parte da energia (ATP) e o <b>peroxissomo</b> quebra algumas moléculas e destrói água oxigenada."},
 {k:"fig", f:"nucleo", cap:"O envelope nuclear tem duas membranas; a externa continua na membrana do RER."},
 {k:"novo", w:"Envelope nuclear", b:"É a parede do núcleo. Ela é feita de <b>duas membranas</b>:<ul><li>a <b>externa</b> é contínua com a membrana do <b>RER</b> e tem ribossomos;</li><li>entre as duas fica o <b>espaço perinuclear</b>, contínuo com o lúmen do RE.</li></ul>"},
 {k:"t", h:"Poros e lâmina", b:"<ul><li>Os <b>poros nucleares</b> são portões que atravessam as duas membranas. Eles controlam o que entra (proteínas com sinal nuclear) e o que sai (mRNA, subunidades do ribossomo).</li><li>A <b>lâmina nuclear</b> é uma rede de filamentos intermediários (laminas) por dentro da membrana interna. Dá resistência ao núcleo.</li></ul>No núcleo acontecem a replicação, a transcrição e o processamento do RNA."},
 {k:"pega", b:"Escreva com precisão: \"a membrana <b>externa</b> do envelope nuclear é contínua à do RER\" (2022.2, V). Na 2019.2, a frase genérica \"a membrana nuclear é contínua ao RER\" foi marcada F. E na 2019.2, \"o RER tem membrana interna e externa\" foi F: quem tem duas membranas é o envelope nuclear."},
 {k:"prof", b:"Prova 2019.2, questão 4: \"Como acontecem a tradução e o direcionamento das proteínas envolvidas na transcrição?\" Resposta: a transcrição ocorre no núcleo, então são proteínas nucleares. Elas são traduzidas inteiras no citosol e importadas pelos poros nucleares, porque têm sequência sinal para o núcleo."},
 {k:"t", h:"Mitocôndria: a usina", b:"A mitocôndria \"queima\" moléculas que vieram de carboidratos, gorduras e aminoácidos e usa essa energia para fazer <b>ATP</b>. Ela tem duas membranas; a interna é dobrada em <b>cristas</b>, para caber mais maquinário."},
 {k:"fig", f:"mito", cap:"A cadeia transportadora fica na membrana interna, dobrada em cristas."},
 {k:"t", h:"Como a usina funciona", b:"Pense numa represa com uma turbina:<ol><li>Na <b>matriz</b> (o miolo), o ciclo do ácido cítrico solta CO₂ e elétrons (no NADH).</li><li>A <b>cadeia transportadora de elétrons</b>, na <b>membrana interna</b>, usa esses elétrons para bombear H⁺ para o espaço entre as membranas, enchendo a represa. No fim, os elétrons se juntam ao O₂ e formam <b>H₂O</b>.</li><li>O H⁺ volta pela <b>ATP sintase</b>, que gira como uma turbina e fabrica ATP.</li></ol>"},
 {k:"fig", f:"cadeia", cap:"Os elétrons do NADH passam pelos complexos I, III e IV até o oxigênio. No caminho, os complexos bombeiam H⁺ para o espaço intermembranar. O H⁺ volta pela ATP sintase, que gira e faz ATP. A faixa amarela é a membrana interna."},
 {k:"t", h:"Mitocôndria tem DNA próprio", b:"<ul><li>Tem DNA próprio, <b>fita dupla</b> e circular.</li><li>Tem ribossomos e tRNAs próprios: faz <b>replicação, transcrição e tradução</b>.</li><li>Fabrica <b>algumas</b> das suas proteínas. A maioria vem do citosol, com sinal mitocondrial.</li></ul>"},
 {k:"pega", b:"<ul><li>\"Todas as proteínas mitocondriais são produzidas no citosol\" = F.</li><li>\"Mitocôndrias produzem todas as proteínas de que precisam\" = F.</li><li>\"DNA mitocondrial é fita simples\" = F.</li><li>Cadeia transportadora na membrana <s>externa</s> = F.</li><li>Peroxissomos e lisossomos <b>não</b> têm cadeia transportadora.</li></ul>"},
 {k:"t", h:"Peroxissomo", b:"O peroxissomo quebra moléculas como ácidos graxos de cadeia muito longa e destrói a <b>água oxigenada</b> (H₂O₂) que se forma nessas reações. Suas proteínas são feitas no <b>citosol</b> e entram depois de prontas (sinal Ser-Lys-Leu no final). Na prova 2019.2, \"proteínas de peroxissomo são produzidas no RER\" foi F."},
 {k:"dia", b:"O <b>cianeto</b> mata porque bloqueia o complexo IV: os elétrons não chegam ao O₂, a cadeia para, a represa de H⁺ esvazia e a ATP sintase para de fazer ATP, mesmo com oxigênio no sangue."},
 {k:"q", q:{tipo:"vf", s:"Mitocôndrias reduzem o oxigênio à H₂O, oxidando moléculas derivadas de substratos energéticos como lipídios, carboidratos e aminoácidos.", a:true, e:"O O₂ é o aceptor final de elétrons da cadeia.", src:"P4 2019.2"}},
 {k:"q", q:{tipo:"mc", q:"Onde ficam as proteínas da cadeia transportadora de elétrons?", o:["Membrana externa da mitocôndria","Membrana interna da mitocôndria","Matriz do lisossomo","Membrana do peroxissomo"], a:1, e:"Na membrana interna, dobrada em cristas para caber mais complexos."}}
]},

/* ============ T10 ============ */
{id:"t10", parte:3, titulo:"Citoesqueleto", sub:"Filamentos de actina, filamentos intermediários e microtúbulos.", pq:"O citoesqueleto dá forma à célula, move as vesículas e separa os cromossomos na divisão.", min:16, cards:[
 {k:"t", h:"Comece por aqui", b:"Uma barraca de camping fica de pé por causa das varetas. Tire as varetas e ela desaba.<br><br>A célula também tem varetas por dentro: uma rede de <b>fios de proteína</b> chamada <b>citoesqueleto</b>. Mas, diferente das varetas da barraca, esses fios são montados e desmontados o tempo todo."},
 {k:"t", h:"O que o citoesqueleto faz", b:"<ul><li><b>Organiza</b> o interior da célula: separa os cromossomos na divisão e coloca cada organela no lugar.</li><li>Dá <b>forma</b> à célula: o neurônio com seus prolongamentos longos, por exemplo.</li><li>Permite <b>movimento</b>: o neutrófilo correndo atrás de uma bactéria.</li></ul>É <b>dinâmico</b>: os filamentos são montados e desmontados sem parar, como as formigas que fazem uma ponte com o corpo e depois a desfazem."},
 {k:"fig", f:"citoesq", cap:"Os três tipos de filamento, do mais fino ao mais grosso."},
 {k:"tab", h:"As três famílias", c:["","Actina","Intermediários","Microtúbulos"], r:[
   ["Subunidade","actina (globular)","queratina, vimentina...","dímero α/β-tubulina (globular)"],
   ["Diâmetro","~7 nm","~10 nm","~25 nm, tubo oco"],
   ["Nucleotídeo","ATP","nenhum","GTP"],
   ["Polaridade + e −","sim","não","sim"],
   ["Função","forma e movimento","resistência mecânica","organelas, transporte, fuso"]]},
 {k:"dia", b:"Frase das suas anotações: <b>actina forma a célula e faz o movimento; o intermediário faz a resistência mecânica; os microtúbulos organizam e transportam organelas.</b>"},
 {k:"t", h:"Microtúbulos: os trilhos", b:"O microtúbulo é um tubo oco feito de uma peça dupla, o par <b>α-tubulina + β-tubulina</b>, que se liga a GTP. Os pares se enfileiram, e <b>13</b> fileiras lado a lado fecham o tubo.<br><br>Os microtúbulos nascem no <b>centrossomo</b>, perto do núcleo. A ponta <b>−</b> fica presa ali, e a ponta <b>+</b> cresce em direção à borda da célula."},
 {k:"t", h:"Para que servem os trilhos", b:"<ul><li>São os <b>trilhos</b> por onde viajam vesículas e organelas, puxadas pelas proteínas motoras <b>cinesina</b> e <b>dineína</b>, que gastam ATP.</li><li>Formam o <b>fuso mitótico</b>, que separa os cromossomos na divisão.</li><li>Posicionam e seguram as organelas.</li></ul>Nos neurônios, a proteína <b>tau</b> estabiliza os microtúbulos."},
 {k:"fig", f:"microtub", cap:"O microtúbulo cresce pela ponta +, onde fica a tubulina com GTP. A cinesina leva a carga para a ponta +, e a dineína leva para a ponta −, perto do centrossomo."},
 {k:"prof", b:"Prova 2024.1, questão 4: \"Descreva a estrutura X em nível molecular.\" Microtúbulo: <b>polímero tubular das proteínas globulares α- e β-tubulina</b>. Estrutura Y (forma projeções de membrana): filamento de actina, <b>polímero da proteína globular actina</b>."},
 {k:"pega", b:"A pegadinha mais repetida do módulo: <b>vesículas andam sobre microtúbulos</b>. Não sobre filamentos intermediários (2023.1), nem sobre actina (2023.1, 2023.2). Também já caiu: microtúbulo feito de <s>actina e tubulina</s>; tau ligada a <s>filamentos intermediários</s>; microtúbulo <s>permanente</s> (é dinâmico); citoesqueleto chamado de <s>componente da matriz extracelular</s>."},
 {k:"t", h:"Filamentos de actina", b:"São os mais finos (cerca de 7 nm): duas fileiras de actina enroladas, ligadas a ATP, com ponta + e ponta −. Aparecem:<ul><li>no <b>córtex</b>, uma camada logo abaixo da membrana, que dá forma e firmeza;</li><li>nas <b>microvilosidades</b> do intestino;</li><li>no <b>movimento ameboide</b>: a actina cresce na frente da célula e empurra a membrana;</li><li>na <b>contração muscular</b>, junto com a miosina;</li><li>nas <b>junções aderentes</b> e na formação das <b>vesículas de endocitose</b>.</li></ul>"},
 {k:"t", h:"Filamentos intermediários", b:"Têm cerca de 10 nm e são como uma corda trançada: várias fibras enroladas umas nas outras. Por serem montados com peças em sentidos opostos, <b>não têm ponta + nem −</b>. Não usam nucleotídeo e quase não se desmontam.<br><br>Função: <b>resistência mecânica</b>, como os cabos de aço de uma ponte. Tipos: <b>queratinas</b> (pele), <b>vimentina</b> (fibroblastos, músculo), <b>neurofilamentos</b> (neurônios) e <b>laminas nucleares</b> (núcleo)."},
 {k:"fig", f:"interm", cap:"Como uma corda: fios finos se enrolam em fios mais grossos até formar o filamento de cerca de 10 nm. Não há nucleotídeo nessa montagem."},
 {k:"t", h:"Montar e desmontar: formas T e D", b:"A peça solta carrega um trifosfato (tubulina com GTP, actina com ATP): é a <b>forma T</b>, que encaixa bem no filamento. Depois de entrar, o nucleotídeo perde um fosfato (GTP vira GDP, ATP vira ADP): é a <b>forma D</b>, que se solta com mais facilidade.<br><br>A ponta <b>+</b> cresce mais rápido. Atenção: + e − são <b>nomes das pontas</b>, não cargas elétricas."},
 {k:"fig", f:"actinaTD", cap:"Na ponta + entra actina ligada a ATP (forma T). Com o tempo o ATP vira ADP (forma D), e a forma D se solta pela ponta −."},
 {k:"dia", b:"Na <b>doença de Alzheimer</b>, a tau recebe fosfato demais e forma emaranhados. Os microtúbulos perdem a estabilidade e o <b>transporte de vesículas</b> nos neurônios falha (2023.2). A <b>colchicina</b> (gota) impede a montagem dos microtúbulos; <b>paclitaxel</b> e <b>vincristina</b> travam o fuso e param a divisão de células de câncer."},
 {k:"q", q:{tipo:"vf", s:"O transporte de vesículas, como as contendo proteínas e neurotransmissores, será afetado pelo mau funcionamento da tau.", a:true, e:"Tau estabiliza microtúbulos, que são os trilhos das vesículas.", src:"P4 2023.2"}},
 {k:"q", q:{tipo:"mc", q:"Qual componente do citoesqueleto dá forma e dinâmica à membrana plasmática, formando projeções de membrana?", o:["Microtúbulos","Filamentos intermediários","Filamentos de actina","Glicosaminoglicanos"], a:2, e:"Actina: córtex, microvilosidades, lamelipódios.", src:"P4 2024.1"}}
]},

/* ============ T11 ============ */
{id:"t11", parte:3, titulo:"Junções celulares e matriz extracelular", sub:"Ocludente, aderente, desmossomo, GAGs e proteoglicanos.", pq:"As junções e a matriz prendem as células e formam os tecidos. Usa os carboidratos e as proteínas dos módulos anteriores.", min:16, cards:[
 {k:"t", h:"Comece por aqui", b:"Num muro de tijolos, a força vem de dois lugares: dos tijolos colados uns nos outros e da argamassa entre eles.<br><br>Nos tecidos acontece algo parecido. As células se prendem umas às outras por <b>junções</b>, e ficam apoiadas numa rede de moléculas por fora delas, a <b>matriz extracelular</b>."},
 {k:"t", h:"Dois jeitos de montar um tecido", b:"<ul><li><b>Epitélio</b> (pele, intestino): células coladas umas nas outras, quase sem matriz entre elas, apoiadas numa camada fina chamada <b>lâmina basal</b>. Quem aguenta a força são as junções ligadas ao citoesqueleto.</li><li><b>Tecido conjuntivo</b> (derme, tendão): células espalhadas no meio de muita matriz, com fibras de colágeno. Quem aguenta a força é a própria matriz.</li></ul>"},
 {k:"fig", f:"juncoes", cap:"As junções de uma célula epitelial, do topo (apical) até a base."},
 {k:"tab", h:"Junções", c:["Junção","Proteína","Liga-se a","Para quê"], r:[
   ["Ocludente","claudinas, ocludinas","—","veda o espaço entre células"],
   ["Aderente","caderinas","actina","cinturão que une as células"],
   ["Desmossomo","caderinas","filamentos intermediários","rebite célula–célula"],
   ["Comunicante (gap)","conexinas","—","canal entre citosóis vizinhos"],
   ["Hemidesmossomo","integrinas","filamentos intermediários","prende a célula à lâmina basal"]]},
 {k:"t", h:"Receita para não confundir", b:"<ol><li>Qual filamento? Actina = <b>aderente</b>. Intermediário = desmossomo ou hemidesmossomo.</li><li>Prende com quem? Com outra célula = <b>desmossomo</b> (caderinas). Com a matriz = <b>hemidesmossomo</b> (integrinas).</li><li>\"Hemi\" quer dizer metade: só um lado é célula.</li></ol>Ocludente, aderente e desmossomo, de cima para baixo, formam o <b>complexo juncional</b>."},
 {k:"fig", f:"desmos", cap:"O desmossomo de perto: caderinas seguram uma célula na outra, e as placas do lado de dentro prendem os filamentos intermediários."},
 {k:"dia", b:"No <b>pênfigo</b>, anticorpos atacam uma caderina do desmossomo e a pele forma bolhas. No intestino, a <b>junção ocludente</b> impede a glicose absorvida de voltar entre as células e mantém o SGLT1 no topo e o GLUT2 na base."},
 {k:"novo", w:"Matriz extracelular (MEC)", b:"É a rede de moléculas <b>fora</b> das células, no espaço entre elas, como a argamassa entre os tijolos. É feita de proteínas (colágeno, elastina, fibronectina, laminina), glicoproteínas, proteoglicanos e glicosaminoglicanos."},
 {k:"t", h:"O que a MEC faz", b:"<ul><li>Dá <b>suporte</b>, elasticidade, resistência e coesão ao tecido.</li><li>Regula a adesão, a migração, a multiplicação e a diferenciação das células.</li><li>Guarda fatores de crescimento e ajuda na regeneração.</li></ul>As células se prendem à MEC por <b>integrinas</b>. As <b>metaloproteinases (MMPs)</b> desmontam e remodelam a MEC. Alterações na MEC contribuem para fibrose e câncer."},
 {k:"prof", b:"Na prova 2023.1, 10 das 11 afirmações sobre MEC eram <b>V</b>. A única F trocou o centro do proteoglicano por ácido hialurônico. Leia a MEC procurando a palavra trocada, sem medo de marcar V."},
 {k:"novo", w:"Glicosaminoglicano (GAG)", b:"É uma corrente longa de açúcares com <b>carga negativa</b> (aniônico), que pode ter grupos sulfato ou não. Por serem negativos, os GAGs atraem muita água e formam um gel. Exemplos: sulfato de heparana, sulfato de condroitina.<br><br>O <b>ácido hialurônico</b> (hialuronato) é um GAG <b>sem sulfato</b>."},
 {k:"novo", w:"Proteoglicano", b:"É uma <b>proteína central</b> com várias correntes de GAG presas a ela, como uma escova de garrafa: o cabo é a proteína, as cerdas são os GAGs. Fica na MEC e na membrana plasmática.<br><br>Vários proteoglicanos (como o agrecano) presos a uma molécula longa de hialuronato formam um <b>agregado</b>."},
 {k:"fig", f:"mec", cap:"Agregado de proteoglicanos: proteínas centrais com GAGs presas a um ácido hialurônico."},
 {k:"pega", b:"<ul><li>Núcleo do proteoglicano de <s>ácido hialurônico</s> → <b>proteína</b> (2023.1).</li><li>GAG feito de <s>proteínas sulfatadas e carboidratos catiônicos</s> → carboidratos aniônicos (2023.2).</li><li>Sulfato com carga <s>positiva</s> → negativa (2023.2).</li><li><s>Proteases</s> degradam GAG cortando ligações peptídicas → proteases cortam <b>proteínas</b> (2023.2).</li><li>GAG como componente do <s>citoesqueleto</s> → da MEC (2024.1).</li></ul>"},
 {k:"dia", b:"Vários vírus usam o <b>sulfato de heparana</b> da superfície celular como apoio para se prender: herpes (2024.1) e SARS-CoV-2 (2025.2)."},
 {k:"q", q:{tipo:"vf", s:"Proteoglicanos são formados por uma proteína central, à qual são ligadas várias unidades de glicosaminoglicanos.", a:true, e:"Definição de proteoglicano.", src:"P4 2023.2"}},
 {k:"q", q:{tipo:"mc", q:"Um componente da MEC é um heteropolissacarídeo sulfatado aniônico que facilita a ligação do vírus. Ele pertence a qual classe?", o:["Glicoproteínas","Glicosaminoglicanos","Filamentos intermediários","Glicerofosfolipídeos"], a:1, e:"Heteropolissacarídeo sulfatado e aniônico = GAG (ex.: sulfato de heparana).", src:"P4 2025.2"}}
]},

/* ============ T12 ============ */
{id:"t12", parte:3, titulo:"Casos de prova: fármacos e vírus", sub:"AZT, aciclovir, 5-FU, gemcitabina e como cada vírus usa a célula.", pq:"Junta o módulo inteiro: cada remédio ou vírus mexe num passo que você já estudou, da replicação à tradução.", min:14, cards:[
 {k:"t", h:"Como o professor monta a P4", b:"Toda prova recente tem um tema e muitas afirmações de V ou F, mais perguntas curtas:<ul><li>2019.2: quadro de moléculas (fármacos)</li><li>2022.2: V ou F direto</li><li>2023.1: rotavírus</li><li>2023.2: doença de Alzheimer</li><li>2024.1: herpes simplex</li><li>2025.2: COVID-19</li></ul>Para cada processo, saiba <b>onde ocorre</b>, <b>quem faz</b> e <b>em que sentido</b>. Quase toda afirmação F troca um desses três."},
 {k:"t", h:"Remédios que imitam tijolos", b:"Vários remédios contra vírus e câncer funcionam como um tijolo falso. A polimerase pensa que é um nucleotídeo de verdade e o encaixa na fita. Só que o tijolo falso não tem onde prender o próximo (falta o OH no C3′), e a fita para de crescer."},
 {k:"tab", h:"Fármacos que já caíram", c:["Fármaco","O que é","Por que funciona"], r:[
   ["Didesoxinucleotídeo","nucleotídeo sem OH no 3′","sem 3′-OH não forma a próxima fosfodiéster: a síntese para"],
   ["AZT (zidovudina)","análogo de timidina","bloqueia a transcriptase reversa do HIV"],
   ["Aciclovir","análogo de nucleosídeo (guanina, púrica)","vira trifosfato só na célula infectada e trava o DNA viral"],
   ["Gemcitabina","desoxicitidina com 2 F no C2′ (nucleosídeo, pirimídica)","inibe a síntese de desoxirribonucleotídeos: bloqueia o DNA"],
   ["5-fluorouracil","base pirimídica modificada","inibe a síntese de dTMP: bloqueia o DNA, mata células na fase S"],
   ["Levofloxacino","inibidor de topoisomerase","a replicação bacteriana para"],
   ["Colchicina, vincristina, paclitaxel","agem na tubulina","sem microtúbulos dinâmicos, sem fuso"]]},
 {k:"t", h:"Aciclovir em detalhe (2024.1)", b:"<ul><li>Tem <b>guanina</b> (base púrica), que faz <b>3 ligações de H com citosina</b>.</li><li>No lugar do açúcar tem só uma <b>cadeia aberta</b>: não tem fosfato (é um análogo de <b>nucleosídeo</b>) e não tem <b>OH no 3′</b>.</li><li>Só a <b>timidina quinase do vírus</b> começa a colocar fosfatos nele. Células sem vírus não o ativam.</li><li>A DNA polimerase do vírus usa a forma com três fosfatos (ACV-TP), prende ao 3′ do DNA e libera <b>PPi</b>. Sem 3′-OH, a fita não cresce mais.</li></ul>"},
 {k:"q", q:{tipo:"vf", s:"A síntese do DNA é interrompida pela adição do aciclovir porque esta molécula não possui a hidroxila na posição 2′.", a:false, e:"Falta a hidroxila na posição 3′, que faria a próxima ligação fosfodiéster.", src:"P4 2024.1"}},
 {k:"tab", h:"Cada vírus, um caminho", c:["Vírus","Genoma","O que cai"], r:[
   ["Rotavírus","RNA fita dupla","replica no citosol; não usa DNA polimerase nem DNA helicase"],
   ["SARS-CoV-2","RNA fita simples positiva","funciona como mRNA: traduzido direto no citosol; tem quepe 5′ e cauda poli-A"],
   ["HIV","RNA","transcriptase reversa faz DNA a partir do RNA"],
   ["Herpes (HSV)","DNA fita dupla","entra no núcleo pelos poros; replica no núcleo; glicoproteínas passam por RE e Golgi"]]},
 {k:"t", h:"O que todo vírus usa da célula", b:"O vírus não tem fábrica própria. Ele usa a da célula:<ul><li><b>ribossomos e tRNAs</b> humanos, no citosol (o código é universal);</li><li><b>RER e Golgi</b> para as proteínas de membrana e glicoproteínas do vírus, com sequência sinal;</li><li><b>sinal de localização nuclear</b> para as proteínas que vão ao núcleo;</li><li><b>microtúbulos</b> para transportar vesículas e <b>endocitose</b> (com actina) para entrar;</li><li><b>mitocôndrias</b> para a energia;</li><li><b>sulfato de heparana</b> (GAG) e receptores para se prender à célula.</li></ul>"},
 {k:"pega", b:"\"No caso de vírus, o pareamento de bases é diferente, podendo ocorrer entre adenina e guanina\" = F. \"Os códons dos vírus codificam aminoácidos diferentes\" = F. O vírus segue as mesmas regras de química e o mesmo código."},
 {k:"q", q:{tipo:"vf", s:"A replicação do material genético do rotavírus, que é RNA, necessita de DNA polimerase e DNA helicase.", a:false, e:"RNA viral é copiado por RNA polimerase dependente de RNA; não precisa das enzimas de DNA.", src:"P4 2023.1"}},
 {k:"q", q:{tipo:"mc", q:"A gemcitabina inibe a síntese de desoxirribonucleotídeos. Uma célula tratada fica sem conseguir sintetizar:", o:["DNA","RNA","proteínas","lipídeos"], a:0, e:"Desoxirribonucleotídeos são os tijolos do DNA.", src:"P4 2019.2"}}
]}
];
