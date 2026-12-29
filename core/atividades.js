/* Catálogo das atividades de mexer (laboratório e montagens) de cada módulo.
   Usado em dois lugares: no convite do fim da trilha (core/app.js) e na busca (core/busca.js).
   rota: endereço dentro do módulo (#lab/aba ou #montar/aba). termos: palavras que levam até ela na busca.
   trilhas: { trilha: convite mostrado no fim dela }. Só entra trilha cujo assunto a atividade treina de verdade. */
window.ATIVIDADES={
 1:[
  {rota:'lab/regua',nome:'Régua do pKa',desc:'Mexa no pH e veja quanto da molécula fica com H⁺ e quanto fica sem.',termos:'pH pKa tampão faixa de tampão protonada desprotonada ácido base conjugada',
   trilhas:{t8:'Arraste o pH e veja o ácido ganhar e perder o H⁺ ao vivo.'}},
  {rota:'lab/exerc',nome:'Quem predomina?',desc:'Perguntas geradas na hora sobre forma predominante, faixa de tampão e ácido mais forte.',termos:'pH pKa tampão tamponamento ácido forte fraco protonada desprotonada',
   trilhas:{t9:'Dado o pH, diga se o par tampona ou não.'}},
  {rota:'lab/mol',nome:'Toque na molécula',desc:'Marque os átomos δ−, os δ+ e os hidrogênios que fazem ligação de hidrogênio.',termos:'polaridade eletronegatividade carga parcial ligação de hidrogênio doador polar apolar',
   trilhas:{t4:'Toque nos átomos e descubra onde ficam o δ− e o δ+.',t5:'Toque nos hidrogênios que podem fazer ligação de hidrogênio.'}}],
 2:[
  {rota:'lab/sitios',nome:'Sítios da enzima',desc:'Encaixe substrato, inibidores e moduladores na enzima e veja o que acontece.',termos:'inibidor competitivo não competitivo incompetitivo modulador alostérico alosteria sítio ativo sítio alostérico substrato',
   trilhas:{t10:'Encaixe cada inibidor na enzima e veja o que ele atrapalha.',t11:'Prenda um modulador no sítio alostérico e veja o sítio ativo mudar de forma.'}},
  {rota:'lab/curva',nome:'Curva da enzima',desc:'Mexa no substrato e veja a velocidade, a Vmax e o KM na curva.',termos:'Michaelis-Menten cinética velocidade Vmax KM inibidor competitivo não competitivo incompetitivo gráfico',
   trilhas:{t9:'Mexa no substrato e ache o KM direto na curva.'}},
  {rota:'lab/carga',nome:'Carga do peptídeo',desc:'Marque a carga de cada grupo e descubra a carga total em cada pH.',termos:'peptídeo aminoácido carga líquida pH pKa ionização zwitterion',
   trilhas:{t2:'Descubra a carga de um peptídeo sorteado em pH 1, 7 ou 14.'}},
  {rota:'lab/exerc',nome:'Contas e inibidores',desc:'Contas rápidas de kcat, afinidade e velocidade.',termos:'KM kcat Vmax afinidade conta cálculo número de renovação',trilhas:{}}],
 3:[
  {rota:'lab/graxo',nome:'Monte os lipídeos',desc:'Ponha as duplas no lugar certo lendo a notação, como 18:2(Δ9,12).',termos:'ácido graxo saturado insaturado dupla ligação notação delta ômega triacilglicerídeo triglicerídeo fosfolipídeo fosfatidilcolina cis',
   trilhas:{t6:'Monte um ácido graxo só lendo a notação dele.',t7:'Monte um triacilglicerídeo, cadeia por cadeia.',t8:'Monte um fosfolipídeo de membrana, cadeia por cadeia.'}},
  {rota:'lab/transp',nome:'Atravessa como?',desc:'Situações reais do corpo: difusão, canal, transportador ou bomba?',termos:'transporte membrana difusão simples facilitada canal aquaporina transportador bomba sódio potássio GLUT SGLT ativo secundário',
   trilhas:{t12:'Decida como cada substância atravessa a membrana em situações reais do corpo.'}},
  {rota:'lab/acucar',nome:'Ligações dos açúcares',desc:'Redutor ou não? Quais carbonos se ligam? Alfa ou beta?',termos:'açúcar redutor ligação glicosídica maltose lactose sacarose trealose celobiose amilose amilopectina glicogênio celulose',
   trilhas:{t4:'Leia a ligação de um dissacarídeo e diga se ele é redutor.',t5:'Diga como são as ligações do amido, do glicogênio e da celulose.'}}],
 4:[
  {rota:'lab/comp',nome:'Fita complementar',desc:'Escreva a fita que pareia com a sorteada, no sentido 5′→3′.',termos:'DNA fita complementar pareamento antiparalela bases',
   trilhas:{t2:'Escreva a fita complementar de uma sequência sorteada.'}},
  {rota:'lab/trans',nome:'Transcrição',desc:'Escreva o RNA a partir da fita lida.',termos:'RNA polimerase transcrição mRNA fita codificante uracila',
   trilhas:{t5:'Faça você o papel da RNA polimerase: escreva o RNA de uma fita sorteada.'}},
  {rota:'lab/trad',nome:'Tradução',desc:'Traduza um mRNA em aminoácidos com a tabela do código genético.',termos:'tradução códon aminoácido código genético AUG parada mRNA proteína tabela',
   trilhas:{t6:'Traduza um mRNA sorteado, do AUG até a parada.'}},
  {rota:'lab/tudo',nome:'Do gene à proteína',desc:'Transcreva e depois traduza, tudo na mesma sequência.',termos:'transcrição tradução gene proteína mRNA códon',trilhas:{}},
  {rota:'montar/forq',nome:'Forquilha de replicação',desc:'Dê nome às enzimas da forquilha, como na prova.',termos:'replicação helicase primase DNA polimerase ligase topoisomerase primer fragmento de Okazaki',
   trilhas:{t3:'Dê nome a cada enzima da forquilha, como a prova 2023.1 pediu.'}},
  {rota:'montar/ord',nome:'Ordene os passos',desc:'Ponha em ordem a insulina, o mRNA, a tradução, a LDL e outros caminhos.',termos:'insulina secreção Golgi lisossomo RER splicing fita atrasada tradução LDL endocitose peptídeo sinal ordem',
   trilhas:{t7:'Ponha em ordem o caminho da insulina, do ribossomo ao sangue.',t8:'Ponha em ordem o caminho da LDL, de fora da célula até a digestão.'}},
  {rota:'montar/mol',nome:'Classifique moléculas',desc:'Base, nucleosídeo ou nucleotídeo? Olhe o desenho e decida.',termos:'nucleotídeo nucleosídeo base nitrogenada purina pirimidina adenosina ATP',
   trilhas:{t1:'Olhe o desenho e diga se é base, nucleosídeo ou nucleotídeo.'}}]
};
