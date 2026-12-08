/* Trilhas de aprendizagem: cada card é um passo. k = tipo do card
   t = texto | dia = no dia a dia | pega = pegadinha do professor | prof = como caiu na prova
   tab = tabela curta | fig = figura | q = pergunta de checagem (precisa responder para seguir) */
window.PARTES = [
  {n:1, nome:"Aminoácidos e estrutura de proteínas", cor:"p1"},
  {n:2, nome:"Ligantes e hemoglobina", cor:"p2"},
  {n:3, nome:"Enzimas", cor:"p3"}
];

window.TRILHAS = [
/* ============ T1 ============ */
{id:"t1", parte:1, titulo:"Aminoácidos: as peças", sub:"Estrutura geral, os cinco grupos, os essenciais e os códigos.", min:14, cards:[
 {k:"t", h:"A grande ideia", b:"Uma proteína é um colar de contas. Existem <b>20 tipos de conta</b>, os aminoácidos comuns, e a <b>ordem</b> em que elas aparecem decide como o colar se dobra e o que ele faz. Hemoglobina, insulina, colágeno, anticorpos e enzimas são todos colares desse tipo."},
 {k:"fig", f:"aa", cap:"Todo aminoácido tem o mesmo “esqueleto” em volta do carbono α. O que muda de um para outro é a cadeia lateral (R)."},
 {k:"t", h:"Quatro grupos presos ao carbono α", b:"<ul><li><b>grupo α-amino</b> (–NH₂, que em pH 7,4 fica –NH₃⁺);</li><li><b>grupo α-carboxil</b> (–COOH, que em pH 7,4 fica –COO⁻);</li><li>um <b>hidrogênio</b>;</li><li>a <b>cadeia lateral R</b>, que dá a identidade do aminoácido.</li></ul>No pH do corpo, o aminoácido livre tem uma carga + e uma − ao mesmo tempo. Essa forma se chama <b>zwitterion</b>."},
 {k:"q", q:{tipo:"vf", s:"Em pH fisiológico, o grupo α-carboxil de um aminoácido livre está protonado (–COOH).", a:false, e:"Em pH 7,4 o α-carboxil perde o H⁺ e fica –COO⁻. Quem está protonado é o α-amino (–NH₃⁺).", src:"P2 2022.1"}},
 {k:"t", h:"L ou D: só L nas proteínas", b:"O carbono α está ligado a quatro grupos diferentes, então é <b>quiral</b>: existem duas formas que são imagem no espelho uma da outra, a <b>L</b> e a <b>D</b> (enantiômeros). As proteínas humanas são feitas <b>só de L-aminoácidos</b>.<br><br>A exceção é a <b>glicina</b>: a cadeia lateral dela é um H. Com dois H no carbono α, ele não é quiral. Dos 20 comuns, 19 são quirais."},
 {k:"pega", b:"Prova 2024.1: “A glicina é um aminoácido com carbono α quiral, existindo assim sob duas formas, a L- e a D-glicina” foi <b>F</b>. A glicina é o único aminoácido comum <b>sem</b> carbono α quiral."},
 {k:"fig", f:"grupos", cap:"Os cinco grupos usados pelo professor (classificação do Lehninger). O asterisco marca os essenciais."},
 {k:"tab", h:"Alifáticos apolares e aromáticos", c:["Aminoácido","3 letras","1 letra","Grupo","Essencial?"], r:[
   ["Glicina","Gly","G","alifático apolar","não"],["Alanina","Ala","A","alifático apolar","não"],["Valina","Val","V","alifático apolar","sim"],["Prolina","Pro","P","alifático apolar","não"],["Leucina","Leu","L","alifático apolar","sim"],["Isoleucina","Ile","I","alifático apolar","sim"],["Metionina","Met","M","alifático apolar (tem S)","sim"],
   ["Fenilalanina","Phe","F","aromático","sim"],["Tirosina","Tyr","Y","aromático","não"],["Triptofano","Trp","W","aromático","sim"]]},
 {k:"tab", h:"Polares não carregados e carregados", c:["Aminoácido","3 letras","1 letra","Grupo","Essencial?"], r:[
   ["Serina","Ser","S","polar não carregado","não"],["Treonina","Thr","T","polar não carregado","sim"],["Cisteína","Cys","C","polar não carregado (tem S)","não"],["Asparagina","Asn","N","polar não carregado","não"],["Glutamina","Gln","Q","polar não carregado","não"],
   ["Lisina","Lys","K","carregado positivamente","sim"],["Arginina","Arg","R","carregado positivamente","não"],["Histidina","His","H","carregado positivamente","sim"],
   ["Aspartato","Asp","D","carregado negativamente","não"],["Glutamato","Glu","E","carregado negativamente","não"]]},
 {k:"dia", b:"Os códigos de uma letra que confundem: <b>F</b> = Phe (“<b>F</b>enilalanina”), <b>W</b> = Trp (o tri<b>p</b>tofano tem dois anéis, “double-u”), <b>Y</b> = Tyr (t<b>y</b>rosine), <b>K</b> = Lys, <b>R</b> = Arg (“a<b>R</b>ginina”), <b>D</b> = Asp (aspar<b>D</b>ato), <b>E</b> = Glu, <b>N</b> = Asn (asparagi<b>N</b>a), <b>Q</b> = Gln."},
 {k:"t", h:"Os 9 essenciais", b:"<b>Essencial</b> é o aminoácido que o corpo humano não fabrica (ou não fabrica o bastante). Ele precisa vir da <b>dieta</b>. São nove:<br><b>His, Ile, Leu, Lys, Met, Phe, Thr, Trp, Val</b>.<br><br>Para decorar, o soldado “<b>PVT TIM HaLL</b>”: <b>P</b>he, <b>V</b>al, <b>T</b>hr, <b>T</b>rp, <b>I</b>le, <b>M</b>et, <b>H</b>is, <b>L</b>eu, <b>L</b>ys.<br><br>Os três de cadeia <b>ramificada</b> (Val, Leu, Ile) são todos essenciais."},
 {k:"dia", b:"<b>Fenilcetonúria</b>: falta a enzima <b>fenilalanina hidroxilase</b>, que transforma Phe em Tyr. A Phe se acumula e lesa o cérebro, então a dieta precisa ter pouca Phe. Por isso o aleitamento de bebês com fenilcetonúria é limitado: a caseína do leite tem muita fenilalanina. É o teste do pezinho que descobre."},
 {k:"prof", b:"O professor dá uma molécula derivada de aminoácido e pergunta a origem. <b>DMT</b> (Ayahuasca, 2022.1) e <b>melatonina</b> (2023.1) vêm do <b>triptofano</b> (Trp, W): aromático e essencial. <b>Dopamina</b> (2023.2) vem da <b>tirosina</b>. Nessas moléculas falta o <b>grupo α-carboxil</b>, por isso elas não são aminoácidos."},
 {k:"q", q:{tipo:"mc", q:"O DMT do Ayahuasca e a melatonina derivam do mesmo aminoácido essencial. Qual?", o:["Tirosina","Triptofano","Fenilalanina","Histidina"], a:1, e:"Triptofano (Trp, W), do grupo dos aromáticos. A tirosina, precursora da dopamina, não é essencial.", src:"P2 2022.1 e 2023.1"}},
 {k:"t", h:"A carga depende do pH", b:"As cadeias laterais que ganham ou perdem H⁺ mudam de carga com o pH. Em pH 7,4:<ul><li><b>Lys</b> e <b>Arg</b>: positivas;</li><li><b>Asp</b> (aspartato) e <b>Glu</b> (glutamato): negativas;</li><li><b>His</b>: pKa perto de 6, então em pH 7,4 a maior parte está neutra, mas ela fica no grupo dos positivos.</li></ul>Por isso o pH muda as cargas da proteína e pode desfazer as pontes salinas."},
 {k:"q", q:{tipo:"vf", s:"A carga da cadeia lateral de um aminoácido depende do pH no qual a proteína se encontra.", a:true, e:"Grupos ionizáveis ganham ou perdem H⁺ conforme o pH.", src:"P2 2022.1"}}
]},

/* ============ T2 ============ */
{id:"t2", parte:1, titulo:"Ligação peptídica e peptídeos", sub:"Condensação, N e C-terminal, como contar resíduos, encefalinas e insulina.", min:12, cards:[
 {k:"t", h:"Como as contas se prendem", b:"O <b>grupo α-carboxil</b> de um aminoácido reage com o <b>grupo α-amino</b> do seguinte. Sai uma <b>molécula de água</b> (condensação) e fica uma ligação <b>amida</b>, chamada <b>ligação peptídica</b>. É covalente e forte.<br><br>O caminho inverso, a água entrando para quebrar a ligação, é a <b>hidrólise</b>."},
 {k:"fig", f:"peptidica", cap:"Dipeptídeo. A ligação peptídica (destacada) une o carbono da carbonila ao nitrogênio do resíduo seguinte."},
 {k:"t", h:"Lendo um peptídeo", b:"<ul><li>A ponta com o α-amino livre é a <b>N-terminal</b>; a ponta com o α-carboxil livre é a <b>C-terminal</b>.</li><li>A sequência se escreve da N para a C: YGGFM começa na Tyr e termina na Met.</li><li>Cada aminoácido dentro da cadeia se chama <b>resíduo</b> (perdeu parte dos átomos ao formar a ligação).</li><li>Com <b>n</b> resíduos há <b>n − 1</b> ligações peptídicas.</li></ul>Nomes pelo tamanho: dipeptídeo (2), tripeptídeo (3), oligopeptídeo (até cerca de 20 resíduos), polipeptídeo (muitos)."},
 {k:"q", q:{tipo:"vf", s:"Ligações peptídicas podem ser feitas entre dois grupos α-carboxil de aminoácidos.", a:false, e:"A ligação peptídica é sempre entre um α-carboxil e um α-amino.", src:"P2 2022.1"}},
 {k:"tab", h:"Contando resíduos e ligações", c:["Peptídeo","Resíduos","Ligações peptídicas"], r:[
   ["dipeptídeo","2","1"],["encefalina YGGFM","5","4"],["GGAFKDS (lista)","7","6"],["α-sinucleína","140","139"]]},
 {k:"t", h:"Encefalinas: uma letra de diferença", b:"As encefalinas são pentapeptídeos opioides do nosso corpo: <b>YGGFM</b> (Met-encefalina) e <b>YGGFL</b> (Leu-encefalina). Elas diferem só no resíduo C-terminal, Met ou Leu. Isso é uma diferença na <b>estrutura primária</b>.<br><br>Essenciais em cada uma: Phe e Met na primeira; Phe e Leu na segunda. Tyr e Gly não são essenciais."},
 {k:"q", q:{tipo:"mc", q:"As encefalinas YGGFM e YGGFL diferem em qual nível de estrutura?", o:["Primária","Secundária","Terciária","Quaternária"], a:0, e:"Muda a sequência de resíduos (Met × Leu no fim), que é a estrutura primária."}},
 {k:"t", h:"Insulina: duas cadeias", b:"A insulina tem <b>duas cadeias</b>: a <b>A</b> (21 resíduos) e a <b>B</b> (30 resíduos). Elas ficam presas por <b>duas pontes dissulfeto</b>, e a cadeia A tem mais uma ponte dissulfeto dentro dela.<br><br>A cadeia A começa com <b>Gly</b> (GIVEQ…); a cadeia B começa com <b>Phe</b> (FVNQ…). A sequência de letras mostra a estrutura primária; o desenho em fitas mostra as α-hélices."},
 {k:"prof", b:"Prova 2024.1, sobre a insulina: “resíduo de L-fenilalanina na N-terminal de uma das cadeias” <b>V</b>; “glicina na N-terminal de uma das cadeias” <b>V</b>; “não possui estrutura quaternária, pois apresenta apenas uma cadeia” <b>F</b> (são duas); “a figura evidencia pontes de <s>hidrogênio</s> entre duas cisteínas” <b>F</b> (são pontes <b>dissulfeto</b>)."},
 {k:"q", q:{tipo:"vf", s:"A insulina apresenta um resíduo de L-fenilalanina na extremidade N-terminal de uma de suas cadeias peptídicas.", a:true, e:"A cadeia B começa com Phe (FVNQ…).", src:"P2 2024.1"}},
 {k:"dia", b:"Moléculas derivadas de aminoácidos aparecem muito nas provas. <b>Triptofano</b> dá serotonina, melatonina e DMT. <b>Tirosina</b> dá dopamina. Elas perdem o grupo α-carboxil (descarboxilação), então deixam de ser aminoácidos.<br><br>E o caminho contrário também existe: o <b>piruvato</b> da glicólise vira <b>alanina</b> por transaminação (enzima ALT), recebendo o grupo amino do glutamato."},
 {k:"q", q:{tipo:"vf", s:"Como o corpo produz alanina a partir do piruvato por transaminação, a alanina não é um aminoácido essencial.", a:true, e:"Essencial é o que o corpo não fabrica. Se há uma reação que produz alanina no nosso corpo, ela não é essencial.", src:"P2 2024.1"}},
 {k:"pega", b:"Prova 2024.1 perguntou: “a reação inversa da ALT gera L-glutamato; então o glutamato é essencial?”. <b>Não</b>. A reação mostra justamente que o corpo <b>fabrica</b> glutamato. Ele tem cadeia lateral <b>carregada negativamente</b>."}
]},

/* ============ T3 ============ */
{id:"t3", parte:1, titulo:"Os quatro níveis de estrutura", sub:"Primária, secundária, terciária, quaternária e as forças de cada uma.", min:15, cards:[
 {k:"t", h:"Forma é função", b:"A cadeia de aminoácidos não fica esticada. Ela se dobra numa forma tridimensional própria, a <b>forma nativa</b>. É essa forma que cria o sítio onde o substrato ou o ligante se encaixa. O professor organiza essa dobra em quatro níveis."},
 {k:"fig", f:"niveis", cap:"Os quatro níveis. Na representação em fitas, a espiral é α-hélice e a seta larga é fita β."},
 {k:"tab", h:"Os níveis e o que os mantém", c:["Nível","O que é","Mantido por"], r:[
   ["Primária","sequência de resíduos","ligações peptídicas (covalentes)"],
   ["Secundária","α-hélice, folha β, curva β","ligações de H entre ligações peptídicas (C=O com N–H)"],
   ["Terciária","dobra completa de uma cadeia","H, hidrofóbicas, pontes salinas, dispersão e pontes dissulfeto"],
   ["Quaternária","duas ou mais cadeias juntas","as mesmas forças da terciária"]]},
 {k:"pega", b:"O professor troca o nível. Prova 2022.1: “estruturas <s>primárias</s> denominadas α-hélice” <b>F</b>. Prova 2024.1: “estruturas <s>terciárias</s> do tipo hélice α” <b>F</b> e “folhas β, as quais são estruturas <s>terciárias</s>” <b>F</b>. Prova 2023.2: “uma estrutura <s>quaternária</s> observada é a α-hélice” <b>F</b>. Hélice e folha são sempre <b>secundárias</b>."},
 {k:"q", q:{tipo:"vf", s:"α-Hélices e folhas β são exemplos de estrutura secundária encontrados em certas proteínas.", a:true, e:"São os dois tipos principais de estrutura secundária.", src:"P2 2022.1"}},
 {k:"t", h:"Secundária: o esqueleto faz as ligações de H", b:"Na <b>α-hélice</b>, a cadeia se enrola como uma mola. O C=O de um resíduo faz ligação de hidrogênio com o N–H de um resíduo quatro posições à frente.<br><br>Na <b>folha β</b>, trechos esticados (fitas) ficam lado a lado e as ligações de H ficam entre as fitas.<br><br>Nos dois casos as ligações de H são entre <b>ligações peptídicas</b> (o esqueleto). As cadeias laterais não participam."},
 {k:"fig", f:"forcas", cap:"Forças da terciária. Só a ponte dissulfeto é covalente; as outras são fracas, mas são muitas."},
 {k:"tab", h:"Quem faz cada interação", c:["Interação","Entre","Exemplo"], r:[
   ["Ponte dissulfeto (covalente)","duas Cys (vira cistina)","Cys–S–S–Cys"],
   ["Ponte salina (par iônico)","cadeia + com cadeia −","Lys com Asp; Arg com Glu"],
   ["Ligação de hidrogênio","grupos polares","Ser com Gln; Tyr com Asn"],
   ["Interação hidrofóbica","cadeias apolares","Phe com Ile; Leu com Val"],
   ["Dispersão (London)","anéis aromáticos e apolares","Phe com Tyr"]]},
 {k:"pega", b:"Prova 2022.1 trouxe várias trocas: “pontes salinas entre <s>Leu e Ile</s>” <b>F</b> (são apolares); “ponte salina entre Arg e <s>His</s>” <b>F</b> (as duas são do grupo positivo); “ligações de H entre cadeias <s>hidrofóbicas</s>” <b>F</b>; “pontes dissulfeto são <s>fracas</s> e ligações de H <s>covalentes</s>” <b>F</b>; “a ligação S–S é covalente <s>polar</s>” <b>F</b>: dois átomos iguais, ligação apolar."},
 {k:"q", q:{tipo:"vf", s:"Uma ponte salina pode ser formada entre um resíduo de lisina e um de aspartato em pH fisiológico.", a:true, e:"Lys é positiva e Asp é negativo em pH 7,4: par iônico.", src:"P2 2022.1"}},
 {k:"t", h:"Ponte dissulfeto", b:"Duas <b>cisteínas</b> reagem pelos grupos –SH e formam –S–S–, uma ligação <b>covalente</b>. O par se chama <b>cistina</b>.<ul><li>Estabiliza a estrutura <b>terciária</b> (dentro da cadeia) e a <b>quaternária</b> (entre cadeias, como na insulina).</li><li>Resiste muito mais ao calor do que as ligações de H.</li><li>A cisteína <b>não</b> é essencial. A lisina não faz ponte dissulfeto.</li><li>Sem cisteína não há ponte dissulfeto: a α-sinucleína não tem Cys.</li></ul>"},
 {k:"q", q:{tipo:"vf", s:"Pontes dissulfeto estabilizam a estrutura secundária de proteínas.", a:false, e:"A secundária é mantida por ligações de H entre ligações peptídicas. Pontes dissulfeto estabilizam terciária e quaternária.", src:"P2 2022.1"}},
 {k:"t", h:"Quaternária e grupo prostético", b:"<b>Quaternária</b> exige duas ou mais cadeias. Podem ser iguais (<b>homodímero</b>, como a MAO) ou diferentes (hemoglobina 2α + 2β; proteína G com α, β e γ). Uma proteína de uma cadeia só, como o receptor MT1 ou a α-sinucleína, não tem quaternária.<br><br><b>Grupo prostético</b> é uma parte <b>não peptídica</b> que faz parte da estrutura da proteína: o <b>heme</b> da hemoglobina, o <b>FAD</b> da MAO, o oligossacarídeo da VAP2B."},
 {k:"q", q:{tipo:"vf", s:"Por ser homodimérica, a MAO não tem estrutura quaternária.", a:false, e:"Homodímero = duas cadeias iguais. Duas cadeias já formam estrutura quaternária.", src:"P2 2022.1"}},
 {k:"t", h:"Globulares e fibrosas", b:"<b>Globulares</b> (enzimas, hemoglobina, MAO, anticorpos): compactas e solúveis. Os resíduos <b>hidrofóbicos ficam no interior</b>, longe da água; os polares e carregados ficam na superfície.<br><br><b>Fibrosas</b> (colágeno, queratina): longas e estruturais, dão resistência."},
 {k:"q", q:{tipo:"vf", s:"Proteínas globulares tendem a expor seus resíduos de aminoácidos hidrofóbicos na sua superfície exposta à água.", a:false, e:"Elas escondem os hidrofóbicos no interior (efeito hidrofóbico).", src:"P2 2022.1"}}
]},

/* ============ T4 ============ */
{id:"t4", parte:1, titulo:"Desnaturação, príons e agregados", sub:"O que desfaz a forma, por que o calor mata a enzima e o que acontece no Parkinson.", min:11, cards:[
 {k:"t", h:"A forma nativa é frágil", b:"A forma nativa depende de muitas interações fracas. <b>Desnaturar</b> é desfazer essas interações: a proteína perde a forma e, com ela, a função.<br><br>As ligações peptídicas continuam inteiras, então a <b>estrutura primária não muda</b>. O que se perde são a secundária, a terciária e a quaternária.<br><br>Desnaturam: <b>calor</b>, <b>pH</b> fora da faixa, <b>solventes orgânicos</b> (etanol, acetona), <b>detergentes</b> e <b>ureia</b>."},
 {k:"fig", f:"desnat", cap:"Desnaturada, a cadeia continua com a mesma sequência, mas sem a dobra que fazia o sítio funcionar."},
 {k:"tab", h:"Cada agente e o que ele desfaz", c:["Agente","O que desfaz"], r:[
   ["Calor","ligações de H e outras interações fracas (as moléculas vibram demais)"],
   ["pH ácido ou básico","muda as cargas: desfaz pontes salinas e ligações de H"],
   ["Etanol e outros solventes","interações hidrofóbicas"],
   ["Ureia","ligações de H (compete por elas)"]]},
 {k:"q", q:{tipo:"vf", s:"A adição de etanol ao receptor MT1 poderia alterar a sua forma e a sua função por desfazer interações hidrofóbicas.", a:true, e:"Solvente orgânico desfaz interações hidrofóbicas e desnatura.", src:"P2 2023.1"}},
 {k:"dia", b:"<b>Milho doce</b> (lista de enzimologia): depois de colhido, enzimas do milho transformam açúcar em amido. Mergulhar a espiga em água fervente <b>desnatura essas enzimas</b>, e o milho continua doce.<br><br><b>Soro antiofídico</b>: é proteína (fragmentos de anticorpo). Por isso fica na geladeira (2 a 8 °C), precisa de pH adequado e não deve ser usado se estiver turvo ou com precipitado, sinal de proteína desnaturada e agregada."},
 {k:"q", q:{tipo:"mc", q:"Por que o milho mergulhado em água fervente logo após a colheita continua doce no congelador?", o:["O calor desnatura as enzimas que transformam o açúcar em amido","O calor transforma o amido em açúcar","A água fervente dilui o amido","O frio do congelador ativa as enzimas que fazem açúcar"], a:0, e:"Sem enzima ativa, o açúcar não vira amido."}},
 {k:"prof", b:"Prova 2022.2: a VAP2B aquecida a 100 °C perde a atividade porque <b>desnatura</b>. Na mesma prova: por que guardar o soro anticrotálico a 2–8 °C, outro fator de estabilidade (o <b>pH</b>) e por que descartar se estiver turvo (proteínas desnaturadas e precipitadas)."},
 {k:"t", h:"Enzimas que aguentam 95 °C", b:"A bactéria <i>Thermus thermophilus</i> vive em gêiseres e tem glicosidases com atividade máxima perto de 95 °C. A interação que mais ajuda a manter essas proteínas inteiras é a <b>ponte dissulfeto</b>: por ser covalente, ela resiste ao calor que quebra as ligações de H."},
 {k:"q", q:{tipo:"vf", s:"Pontes dissulfeto são mais resistentes à quebra pelo calor em relação a ligações de hidrogênio.", a:true, e:"Ligação covalente exige muito mais energia para quebrar.", src:"P2 2022.1"}},
 {k:"fig", f:"fibrila", cap:"Na doença de Parkinson, a α-sinucleína troca trechos de α-hélice por folhas β e se empilha em fibrilas."},
 {k:"t", h:"Quando a dobra dá errado", b:"<b>Príons</b>: a proteína normal (PrPC) é rica em α-hélice; a forma infecciosa (PrPSc) é rica em folha β e induz outras moléculas a mudar.<br><br><b>Parkinson</b>: a α-sinucleína nativa tem α-hélice; nos <b>corpos de Lewy</b> ela forma fibrilas de folhas β empilhadas. A sequência é a mesma; muda a dobra. As fibrilas são mantidas por <b>interações hidrofóbicas</b> entre cadeias apolares (como Ala53 com Ala53) e por pares polares ou iônicos (como His50 com Glu57)."},
 {k:"pega", b:"Prova 2023.2: “apresenta β-folhas em sua forma nativa e α-hélice nas fibrilas” <b>F</b>: é o contrário. “A nativa e a da fibrila têm estruturas primárias diferentes” <b>F</b>: mesma proteína, mesma sequência."},
 {k:"q", q:{tipo:"vf", s:"Em um indivíduo, a α-sinucleína nativa e a α-sinucleína em fibrila possuem estruturas primárias diferentes.", a:false, e:"A sequência é a mesma. O que muda é a estrutura secundária (hélice → folha β) e o empilhamento.", src:"P2 2023.2"}}
]},

/* ============ T5 ============ */
{id:"t5", parte:2, titulo:"Ligantes, receptores e alosteria", sub:"Sítio de ligação, ajuste induzido e como um sinal atravessa a membrana.", min:11, cards:[
 {k:"t", h:"Proteínas reconhecem moléculas", b:"<b>Ligante</b> é a molécula que se liga a uma proteína. Ela se prende num lugar próprio, o <b>sítio de ligação</b>, que tem <b>forma e química complementares</b> ao ligante.<br><br>A ligação usa <b>muitas interações fracas e não covalentes</b> (H, iônicas, hidrofóbicas). Por isso ela é específica e reversível: o ligante entra e sai."},
 {k:"fig", f:"ajuste", cap:"Ajuste induzido: o sítio muda de forma quando o ligante chega."},
 {k:"t", h:"Ajuste induzido, não chave e fechadura", b:"A ideia antiga era chave e fechadura: o sítio já pronto, rígido. O modelo aceito é o <b>ajuste induzido</b> (Koshland, 1958): a proteína é flexível e muda de conformação ao receber o ligante, ajustando-se a ele. Vale para receptores e para enzimas."},
 {k:"q", q:{tipo:"vf", s:"Por ser um receptor de melatonina, o MT1 possui um sítio de ligação à melatonina.", a:true, e:"Todo receptor tem sítio de ligação para o seu ligante.", src:"P2 2023.1"}},
 {k:"t", h:"Alosteria", b:"<b>Alosteria</b>: a ligação de uma molécula em <b>um sítio</b> muda a forma da proteína e altera <b>outro sítio, distante</b>. É assim que um receptor funciona: o ligante se prende do lado de fora da célula, a mudança de conformação percorre a cadeia (as α-hélices que atravessam a membrana) e chega à parte de dentro, que passa a ativar outras proteínas."},
 {k:"fig", f:"receptor", cap:"Receptor com sete hélices na membrana. O ligante liga fora; a mudança de forma chega dentro e ativa a proteína G."},
 {k:"prof", b:"Prova 2022.1: explicar como o DMT liga no receptor 5-HT2A fora da célula e gera sinal dentro. Prova 2023.1: receptor MT1 e proteína G em V ou F. Prova 2023.2: a dopamina como “interruptor” do receptor DRD4. A resposta é sempre a mesma ideia: <b>ligação ao sítio → mudança de conformação (alosteria) → sinal do outro lado</b>."},
 {k:"tab", h:"Que interação um ligante pode fazer", c:["Grupo no ligante","Interação com a proteína"], r:[
   ["–OH (como os da dopamina)","ligação de hidrogênio"],
   ["–NH₃⁺ (amina protonada)","ponte salina com Asp ou Glu; ligação de H"],
   ["anel aromático","interação hidrofóbica e dispersão"]]},
 {k:"q", q:{tipo:"vf", s:"O receptor MT1 ativa a proteína G por alosteria após a ligação da melatonina.", a:true, e:"A melatonina liga fora; a mudança de forma ativa a proteína G do lado de dentro.", src:"P2 2023.1"}},
 {k:"t", h:"A proteína G", b:"A proteína G tem três subunidades, <b>α, β e γ</b>: é uma proteína com <b>estrutura quaternária</b>. Quando o receptor é ativado, a α troca <b>GDP por GTP</b>, muda de forma e se separa de βγ. A α-GTP se liga à adenilato ciclase e a ativa (também por mudança de conformação).<br><br>Quando a α hidrolisa o GTP a GDP, volta à forma antiga e se reassocia com βγ e com o receptor."},
 {k:"q", q:{tipo:"vf", s:"O GTP e o GDP induzem modificações na forma e na atividade da proteína G.", a:true, e:"Trocar GDP por GTP muda a conformação da subunidade α e liga ou desliga a proteína.", src:"P2 2023.1"}},
 {k:"q", q:{tipo:"mc", q:"Como a ligação da dopamina ao receptor DRD4, do lado de fora, dispara um sinal do lado de dentro da célula?", o:["A dopamina atravessa a membrana e age dentro da célula","A ligação muda a conformação do receptor, e essa mudança chega à parte intracelular","O receptor hidrolisa a dopamina e libera energia","O receptor se desnatura e libera a proteína G"], a:1, e:"A ligação ao sítio provoca mudança de conformação que se propaga pela cadeia: alosteria."}}
]},

/* ============ T6 ============ */
{id:"t6", parte:2, titulo:"Hemoglobina", sub:"Heme, estados T e R, ligação cooperativa, efeito Bohr, 2,3-BPG e HbS.", min:14, cards:[
 {k:"t", h:"O transporte de O₂", b:"A <b>hemoglobina</b> (Hb) fica nas hemácias (cerca de 34% da massa delas). Tem <b>quatro cadeias</b>, duas α e duas β, e cada uma carrega um <b>heme</b>. Por isso uma Hb leva até 4 O₂.<br><br>A <b>mioglobina</b> fica no músculo, tem <b>uma cadeia</b> e um heme, e guarda O₂."},
 {k:"t", h:"O heme", b:"O heme é um anel orgânico (protoporfirina) com um <b>Fe²⁺</b> no centro. O ferro fica preso a uma <b>histidina</b> da cadeia, e o O₂ se liga ao ferro. O heme não é peptídico: é um <b>grupo prostético</b>."},
 {k:"q", q:{tipo:"vf", s:"O heme é um grupo prostético: uma parte não peptídica que faz parte da estrutura da hemoglobina.", a:true, e:"É o exemplo clássico de grupo prostético."}},
 {k:"fig", f:"tr", cap:"Estado T (tenso, sem O₂) e estado R (relaxado, com O₂)."},
 {k:"t", h:"Ligação cooperativa", b:"A Hb existe em dois estados: <b>T</b> (tenso, desoxi, <b>baixa</b> afinidade) e <b>R</b> (relaxado, oxi, <b>alta</b> afinidade). Quando um O₂ se liga a uma subunidade, ela muda de forma e puxa as vizinhas para o estado R. O segundo O₂ entra mais fácil, o terceiro mais ainda.<br><br>Isso é <b>ligação cooperativa</b>, um caso de alosteria em que o próprio O₂ é o regulador. O resultado é uma curva <b>sigmoide</b>."},
 {k:"fig", f:"hbcurva", cap:"A mioglobina satura mesmo com pouco O₂ (hipérbole). A hemoglobina pega no pulmão e solta no tecido (sigmoide)."},
 {k:"dia", b:"No pulmão a pO₂ é alta (cerca de 100 mmHg) e a Hb sai quase saturada. No tecido a pO₂ cai e, por causa da sigmoide, a Hb solta boa parte do O₂ numa faixa pequena de pressão. Nos slides: 100 mL de sangue arterial entregam cerca de 6,5 mL de O₂. A mioglobina, com curva hiperbólica, seguraria o O₂ e não entregaria."},
 {k:"q", q:{tipo:"mc", q:"Qual a vantagem da curva sigmoide da hemoglobina?", o:["Ela pega muito O₂ no pulmão e solta bastante nos tecidos, numa faixa pequena de pO₂","Ela nunca solta O₂, o que garante reserva","Ela liga O₂ com a mesma afinidade em qualquer pO₂","Ela só liga O₂ quando o pH está ácido"], a:0, e:"A cooperatividade deixa a Hb sensível à diferença de pO₂ entre pulmão e tecido."}},
 {k:"t", h:"Efeito Bohr", b:"Os tecidos produzem CO₂. Ele reage com a água: <b>CO₂ + H₂O ⇌ HCO₃⁻ + H⁺</b>. O pH cai para cerca de 7,2. O H⁺ se liga a resíduos da Hb e favorece o estado <b>T</b>: a afinidade cai e a Hb <b>solta O₂</b> onde ele é necessário.<br><br>No pulmão o CO₂ sai, o pH sobe para cerca de 7,6, a Hb volta ao estado <b>R</b> e <b>pega O₂</b>."},
 {k:"fig", f:"bohr", cap:"pH mais ácido desloca a curva para a direita: menos afinidade."},
 {k:"q", q:{tipo:"vf", s:"Em pH 7,2, nos capilares dos tecidos, a hemoglobina tem maior afinidade pelo O₂ do que em pH 7,6, nos pulmões.", a:false, e:"É o contrário: no pH ácido do tecido a afinidade é menor, e a Hb solta O₂.", src:"Lista de proteínas"}},
 {k:"t", h:"2,3-BPG", b:"O <b>2,3-bisfosfoglicerato</b> se liga à Hb num sítio diferente do heme (a cavidade central, no estado T). É um <b>regulador alostérico</b> que <b>diminui</b> a afinidade pelo O₂ e ajuda a liberar O₂ nos tecidos. Na altitude o 2,3-BPG aumenta."},
 {k:"q", q:{tipo:"vf", s:"O 2,3-BPG é um regulador alostérico que aumenta a afinidade da hemoglobina pelo O₂.", a:false, e:"Ele estabiliza o estado T e diminui a afinidade.", src:"Lista de proteínas"}},
 {k:"t", h:"CO e anemia falciforme", b:"<b>Monóxido de carbono</b>: o heme livre liga CO cerca de 20 000 vezes mais que O₂. Dentro da Hb essa diferença cai para cerca de 200 vezes, porque a proteína atrapalha o CO. Ainda assim o CO ocupa o lugar do O₂.<br><br><b>Anemia falciforme</b>: na HbS, o <b>Glu6</b> da cadeia β vira <b>Val6</b>. Uma troca na estrutura primária cria um ponto apolar na superfície; a HbS desoxi se agrega em fibras e deforma a hemácia."},
 {k:"q", q:{tipo:"vf", s:"Na anemia falciforme, a troca de um glutamato por uma valina na cadeia β é uma mudança na estrutura primária que altera a forma e a função da hemoglobina.", a:true, e:"Uma letra trocada na sequência muda a dobra e o comportamento da proteína."}}
]},

/* ============ T7 ============ */
{id:"t7", parte:3, titulo:"O que são enzimas", sub:"Energia de ativação, o que a enzima muda e não muda, vias e as seis classes.", min:13, cards:[
 {k:"t", h:"Catalisadores da vida", b:"<b>Enzimas</b> são catalisadores produzidos pelos seres vivos. Aceleram reações milhões a bilhões de vezes, são <b>específicas</b> (catalisam uma ou poucas reações) e <b>não são consumidas</b>.<br><br>Quase todas são <b>proteínas</b>. A exceção são as <b>ribozimas</b>, que são RNA. Nenhuma enzima é lipídeo ou carboidrato."},
 {k:"fig", f:"energia", cap:"A enzima abaixa a barreira (energia de ativação). Os níveis de S e P, e portanto o ΔG, ficam iguais."},
 {k:"t", h:"Energia de ativação", b:"Para virar produto, o substrato precisa passar por um estado de alta energia, o <b>estado de transição</b>. A altura dessa barreira é a <b>energia de ativação</b>. A enzima <b>diminui</b> a energia de ativação estabilizando o estado de transição, então a reação fica mais rápida.<br><br>A reação também acontece sem a enzima, só que devagar demais para a vida."},
 {k:"q", q:{tipo:"vf", s:"A MAO aumenta a energia de ativação necessária para a reação de oxidação do DMT.", a:false, e:"Enzimas diminuem a energia de ativação.", src:"P2 2022.1"}},
 {k:"tab", h:"O que a enzima muda", c:["A enzima…","?"], r:[
   ["aumenta a velocidade da reação","sim"],["diminui a energia de ativação","sim"],["faz o equilíbrio chegar mais rápido","sim"],
   ["muda o ΔG da reação","não"],["muda as concentrações no equilíbrio","não"],["catalisa só um sentido","não (catalisa os dois)"],["é consumida","não"]]},
 {k:"pega", b:"Prova 2024.1, glicólise: “essas reações acontecem <s>apenas</s> na presença das enzimas” <b>F</b>; “a aldolase catalisa a reação <s>apenas no sentido</s> dos produtos” <b>F</b>; “as enzimas 1 e 4 são proteínas e as outras três são <s>lipídeos</s>” <b>F</b>. Prova 2023.2: “a MAO é <s>consumida</s> ao final da catálise” <b>F</b>."},
 {k:"q", q:{tipo:"vf", s:"A aldolase catalisa a reação 4 da glicólise apenas no sentido da formação de gliceraldeído-3-fosfato e di-hidroxiacetona-fosfato.", a:false, e:"A enzima acelera os dois sentidos. Quem decide o sentido são as concentrações e o ΔG.", src:"P2 2024.1"}},
 {k:"t", h:"Substratos, produtos e vias", b:"Os reagentes de uma reação enzimática são os <b>substratos</b>; o que sai são os <b>produtos</b>. Numa <b>via metabólica</b>, o produto de uma reação é o substrato da seguinte, e cada passo tem sua enzima.<br><br>Glicólise: a hexocinase usa glicose e ATP e produz glicose-6-fosfato e ADP; a glicose-6-fosfato é o substrato da fosfo-hexose isomerase. Se a hexocinase parar, a via deixa de usar glicose, mesmo com as outras enzimas ativas."},
 {k:"q", q:{tipo:"vf", s:"Um produto da reação catalisada pela hexocinase é o substrato da fosfo-hexose isomerase.", a:true, e:"A glicose-6-fosfato sai da reação 1 e entra na reação 2.", src:"P2 2024.1"}},
 {k:"t", h:"Nomes e números", b:"O nome da enzima costuma terminar em <b>-ase</b> e dizer o que ela faz (hexo<b>cinase</b>, citrato <b>sintase</b>). A NC-IUBMB dá a cada enzima um <b>número EC</b> de quatro partes. O <b>primeiro número</b> é a classe."},
 {k:"tab", h:"As seis classes", c:["EC","Classe","O que faz","Exemplo"], r:[
   ["1","Oxirredutases","transferem elétrons (oxidação e redução)","MAO, desidrogenases"],
   ["2","Transferases","transferem um grupo de uma molécula para outra","cinases, ALT, citrato sintase"],
   ["3","Hidrolases","quebram ligações usando água","peptidases, lipases, VAP2B"],
   ["4","Liases","quebram ligações sem água e sem oxidação","aldolase"],
   ["5","Isomerases","rearranjam a própria molécula","fosfo-hexose isomerase"],
   ["6","Ligases","unem duas moléculas gastando ATP","DNA ligase"]]},
 {k:"q", q:{tipo:"mc", q:"O código da citrato sintase é EC 2.3.3.1. A qual classe ela pertence?", o:["Oxirredutases","Transferases","Hidrolases","Ligases"], a:1, e:"O primeiro número, 2, indica transferase.", src:"Lista de enzimologia"}},
 {k:"dia", b:"As peptidases (proteases) são hidrolases. <b>Endopeptidases</b> cortam no meio da cadeia, como a VAP2B da cascavel, que reduz o colágeno a oligopeptídeos. <b>Exopeptidases</b> tiram resíduos das pontas."}
]},

/* ============ T8 ============ */
{id:"t8", parte:3, titulo:"Como as enzimas catalisam", sub:"Sítio ativo, complexos ES e EP, cofatores, coenzimas e a tríade catalítica.", min:12, cards:[
 {k:"t", h:"Sítio ativo", b:"O <b>sítio ativo</b> (sítio catalítico) é a cavidade onde o substrato se liga e a reação acontece. Ele é formado por poucos resíduos que podem estar longe na sequência, mas ficam juntos pela dobra terciária. Forma e química complementares ao substrato explicam a especificidade, e o encaixe segue o <b>ajuste induzido</b>."},
 {k:"fig", f:"es", cap:"A enzima forma o complexo enzima-substrato (ES), depois enzima-produto (EP), e sai livre para outra rodada."},
 {k:"q", q:{tipo:"vf", s:"A MAO forma um complexo intermediário ao interagir com o substrato, diminuindo a energia de ativação da reação.", a:true, e:"Complexo ES: é ali que a energia de ativação é reduzida.", src:"P2 2023.2"}},
 {k:"t", h:"Cofatores e coenzimas", b:"Muitas enzimas precisam de um ajudante não proteico, o <b>cofator</b>. Há dois tipos:<ul><li><b>íons metálicos</b>: Zn²⁺, Ca²⁺, Mg²⁺, Fe²⁺;</li><li><b>coenzimas</b>: moléculas orgânicas, muitas feitas a partir de <b>vitaminas do complexo B</b> (FAD, NAD⁺, coenzima A).</li></ul>Quando o cofator fica preso de forma permanente na enzima, ele é um <b>grupo prostético</b> (o FAD da MAO). Sem o cofator, a enzima não catalisa."},
 {k:"tab", h:"Cofatores das provas", c:["Cofator","Tipo","Enzima"], r:[
   ["Zn²⁺ e Ca²⁺","íons metálicos","metaloproteinases da peçonha (VAP2B)"],
   ["FAD (da vitamina B2)","coenzima, grupo prostético","MAO"],
   ["Coenzima A (da vitamina B5)","coenzima","citrato sintase"]]},
 {k:"prof", b:"Prova 2022.2: o EDTA prende Zn²⁺ e Ca²⁺ do meio e a VAP2B para de funcionar. Conclusão esperada: esses íons são <b>cofatores</b> essenciais da enzima. Prova 2023.2: “a ausência do FAD não afeta a catálise, pois é coenzima e não substrato” <b>F</b>."},
 {k:"q", q:{tipo:"vf", s:"Algumas vitaminas, como as do complexo B, são precursores de coenzimas.", a:true, e:"B2 dá FAD, B3 dá NAD⁺, B5 dá coenzima A.", src:"P2 2023.2"}},
 {k:"q", q:{tipo:"vf", s:"A ausência do FAD não afeta a catálise exercida pela MAO, pois não se trata de um substrato e sim de uma coenzima.", a:false, e:"Sem o cofator a enzima não funciona.", src:"P2 2023.2"}},
 {k:"t", h:"Hidrólise", b:"<b>Hidrólise</b> é quebrar uma ligação com a entrada de uma molécula de água: o H vai para um lado e o OH para o outro. A água é um dos substratos. A VAP2B hidrolisa as <b>ligações peptídicas</b> do colágeno; seus substratos são o colágeno e a <b>água</b>."},
 {k:"fig", f:"triade", cap:"Na tríade catalítica, a His tira o H⁺ da Ser, que ataca a ligação peptídica do substrato."},
 {k:"t", h:"Dois truques de catálise", b:"<b>Catálise ácido-básica</b>: resíduos do sítio doam ou recebem H⁺ durante a reação (a His é a mais usada).<br><b>Catálise covalente</b>: a enzima forma uma ligação covalente passageira com o substrato.<br><br>As <b>serinaproteases</b> (tripsina, quimotripsina) usam os dois, com a <b>tríade catalítica Ser, His e Asp</b>: a Asp segura a His, a His tira o H⁺ da Ser, e a Ser ataca a ligação peptídica."},
 {k:"q", q:{tipo:"mc", q:"Na hidrólise do colágeno pela VAP2B, qual é o outro substrato, além do colágeno?", o:["Água","ATP","Zinco","Oxigênio"], a:0, e:"Hidrólise sempre usa água como substrato. O zinco é cofator, não substrato.", src:"P2 2022.2"}}
]},

/* ============ T9 ============ */
{id:"t9", parte:3, titulo:"Cinética: Vmax, KM e kcat", sub:"Ler a curva, comparar isoenzimas e o gráfico duplo-recíproco.", min:15, cards:[
 {k:"t", h:"A velocidade depende do substrato", b:"Com pouco substrato, cada molécula a mais aumenta bastante a velocidade. Com muito substrato, todos os sítios ativos estão ocupados (enzima <b>saturada</b>) e a velocidade para de subir: é a <b>Vmax</b>. A curva de v₀ contra [S] é uma hipérbole, descrita pela equação de Michaelis-Menten."},
 {k:"fig", f:"mm", cap:"KM é a concentração de substrato em que a velocidade chega à metade da Vmax."},
 {k:"tab", h:"Os parâmetros", c:["Parâmetro","O que é","Como ler"], r:[
   ["Vmax","velocidade com a enzima saturada","depende da quantidade de enzima"],
   ["KM","[S] em que v = Vmax/2","KM baixo = alta afinidade"],
   ["kcat","Vmax dividida pela [enzima]","moléculas de produto por enzima por segundo (número de renovação)"],
   ["kcat/KM","eficiência catalítica","as enzimas “perfeitas” chegam ao limite da difusão"]]},
 {k:"pega", b:"KM é inverso da afinidade: <b>KM menor, afinidade maior</b>. Lista de enzimologia: “KM alto indica baixa afinidade” <b>V</b>; “kcat alto indica uma enzima <s>lenta</s>” <b>F</b>; “a Vmax é atingida em concentrações mais <s>baixas</s> de substrato” <b>F</b>; “uma enzima com diferentes substratos tem <s>apenas um</s> valor de KM” <b>F</b>."},
 {k:"q", q:{tipo:"vf", s:"Os KM da MAO-A e da MAO-B para a dopamina são 62 e 85 µM. Portanto a MAO-B tem maior afinidade pela dopamina.", a:false, e:"KM menor = afinidade maior. A MAO-A (62 µM) tem mais afinidade.", src:"P2 2023.2"}},
 {k:"q", q:{tipo:"mc", q:"O KM da MAO-A para a dopamina é 62 µM. Em qual concentração de dopamina a MAO-A atinge metade da sua velocidade máxima?", o:["31 µM","62 µM","85 µM","124 µM"], a:1, e:"Por definição, v = Vmax/2 quando [S] = KM.", src:"P2 2023.2"}},
 {k:"t", h:"kcat: a rapidez de cada molécula", b:"<b>kcat</b> diz quantas moléculas de substrato uma molécula de enzima converte por segundo quando está saturada. A catalase chega a 40 milhões por segundo. kcat alto = enzima <b>rápida</b>."},
 {k:"tab", h:"Hexocinase I (cérebro) e IV (fígado)", c:["","Hexocinase I","Hexocinase IV"], r:[
   ["onde","cérebro","fígado"],["KM para glicose","0,6 mM","7,6 mM"],["KM para ATP","1,2 mM","0,2 mM"],["kcat","100 s⁻¹","62 s⁻¹"],["inibida pela glicose-6-fosfato","sim (não competitiva)","não"]]},
 {k:"t", h:"Lendo a tabela", b:"<ul><li>Pela <b>glicose</b>, a HK I tem mais afinidade (0,6 &lt; 7,6). Com glicemia baixa, o cérebro continua fazendo glicólise e o fígado quase para.</li><li>Pelo <b>ATP</b>, a HK IV tem mais afinidade (0,2 &lt; 1,2).</li><li>Por molécula, a HK I é mais rápida (kcat 100 &gt; 62).</li><li>Em 0,6 mM de glicose, quem está na metade da Vmax é a HK I.</li><li>Fazer a mesma reação não iguala as Vmax.</li></ul>"},
 {k:"q", q:{tipo:"vf", s:"Em 0,6 mM de glicose, a hexocinase IV produzirá glicose-6-fosfato na metade de sua velocidade máxima.", a:false, e:"0,6 mM é o KM da hexocinase I. O da IV é 7,6 mM.", src:"P2 2024.1"}},
 {k:"q", q:{tipo:"vf", s:"Uma molécula de hexocinase I gera produto mais rapidamente que uma molécula de hexocinase IV.", a:true, e:"kcat 100 s⁻¹ contra 62 s⁻¹.", src:"P2 2024.1"}},
 {k:"fig", f:"lb", cap:"No gráfico duplo-recíproco, o corte no eixo y é 1/Vmax e o corte no eixo x é −1/KM."},
 {k:"t", h:"Lineweaver-Burk", b:"Colocar <b>1/v₀</b> contra <b>1/[S]</b> transforma a hipérbole numa reta. O ponto onde ela corta o eixo y vale <b>1/Vmax</b>; onde corta o eixo x vale <b>−1/KM</b>. É o gráfico usado para identificar o tipo de inibidor."},
 {k:"prof", b:"Lista de enzimologia, citrato sintase: KM acetil-CoA 0,4 µM; oxaloacetato 0,25 µM; CoA-SH 70 µM; citrato 420 µM. Da menor para a maior afinidade: <b>citrato &lt; CoA-SH &lt; acetil-CoA &lt; oxaloacetato</b>."},
 {k:"q", q:{tipo:"vf", s:"Os valores de KM e kcat são constantes e, por isso, não são afetados por variáveis como temperatura e pH.", a:false, e:"Eles dependem das condições: temperatura e pH mudam a forma da enzima.", src:"Lista de enzimologia"}}
]},

/* ============ T10 ============ */
{id:"t10", parte:3, titulo:"Inibidores de enzimas", sub:"Competitivo, não competitivo, incompetitivo e irreversível, com harmina, selegilina e aspirina.", min:14, cards:[
 {k:"t", h:"Os tipos", b:"<b>Inespecíficos</b>: calor, ácidos, solventes. Desnaturam qualquer proteína.<br><b>Específicos</b>: moléculas que se ligam a uma enzima determinada.<ul><li><b>Irreversíveis</b>: ligação <b>covalente</b>, a enzima fica perdida.</li><li><b>Reversíveis</b>: ligação não covalente, entram e saem. São <b>competitivos</b>, <b>não competitivos</b> ou <b>incompetitivos</b>.</li></ul>"},
 {k:"fig", f:"inibsitio", cap:"Onde cada inibidor se liga."},
 {k:"tab", h:"O que cada um faz", c:["Inibidor","Liga em","Vmax","KM","Muito substrato vence?"], r:[
   ["Competitivo","sítio ativo","igual","aumenta","sim"],
   ["Não competitivo","outro sítio (E ou ES)","diminui","igual","não"],
   ["Incompetitivo","só no complexo ES","diminui","diminui","não"],
   ["Irreversível","covalente na enzima","enzima perdida","","não"]]},
 {k:"fig", f:"inibcurvas", cap:"Competitivo: a curva chega à mesma Vmax, mas mais tarde. Não competitivo: a Vmax cai."},
 {k:"t", h:"Competitivo", b:"O inibidor competitivo se parece com o substrato e ocupa o <b>sítio ativo</b>. Substrato e inibidor disputam o mesmo lugar. Com muito substrato, o substrato vence: a <b>Vmax não muda</b>. Mas é preciso mais substrato para chegar à metade: o <b>KM aparente aumenta</b>.<br><br>Exemplo das provas: a <b>harmina</b> do Ayahuasca inibe a MAO de forma reversível e competitiva, e o DMT deixa de ser degradado."},
 {k:"prof", b:"Prova 2022.1, harmina: “liga-se ao sítio catalítico” <b>V</b>; “forma e química complementares ao sítio” <b>V</b>; “altas [DMT] reduzem o efeito inibitório” <b>V</b>; “reduz a velocidade de oxidação do DMT” <b>V</b>; “<s>diminui</s> a Vmax” <b>F</b>; “<s>diminui</s> o KM” <b>F</b>; “liga em <s>outro sítio</s> e inibe por alosteria” <b>F</b>; “liga-se <s>covalentemente</s>” <b>F</b>."},
 {k:"q", q:{tipo:"vf", s:"A velocidade máxima (Vmax) da catálise realizada pela MAO é diminuída pela harmina.", a:false, e:"Competitivo não muda a Vmax: muito substrato desloca o inibidor.", src:"P2 2022.1"}},
 {k:"q", q:{tipo:"vf", s:"Concentrações altas dos substratos da MAO, como o DMT, reduzem o efeito inibitório da harmina sobre a MAO.", a:true, e:"É a marca do inibidor competitivo.", src:"P2 2022.1"}},
 {k:"t", h:"Não competitivo e incompetitivo", b:"O <b>não competitivo</b> liga num sítio <b>diferente</b> do ativo, tanto na enzima livre quanto no ES. A forma do sítio ativo muda e a enzima trabalha pior: <b>Vmax diminui</b>, <b>KM igual</b>. Mais substrato não resolve. Exemplo: a glicose-6-fosfato na hexocinase I.<br><br>O <b>incompetitivo</b> só liga quando o substrato já está no sítio (complexo <b>ES</b>) e trava o complexo: <b>Vmax e KM diminuem</b>."},
 {k:"fig", f:"iniblb", cap:"No duplo-recíproco: competitivo cruza a reta sem inibidor no eixo y; não competitivo cruza no eixo x; incompetitivo fica paralelo."},
 {k:"t", h:"Irreversível", b:"O inibidor irreversível faz <b>ligação covalente</b> com a enzima. A atividade só volta quando a célula fabrica enzima nova.<ul><li><b>Selegilina</b> (Parkinson): liga-se covalentemente ao FAD da MAO; a dopamina deixa de ser degradada.</li><li><b>Aspirina</b>: acetila uma serina da ciclo-oxigenase (COX).</li><li><b>Clavulanato</b>: inativa a β-lactamase das bactérias e protege antibióticos como a amoxicilina.</li></ul>"},
 {k:"q", q:{tipo:"mc", q:"A selegilina reage com a MAO e forma uma ligação covalente com o FAD. Que tipo de inibição é essa?", o:["Reversível competitiva","Reversível não competitiva","Irreversível","Alostérica homotrópica"], a:2, e:"Ligação covalente com a enzima caracteriza inibição irreversível.", src:"P2 2023.2"}},
 {k:"pega", b:"Prova 2023.2: “a inibição <s>reversível</s> é feita por compostos que modificam covalentemente o sítio” <b>F</b>. Prova 2022.1: “a harmina é regulador alostérico <s>homotrópico</s>” <b>F</b> (homotrópico é o próprio substrato) e “a harmina não tem sítio na MAO, mas <s>liga-se ao DMT</s>” <b>F</b>."},
 {k:"q", q:{tipo:"vf", s:"A inibição da MAO levaria ao aumento simultâneo da concentração de dopamina e do seu produto de degradação, o 3,4-di-hidroxifenilacetaldeído.", a:false, e:"Com a MAO inibida, a dopamina sobe e o produto da reação cai.", src:"P2 2023.2"}}
]},

/* ============ T11 ============ */
{id:"t11", parte:3, titulo:"Regulação e vias metabólicas", sub:"Alosteria homo e heterotrópica, retroalimentação negativa, fosforilação e a glicólise.", min:15, cards:[
 {k:"t", h:"Por que controlar", b:"A célula precisa acelerar ou frear uma via conforme a necessidade. Ela faz isso controlando algumas enzimas, em geral as do começo da via. Os mecanismos que o professor cobra:<ul><li><b>alosterismo</b>;</li><li><b>modificação covalente</b> (fosforilação, clivagem de zimogênio);</li><li><b>acesso ao substrato</b>;</li><li><b>síntese e degradação</b> da enzima (degradação no proteassomo).</li></ul>"},
 {k:"fig", f:"alost", cap:"Enzimas alostéricas costumam ter várias subunidades e curva sigmoide."},
 {k:"t", h:"Efetores alostéricos", b:"O <b>efetor</b> (regulador) alostérico se liga ao <b>sítio de regulação alostérica</b>, diferente do sítio ativo, e muda a forma do sítio ativo. Não forma nem quebra ligações covalentes.<ul><li><b>Homotrópico</b>: o efetor é o <b>próprio substrato</b> (O₂ na Hb, aspartato na ATCase).</li><li><b>Heterotrópico</b>: o efetor é <b>outra molécula</b>.</li><li><b>Positivo</b> aumenta a atividade; <b>negativo</b> diminui.</li></ul>"},
 {k:"tab", h:"ATCase", c:["Molécula","Efeito","Tipo de efetor"], r:[
   ["Aspartato (substrato)","ativa","homotrópico positivo"],
   ["ATP","ativa","heterotrópico positivo"],
   ["CTP (produto final da via)","inibe","heterotrópico negativo"]]},
 {k:"q", q:{tipo:"vf", s:"Um efetor alostérico homotrópico positivo é o próprio substrato da enzima e aumenta a atividade enzimática.", a:true, e:"Homo = o mesmo (o substrato); positivo = ativa.", src:"Lista de enzimologia"}},
 {k:"fig", f:"feedback", cap:"O produto final volta e freia a primeira enzima."},
 {k:"t", h:"Retroalimentação negativa", b:"Na <b>alça de retroalimentação negativa</b> (feedback negativo), o produto final da via inibe uma enzima do começo. Quando há produto suficiente, a via desacelera e não desperdiça substrato. O inibidor costuma ser um <b>efetor alostérico heterotrópico negativo</b>.<ul><li>Isoleucina inibe a treonina desidratase.</li><li>Colesterol inibe a HMG-CoA redutase (as estatinas também inibem essa enzima).</li><li>ATP inibe a fosfofrutocinase-1 (PFK-1).</li><li>Glicose-6-fosfato inibe a hexocinase I, a enzima que a produz.</li></ul>"},
 {k:"q", q:{tipo:"vf", s:"O colesterol inibe a enzima HMG-CoA redutase, ou seja, ele é um efetor alostérico heterotrópico negativo dessa enzima.", a:true, e:"Não é o substrato (hetero) e inibe (negativo).", src:"Lista de enzimologia"}},
 {k:"prof", b:"Prova 2024.1, PFK-1: o ATP é produto da glicólise e, em excesso, inibe a PFK-1: <b>feedback negativo</b>. O mecanismo esperado: o ATP se liga a um sítio alostérico (diferente do sítio onde ele é substrato), muda a forma do sítio ativo e reduz a atividade. AMP e ADP sinalizam pouca energia e <b>aumentam</b> a atividade da PFK-1."},
 {k:"q", q:{tipo:"vf", s:"A glicose-6-fosfato é um regulador alostérico homotrópico positivo da hexocinase I.", a:false, e:"Ela é produto, não substrato, e inibe: heterotrópica negativa.", src:"P2 2024.1"}},
 {k:"fig", f:"fosfo", cap:"Cinase coloca fosfato (gastando ATP); fosfatase retira."},
 {k:"t", h:"Fosforilação e zimogênios", b:"<b>Cinases</b> transferem um fosfato do ATP para o OH de uma Ser, Thr ou Tyr da enzima. <b>Fosfatases</b> retiram o fosfato (hidrólise). O fosfato traz carga negativa, muda a conformação e pode <b>ativar ou inibir</b>, dependendo da enzima.<br><br>Exemplo: o glucagon ativa a PKA, que fosforila a piruvato-cinase do fígado e <b>reduz</b> sua atividade. O fígado passa a usar menos glicose.<br><br><b>Zimogênio</b> é a forma inativa de uma enzima, ativada por corte da cadeia (tripsinogênio → tripsina). Essa ativação não volta atrás."},
 {k:"pega", b:"Prova 2022.1: “a fosforilação de enzimas pode ser usada <s>unicamente</s> para a inibição” <b>F</b>. Ela ativa algumas enzimas e inibe outras."},
 {k:"tab", h:"Piruvato-cinase (prova 2024.1)", c:["Fator","Efeito","Classificação"], r:[
   ["Frutose-1,6-bisfosfato","ativa","alostérico heterotrópico positivo"],
   ["ATP (produto da enzima)","inibe","heterotrópico negativo; feedback negativo"],
   ["Acetil-CoA","inibe","heterotrópico negativo"],
   ["Alanina","inibe","heterotrópico negativo"],
   ["Glucagon → PKA","fosforila e inibe","modificação covalente"]]},
 {k:"q", q:{tipo:"vf", s:"O ATP é um regulador alostérico homotrópico negativo da piruvato-cinase.", a:false, e:"O ATP é produto da piruvato-cinase, não substrato. Por isso é heterotrópico.", src:"P2 2024.1"}}
]}
];
