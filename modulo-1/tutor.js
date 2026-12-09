/* Tutor: cada conceito explica o ponto em linguagem simples, mostra como o professor cobra e aponta o passo da trilha.
   rx: palavras que ligam uma questão ao conceito. s: índice do passo na trilha (achado pelo texto do passo).
   def: conceito padrão da trilha. A ordem importa: dentro de uma trilha vale o primeiro rx que casar. */
(function(){
const P=(t,txt)=>{const tr=TRILHAS.find(x=>x.id===t);if(!tr)return 0;const i=tr.cards.findIndex(c=>c.f===txt||(c.h||'').includes(txt)||(c.w||'').includes(txt)||(c.b||'').includes(txt));return i<0?0:i;};
window.CONCEITOS = [
/* ---------- t1 ---------- */
{id:"isot",t:"t1",s:P("t1","Isótopos"),titulo:"Isótopos",rx:"isótop|¹²C|¹³C|¹⁴C|nêutrons",
 txt:"Isótopos são átomos do mesmo elemento: têm o mesmo número de prótons e um número diferente de nêutrons. ¹²C, ¹³C e ¹⁴C são todos carbono, com 6 prótons e 6, 7 e 8 nêutrons. Para achar os nêutrons, faça A − Z: o número de cima menos o de baixo.",
 arm:"Ele dá o símbolo com A e Z e pede massa, nêutrons e elétrons, às vezes de um íon como ³H⁺."},
{id:"ion",t:"t1",s:P("t1","Íon"),titulo:"Íons: cátion e ânion",rx:"íon|cátion|ânion|H⁺ –>|Na⁺",
 txt:"Íon é um átomo que ganhou ou perdeu elétrons e por isso ficou com carga. Perdeu elétron, fica positivo (cátion): Na⁺, Cu²⁺. Ganhou, fica negativo (ânion): Cl⁻. Os prótons não mudam; só os elétrons entram e saem. O ³H⁺, por exemplo, tem 1 próton, 2 nêutrons e nenhum elétron.",
 arm:"Ele pede o número de elétrons de um íon ou pergunta se uma molécula desenhada sem carga é um íon (não é)."},
{id:"atomo",t:"t1",s:P("t1","Núcleo e eletrosfera"),def:true,titulo:"Prótons, nêutrons e elétrons",rx:"próton|elétron|núcleo|eletrosfera|número atômico|Z =|massa",
 txt:"O átomo tem um núcleo minúsculo, com prótons (carga +) e nêutrons (sem carga), e em volta uma eletrosfera enorme, com os elétrons (carga −). Se o átomo fosse um estádio, o núcleo seria uma bolinha de gude no meio do campo. O número atômico (Z) conta os prótons e define o elemento: O tem 8, N tem 7. No átomo neutro, elétrons = prótons.",
 arm:"Ele pede contas com A e Z ou troca os números atômicos (\"O e N têm o mesmo número atômico\": falso)."},
/* ---------- t2 ---------- */
{id:"valen",t:"t2",s:P("t2","Camada de valência"),titulo:"Camada de valência",rx:"valência|camada|elétrons na camada",
 txt:"A camada de valência é o nível mais alto que tem elétrons, como a casca de uma cebola. Some todos os elétrons desse nível: no oxigênio (1s² 2s² 2p⁴) são 2 + 4 = 6. Os números que valem a pena saber: C 4, H 1, O 6, N 5, P 5, S 6. São esses elétrons que fazem as ligações.",
 arm:"Ele pede a configuração com a camada de valência sublinhada e o número de elétrons nela."},
{id:"config",t:"t2",s:P("t2","Como se escreve"),def:true,titulo:"Configuração eletrônica",rx:"configura|1s|2p|3p|subnível|Pauling|orbital",
 txt:"Os elétrons ocupam primeiro os lugares de menor energia, como moradores que enchem primeiro os andares de baixo. Cada endereço tem nível (o número), subnível (a letra) e quantidade (o expoente): 1s² 2s² 2p². A lotação é s 2, p 6, d 10, f 14, e a ordem vem do diagrama de Pauling: 1s, 2s, 2p, 3s, 3p, 4s, 3d… Some os expoentes para conferir o total.",
 arm:"Ele pede a configuração de C, H, O, N, P ou S. Confira sempre se a soma dos expoentes dá o número de elétrons."},
/* ---------- t3 ---------- */
{id:"hidrog",t:"t3",s:P("t3","Receita: completar os hidrogênios"),titulo:"Completar os hidrogênios",rx:"hidrogênio[s]? para completar|todos os seus átomos|quase corretas|átomos de carbono|apenas três",
 txt:"Na fórmula em linhas, cada vértice é um carbono e os H ligados a carbono não aparecem. Para completar: conte as ligações que o átomo já faz (dupla vale 2) e complete até o número dele (C 4, N 3, O 2) com hidrogênios. Um carbono no meio da cadeia, ligado a dois carbonos, é um CH₂.",
 arm:"Ele dá a molécula sem os H e pede para torná-la quimicamente correta, ou pergunta quantos carbonos ela tem."},
{id:"nlig",t:"t3",s:P("t3","Quantas ligações cada um faz"),def:true,titulo:"Quantas ligações cada átomo faz",rx:"covalente|ligações|octeto|faz quatro|quatro ligações|valência",
 txt:"Ligação covalente é um par de elétrons dividido entre dois átomos. Cada átomo faz ligações até ficar com 8 elétrons na valência (o H fica satisfeito com 2). Daí sai a regra para decorar: C faz 4, H faz 1, O faz 2, N faz 3. Quando o N faz 4 ligações, ele fica com carga +, como na trigonelina.",
 arm:"Ele cobra a carga do N com quatro ligações e desconta pontos de quem desenha átomo com ligações de menos."},
/* ---------- t4 ---------- */
{id:"cparc",t:"t4",s:P("t4","Carga parcial"),titulo:"Cargas parciais δ+ e δ−",rx:"δ|carga parcial|cargas parciais",
 txt:"Numa ligação polar, o átomo que puxa mais os elétrons fica com um pouco de carga negativa (δ−) e o outro fica com um pouco de carga positiva (δ+). O mais eletronegativo é sempre o δ−. Nas biomoléculas: O e N ficam δ−; o C ou o H ligados a eles ficam δ+.",
 arm:"Ele pede para marcar as cargas parciais na molécula ou diz que o N da cafeína é δ+ (falso)."},
{id:"polar",t:"t4",s:P("t4","A lista que resolve a prova"),def:true,titulo:"Ligação polar e apolar",rx:"polar|apolar|eletroneg|C–H|grupamentos",
 txt:"Eletronegatividade é a força com que um átomo puxa os elétrons da ligação, como num cabo de guerra. A ordem do professor, do que puxa menos ao que puxa mais, é H, P, S, C, N, O. Se os dois puxam parecido, a ligação é apolar (C–C, C–H, C–S, S–H). Se um puxa bem mais, é polar (C–O, C–N, O–H, N–H, P–O, S–O). Dica: toda ligação polar tem O ou N.",
 arm:"Ele pede a opção \"apenas com ligações polares\" ou afirma que a cafeína só tem ligações apolares. C–H é apolar."},
/* ---------- t5 ---------- */
{id:"chno",t:"t5",s:P("t5","Doador e aceptor de hidrogênio"),titulo:"C–H não faz ligação de hidrogênio",rx:"C–H|entre si|duas moléculas|duas unidades|doador|aceptor",
 txt:"Para fazer ligação de hidrogênio é preciso um doador (H preso a O ou N) e um aceptor (O ou N com par de elétrons livre). H preso a carbono não serve: o C quase não puxa os elétrons. Para duas moléculas iguais se ligarem entre si, a molécula precisa ter os dois papéis. A cafeína só tem aceptores, então duas cafeínas não se ligam, mas a cafeína e a água sim.",
 arm:"Ele pergunta se duas moléculas iguais fazem ligação de H entre si, ou se C–H participa. Procure H em O ou N."},
{id:"ligh",t:"t5",s:P("t5","Condição 1"),def:true,titulo:"Ligação de hidrogênio",rx:"ligaç(ão|ões) de hidrogênio|miscível|hidroxila",
 txt:"A ligação de hidrogênio é a atração entre um H preso a O ou N (que fica bem δ+) e outro O ou N com par de elétrons livre (δ−). É bem mais fraca que a covalente, mas aparece aos milhões: segura a água líquida, as duas fitas do DNA (A–T com 2, G–C com 3) e explica por que o etanol se mistura com a água.",
 arm:"Ele pede para marcar com X as moléculas que fazem ligação de H com outra, ou o grupo responsável (o –OH)."},
/* ---------- t6 ---------- */
{id:"solub",t:"t6",s:P("t6","Receita: explicar por que uma molécula é hidrofílica"),titulo:"Solubilidade: hidrofílico e hidrofóbico",rx:"solúvel|solubilidade|insolúvel|hidrofílic|hidrofóbic|solvente|dissolve",
 txt:"Uma molécula dissolve bem na água quando tem muitos grupos polares (–OH, C=O, –NH–, –COOH) ou carga, porque faz ligações de hidrogênio e íon-dipolo com a água. Partes só de C e H são hidrofóbicas e se juntam entre si (interação hidrofóbica). A forma com carga dissolve mais que a neutra: o pantotenato (COO⁻) dissolve 7 vezes mais que o ácido pantotênico.",
 arm:"Ele pede para explicar \"com detalhes estruturais e de interações\". Aponte os grupos, diga a interação e conclua."},
{id:"inter",t:"t6",s:P("t6","Os nomes que a prova pede"),def:true,titulo:"Qual interação entre duas espécies",rx:"interaç|dispersão|London|induzid|íon-dipolo|dipolo|iônica",
 txt:"Quase toda interação é um pedaço positivo atraindo um pedaço negativo. O nome depende de quem encontra quem: íon com íon, iônica; íon com polar, íon-dipolo; polar com polar, dipolo-dipolo (ou ligação de H, se houver H em O ou N); íon com apolar, íon-dipolo induzido; polar com apolar, dipolo-dipolo induzido; apolar com apolar, forças de dispersão (London).",
 arm:"Ele dá pares como Cu²⁺ e benzeno, benzeno e benzeno, etano e neopentano, e pede o nome da interação."},
/* ---------- t7 ---------- */
{id:"conj",t:"t7",s:P("t7","Depois do passe, os papéis mudam"),titulo:"Ácido conjugado e base conjugada",rx:"conjugad|cátion|catiônica|carga positiva|carga negativa|protonada",
 txt:"Quando um ácido doa o H⁺, o que sobra pode pegá-lo de volta: é a base conjugada, com uma carga positiva a menos (de COOH sai COO⁻). Quando uma base recebe o H⁺, vira o ácido conjugado, com uma carga positiva a mais (a cafeína vira cafeína protonada, um cátion). Quem perde o próton vira base; quem ganha vira ácido.",
 arm:"Ele troca \"ácido conjugado\" por \"base conjugada\" ou diz que a base conjugada é \"sempre catiônica\"."},
{id:"bl",t:"t7",s:P("t7","Ácido e base de Brønsted-Lowry"),def:true,titulo:"Ácido e base de Brønsted-Lowry",rx:"Br[øö]nsted|ácido|base|próton",
 txt:"Pense num passe de bola: o ácido passa o H⁺ (o próton) e a base recebe. Essa é a definição de Brønsted-Lowry, a usada nas provas. A água joga nos dois times: recebendo um H⁺ vira H₃O⁺ (age como base); doando, vira OH⁻ (age como ácido).",
 arm:"Ele pergunta por que uma molécula é ácida (porque cede prótons) ou se a água age como base ao receber um próton (sim)."},
/* ---------- t8 ---------- */
{id:"forte",t:"t8",s:P("t8","Ácido forte e ácido fraco"),titulo:"Ácido forte e ácido fraco",rx:"forte|fraco|independ|dissocia completamente|qualquer valor",
 txt:"O ácido forte solta o H⁺ de todas as moléculas, em qualquer pH (como o HCl do estômago). O ácido fraco solta só de uma parte, e quanto solta depende do pH. Os ácidos das biomoléculas, com pKa entre 3 e 7 (cafeico 4,62, pantotênico 4,30, carbônico 6,4), são fracos. Quanto menor o pKa, mais forte.",
 arm:"Ele chama um ácido de pKa 4,3 de \"forte\" ou diz que o ácido fraco \"se dissocia em qualquer pH\". As duas são falsas."},
{id:"phmeio",t:"t8",s:P("t8","Quem ganha fora do empate"),titulo:"Quem predomina em cada pH",rx:"predomin|metade|protonad|desprotonad|maior concentração|forma (A|B|C)|idêntic",
 txt:"Compare o pH com o pKa. pH igual ao pKa: metade protonada, metade desprotonada. pH abaixo do pKa (meio com muito H⁺): predomina a forma protonada, com o H⁺. pH acima do pKa: predomina a desprotonada. Truque: \"pH menor, próton fica\". No sangue (7,4), um ácido de pKa 4,3 está quase todo desprotonado.",
 arm:"Ele dá o pKa e vários valores de pH e pergunta quem predomina, ou em que pH as duas formas são iguais."},
{id:"ph",t:"t8",s:P("t8","Cada ponto do pH vale 10 vezes"),def:true,titulo:"pH e pKa",rx:"pH|pKa|H₃O|hidrônio|pOH|básica|alcalin",
 txt:"O pH mede quanto H₃O⁺ há na solução: quanto mais H₃O⁺, menor o pH e mais ácida a solução. Cada ponto a menos no pH é 10 vezes mais H₃O⁺. H₃O⁺ e OH⁻ ficam numa gangorra e pH + pOH = 14. O pKa é da molécula e mostra a força do ácido; o pH é da solução. Não troque um pelo outro.",
 arm:"Ele diz que pH 3 tem menos H₃O⁺ que pH 7,3, que pH 8 indica \"aumento\" de H₃O⁺ ou fala em \"pKa da solução\"."},
/* ---------- t9 ---------- */
{id:"respir",t:"t9",s:P("t9","Respirar mexe no pH"),titulo:"Respiração e pH do sangue",rx:"ventila|respira|afog|alcalose|acidose|reanima|vômito|CO₂|CO2|hiperventila|bicarbonato intravenoso",
 txt:"No sangue, CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻. Respirar pouco acumula CO₂, sobra H⁺ e o pH cai (acidose respiratória, como no afogamento). Respirar muito tira CO₂ e o pH sobe. O corpo usa isso para compensar: em acidose metabólica hiperventila; em alcalose metabólica (perda de ácido por vômitos) ventila menos. Bicarbonato na veia ajuda na acidose porque recebe H⁺.",
 arm:"Casos clínicos: afogamento, vômitos, dose alta de ácido. Ele pede a causa, se o pH sobe ou cai e o que a respiração faz."},
{id:"faixa",t:"t9",s:P("t9","Faixa de tamponamento"),titulo:"Faixa de tamponamento",rx:"faixa|tampon|tampão|tamponante",
 txt:"Tampão é um ácido fraco com a sua base conjugada, como uma esponja que absorve o H⁺ que entra e repõe o que sai. Ele só funciona onde há bastante das duas formas: do pKa − 1 até o pKa + 1. O ácido cafeico (pKa 4,62) tampona de 3,62 a 5,62; o ácido carbônico (6,4), de 5,4 a 7,4. O tampão faz o pH variar pouco, mas não trava o pH.",
 arm:"Ele escreve a faixa só para um lado (3,1-4,1), pede tampão fora da faixa ou diz que com tampão \"o pH não varia\"."},
{id:"bicarb",t:"t9",s:P("t9","O tampão do sangue"),def:true,titulo:"Ácido carbônico e bicarbonato",rx:"carbônic|bicarbonato|anidrase|sangue|humor vítreo",
 txt:"O principal tampão do sangue (e do humor vítreo) é o par ácido carbônico / bicarbonato. O CO₂ que as células produzem reage com a água, com ajuda da anidrase carbônica, e forma H₂CO₃ (pKa 6,4), que solta H⁺ e HCO₃⁻. No pH do sangue predomina o bicarbonato. O pulmão regula o CO₂ e o rim regula o bicarbonato.",
 arm:"Ele pergunta quem tampona o humor vítreo, a faixa do carbônico ou se o tampão segura só o H₃O⁺ (segura os dois)."},
/* ---------- t10 ---------- */
{id:"nox",t:"t10",s:P("t10","Receita: o nox de um carbono"),titulo:"Nox do carbono",rx:"nox|número de oxidação|\\+5|−4",
 txt:"Para achar o nox de um carbono, olhe as ligações dele: cada ligação com O ou N vale +1 (dupla vale +2), cada ligação com H vale −1 e ligação com outro C vale 0. Some. O carbono vai de −4 (metano) a +4 (CO₂); +5 não existe. Na carboxila: +2 + 1 + 0 = +3.",
 arm:"Ele pede o nox de carbonos marcados com setas ou lista valores como +5 para pegar quem não sabe o limite."},
{id:"redox",t:"t10",s:P("t10","Oxidação e redução"),def:true,titulo:"Oxidação e redução",rx:"oxid|reduz|redu|antioxid|elétrons|quinona",
 txt:"Oxidação é perder elétrons; redução é ganhar. Uma não acontece sem a outra. O antioxidante (como o ácido cafeico) entrega os próprios elétrons e se oxida, protegendo as células do oxidante, que se reduz. Na reação do ácido cafeico, só os carbonos 3 e 4 mudam: passam de C–OH para C=O e são oxidados.",
 arm:"Ele diz que o ácido cafeico é \"reduzido\" ao virar o-quinona, ou que \"todos os carbonos\" são oxidados."},
/* ---------- t11 ---------- */
{id:"roteiro",t:"t11",s:P("t11","Roteiro para ler qualquer molécula"),def:true,titulo:"Roteiro para ler a molécula da prova",rx:".",
 txt:"Antes de responder, marque a molécula: complete os H (C 4, N 3, O 2); circule os O e N (polares, δ−); procure H em O ou N (doadores de ligação de H); ache a carboxila (o grupo ácido, pKa por volta de 3 a 5); veja as partes só de C e H (apolares, dispersão). Com isso você responde quase toda a P1.",
 arm:"A P1 sempre traz uma molécula do cotidiano com as mesmas perguntas: polaridade, solubilidade, interações, pKa e um caso de pH do sangue."}
];
})();

/* Explicação de cada palavra-chave das dissertativas (mesma ordem das palavras-chave) */
window.CHAVES = [
 ["As hidroxilas (–OH) doam e aceitam ligações de hidrogênio.","A carboxila (–COOH) é polar e também faz ligações de hidrogênio.","A amida tem C=O (aceptor) e N–H (doador).","A interação com a água é a ligação de hidrogênio.","Doador: H preso a O ou N.","Aceptor: O ou N com par de elétrons livre."],
 ["O pantotenato tem carga negativa (COO⁻).","Com carga, a interação com a água é íon-dipolo.","Pantotenato é a base conjugada do ácido pantotênico.","O grupo carregado é o carboxilato, COO⁻."],
 ["O ácido libera H⁺ no sangue.","O H⁺ reage com o bicarbonato e forma H₂CO₃.","O H₂CO₃ vira CO₂ e água; o CO₂ é eliminado pela respiração.","É uma acidose metabólica.","A hiperventilação ajuda a trazer o pH de volta."],
 ["Todas as ligações da ureia (C=O, C–N, N–H) são polares."],
 ["A solubilidade é muito alta.","A ureia é pequena e polar.","Faz muitas ligações de hidrogênio com a água."],
 ["Os N–H da ureia são doadores.","O O (e os N) da ureia são aceptores.","O doador é o H preso ao nitrogênio.","O aceptor principal é o oxigênio da carbonila."],
 ["Sim, duas creatininas se ligam.","O N–H de uma doa o H.","Ela tem doador (N–H)…","…e aceptor (C=O, N)."],
 ["A interação é a ligação de hidrogênio.","O grupo responsável é a hidroxila.","Hidroxila = –OH."],
 ["A parte CH₃–CH₂– é apolar.","A interação com apolares é a dispersão (London)."],
 ["Não fazem ligação de H entre si.","Os H da acetonitrila estão no carbono.","Entre elas há dipolo-dipolo."],
 ["O ácido hialurônico é hidrofílico.","Tem muitas hidroxilas.","Tem carboxila.","Faz ligações de hidrogênio com a água."],
 ["Polar com apolar: dipolo-dipolo induzido."],
 ["Sim, nos dois casos.","As hidroxilas são doadoras e aceptoras.","Doador: H da –OH.","Aceptor: O de éter, carbonila ou hidroxila."],
 ["Íon com molécula polar: íon-dipolo."],
 ["Os vômitos retiram ácido (HCl).","O H⁺ perdido desloca o equilíbrio.","O bicarbonato fica alto no sangue.","CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻."],
 ["Mais CO₂ melhoraria o quadro.","O CO₂ forma H₂CO₃.","O H₂CO₃ libera H⁺.","O pH cai de volta ao normal."],
 ["O pH estará reduzido.","Sem ventilação, o CO₂ acumula.","O CO₂ vira H₂CO₃, que libera H⁺.","A reanimação tende a aumentar o pH."],
 ["Todos começam pelo 1s².","O 2p cabe até 6 elétrons.","S e P chegam ao 3p.","Valência: C 4, H 1, O 6, N 5, P 5, S 6."],
 ["Na⁺ com água: íon-dipolo.","Na⁺ com ciclo-hexano: íon-dipolo induzido; água com ciclo-hexano: dipolo-dipolo induzido.","Água com água: ligação de hidrogênio.","Ciclo-hexano com ciclo-hexano: dispersão."]
];
