/* Configuração do Módulo 1. Cada módulo tem um arquivo igual a este. */
window.MOD={
  n:1,
  prova:'P1',
  nome:'Química da vida',
  titulo:'Do átomo às interações, ao pH e aos tampões',
  resumo:'Átomo e configuração eletrônica, ligação covalente e valência, polaridade, ligação de hidrogênio e outras interações, ácidos e bases, pH, pKa, tampões e oxirredução.',
  cor:'#b0479f',
  dataProva:null,            /* ex.: '2027-04-12' quando sair o cronograma */
  provas:{'2022.1':'Café','2022.2':'Frutas cítricas','2023.1':'Urina','2023.2':'Bebidas alcoólicas','2024.1':'Ácido hialurônico','2025.1':'Ácido pantotênico'},
  recursos:['trilhas','treino','provas','simulado','lab','cartoes','erro','lacunas','dissertativas','caderno','vespera'],
  padroes:[
    ['polar × apolar','C–H chamada de polar; cafeína com “apenas ligações apolares”; ácido cítrico “sem grupamentos polares”'],
    ['quem faz ligação de H','C–H “envolvida em ligação de hidrogênio”; duas cafeínas (sem H em N ou O) fazendo ligação de H entre si'],
    ['carga parcial','N da cafeína chamado de δ+; o átomo mais eletronegativo é sempre o δ−'],
    ['ácido × base conjugada','“cede o próton e vira seu ácido conjugado”; cafeína chamada de ácido; base conjugada “sempre catiônica”'],
    ['forte × fraco','ácido com pKa 4,6 chamado de forte; “ácido fraco porque se dissocia em qualquer pH”'],
    ['faixa do tampão','faixa escrita como pKa até pKa + 1 (3,1–4,1); tampão “fora da faixa” (pH 7 com pKa 4,6)'],
    ['pH × pKa','“o pKa da solução”; “o pKa do humor vítreo é 7,3”; pH 8 com “aumento” de H₃O⁺'],
    ['oxida × reduz','ácido cafeico “reduzido” ao perder elétrons; nox +5 ou −4 em lugares impossíveis']
  ],
  temaIA:'Prova 1 de "Do Átomo à Célula" (átomo, configuração eletrônica, ligação covalente, polaridade, interações intermoleculares, ácidos e bases de Brønsted-Lowry, pH, pKa, tampões, bicarbonato no sangue e número de oxidação do carbono)'
};

window.VESPERA=function(){
  return `<h1>Resumo da véspera</h1><p class="mut">O módulo inteiro em tabelas curtas. Leia na véspera e de novo antes da prova.</p>
  <h2 style="color:var(--p1)">Átomos e ligações</h2>
  ${tableHTML(['Tema','O que saber'],[
   ['Partículas','próton (+, no núcleo), nêutron (sem carga, no núcleo), elétron (−, na eletrosfera, massa quase zero)'],
   ['Notação','Z = número atômico = prótons. A = número de massa = prótons + nêutrons. Átomo neutro: elétrons = prótons'],
   ['Isótopos','mesmo Z, A diferente (¹²C, ¹³C, ¹⁴C). Íon: ganhou (−) ou perdeu (+) elétrons'],
   ['Configuração','preenche do menos energético: 1s 2s 2p 3s 3p 4s 3d… (diagrama de Pauling). s cabe 2, p cabe 6, d 10, f 14'],
   ['CHONPS','C 1s² 2s² 2p² · H 1s¹ · O …2p⁴ · N …2p³ · P …3s² 3p³ · S …3s² 3p⁴'],
   ['Valência','elétrons da última camada: C 4, H 1, O 6, N 5, P 5, S 6'],
   ['Ligações que cada um faz','C 4 · H 1 · O 2 · N 3 (4 com carga +) · P 3 ou 5 · S 2 ou 6'],
   ['Ligação covalente','2 elétrons compartilhados. Dupla = 4 elétrons, tripla = 6'],
   ['Eletronegatividade','H ≈ P < S ≈ C < N < O (decore HPSCNO, do menos para o mais)'],
   ['Ligações polares','C–O, C–N, O–H, N–H, P–O, S–O. Apolares: C–C, C–H, C–S, S–H'],
   ['Carga parcial','δ− no átomo mais eletronegativo; δ+ no outro']])}
  <h2 style="color:var(--p2)">Interações não covalentes</h2>
  ${tableHTML(['Interação','Quem com quem'],[
   ['Ligação de hidrogênio','H preso a N ou O (doador) + outro N ou O com par de elétrons livre (aceptor). H em C não faz'],
   ['Interação iônica','carga + com carga − (íon com íon)'],
   ['Íon-dipolo','íon com molécula polar (Na⁺ e água)'],
   ['Dipolo-dipolo','duas moléculas polares'],
   ['Íon-dipolo induzido','íon com molécula apolar (Cu²⁺ e benzeno)'],
   ['Dipolo-dipolo induzido','polar com apolar (água e ciclo-hexano)'],
   ['Dispersão de London','apolar com apolar (benzeno com benzeno, etano com neopentano)'],
   ['Interação hidrofóbica','partes apolares se juntam dentro da água (óleo, membrana)']])}
  ${tableHTML(['Pergunta da prova','Como responder'],[
   ['É hidrofílico?','tem muitos OH, NH, C=O, COOH ou carga: faz ligação de H ou íon-dipolo com a água'],
   ['A base conjugada é mais solúvel?','sim: com carga (COO⁻), faz íon-dipolo, mais forte que ligação de H'],
   ['Dissolve gordura também?','a parte apolar (CH₃, CH₂) interage com apolares por dispersão']])}
  <h2 style="color:var(--p3)">Ácidos, bases, pH e tampões</h2>
  ${tableHTML(['Tema','O que saber'],[
   ['Brønsted-Lowry','ácido doa H⁺; base recebe H⁺. Ácido que doa vira base conjugada; base que recebe vira ácido conjugado'],
   ['pH','pH = −log[H₃O⁺]. pH baixo = muito H₃O⁺. pH + pOH = 14. Neutro 7; sangue 7,35–7,45'],
   ['pKa','quanto menor, mais forte o ácido e mais fraca a base conjugada'],
   ['pH = pKa','metade protonada, metade desprotonada'],
   ['pH < pKa','predomina a forma protonada (HA)'],
   ['pH > pKa','predomina a forma desprotonada (A⁻)'],
   ['Faixa do tampão','pKa − 1 até pKa + 1. Melhor no próprio pKa'],
   ['Tampão','ácido fraco + base conjugada. O pH varia pouco (mas varia)'],
   ['Sangue','CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻ (anidrase carbônica). pKa 6,4'],
   ['Acidose respiratória','pouca ventilação, CO₂ acumula, pH cai'],
   ['Alcalose metabólica','perde ácido (vômito), HCO₃⁻ sobe; respiração diminui para reter CO₂'],
   ['Acidose metabólica','ácido em excesso no sangue; hiperventilação para soltar CO₂']])}
  ${tableHTML(['Oxirredução','O que saber'],[
   ['Oxidação','perde elétrons, nox sobe. Quem se oxida é o redutor (antioxidante)'],
   ['Redução','ganha elétrons, nox desce'],
   ['Nox do carbono','cada ligação com O ou N: +1; com H: −1; com C: 0. Vai de −4 (CH₄) a +4 (CO₂)']])}
  <h2>As 12 pegadinhas que mais caíram</h2><div class="list">${['C–H é <b>apolar</b>; H ligado a C <b>não</b> faz ligação de hidrogênio.','Cafeína não tem H em N ou O: é só <b>aceptora</b>; duas cafeínas não fazem ligação de H entre si.','O átomo mais eletronegativo (O, N) fica <b>δ−</b>; o C ligado a ele fica δ+.','Ácido que cede o próton vira <b>base</b> conjugada (não "ácido conjugado").','Base conjugada de ácido neutro é <b>aniônica</b> (negativa), não catiônica.','Ácido fraco = se dissocia <b>parcialmente</b> e depende do pH. pKa 4 a 6 é ácido fraco.','Faixa do tampão é pKa <b>± 1</b> (dois lados).','Solução tem <b>pH</b>; molécula tem <b>pKa</b>.','pH subiu = [H₃O⁺] <b>diminuiu</b>.','Tampão faz o pH variar <b>pouco</b>, não "nada".','Ácido cafeico <b>oxidado</b> (perdeu 2 elétrons); só os carbonos 3 e 4 mudam de nox.','Nox do carbono só vai de −4 a +4: +5 é impossível.'].map(x=>`<div class="li">${x}</div>`).join('')}</div>`;
};
