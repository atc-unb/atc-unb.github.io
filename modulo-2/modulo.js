/* Configuração do Módulo 2. Cada módulo tem um arquivo igual a este. */
window.MOD={
  n:2,
  prova:'P2',
  nome:'Proteínas e enzimas',
  titulo:'Das cadeias de aminoácidos às enzimas',
  resumo:'Aminoácidos, ligação peptídica, níveis de estrutura, desnaturação, ligantes e hemoglobina, enzimas: catálise, cofatores, KM e kcat, inibidores e regulação.',
  cor:'#a3127f',
  dataProva:null,            /* ex.: '2027-05-10' quando sair o cronograma */
  provas:{'2022.1':'Ayahuasca','2022.2':'Peçonhas de cobras','2023.1':'Melatonina','2023.2':'Doença de Parkinson','2024.1':'Glicólise'},
  recursos:['trilhas','treino','provas','simulado','lab','cartoes','erro','lacunas','dissertativas','caderno','vespera'],
  padroes:[
    ['o nível da estrutura','α-hélice chamada de estrutura primária, terciária ou quaternária; folha β chamada de terciária'],
    ['aumenta × diminui','a enzima “aumenta” a energia de ativação; o competitivo “diminui” o KM ou a Vmax'],
    ['o tipo de ligação','ponte de hidrogênio no lugar de ponte dissulfeto; dissulfeto chamada de fraca; S–S chamada de polar'],
    ['o sítio','substrato degradado no sítio alostérico; a reação acontecendo no “sítio alostérico”'],
    ['homo × hetero','ATP chamado de homotrópico na piruvato-cinase; glicose-6-fosfato chamada de homotrópica positiva'],
    ['KM e afinidade','KM maior lido como mais afinidade; Vmax “igual” porque as isoenzimas fazem a mesma reação'],
    ['a classe da molécula','enzimas chamadas de lipídeos; FAD tratado como substrato; glicina chamada de quiral'],
    ['apenas, sempre, qualquer','fosforilação “unicamente” inibe; proteína funciona em “qualquer” pH; reação acontece “apenas” com a enzima']
  ],
  temaIA:'Prova 2 de "Do Átomo à Célula" (aminoácidos, peptídeos, estrutura de proteínas, hemoglobina e ligantes, enzimas: catálise, cinética, inibição e regulação)'
};

window.VESPERA=function(){
  return `<h1>Resumo da véspera</h1><p class="mut">O módulo inteiro em tabelas curtas. Leia na véspera e de novo antes da prova.</p>
  <h2 style="color:var(--p1)">Aminoácidos e proteínas</h2>
  ${tableHTML(['Tema','O que saber'],[
   ['Aminoácido','carbono α + grupo α-amino + grupo α-carboxil + H + cadeia lateral (R). Em pH 7,4: NH₃⁺ e COO⁻ (zwitterion)'],
   ['Quiralidade','19 dos 20 são quirais; a glicina não (R = H). Proteínas usam só L'],
   ['5 grupos','alifáticos apolares (G A V P L I M); aromáticos (F Y W); polares não carregados (S T C N Q); positivos (K R H); negativos (D E)'],
   ['9 essenciais','His, Ile, Leu, Lys, Met, Phe, Thr, Trp, Val. A dieta precisa trazer'],
   ['Ligação peptídica','amida entre o α-carboxil de um e o α-amino do outro; sai H₂O (condensação). Escreve-se de N-terminal para C-terminal'],
   ['Primária','sequência de resíduos, mantida por ligações peptídicas'],
   ['Secundária','α-hélice e folha β; ligações de H entre ligações peptídicas'],
   ['Terciária','dobra da cadeia inteira; H, hidrofóbicas, pontes salinas, dispersão e S–S (covalente)'],
   ['Quaternária','2 ou mais cadeias. Hb = 2α + 2β; MAO homodimérica; insulina tem 2 cadeias'],
   ['Grupo prostético','parte não peptídica presa à proteína: heme, FAD, oligossacarídeo'],
   ['Desnaturação','calor, pH, etanol, ureia: perde forma e função; a primária fica igual']])}
  <h2 style="color:var(--p2)">Ligantes e hemoglobina</h2>
  ${tableHTML(['Tema','O que saber'],[
   ['Ligante','liga num sítio específico por muitas interações fracas; ajuste induzido (não chave-fechadura)'],
   ['Alosteria','ligar num sítio muda a forma de outro sítio distante'],
   ['Heme','Fe²⁺ preso a uma His; liga O₂. Hb tem 4 hemes'],
   ['Cooperatividade','estado T (desoxi, baixa afinidade) ⇄ R (oxi, alta); curva sigmoide. Mioglobina: hipérbole'],
   ['Efeito Bohr','pH 7,6 no pulmão: mais afinidade. pH 7,2 no tecido: menos afinidade, solta O₂'],
   ['2,3-BPG','regulador alostérico que diminui a afinidade e ajuda a soltar O₂'],
   ['HbS','Glu6 → Val6 na cadeia β (anemia falciforme)']])}
  <h2 style="color:var(--p3)">Enzimas</h2>
  ${tableHTML(['Tema','O que saber'],[
   ['O que fazem','diminuem a energia de ativação; não mudam ΔG nem o equilíbrio; não são consumidas; catalisam os dois sentidos'],
   ['Natureza','quase todas proteínas; ribozimas são RNA'],
   ['Classes EC','1 oxirredutases, 2 transferases, 3 hidrolases, 4 liases, 5 isomerases, 6 ligases'],
   ['Cofatores','íons metálicos (Zn²⁺, Ca²⁺) ou coenzimas (orgânicas, muitas vêm de vitaminas B)'],
   ['Sítio ativo','onde o substrato liga e reage; forma ES e EP'],
   ['KM','[S] em que v = Vmax/2. KM baixo = alta afinidade'],
   ['kcat','Vmax/[E]: moléculas de produto por enzima por segundo (número de renovação)'],
   ['kcat/KM','eficiência catalítica']])}
  ${tableHTML(['Inibidor','Onde liga','Vmax','KM'],[
   ['Competitivo','sítio ativo','igual','aumenta'],
   ['Não competitivo','outro sítio','diminui','igual'],
   ['Incompetitivo','só no ES','diminui','diminui'],
   ['Irreversível','covalente (ex.: selegilina no FAD, aspirina na Ser da COX)','enzima perdida','']])}
  ${tableHTML(['Regulação','O que saber'],[
   ['Alosteria','efetor homotrópico = o próprio substrato; heterotrópico = outra molécula; positivo ativa, negativo inibe; curva sigmoide'],
   ['Feedback negativo','produto final inibe uma enzima do começo: isoleucina e treonina desidratase; colesterol e HMG-CoA redutase; ATP e PFK-1'],
   ['Modificação covalente','fosforilação por cinase (ATP) e retirada por fosfatase; ativa ou inibe. Zimogênio ativado por clivagem'],
   ['Outras','acesso ao substrato, síntese e degradação da enzima (proteassomo)']])}
  <h2>As 12 pegadinhas que mais caíram</h2><div class="list">${['α-hélice e folha β são estrutura <b>secundária</b>.','Enzima <b>diminui</b> a energia de ativação e não é consumida.','Ponte <b>dissulfeto</b> é covalente, entre duas <b>Cys</b>, e estabiliza terciária e quaternária.','Proteína globular esconde os resíduos <b>hidrofóbicos</b> no interior.','Glicina é o único aminoácido <b>não quiral</b>.','Competitivo: <b>Vmax igual, KM aumenta</b>, e muito substrato vence o inibidor.','Irreversível liga <b>covalentemente</b>; reversível não.','<b>KM menor</b> significa maior afinidade.','kcat maior = enzima <b>mais rápida</b>.','Homotrópico é o <b>próprio substrato</b>. Produto que inibe é heterotrópico negativo.','A reação acontece no <b>sítio ativo</b>, não no alostérico.','Fosforilação pode <b>ativar ou inibir</b>.'].map(x=>`<div class="li">${x}</div>`).join('')}</div>`;}
