/* Configuração do Módulo 3. Cada módulo tem um arquivo igual a este. */
window.MOD={
  n:3,
  prova:'P3',
  nome:'Carboidratos, lipídeos e membranas',
  titulo:'Do açúcar à gordura e à membrana que separa a célula',
  resumo:'Monossacarídeos, D e L, epímeros, anéis e anômeros, ligação glicosídica, polissacarídeos, ácidos graxos, triacilglicerídeos, fosfolipídeos, esfingolipídeos, colesterol, bicamada, proteínas de membrana e transporte.',
  cor:'#6a2c91',
  dataProva:null,            /* ex.: '2027-06-07' quando sair o cronograma */
  provas:{'2022.1':'Açúcares, lipídeos e transporte','2022.2':'Cevada e cerveja','2023.1':'Sistema ABO','2023.2':'Câncer','2024.1':'Sêmen humano','2025.2':'Pão com manteiga'},
  recursos:['trilhas','treino','provas','simulado','lab','cartoes','erro','lacunas','dissertativas','caderno','vespera'],
  padroes:[
    ['o carbono anomérico','C1 da frutose chamado de anomérico (é o C2); C5 da glicose chamado de anomérico'],
    ['o porquê do redutor','\"é redutor, pois tem carga negativa\" (redutor = carbono anomérico livre)'],
    ['epímero × enantiômero','glicose e frutose chamadas de epímeras; enantiômero desenhado trocando só um OH'],
    ['ω e Δ','ω-9 onde só há ω-3 e ω-6; esteárico chamado de monoinsaturado'],
    ['essencial','oleico, palmítico e colesterol chamados de essenciais'],
    ['a classe do lipídeo','colesterol chamado de triacilglicerídeo ou glicerofosfolipídeo; colato de glicerofosfolipídeo; TAG na bicamada'],
    ['canal × transportador','canal fazendo transporte ativo ou simporte; bomba chamada de canal'],
    ['o sentido do gradiente','passivo \"do menos para o mais concentrado\"; difusão facilitada contra o gradiente'],
    ['a face da membrana','açúcares de glicoproteínas voltados ao citosol; transportadores chamados de periféricos']
  ],
  temaIA:'Prova 3 de "Do Átomo à Célula" (carboidratos: aldoses e cetoses, D e L, epímeros, anômeros, ligação glicosídica, açúcar redutor, polissacarídeos; lipídeos: ácidos graxos com notação delta e ômega, triacilglicerídeos, glicerofosfolipídeos, esfingolipídeos, colesterol; biomembranas: mosaico fluido, proteínas integrais e periféricas, transporte passivo e ativo, canais, transportadores e Na+/K+ ATPase)'
};

window.VESPERA=function(){
  return `<h1>Resumo da véspera</h1><p class="mut">O módulo inteiro em tabelas curtas. Leia na véspera e de novo antes da prova.</p>
  <h2 style="color:var(--p1)">Carboidratos</h2>
  ${tableHTML(['Tema','O que saber'],[
   ['Definição','poli-hidroxi aldeídos (aldoses) ou cetonas (cetoses). Nem todos são (CH₂O)ₙ'],
   ['Nome','aldo/ceto + número de C: glicose aldo-hexose, frutose ceto-hexose, ribose aldopentose'],
   ['Tamanho','mono 1; oligo 2 a 20; poli mais de 20'],
   ['D ou L','OH do último centro quiral (C5 nas hexoses) em Fischer: direita D, esquerda L. 2ⁿ estereoisômeros'],
   ['Enantiômero','reflexo: todos os OH trocam de lado (D-glicose × L-glicose)'],
   ['Epímero','um só centro quiral diferente, que não o último: manose (C2) e galactose (C4) com a glicose'],
   ['Anel','glicose: OH do C5 ataca C1 → piranose (6). Frutose: OH do C5 ataca C2 → furanose (5). Na água predomina o anel'],
   ['Anomérico','C1 (aldose), C2 (cetose). D: α OH para baixo, β para cima. Mutarrotação α ⇌ β pela forma aberta'],
   ['Fischer → Haworth','direita vira baixo; esquerda vira cima; CH₂OH do açúcar D para cima'],
   ['Ligação glicosídica','C anomérico de um + OH de outro, sai água. α1→4 = C1 em α ligado ao C4'],
   ['Dissacarídeos','maltose Glc(α1→4)Glc; lactose Gal(β1→4)Glc; sacarose Glc(α1→β2)Fru, não redutora'],
   ['Redutor','carbono anomérico livre. Uma extremidade redutora por molécula'],
   ['Polissacarídeos','amilose α1→4; amilopectina α1→4 + α1→6; glicogênio idem, mais ramificado (fígado, músculo); celulose β1→4; quitina GlcNAc β1→4'],
   ['Glicoproteínas','N-ligada na amida da Asn (N-glicosídica); O-ligada no OH de Ser/Thr']])}
  <h2 style="color:var(--p2)">Lipídeos</h2>
  ${tableHTML(['Tema','O que saber'],[
   ['Definição','insolúveis em água; quase só C e H'],
   ['Ácido graxo','cauda + COOH; número par de C; duplas naturais cis'],
   ['Δ','18:2(Δ⁹,¹²): C, duplas, posições contadas da COOH'],
   ['ω','primeira dupla contada do CH₃. ω = C − última posição Δ'],
   ['Exemplos','palmítico 16:0, esteárico 18:0, mirístico 14:0, oleico 18:1 ω-9, linoleico 18:2 ω-6, linolênico 18:3 ω-3'],
   ['Ponto de fusão','sobe com o tamanho; cai com mais duplas'],
   ['Essenciais','ω-3 e ω-6. Colesterol e oleico não'],
   ['Triacilglicerídeo','glicerol + 3 acil graxos por 3 ésteres. 9 kcal/g, anidro, nos adipócitos. Reserva de dias'],
   ['Glicogênio','4 kcal/g, 2 g de água por g. Reserva de horas'],
   ['Glicerofosfolipídeo','glicerol + 2 acil + fosfato + cabeça (colina, etanolamina, serina, inositol)'],
   ['Esfingolipídeo','esfingosina + ácido graxo por amida (ceramida) + cabeça. Esfingomielina: fosfocolina. Glicolipídeos: açúcares (ABO)'],
   ['Colesterol','esteroide, 4 anéis, 1 OH; anfifílico; enrijece a membrana; só animais; não essencial; precursor de hormônios e colato']])}
  <h2 style="color:var(--p3)">Membranas e transporte</h2>
  ${tableHTML(['Tema','O que saber'],[
   ['Bicamada','lipídeos anfifílicos; caudas para dentro; autosselante; 5 nm'],
   ['Mosaico fluido','difusão lateral rápida (FRAP); flip-flop raro (flipase, flopase, scramblase)'],
   ['Assimetria','fosfatidilserina dentro; glicolipídeos e açúcares fora'],
   ['Fluidez','mais insaturados no frio; colesterol enrijece'],
   ['Proteínas','integral (detergente), transmembranar com domínios dos dois lados; periférica (pH, sal, fosfolipase); âncoras: palmitoil, miristoil, farnesil, GPI'],
   ['Difusão simples','O₂, CO₂, hidrofóbicas; água devagar; glicose e íons não'],
   ['Canal','túnel, só passivo, íons'],
   ['Transportador','muda de forma; passivo (GLUT) ou ativo'],
   ['Ativo','contra o gradiente: ATP (bombas P, V/F, ABC) ou acoplado (simporte, antiporte)'],
   ['Eletroquímico','concentração + voltagem; dentro é negativo'],
   ['Na⁺/K⁺ ATPase','3 Na⁺ fora, 2 K⁺ dentro, 1 ATP; 1/3 da energia; Na⁺ alto fora, K⁺ alto dentro'],
   ['Intestino','SGLT1 simporte Na⁺/glicose (ativo acoplado); GLUT5 frutose e GLUT2 basal (difusão facilitada)']])}
  <h2>As 12 pegadinhas que mais caíram</h2><div class="list">${['Redutor = <b>carbono anomérico livre</b>. Carga não importa.','Anomérico da frutose é o <b>C2</b>; da glicose, o <b>C1</b>.','Glicose e frutose <b>não</b> são epímeras.','Na água predomina a forma <b>cíclica</b>.','Esteárico 18:0 é <b>saturado</b>; oleico é ω-9 e <b>não essencial</b>.','Mais duplas, <b>menor</b> ponto de fusão.','Triacilglicerídeo fica no <b>adipócito</b>, não na bicamada.','Colesterol é <b>esteroide</b>: não é TAG, nem fosfolipídeo, nem reserva, nem essencial; não existe em plantas.','Colesterol expõe o <b>OH</b>; colato tem carga, colesterol não.','Canal só faz transporte <b>passivo</b>.','Passivo vai do <b>mais</b> para o <b>menos</b> concentrado; íons nunca passam pela bicamada sozinhos.','Açúcares de glicoproteínas ficam na face <b>não citosólica</b>; transportadores são <b>integrais</b>.'].map(x=>`<div class="li">${x}</div>`).join('')}</div>`;}
