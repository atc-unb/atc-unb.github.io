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
{id:"t1", parte:1, titulo:"Nucleotídeos: os tijolos", sub:"Fosfato, pentose e base. Purinas, pirimidinas e os nomes.", min:12, cards:[
 {k:"t", h:"A grande ideia: o dogma central", b:"Pense numa biblioteca com um livro de receitas raro. O livro original nunca sai de lá. Quem quer cozinhar tira uma <b>xerox</b> da página certa e leva para a cozinha. Na célula, o livro é o <b>DNA</b> (guardado no núcleo), a xerox é o <b>RNA</b> e o bolo pronto é a <b>proteína</b>."},
 {k:"fig", f:"dogma", cap:"Setas cheias: o caminho de toda célula. Tracejada: caso especial de alguns vírus (HIV)."},
 {k:"tab", h:"Os processos do dogma", c:["Processo","De → para","Quem faz","Onde (célula humana)"], r:[
   ["Replicação","DNA → DNA","DNA polimerase","núcleo (fase S)"],
   ["Transcrição","DNA → RNA","RNA polimerase","núcleo"],
   ["Tradução","RNA → proteína","ribossomo","citosol (livre ou no RER)"],
   ["Transcrição reversa","RNA → DNA","transcriptase reversa","vírus como o HIV"]]},
 {k:"q", q:{tipo:"mc", q:"Um hepatócito precisa fabricar mais albumina (uma proteína). Qual processo transforma o mRNA da albumina em proteína?", o:["Replicação","Transcrição","Tradução","Transcrição reversa"], a:2, e:"Tradução: o ribossomo lê o mRNA e monta a cadeia de aminoácidos. Transcrição é DNA → RNA."}},
 {k:"t", h:"Ácidos nucleicos são polímeros", b:"DNA e RNA são correntes muito longas de uma peça que se repete: o <b>nucleotídeo</b>. Todo nucleotídeo tem três partes:<ul><li>um <b>fosfato</b> (carga negativa), preso ao carbono 5′ do açúcar;</li><li>uma <b>pentose</b>, açúcar de 5 carbonos (ribose ou desoxirribose);</li><li>uma <b>base nitrogenada</b>, presa ao carbono 1′. É a parte que muda: A, G, C, T ou U.</li></ul>"},
 {k:"fig", f:"nucleotideo", cap:"AMP (adenosina 5′-monofosfato). Os carbonos do açúcar levam linha: 1′, 2′, 3′, 4′, 5′."},
 {k:"tab", h:"Base, nucleosídeo e nucleotídeo", c:["Nome","O que tem","Exemplo"], r:[
   ["Base nitrogenada","só o anel com nitrogênios","adenina"],
   ["Nucleosídeo","base + pentose (sem fosfato)","adenosina"],
   ["Nucleotídeo","base + pentose + fosfato(s)","AMP, ATP, dGTP"]]},
 {k:"dia", b:"Truque: nucleo<b>T</b>ídeo tem <b>T</b> de “tem fosfato”. E o ATP, a moeda de energia da célula, é um nucleotídeo: adenosina com três fosfatos."},
 {k:"pega", b:"O professor troca uma palavra e espera você ver. Prova 2022.2: “Nucleotídeos possuem pentose, fosfato e base <s>oxigenada</s>” foi <b>F</b>. A base é <b>nitrogenada</b>."},
 {k:"fig", f:"bases", cap:"Pirimidinas têm um anel. Purinas têm dois anéis grudados (6 + 5)."},
 {k:"tab", h:"Purinas e pirimidinas", c:["Grupo","Anel","Bases","Onde"], r:[
   ["Purinas (púricas)","2 anéis","Adenina, Guanina","DNA e RNA"],
   ["Pirimidinas (pirimídicas)","1 anel","Citosina, Timina, Uracila","C nos dois; T só no DNA; U só no RNA"]]},
 {k:"dia", b:"Para decorar: pirimidinas são as do “<b>CUT</b>” (cortar, em inglês): <b>C</b>itosina, <b>U</b>racila, <b>T</b>imina. Cortadas = menores = um anel só. Purinas: “<b>PU</b>ro <b>AG</b>ora”, A e G."},
 {k:"q", q:{tipo:"vf", s:"Uracila, timina e citosina são bases púricas.", a:false, e:"São pirimídicas (um anel). Púricas são adenina e guanina.", src:"P4 2022.2"}},
 {k:"fig", f:"acucares", cap:"A única diferença está no carbono 2′: OH na ribose, H na desoxirribose."},
 {k:"t", h:"Ribose ou desoxirribose dá o nome", b:"<b>RNA</b> = ácido <b>ribo</b>nucleico: tem ribose, com OH no carbono 2′.<br><b>DNA</b> = ácido <b>desoxirribo</b>nucleico: tem 2′-desoxirribose, com H no carbono 2′ (“des-oxi” = sem oxigênio). Esse OH a mais deixa o RNA menos estável, por isso a informação permanente fica no DNA.<br><br>A base se liga ao carbono 1′ por um nitrogênio (N1 nas pirimidinas, N9 nas purinas): é a <b>ligação N-β-glicosídica</b>."},
 {k:"pega", b:"Prova 2023.1: “a característica distintiva de ribonucleotídeos é a OH no carbono <s>2</s>” foi <b>F</b>. O certo é <b>carbono 2′</b> (dois linha). O carbono 2 sem linha é da base. O professor cobra o apóstrofo."},
 {k:"tab", h:"Os nomes (regra do professor)", c:["Base","Nucleosídeo","Nucleotídeo RNA","Nucleotídeo DNA"], r:[
   ["Adenina","adenosina","AMP · adenilato","dAMP · desoxiadenilato"],
   ["Guanina","guanosina","GMP · guanilato","dGMP · desoxiguanilato"],
   ["Citosina","citidina","CMP · citidilato","dCMP · desoxicitidilato"],
   ["Timina","(desoxi)timidina","não existe no RNA","dTMP · desoxitimidilato"],
   ["Uracila","uridina","UMP · uridilato","não existe no DNA"]]},
 {k:"dia", b:"Regra: pirimidina + <b>-idina</b> (citidina, uridina, timidina). Purina + <b>-osina</b> (adenosina, guanosina). No DNA, acrescente “desoxi” e a letra d (dAMP, dGTP...)."},
 {k:"q", q:{tipo:"mc", q:"Uma molécula tem guanina ligada a uma 2′-desoxirribose e nenhum fosfato. O nome dela é:", o:["guanosina","desoxiguanosina","dGMP","guanilato"], a:1, e:"Sem fosfato = nucleosídeo; purina = -osina; com desoxirribose = desoxi. Desoxiguanosina."}},
 {k:"q", q:{tipo:"vf", s:"Uma ligação N-β-glicosídica une o resíduo de pentose ao fosfato em nucleotídeos.", a:false, e:"A N-β-glicosídica une a base (pelo N) ao C1′ da pentose. O fosfato fica no C5′ por ligação éster.", src:"P4 2022.2"}}
]},

/* ============ T2 ============ */
{id:"t2", parte:1, titulo:"Dupla hélice, RNA e cromossomos", sub:"Fosfodiéster, pontas 5′ e 3′, pareamento, tipos de RNA, gene e cromossomo.", min:12, cards:[
 {k:"t", h:"A fita: ligação 3′,5′-fosfodiéster", b:"Os nucleotídeos se unem em corrente pela <b>ligação fosfodiéster</b>: o fosfato faz uma ponte entre o <b>C3′</b> de um nucleotídeo e o <b>C5′</b> do seguinte. Diéster porque o fosfato faz duas ligações éster, uma com cada açúcar.<br><br>Toda fita tem direção. Numa ponta sobra um <b>fosfato livre no C5′</b>: é a <b>extremidade 5′</b>. Na outra sobra uma <b>OH livre no C3′</b>: é a <b>extremidade 3′</b>. Sequências são escritas de 5′ para 3′."},
 {k:"fig", f:"fita", cap:"Esqueleto açúcar–fosfato igual em toda a fita. As bases variam, como letras."},
 {k:"prof", b:"Prova 2025.2: “O que são extremidades 5′ e 3′ em ácidos nucleicos lineares?” Resposta do gabarito: são os terminais de cada fita. A 5′ tem um grupo fosfato livre; a 3′ tem uma hidroxila livre."},
 {k:"fig", f:"helice", cap:"A com T (2 ligações de H). G com C (3 ligações de H). Fitas antiparalelas."},
 {k:"t", h:"Pareamento de bases", b:"<ul><li>As duas fitas se unem por <b>ligações de hidrogênio</b> entre as bases: A=T (2) e G≡C (3).</li><li>Sempre uma <b>purina com uma pirimidina</b>: por isso a largura da hélice é constante (~2 nm).</li><li>As fitas são <b>antiparalelas</b>: diante da ponta 5′ de uma está a 3′ da outra. Vale também para RNA fita dupla.</li><li>Esqueleto de açúcar e fosfato (hidrofílico, negativo) fica <b>por fora</b>; bases (planas, pouco polares) ficam <b>por dentro</b>, empilhadas por interações hidrofóbicas.</li></ul>"},
 {k:"pega", b:"As trocas preferidas do professor neste ponto: ligações <s>dissulfeto</s>, <s>interações iônicas</s>, pareamento <s>pelas pentoses</s>, adenina com <s>tirosina</s> (tirosina é aminoácido!), fitas <s>paralelas</s>. O certo é sempre: <b>ligações de hidrogênio entre as bases</b>, A com T, G com C, <b>antiparalelas</b>."},
 {k:"t", h:"Receita: escrever a fita complementar", b:"<ol><li>Escreva a fita dada com as pontas: 5′-ATGCCA-3′.</li><li>Embaixo de cada letra ponha o par: A↔T, G↔C → TACGGT.</li><li>As pontas ficam ao contrário: 3′-TACGGT-5′.</li><li>Se pedirem no sentido 5′→3′, leia de trás para frente: <b>5′-TGGCAT-3′</b>.</li></ol>"},
 {k:"q", q:{tipo:"mc", q:"Qual a fita complementar de 5′-GATTC-3′, escrita no sentido 5′→3′?", o:["5′-CTAAG-3′","5′-GAATC-3′","5′-GATTC-3′","5′-CUAAG-3′"], a:1, e:"Pares: 3′-CTAAG-5′. Lendo de 5′ para 3′: 5′-GAATC-3′. A opção CTAAG esqueceu de inverter (erro clássico); CUAAG usou U, que não existe no DNA."}},
 {k:"tab", h:"DNA × RNA", c:["","DNA","RNA"], r:[
   ["Açúcar","2′-desoxirribose","ribose"],
   ["Bases","A, G, C, T","A, G, C, U"],
   ["Fitas","quase sempre dupla","quase sempre simples (dobra sobre si)"],
   ["Pares","A–T, G–C","A–U, G–C"],
   ["Função","guardar a informação","levar e executar a informação"]]},
 {k:"pega", b:"O professor adora <b>“sempre”</b>. Na natureza existe RNA fita dupla (rotavírus) e DNA fita simples (alguns vírus). Logo “RNA sempre é fita simples” e “DNA sempre é fita dupla” são <b>F</b>. O que é sempre verdade: os dois <b>sempre</b> são polímeros de nucleotídeos e o pareamento é <b>sempre antiparalelo</b>."},
 {k:"tab", h:"Os três RNAs principais", c:["Tipo","Função","Analogia"], r:[
   ["mRNA (mensageiro)","leva a informação do gene; é traduzido","a xerox da receita"],
   ["tRNA (transportador)","traz o aminoácido; tem anticódon","quem traz cada ingrediente"],
   ["rRNA (ribossômico)","forma o ribossomo; não é traduzido","a cozinha"]]},
 {k:"dia", b:"Os três tipos são feitos por transcrição de <b>genes</b>. Só o mRNA vira proteína. Prova 2023.1: “tRNAs e rRNAs não são codificados por genes” foi F."},
 {k:"fig", f:"compact", cap:"Cerca de 2 m de DNA por célula cabem no núcleo porque o DNA se enrola em histonas."},
 {k:"t", h:"Cromossomo, gene e expressão", b:"<ul><li><b>Cromossomo</b>: uma molécula de DNA associada a proteínas (histonas). DNA + proteínas = cromatina. Humanos: 23 pares, 46 cromossomos nas células diploides.</li><li><b>Gene</b> (definição do professor): segmento do DNA que pode ser transcrito a RNA por uma RNA polimerase.</li><li>Todas as nossas células nucleadas têm <b>os mesmos genes</b>. Cada tipo celular <b>expressa só um conjunto</b> deles. Por isso um neurônio é diferente de um hepatócito.</li></ul>"},
 {k:"q", q:{tipo:"vf", s:"Cada célula do nosso corpo expressa todos os seus genes.", a:false, e:"Todas têm os mesmos genes, mas cada tipo celular expressa apenas um conjunto deles.", src:"P4 2022.2"}},
 {k:"q", q:{tipo:"vf", s:"O gene APOE localiza-se em um cromossomo, o qual contém uma molécula de DNA associada a proteínas.", a:true, e:"Definição de cromossomo: DNA + proteínas.", src:"P4 2023.2"}}
]},

/* ============ T3 ============ */
{id:"t3", parte:1, titulo:"Replicação do DNA", sub:"Semiconservativa, origem, forquilha, enzimas, líder e atrasada.", min:14, cards:[
 {k:"t", h:"Quando, onde e como", b:"Antes de se dividir, a célula copia todo o DNA. Isso acontece na <b>fase S</b> do ciclo celular, no <b>núcleo</b> (a mitocôndria copia o próprio DNA também).<br><br>A replicação é <b>semiconservativa</b>: as duas fitas se separam e cada uma serve de molde para uma fita nova. Cada DNA-filho fica com uma fita velha e uma nova."},
 {k:"t", h:"Começa na origem e vai para os dois lados", b:"A replicação começa em sequências chamadas <b>origens de replicação</b> (ori). Ali as fitas se abrem e formam uma bolha com duas <b>forquilhas de replicação</b>, que andam em sentidos opostos (bidirecional). Nossos cromossomos têm milhares de origens.<br><br>O conjunto de mais de 20 proteínas que trabalha na forquilha é o <b>replicossomo</b> (replissomo)."},
 {k:"t", h:"A regra de ouro da DNA polimerase", b:"<ul><li><b>Lê</b> a fita molde no sentido <b>3′→5′</b>.</li><li><b>Sintetiza</b> a fita nova no sentido <b>5′→3′</b>, sempre adicionando na ponta <b>3′-OH</b>.</li><li>Usa <b>desoxinucleotídeos trifosfato</b> (dATP, dGTP, dCTP, dTTP). Dois fosfatos saem como <b>pirofosfato (PPi)</b>: é a energia da ligação.</li><li><b>Não começa do zero</b>: precisa de um iniciador (primer) de RNA, feito pela primase.</li></ul>"},
 {k:"fig", f:"forquilha", cap:"A forquilha de replicação e as enzimas do replicossomo."},
 {k:"tab", h:"Quem faz o quê na forquilha", c:["Enzima","Faz","Analogia"], r:[
   ["DNA helicase","abre a dupla hélice (quebra as ligações de H)","o zíper do casaco"],
   ["SSB","segura as fitas simples abertas","prendedor de varal"],
   ["DNA topoisomerase","corta e reemenda à frente, aliviando o estresse torcional","desenrolar o fio do telefone"],
   ["DNA primase","faz o primer de RNA","o pé de apoio"],
   ["DNA polimerase III","alonga as fitas novas","o copista"],
   ["DNA polimerase I","remove o primer de RNA e põe DNA","trocar lápis por caneta"],
   ["DNA ligase","une os fragmentos (última ligação fosfodiéster)","a cola"]]},
 {k:"pega", b:"Quem <b>gera</b> o estresse torcional é a abertura feita pela <b>helicase</b>. Quem <b>alivia</b> é a <b>topoisomerase</b>. A prova 2022.2 inverteu os dois duas vezes (F). E quem faz o primer é a <b>primase</b>, nunca a DNA polimerase."},
 {k:"q", q:{tipo:"mc", q:"Na figura da forquilha, uma seta aponta para a enzima que fica à frente da forquilha e alivia a torção. Qual é?", o:["DNA helicase","DNA topoisomerase","DNA ligase","DNA primase"], a:1, e:"Topoisomerase: corta e reemenda o DNA para aliviar o estresse torcional criado pela abertura.", src:"P4 2023.1"}},
 {k:"t", h:"Por que uma fita sai em pedaços", b:"As fitas-molde são antiparalelas, mas a polimerase só sintetiza 5′→3′.<ul><li><b>Fita líder</b>: cresce de forma contínua, no mesmo sentido em que a forquilha avança.</li><li><b>Fita atrasada</b>: cresce no sentido contrário, em pedaços curtos, os <b>fragmentos de Okazaki</b>. Cada pedaço precisa de um primer novo.</li></ul>Na atrasada: primase faz primer → Pol III estende → Pol I troca o primer por DNA → ligase sela."},
 {k:"q", q:{tipo:"vf", s:"Ambas as fitas líder e atrasada do DNA são sintetizadas no sentido 5′→3′.", a:true, e:"Toda síntese de ácido nucleico é 5′→3′. A atrasada só é feita em pedaços.", src:"P4 2022.2"}},
 {k:"t", h:"A polimerase corrige os próprios erros", b:"A DNA polimerase erra cerca de 1 nucleotídeo a cada 10 milhões. Quando percebe um pareamento ruim, volta, retira o errado e põe o certo (revisão). O erro cai para cerca de 1 em 10 bilhões. O que escapa é corrigido depois pelos sistemas de reparo (próxima trilha)."},
 {k:"prof", b:"Prova 2023.1, questão 5: um <b>didesoxirribonucleotídeo</b> trifosfato não serve para a DNA polimerase. Por quê? Resposta: ele <b>não tem OH no carbono 3′</b>, grupo necessário para formar a ligação fosfodiéster com o próximo nucleotídeo. A síntese para ali. É a mesma lógica do AZT e do aciclovir."},
 {k:"dia", b:"O antibiótico <b>levofloxacino</b> inibe a topoisomerase das bactérias. Sem alívio da torção, a helicase não consegue continuar abrindo a hélice e a replicação do DNA bacteriano para (prova 2019.2)."},
 {k:"q", q:{tipo:"mc", q:"Um fármaco experimental bloqueia a DNA ligase. Qual etapa da replicação fica sem ser feita?", o:["Abertura da dupla hélice","União dos fragmentos de Okazaki","Síntese dos primers de RNA","Alívio do estresse torcional"], a:1, e:"A ligase faz a última ligação fosfodiéster entre os fragmentos."}}
]},

/* ============ T4 ============ */
{id:"t4", parte:1, titulo:"Danos e reparo do DNA", sub:"Oxidação, desaminação, dímeros de pirimidina e os sistemas de conserto.", min:8, cards:[
 {k:"t", h:"O DNA se estraga o tempo todo", b:"Radiação, substâncias reativas e até a água atacam o DNA. Um dano não consertado vira <b>mutação</b> na próxima replicação."},
 {k:"tab", h:"Os quatro danos do slide", c:["Dano","O que vira","Pareia com","Causa"], r:[
   ["Oxidação da guanina","8-oxoguanina","A (em vez de C)","radicais livres, fumaça"],
   ["Desaminação da adenina","hipoxantina","C (em vez de T)","espontânea"],
   ["Desaminação da citosina","uracila","A (em vez de G)","a mais comum"],
   ["Dímero de pirimidina","duas T (ou C) vizinhas soldadas","dobra a hélice","luz ultravioleta"]]},
 {k:"dia", b:"Protetor solar previne câncer de pele porque o UV forma <b>dímeros de pirimidina</b>. Só bases <b>pirimídicas</b> (T, C, U) sofrem isso. Prova 2019.2 pediu para marcar as moléculas com base suscetível ao UV."},
 {k:"t", h:"Reparo: achar, cortar, preencher, selar", b:"Todos os sistemas seguem a mesma ideia: reconhecer o erro, cortar o trecho, tirar, preencher usando a outra fita como molde (<b>DNA polimerase I</b>) e selar (<b>DNA ligase</b>). Isso só funciona porque a informação está guardada em dobro."},
 {k:"tab", h:"Sistemas de reparo", c:["Sistema","Para qual problema"], r:[
   ["Correção de malpareamento","base errada que a revisão deixou passar"],
   ["Excinuclease (UvrABC)","danos que distorcem a hélice, como dímeros"],
   ["DNA glicosilase","base danificada (8-oxoG, hipoxantina)"],
   ["Uracila DNA glicosilase","U no DNA (citosina desaminada)"]]},
 {k:"t", h:"Como saber qual fita está errada", b:"No malpareamento, quem errou foi a fita nova. A fita-mãe tem grupos <b>metila</b> (CH₃); a nova ainda não foi metilada. O sistema corta sempre a fita <b>não metilada</b>. Nas suas anotações: “a fita molde é metilada, o que permite identificá-la e corrigir apenas a fita sintetizada”."},
 {k:"dia", b:"Por que o DNA usa T e não U? A citosina vira uracila sozinha (desaminação). Se o DNA usasse U, a célula não saberia se um U era original ou uma C estragada. Com T, todo U no DNA é sinal de dano."},
 {k:"q", q:{tipo:"vf", s:"Eventuais malpareamentos de bases formados durante a replicação do DNA podem ser corrigidos pela própria DNA polimerase.", a:true, e:"A DNA polimerase faz revisão (proofreading) durante a síntese.", src:"P4 2022.2"}},
 {k:"q", q:{tipo:"mc", q:"Novos alelos surgem por mutação. Qual proteína da replicação, se falhar, pode causar diretamente uma mutação na sequência do DNA?", o:["DNA helicase","SSB","DNA polimerase","DNA topoisomerase"], a:2, e:"A DNA polimerase é quem escolhe e liga os nucleotídeos: um erro dela muda a sequência.", src:"P4 2023.2"}}
]},

/* ============ T5 ============ */
{id:"t5", parte:1, titulo:"Gene, transcrição e processamento", sub:"RNA polimerase, fita codificante, promotor, quepe, splicing e cauda poli-A.", min:14, cards:[
 {k:"t", h:"Transcrição: copiar um gene em RNA", b:"Quem transcreve é a <b>RNA polimerase</b>, no <b>núcleo</b>.<ul><li>Lê a fita molde no sentido <b>3′→5′</b> e sintetiza o RNA no sentido <b>5′→3′</b>.</li><li>Usa ribonucleotídeos trifosfato (ATP, GTP, CTP, UTP), com <b>U</b> no lugar de T.</li><li><b>Não precisa de primer</b>.</li><li>Começa no <b>promotor</b> do gene e segue até um sinal que manda clivar o RNA.</li></ul>O RNA sai complementar à fita lida."},
 {k:"fig", f:"transcricao", cap:"A RNA polimerase abre um trecho, copia uma das fitas e fecha a hélice atrás de si."},
 {k:"pega", b:"<b>A palavra “codificante” na prova do professor.</b> Gabarito 2022.2 e 2024.1: “(V) A RNA polimerase lê a fita <b>codificante</b> de um gene, no sentido 3′→5′, produzindo RNA no sentido 5′→3′.” Gabarito 2023.2: o gene tem <b>apenas uma</b> fita codificante. Para ele, <b>codificante = a fita que a RNA polimerase lê</b> (a molde). Muitos livros usam outro nome; na prova, siga a convenção dele."},
 {k:"tab", h:"Comparando as polimerases", c:["","DNA polimerase","RNA polimerase"], r:[
   ["Copia","o DNA inteiro","um gene, de uma fita"],
   ["Usa","dNTP (com T)","NTP (com U)"],
   ["Primer?","precisa","não precisa"],
   ["Sentido de síntese","5′→3′","5′→3′"],
   ["Começa em","origem de replicação","promotor"]]},
 {k:"q", q:{tipo:"vf", s:"A síntese do RNA ocorre no sentido 3′→5′, e a síntese do DNA no sentido 5′→3′.", a:false, e:"As duas sínteses são 5′→3′. O que é 3′→5′ é a leitura da fita molde.", src:"P4 2022.2"}},
 {k:"tab", h:"Três RNA polimerases nos eucariontes", c:["Enzima","Faz"], r:[["RNA polimerase I","rRNA"],["RNA polimerase II","mRNA"],["RNA polimerase III","tRNA"]]},
 {k:"t", h:"Quem liga e desliga um gene", b:"<ul><li>Antes do gene fica o <b>promotor</b>, onde se ligam proteínas chamadas <b>fatores de transcrição</b>. Eles permitem que a RNA polimerase comece. Podem aumentar ou diminuir a expressão.</li><li>Regiões distantes do promotor também regulam: <b>enhancers</b> (aumentam) e <b>silencers</b> (diminuem).</li><li><b>Compactação da cromatina</b> e <b>metilação</b> do promotor (a citosina pode ser metilada) diminuem a transcrição.</li></ul>"},
 {k:"q", q:{tipo:"vf", s:"A metilação do promotor do gene e a compactação da cromatina afetam a transcrição do APOE.", a:true, e:"As duas dificultam o acesso da RNA polimerase e dos fatores de transcrição.", src:"P4 2023.2"}},
 {k:"t", h:"O pré-mRNA ainda não está pronto", b:"O RNA que sai da RNA polimerase II é o <b>transcrito primário</b> (pré-mRNA). Ainda no núcleo, ele recebe três processamentos:<ol><li><b>Quepe 5′</b>: uma <b>7-metilguanosina</b> (com carga positiva) presa à ponta 5′ por ligação 5′–5′. Colocado enquanto o RNA ainda está sendo feito: é <b>cotranscricional</b>.</li><li><b>Splicing</b>: remove os <b>íntrons</b> e emenda os <b>éxons</b>.</li><li><b>Cauda poli-A 3′</b>: a ponta 3′ é cortada e a <b>poli(A) polimerase</b> acrescenta muitos adenilatos.</li></ol>Quepe e cauda protegem as pontas contra enzimas que degradam RNA e ajudam o ribossomo a reconhecer o mRNA."},
 {k:"fig", f:"processamento", cap:"Quepe 5′, splicing e cauda poli-A. Embaixo: splicing alternativo."},
 {k:"pega", b:"Três armadilhas que já caíram:<ul><li>Quepe <s>pós-transcricional</s> → <b>cotranscricional</b> (2023.1).</li><li>Quepe na extremidade <s>3′</s> → <b>5′</b> (2023.1).</li><li>“RNA polimerase adiciona à 5′ uma cauda poli-A” → a cauda vai na <b>3′</b>, feita pela <b>poli(A) polimerase</b> (2023.2).</li></ul>E escreva 7-metilguanosina sem linha (2025.2 colocou “7′-metilguanosina” como opção errada)."},
 {k:"t", h:"Splicing alternativo", b:"O mesmo pré-mRNA pode ser emendado de jeitos diferentes, pulando um éxon ou outro. Cada combinação gera um mRNA maduro diferente e uma proteína diferente (isoforma). Assim cerca de 20 mil genes humanos geram muito mais proteínas.<br><br><b>Éxon</b> = o que fica e é exportado no mRNA. <b>Íntron</b> = interno, removido."},
 {k:"prof", b:"Prova 2023.2: alelos do gene APOE diferem nos <b>éxons</b>. Por quê isso muda a proteína? Porque éxons ficam no mRNA e são traduzidos: diferenças neles mudam a <b>estrutura primária</b> (sequência de aminoácidos). Se a diferença estivesse só em íntrons, as proteínas seriam idênticas. Os mRNAs das isoformas diferem na <b>sequência de códons</b>."},
 {k:"t", h:"Saída do núcleo", b:"O mRNA maduro é <b>exportado pelos poros nucleares</b> para o citosol, onde é traduzido. mRNA nunca é produzido no citosol."},
 {k:"q", q:{tipo:"mc", q:"A fita lida pela RNA polimerase é 3′-TACGGA-5′. Qual RNA é produzido?", o:["5′-AUGCCU-3′","5′-TACGGA-3′","5′-ATGCCT-3′","3′-AUGCCU-5′"], a:0, e:"Pares: T→A, A→U, C→G, G→C, G→C, A→U. O RNA é antiparalelo à fita lida: 5′-AUGCCU-3′. ATGCCT tem T, logo é DNA."}}
]},

/* ============ T6 ============ */
{id:"t6", parte:1, titulo:"Tradução e código genético", sub:"Códons, tRNA, ribossomo, sítios A, P e E.", min:12, cards:[
 {k:"t", h:"O código genético", b:"O ribossomo lê o mRNA de três em três bases. Cada trinca é um <b>códon</b>. Um códon pode significar:<ul><li>um <b>aminoácido</b>;</li><li>o <b>início</b> da tradução: <b>AUG</b> (metionina);</li><li>o <b>fim</b> da tradução: <b>UAA, UAG, UGA</b> (parada, sem aminoácido).</li></ul>São 4×4×4 = 64 códons para 20 aminoácidos: quase todo aminoácido tem mais de um códon (código <b>degenerado</b>). O código é <b>universal</b>: vírus, bactérias e humanos leem igual."},
 {k:"q", q:{tipo:"vf", s:"Os códons do mRNA de um vírus são traduzidos da mesma maneira que os códons de mRNA humano.", a:true, e:"O código genético é universal. Por isso o vírus usa nossos ribossomos e tRNAs.", src:"P4 2023.1"}},
 {k:"t", h:"tRNA: o adaptador", b:"O tRNA tem duas pontas úteis: numa, o <b>anticódon</b>, trinca de <b>ribonucleotídeos</b> que pareia com o códon do mRNA; na outra, o <b>aminoácido</b> correspondente (aminoacil-tRNA)."},
 {k:"fig", f:"ribossomo", cap:"O ribossomo lendo o mRNA de 5′ para 3′."},
 {k:"t", h:"Ribossomo", b:"<ul><li>Feito de <b>rRNA + proteínas</b>, duas subunidades. É uma organela <b>não membranosa</b>.</li><li>Lê o mRNA no sentido <b>5′→3′</b>.</li><li>Tem três sítios: <b>A</b> (chega o aminoacil-tRNA), <b>P</b> (segura a cadeia), <b>E</b> (o tRNA vazio sai).</li><li><b>Catalisa a ligação peptídica</b>. O aminoácido novo entra na extremidade <b>C-terminal</b>; a cadeia cresce de N para C.</li></ul>"},
 {k:"t", h:"As etapas", b:"<ol><li><b>Iniciação</b>: subunidade menor + mRNA + tRNA iniciador no AUG; depois entra a subunidade maior.</li><li><b>Chegada</b>: o tRNA com anticódon complementar ao próximo códon entra no sítio A.</li><li><b>Ligação peptídica</b>: a cadeia passa para o aminoácido do sítio A.</li><li><b>Translocação</b>: o ribossomo anda um códon; o tRNA vazio sai pelo E.</li><li><b>Término</b>: um códon de parada no sítio A recebe um <b>fator de liberação</b> (não um tRNA); a cadeia é solta.</li></ol>"},
 {k:"pega", b:"Erros que já caíram: anticódon de <s>2′-desoxirribonucleotídeos</s> (é de ribonucleotídeos); ribossomo lê códons do <s>rRNA</s> (é do mRNA); códon com <s>quatro</s> nucleotídeos (são três); tradução no <s>núcleo</s> (é no citosol); códons delimitam o peptídeo da <s>transcrição</s> (é tradução); ribossomos fazem <s>transcrição</s> (fazem tradução)."},
 {k:"t", h:"Onde acontece", b:"A tradução <b>sempre começa no citosol</b>. Ribossomos podem estar <b>livres no citosol</b> ou <b>aderidos à membrana do RER</b>: são os mesmos ribossomos, quem decide é a proteína que está sendo feita. A <b>mitocôndria</b> também traduz, porque tem ribossomos e tRNAs próprios."},
 {k:"dia", b:"Vacinas de mRNA contra COVID-19 entregam um mRNA que nossos próprios ribossomos traduzem. O SARS-CoV-2 tem RNA fita simples positiva: funciona direto como mRNA no citosol (prova 2025.2). Vários antibióticos (tetraciclina, eritromicina) travam o ribossomo bacteriano."},
 {k:"q", q:{tipo:"mc", q:"Traduza o mRNA 5′-GCAUGUUCGGAUGGUAAGC-3′.", o:["Met-Phe-Gly-Trp","Ala-Cys-Ser-Asp","Met-Phe-Gly-Trp-Lys","Tyr-Lys-Pro-Thr"], a:0, e:"Comece no primeiro AUG: AUG (Met) UUC (Phe) GGA (Gly) UGG (Trp) UAA (parada). O que vem antes do AUG e depois da parada não é traduzido."}},
 {k:"q", q:{tipo:"vf", s:"Um mesmo aminoácido pode ser codificado por mais de um códon.", a:true, e:"Código degenerado: Leu tem 6 códons, por exemplo.", src:"P4 2022.2"}}
]},

/* ============ T7 ============ */
{id:"t7", parte:2, titulo:"O endereço das proteínas e o RE", sub:"Sequência sinal, SRP, cotraducional, RER, REL e proteínas de membrana.", min:14, cards:[
 {k:"t", h:"A célula como uma cidade", b:"Núcleo é a prefeitura com o arquivo de leis. RE é a fábrica. Golgi é o centro dos Correios. Vesículas são os caminhões. Lisossomo é a usina de reciclagem. Mitocôndria é a usina de energia. Cada setor tem paredes próprias: as membranas. Cada organela membranosa separa um <b>lúmen</b> (o dentro dela) do <b>citosol</b>."},
 {k:"fig", f:"rotas", cap:"As rotas das proteínas. Tudo começa nos ribossomos do citosol."},
 {k:"t", h:"Toda tradução começa no citosol", b:"Quase toda proteína começa a ser feita num ribossomo no citosol. O que decide o destino é a <b>sequência sinal</b>: um trecho de aminoácidos da própria proteína que funciona como CEP. <b>Proteína sem sinal fica no citosol.</b>"},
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
 {k:"fig", f:"srp", cap:"Entrada cotraducional no RER."},
 {k:"t", h:"Entrada no RER passo a passo", b:"<ol><li>O ribossomo começa a traduzir no citosol; sai primeiro o <b>peptídeo sinal</b> (hidrofóbico).</li><li>A <b>SRP</b> (partícula de reconhecimento do sinal) se liga ao sinal, <b>pausa</b> a tradução e leva o conjunto ao receptor na membrana do RE.</li><li>O ribossomo encaixa no <b>translocador</b>; a tradução continua e a cadeia entra no lúmen enquanto é feita: <b>cotraducional</b>.</li><li>A peptidase do sinal corta o peptídeo sinal.</li></ol>Núcleo, mitocôndria e peroxissomo recebem proteínas já prontas: <b>pós-traducional</b>."},
 {k:"tab", h:"A regra que resolve metade da prova", c:["Passa pelo RER → Golgi","Fica nos ribossomos livres (citosol)"], r:[
   ["proteínas secretadas (insulina, colágeno, anticorpos, enzimas digestivas)","proteínas do citosol"],
   ["proteínas de membrana plasmática (receptores, canais, glicoproteínas)","proteínas nucleares (DNA polimerase, RNA polimerase, histonas, fatores de transcrição)"],
   ["proteínas do lisossomo (hidrolases)","maioria das mitocondriais e todas as peroxissomais"],
   ["proteínas do RE, Golgi e endossomos","proteínas do citoesqueleto"]]},
 {k:"pega", b:"“Proteínas transmembranares da membrana plasmática são produzidas <s>integralmente no citosol</s>” é F (2019.2, 2022.2, 2024.1). E “ribossomos do RER são de um tipo diferente” é F: é o mesmo estoque."},
 {k:"t", h:"O que o RER faz com as proteínas", b:"<ul><li><b>N-glicosilação</b>: um oligossacarídeo pronto de 14 açúcares é transferido para uma asparagina.</li><li><b>Pontes dissulfeto</b>.</li><li><b>Dobramento</b> com ajuda de <b>chaperonas</b> (BiP, calnexina), em grande concentração no RER.</li><li>Montagem de proteínas com várias cadeias; âncora de GPI.</li><li><b>Controle de qualidade</b>: só sai do RE o que está bem dobrado. Proteína mal dobrada volta ao citosol, recebe ubiquitina e é destruída no <b>proteassomo</b>.</li></ul>"},
 {k:"t", h:"Proteínas de membrana", b:"Trechos de cerca de 20 aminoácidos <b>hidrofóbicos</b> ficam dentro da bicamada (sinais de início e de parada da transferência). Isso é feito no <b>RER</b>, durante a tradução.<br><br>Os açúcares ficam sempre do lado do lúmen. Como o lúmen equivale ao lado de fora da célula, os carboidratos das glicoproteínas de membrana ficam na <b>face não citosólica</b> (extracelular)."},
 {k:"pega", b:"Prova 2023.2: “a inserção da APP envolve aminoácidos <s>hidrofílicos</s> durante a tradução no <s>complexo de Golgi</s>” → <b>hidrofóbicos</b>, no <b>RER</b>. E “porções glicosiladas na face <s>citosólica</s>” → <b>não citosólica</b>."},
 {k:"tab", h:"RE liso e RE rugoso", c:["","RE rugoso","RE liso"], r:[
   ["Ribossomos","sim, na face citosólica","não"],
   ["Faz","proteínas de secreção, membrana, lisossomo","lipídeos, desintoxicação, estoque de Ca²⁺"],
   ["Célula típica","pâncreas exócrino (60% da membrana)","hepatócito (16%)"]]},
 {k:"dia", b:"Na <b>fibrose cística</b>, a proteína CFTR (canal de cloreto) sai mal dobrada. O controle de qualidade do RE a retém e ela vai ao proteassomo. Sem o canal na membrana, o muco do pulmão engrossa."},
 {k:"q", q:{tipo:"vf", s:"O início da tradução do mRNA da APP expõe um peptídeo sinal, que liga a SRP e direciona o complexo de tradução ao retículo endoplasmático rugoso.", a:true, e:"É a entrada cotraducional no RER.", src:"P4 2023.2"}},
 {k:"q", q:{tipo:"mc", q:"Qual destas proteínas é traduzida inteira em ribossomos livres no citosol?", o:["Insulina","Colágeno","DNA polimerase nuclear","Receptor da membrana plasmática"], a:2, e:"Proteínas nucleares são feitas no citosol e entram no núcleo pelo poro. As outras passam pelo RER."}}
]},

/* ============ T8 ============ */
{id:"t8", parte:2, titulo:"Golgi, vesículas, endossomos e lisossomos", sub:"Glicosilação, secreção, endocitose e digestão.", min:14, cards:[
 {k:"t", h:"Vesículas: os caminhões da célula", b:"Uma vesícula brota de uma membrana (capa de clatrina, COPI ou COPII), viaja <b>sobre microtúbulos</b> levada por proteínas motoras e se funde com a membrana-alvo. O que estava no lúmen continua no lúmen.<br><br>Do RER para o Golgi as proteínas vão <b>por vesículas membranosas</b>. Nunca soltas no citosol."},
 {k:"fig", f:"golgi", cap:"Face cis recebe do RE. Face trans despacha."},
 {k:"t", h:"Complexo de Golgi", b:"Pilha de cisternas achatadas, cada uma com seu conjunto de enzimas (uma linha de montagem). É o principal sítio de <b>síntese de carboidratos</b>.<ul><li><b>O-glicosilação</b> (em serina/treonina).</li><li><b>Edição dos açúcares</b> vindos do RE (tira manoses, põe GlcNAc, galactose, ácido siálico).</li><li><b>Sulfatação</b> e <b>fosforilação</b> (manose-6-fosfato marca as enzimas do lisossomo).</li><li><b>Separa e despacha</b> pela rede trans: lisossomo, membrana plasmática, vesículas secretórias.</li></ul>"},
 {k:"pega", b:"<ul><li>N-glicosilação começa no <b>RER</b>; O-glicosilação é no <b>Golgi</b>. “RER faz O-glicosilação” = F.</li><li>Golgi <b>não tem ribossomos</b> e não traduz nada.</li><li>Golgi <b>não</b> manda proteínas para o citosol nem para o núcleo, e <b>não</b> produz ácidos nucleicos.</li></ul>"},
 {k:"t", h:"Secreção", b:"<ul><li><b>Regulada</b>: a proteína fica guardada em <b>vesículas secretórias</b> até um sinal. Ex.: insulina.</li><li><b>Constitutiva</b>: vesículas saem do Golgi e se fundem com a membrana o tempo todo, sem armazenar. Por isso existem proteínas secretadas que não passam por vesículas secretórias (2019.2, V).</li></ul>"},
 {k:"tab", h:"Entrar e sair da célula", c:["Processo","Direção","Exemplo"], r:[
   ["Exocitose","vesícula funde e solta o conteúdo para fora","insulina, neurotransmissor"],
   ["Endocitose","membrana dobra para dentro e forma vesícula","LDL, entrada de vírus"],
   ["Fagocitose","endocitose de partícula grande","neutrófilo engolindo bactéria"]]},
 {k:"dia", b:"A formação das vesículas de endocitose depende dos <b>filamentos de actina</b> logo abaixo da membrana (prova 2025.2). Depois a vesícula viaja sobre <b>microtúbulos</b>."},
 {k:"fig", f:"endossomo", cap:"O endossomo inicial recebe de fora e do Golgi e decide o destino."},
 {k:"t", h:"Sistema endossomal", b:"Os endossomos são vesículas que formam um complexo dinâmico entre a membrana plasmática e o Golgi. O <b>endossomo inicial</b> recebe vesículas de endocitose e vesículas do Golgi. A carga tem três destinos:<ol><li>segue para o <b>endossomo tardio → lisossomo</b>, onde é digerida;</li><li>volta ao <b>Golgi</b>;</li><li><b>reciclagem</b> para a membrana plasmática (receptores, transportadores voltam a ser usados).</li></ol>"},
 {k:"pega", b:"Prova 2023.1: “o sistema endossomal recebe vesículas de endocitose, mas <s>não envia</s> vesículas à membrana plasmática” é F: ele envia (reciclagem). Prova 2023.2: a APP chega ao endossomo vindo do <b>Golgi</b>, não direto do RE."},
 {k:"t", h:"Lisossomos", b:"Principal local de <b>digestão intracelular</b>. Têm <b>hidrolases ácidas</b>: proteases, nucleases, lipases, glicosidases, fosfatases, sulfatases. Funcionam em <b>pH ácido (~5)</b>, mantido por uma <b>bomba de H⁺</b> que gasta ATP. Se vazar, no citosol (pH ~7,2) quase não funcionam.<br><br>As hidrolases são feitas no <b>RER</b>, etiquetadas no <b>Golgi</b> (manose-6-fosfato) e chegam pelo endossomo. Material chega por endocitose, fagocitose e autofagia."},
 {k:"pega", b:"pH do lisossomo <s>básico</s> → ácido. Lisossomo <s>tem cadeia transportadora</s> / <s>produz ATP</s> → isso é mitocôndria. E na prova 2019.2 “enzimas lisossomais podem ser secretadas” foi marcado F: no esquema dele, elas vão do Golgi ao lisossomo."},
 {k:"dia", b:"Doenças de depósito lisossômico: falta uma hidrolase e o material se acumula. Na <b>doença de Tay-Sachs</b>, um gangliosídeo se acumula nos neurônios."},
 {k:"q", q:{tipo:"vf", s:"Moléculas da membrana plasmática podem ser endocitadas, enviadas aos endossomos iniciais e retornarem à membrana plasmática.", a:true, e:"É a reciclagem pelo sistema endossomal.", src:"P4 2019.2"}},
 {k:"q", q:{tipo:"mc", q:"Uma glicoproteína viral precisa ganhar O-glicosilação e sulfatação. Onde isso acontece?", o:["No citosol","No RER","No complexo de Golgi","No lisossomo"], a:2, e:"O-glicosilação, sulfatação e fosforilação de proteínas são feitas por enzimas do Golgi."}}
]},

/* ============ T9 ============ */
{id:"t9", parte:2, titulo:"Núcleo, mitocôndria e peroxissomo", sub:"Envelope nuclear, poros, ATP e DNA mitocondrial.", min:10, cards:[
 {k:"fig", f:"nucleo", cap:"O envelope nuclear tem duas membranas; a externa continua no RER."},
 {k:"t", h:"Núcleo", b:"<ul><li><b>Envelope nuclear</b>: duas membranas (duas bicamadas lipídicas). A <b>externa é contínua com a membrana do RER</b> e tem ribossomos.</li><li><b>Espaço perinuclear</b>: entre as duas, contínuo com o lúmen do RE.</li><li><b>Poros nucleares</b>: atravessam o envelope; controlam o que entra (proteínas com sinal nuclear) e o que sai (mRNA, ribossomos).</li><li><b>Lâmina nuclear</b>: rede de filamentos intermediários (laminas) por dentro da membrana interna; dá resistência mecânica.</li></ul>No núcleo acontecem replicação, transcrição e processamento do RNA."},
 {k:"pega", b:"Escreva com precisão: “a membrana <b>externa</b> do envelope nuclear é contínua à do RER” (2022.2, V). Na 2019.2, a frase genérica “a membrana nuclear é contínua ao RER” foi marcada F. E na 2019.2, “o RER tem membrana interna e externa” foi F: quem tem duas membranas é o envelope nuclear."},
 {k:"prof", b:"Prova 2019.2, questão 4: “Como acontecem a tradução e o direcionamento das proteínas envolvidas na transcrição?” Resposta: a transcrição ocorre no núcleo, então são proteínas nucleares. Elas são traduzidas inteiras no citosol e importadas pelos poros nucleares, porque têm sequência sinal para o núcleo."},
 {k:"fig", f:"mito", cap:"A cadeia transportadora fica na membrana interna, dobrada em cristas."},
 {k:"t", h:"Mitocôndria: a usina", b:"Principal sítio de produção de ATP nas células nucleadas. Oxida moléculas derivadas de carboidratos, lipídios e aminoácidos.<ol><li>Na <b>matriz</b>, o ciclo do ácido cítrico libera CO₂ e elétrons (NADH).</li><li>A <b>cadeia transportadora de elétrons</b>, na <b>membrana interna</b>, usa os elétrons para bombear H⁺ para o espaço intermembranar. No fim os elétrons <b>reduzem o O₂ a H₂O</b>.</li><li>O H⁺ volta pela <b>ATP sintase</b>, que gira como turbina e faz ATP.</li></ol>"},
 {k:"t", h:"Mitocôndria tem DNA próprio", b:"<ul><li>DNA próprio, <b>fita dupla</b> (circular).</li><li>Ribossomos e tRNAs próprios: faz <b>replicação, transcrição e tradução</b>.</li><li>Produz <b>algumas</b> das suas proteínas inteiras. A maioria vem do citosol, com sinal mitocondrial.</li></ul>"},
 {k:"pega", b:"<ul><li>“Todas as proteínas mitocondriais são produzidas no citosol” = F.</li><li>“Mitocôndrias produzem todas as proteínas de que precisam” = F.</li><li>“DNA mitocondrial é fita simples” = F.</li><li>Cadeia transportadora na membrana <s>externa</s> = F.</li><li>Peroxissomos e lisossomos <b>não</b> têm cadeia transportadora.</li></ul>"},
 {k:"t", h:"Peroxissomo", b:"Oxida moléculas (como ácidos graxos de cadeia muito longa) e destrói peróxido de hidrogênio (H₂O₂). Suas proteínas são feitas no <b>citosol</b> e entram depois de prontas (sinal Ser-Lys-Leu no final). Na prova 2019.2, “proteínas de peroxissomo são produzidas no RER” foi F."},
 {k:"dia", b:"O <b>cianeto</b> mata porque bloqueia o complexo IV: os elétrons não chegam ao O₂, a cadeia para, o gradiente de H⁺ some e a ATP sintase para de fazer ATP, mesmo com oxigênio no sangue."},
 {k:"q", q:{tipo:"vf", s:"Mitocôndrias reduzem o oxigênio à H₂O, oxidando moléculas derivadas de substratos energéticos como lipídios, carboidratos e aminoácidos.", a:true, e:"O O₂ é o aceptor final de elétrons da cadeia.", src:"P4 2019.2"}},
 {k:"q", q:{tipo:"mc", q:"Onde ficam as proteínas da cadeia transportadora de elétrons?", o:["Membrana externa da mitocôndria","Membrana interna da mitocôndria","Matriz do lisossomo","Membrana do peroxissomo"], a:1, e:"Na membrana interna, dobrada em cristas para caber mais complexos."}}
]},

/* ============ T10 ============ */
{id:"t10", parte:3, titulo:"Citoesqueleto", sub:"Actina, filamentos intermediários e microtúbulos.", min:12, cards:[
 {k:"t", h:"O que é", b:"Rede de <b>filamentos de proteína dentro da célula</b> (lado citosólico). Faz três coisas:<ul><li><b>Organização interna</b>: separa os cromossomos na divisão e posiciona as organelas.</li><li><b>Forma da célula</b>: o neurônio com prolongamentos longos, as vesículas da sinapse no lugar certo.</li><li><b>Movimento</b>: o neutrófilo correndo atrás de uma bactéria.</li></ul>É <b>dinâmico</b>: os filamentos são montados e desmontados o tempo todo, como as formigas que fazem uma ponte com o corpo e depois desfazem."},
 {k:"fig", f:"citoesq", cap:"Do mais fino ao mais grosso."},
 {k:"tab", h:"As três famílias", c:["","Actina","Intermediários","Microtúbulos"], r:[
   ["Subunidade","actina (globular)","queratina, vimentina...","dímero α/β-tubulina (globular)"],
   ["Diâmetro","~7 nm","~10 nm","~25 nm, tubo oco"],
   ["Nucleotídeo","ATP","nenhum","GTP"],
   ["Polaridade + e −","sim","não","sim"],
   ["Função","forma e movimento","resistência mecânica","organelas, transporte, fuso"]]},
 {k:"dia", b:"Frase das suas anotações: <b>actina forma a célula e faz o movimento; o intermediário faz a resistência mecânica; os microtúbulos organizam e transportam organelas.</b>"},
 {k:"t", h:"Microtúbulos", b:"<ul><li>Unidade: heterodímero de <b>α-tubulina + β-tubulina</b> (proteínas globulares) que liga GTP.</li><li>Dímeros em fila formam um protofilamento; <b>13</b> protofilamentos fecham um tubo oco.</li><li>Nascem no <b>centrossomo</b>, em anéis de γ-tubulina; a extremidade − fica presa nele e a + cresce para a periferia.</li><li>Funções: <b>trilhos</b> para vesículas e organelas, com as proteínas motoras <b>cinesina e dineína</b> (gastam ATP); <b>fuso mitótico</b> (separa cromossomos); posicionamento e ancoramento de organelas.</li><li>A proteína <b>tau</b> estabiliza os microtúbulos nos neurônios.</li></ul>"},
 {k:"prof", b:"Prova 2024.1, questão 4: “Descreva a estrutura X em nível molecular.” Microtúbulo: <b>polímero tubular das proteínas globulares α- e β-tubulina</b>. Estrutura Y (forma projeções de membrana): filamento de actina, <b>polímero da proteína globular actina</b>."},
 {k:"pega", b:"A pegadinha mais repetida do módulo: <b>vesículas andam sobre microtúbulos</b>. Não sobre filamentos intermediários (2023.1), nem sobre actina (2023.1, 2023.2). Também já caiu: microtúbulo feito de <s>actina e tubulina</s>; tau ligada a <s>filamentos intermediários</s>; microtúbulo <s>permanente</s> (é dinâmico); citoesqueleto chamado de <s>componente da matriz extracelular</s>."},
 {k:"t", h:"Filamentos de actina", b:"Fino (~7 nm), dupla hélice de actina com ATP, polarizado. Onde aparece:<ul><li><b>Córtex</b> abaixo da membrana: dá forma e firmeza.</li><li><b>Microvilosidades</b> do intestino.</li><li><b>Movimento ameboide</b>: polimeriza na frente e empurra a membrana.</li><li><b>Contração muscular</b> com a miosina.</li><li><b>Junções aderentes</b> e formação de <b>vesículas de endocitose</b> e projeções de membrana.</li></ul>"},
 {k:"t", h:"Filamentos intermediários", b:"~10 nm, como uma corda trançada. Monômero → dímero em espiral → tetrâmero (dois dímeros em sentidos opostos, por isso <b>sem polaridade</b>) → 8 tetrâmeros. <b>Não usam nucleotídeo</b>, são os menos dinâmicos. Função: <b>resistência mecânica</b>.<br><br>Tipos: <b>queratinas</b> (epitélio), <b>vimentina</b> (fibroblastos, músculo, neuróglia), <b>neurofilamentos</b> (neurônios), <b>laminas nucleares</b> (no núcleo)."},
 {k:"t", h:"Montar e desmontar: formas T e D", b:"A subunidade solta carrega um trifosfato (tubulina-GTP, actina-ATP): <b>forma T</b>, que encaixa bem. Depois de entrar, o nucleotídeo é hidrolisado (GTP→GDP, ATP→ADP): <b>forma D</b>, que solta mais fácil. A extremidade <b>+</b> cresce mais rápido; + e − são nomes das pontas, <b>não cargas elétricas</b>. Nos microtúbulos isso gera a instabilidade dinâmica."},
 {k:"dia", b:"Na <b>doença de Alzheimer</b>, a tau sofre fosforilação excessiva e forma emaranhados. Os microtúbulos perdem estabilidade e o <b>transporte de vesículas</b> nos neurônios falha (2023.2). A <b>colchicina</b> (gota) impede a montagem dos microtúbulos; <b>paclitaxel</b> e <b>vincristina</b> travam o fuso e param a mitose de células de câncer."},
 {k:"q", q:{tipo:"vf", s:"O transporte de vesículas, como as contendo proteínas e neurotransmissores, será afetado pelo mau funcionamento da tau.", a:true, e:"Tau estabiliza microtúbulos, que são os trilhos das vesículas.", src:"P4 2023.2"}},
 {k:"q", q:{tipo:"mc", q:"Qual componente do citoesqueleto dá forma e dinâmica à membrana plasmática, formando projeções de membrana?", o:["Microtúbulos","Filamentos intermediários","Filamentos de actina","Glicosaminoglicanos"], a:2, e:"Actina: córtex, microvilosidades, lamelipódios.", src:"P4 2024.1"}}
]},

/* ============ T11 ============ */
{id:"t11", parte:3, titulo:"Junções celulares e matriz extracelular", sub:"Ocludente, aderente, desmossomo, GAGs e proteoglicanos.", min:12, cards:[
 {k:"t", h:"Células grudadas num tecido", b:"<ul><li><b>Epitélio</b> (pele, intestino): células coladas umas nas outras, pouca matriz, apoiadas na <b>lâmina basal</b>. Quem segura a força são as junções ligadas ao citoesqueleto.</li><li><b>Tecido conjuntivo</b> (derme, tendão): células espalhadas em muita matriz, com fibras de colágeno. Quem segura a força é a própria matriz.</li></ul>"},
 {k:"fig", f:"juncoes", cap:"As junções de uma célula epitelial, do topo (apical) à base."},
 {k:"tab", h:"Junções", c:["Junção","Proteína","Liga-se a","Para quê"], r:[
   ["Ocludente","claudinas, ocludinas","—","veda o espaço entre células"],
   ["Aderente","caderinas","actina","cinturão que une as células"],
   ["Desmossomo","caderinas","filamentos intermediários","rebite célula–célula"],
   ["Comunicante (gap)","conexinas","—","canal entre citosóis vizinhos"],
   ["Hemidesmossomo","integrinas","filamentos intermediários","prende a célula à lâmina basal"]]},
 {k:"t", h:"Receita para não confundir", b:"<ol><li>Qual filamento? Actina = <b>aderente</b>. Intermediário = desmossomo ou hemidesmossomo.</li><li>Prende com quem? Outra célula = <b>desmossomo</b> (caderinas). Matriz = <b>hemidesmossomo</b> (integrinas).</li><li>“Hemi” = metade: só um lado é célula.</li></ol>Ocludente + aderente + desmossomo, de cima para baixo, formam o <b>complexo juncional</b>."},
 {k:"dia", b:"No <b>pênfigo</b>, anticorpos atacam uma caderina do desmossomo e a pele forma bolhas. No intestino, a <b>junção ocludente</b> impede a glicose absorvida de voltar entre as células e mantém o SGLT1 no topo e o GLUT2 na base."},
 {k:"t", h:"Matriz extracelular (MEC)", b:"Rede tridimensional de moléculas <b>fora</b> das células, no espaço entre elas.<ul><li><b>Componentes</b>: proteínas (colágeno, elastina, fibronectina, laminina), glicoproteínas, proteoglicanos e glicosaminoglicanos.</li><li><b>Funções</b>: suporte, elasticidade, resistência e coesão; regula adesão, migração, proliferação e diferenciação; guarda fatores de crescimento; ajuda na regeneração.</li><li>As células se ligam à MEC por <b>integrinas</b>.</li><li><b>Metaloproteinases (MMPs)</b> degradam e remodelam a MEC. Alterações na MEC contribuem para fibrose e câncer.</li></ul>"},
 {k:"prof", b:"Na prova 2023.1, 10 das 11 afirmações sobre MEC eram <b>V</b>. A única F trocou o centro do proteoglicano por ácido hialurônico. Leia a MEC procurando a palavra trocada, sem medo de marcar V."},
 {k:"fig", f:"mec", cap:"Agregado de proteoglicanos: proteínas centrais com GAGs presas a um ácido hialurônico."},
 {k:"t", h:"GAGs e proteoglicanos", b:"<ul><li><b>Glicosaminoglicanos (GAGs)</b>: heteropolissacarídeos <b>aniônicos</b> (carga negativa), <b>sulfatados ou não</b>. Ex.: sulfato de heparana, sulfato de condroitina.</li><li><b>Ácido hialurônico</b> (hialuronato): GAG <b>não sulfatado</b>.</li><li><b>Proteoglicano</b>: uma <b>proteína central</b> com várias cadeias de GAG presas. Fica na MEC e na membrana plasmática.</li><li>Vários proteoglicanos (ex.: agrecano) ligados a uma molécula de hialuronato por proteínas de ligação formam um <b>agregado</b>.</li></ul>"},
 {k:"pega", b:"<ul><li>Núcleo do proteoglicano de <s>ácido hialurônico</s> → <b>proteína</b> (2023.1).</li><li>GAG feito de <s>proteínas sulfatadas e carboidratos catiônicos</s> → carboidratos aniônicos (2023.2).</li><li>Sulfato com carga <s>positiva</s> → negativa (2023.2).</li><li><s>Proteases</s> degradam GAG cortando ligações peptídicas → proteases cortam <b>proteínas</b> (2023.2).</li><li>GAG como componente do <s>citoesqueleto</s> → da MEC (2024.1).</li></ul>"},
 {k:"dia", b:"Vários vírus usam o <b>sulfato de heparana</b> da superfície celular como correceptor para se prender: herpes (2024.1) e SARS-CoV-2 (2025.2)."},
 {k:"q", q:{tipo:"vf", s:"Proteoglicanos são formados por uma proteína central, à qual são ligadas várias unidades de glicosaminoglicanos.", a:true, e:"Definição de proteoglicano.", src:"P4 2023.2"}},
 {k:"q", q:{tipo:"mc", q:"Um componente da MEC é um heteropolissacarídeo sulfatado aniônico que facilita a ligação do vírus. Ele pertence a qual classe?", o:["Glicoproteínas","Glicosaminoglicanos","Filamentos intermediários","Glicerofosfolipídeos"], a:1, e:"Heteropolissacarídeo sulfatado e aniônico = GAG (ex.: sulfato de heparana).", src:"P4 2025.2"}}
]},

/* ============ T12 ============ */
{id:"t12", parte:3, titulo:"Casos de prova: fármacos e vírus", sub:"AZT, aciclovir, 5-FU, gemcitabina e como cada vírus usa a célula.", min:12, cards:[
 {k:"t", h:"Como o professor monta a P4", b:"Toda prova recente tem um tema e muitas afirmações de V ou F, mais perguntas curtas:<ul><li>2019.2: quadro de moléculas (fármacos)</li><li>2022.2: V ou F direto</li><li>2023.1: rotavírus</li><li>2023.2: doença de Alzheimer</li><li>2024.1: herpes simplex</li><li>2025.2: COVID-19</li></ul>Estratégia: para cada processo, saiba <b>onde ocorre</b>, <b>quem faz</b> e <b>em que sentido</b>. Quase toda afirmação F troca um desses três."},
 {k:"tab", h:"Fármacos que já caíram", c:["Fármaco","O que é","Por que funciona"], r:[
   ["Didesoxinucleotídeo","nucleotídeo sem OH no 3′","sem 3′-OH não forma a próxima fosfodiéster: a síntese para"],
   ["AZT (zidovudina)","análogo de timidina","bloqueia a transcriptase reversa do HIV"],
   ["Aciclovir","análogo de nucleosídeo (guanina, púrica)","vira trifosfato só na célula infectada e trava o DNA viral"],
   ["Gemcitabina","desoxicitidina com 2 F no C2′ (nucleosídeo, pirimídica)","inibe a síntese de desoxirribonucleotídeos: bloqueia o DNA"],
   ["5-fluorouracil","base pirimídica modificada","inibe a síntese de dTMP: bloqueia o DNA, mata células na fase S"],
   ["Levofloxacino","inibidor de topoisomerase","a replicação bacteriana para"],
   ["Colchicina, vincristina, paclitaxel","agem na tubulina","sem microtúbulos dinâmicos, sem fuso"]]},
 {k:"t", h:"Aciclovir em detalhe (2024.1)", b:"<ul><li>Tem <b>guanina</b> (base púrica), que faz <b>3 ligações de H com citosina</b>.</li><li>No lugar da pentose tem só uma <b>cadeia aberta</b>: não tem fosfato (análogo de <b>nucleosídeo</b>) e não tem <b>OH no 3′</b>.</li><li>Só a <b>timidina quinase viral</b> inicia a fosforilação. Células normais não o ativam.</li><li>A DNA polimerase viral usa a forma <b>trifosfato</b> (ACV-TP), liga ao 3′ do DNA e libera <b>PPi</b>. Sem 3′-OH, a fita não cresce mais.</li></ul>"},
 {k:"q", q:{tipo:"vf", s:"A síntese do DNA é interrompida pela adição do aciclovir porque esta molécula não possui a hidroxila na posição 2′.", a:false, e:"Falta a hidroxila na posição 3′, que faria a próxima ligação fosfodiéster.", src:"P4 2024.1"}},
 {k:"tab", h:"Cada vírus, um caminho", c:["Vírus","Genoma","O que cai"], r:[
   ["Rotavírus","RNA fita dupla","replica no citosol; não usa DNA polimerase nem DNA helicase"],
   ["SARS-CoV-2","RNA fita simples positiva","funciona como mRNA: traduzido direto no citosol; tem quepe 5′ e cauda poli-A"],
   ["HIV","RNA","transcriptase reversa faz DNA a partir do RNA"],
   ["Herpes (HSV)","DNA fita dupla","entra no núcleo pelos poros; replica no núcleo; glicoproteínas passam por RE e Golgi"]]},
 {k:"t", h:"O que todo vírus usa da célula", b:"<ul><li><b>Ribossomos e tRNAs</b> humanos, no citosol (código universal).</li><li>Proteínas virais de membrana e glicoproteínas: <b>RER → Golgi</b>, com sequência sinal.</li><li>Proteínas virais que vão ao núcleo: <b>sinal de localização nuclear</b>.</li><li>Transporte de vesículas: <b>microtúbulos</b>. Entrada em vesícula: <b>endocitose</b> (com actina).</li><li>Energia: <b>mitocôndrias</b>.</li><li>Ligação à célula: <b>sulfato de heparana</b> (GAG) e receptores.</li></ul>"},
 {k:"pega", b:"“No caso de vírus, o pareamento de bases é diferente, podendo ocorrer entre adenina e guanina” = F. “Os códons dos vírus codificam aminoácidos diferentes” = F. O vírus segue as mesmas regras de química e o mesmo código."},
 {k:"q", q:{tipo:"vf", s:"A replicação do material genético do rotavírus, que é RNA, necessita de DNA polimerase e DNA helicase.", a:false, e:"RNA viral é copiado por RNA polimerase dependente de RNA; não precisa das enzimas de DNA.", src:"P4 2023.1"}},
 {k:"q", q:{tipo:"mc", q:"A gemcitabina inibe a síntese de desoxirribonucleotídeos. Uma célula tratada fica sem conseguir sintetizar:", o:["DNA","RNA","proteínas","lipídeos"], a:0, e:"Desoxirribonucleotídeos são os tijolos do DNA.", src:"P4 2019.2"}}
]}
];
