/* Figuras mostradas junto das questões (pedido do Gabriel, 15/12/2026). Formato em modulo-1/visuais.js.
   tab:x vem de QTAB (abaixo); fig:x usa as ilustrações do figuras.js. */
window.QVIS=[
 {rx:/\bDMT\b|dimetiltriptamina/i,v:['mol:dmt']},
 {rx:/melatonina/i,v:['mol:melatonina']},
 {rx:/triptofano/i,v:['mol:triptofano']},
 {rx:/dopamina/i,e:/grupamento|deriva|aminoácido|estrutura|di-hidroxifenilacetaldeído/i,v:['mol:dopamina']},
 {rx:/di-hidroxifenilacetaldeído/i,v:['mol:dopal']},
 {rx:/harmina/i,v:['mol:harmina']},
 {rx:/selegilina/i,v:['mol:selegilina']},
 {rx:/glutamato/i,v:['mol:glutamato']},
 {rx:/transamina|L-alanina/i,v:['mol:piruvato','mol:alanina']},
 {rx:/ponte salina/i,e:/lisina|\bLys\b/i,v:['mol:lisina']},
 {rx:/ponte salina/i,e:/aspartato|\bAsp\b/i,v:['mol:aspartato']},
 {rx:/ponte salina/i,e:/arginina|\bArg\b/i,v:['mol:arginina']},
 {rx:/ponte salina/i,e:/histidina|\bHis\b/i,v:['mol:histidina']},
 {rx:/insulina/i,v:['fig:insulina']},
 {rx:/encefalina|YGGF/i,v:['fig:encef']},
 {rx:/Lineweaver/i,v:['fig:lb']},
 {rx:/gráfico da velocidade/i,v:['fig:mm']},
 {rx:/sigmoide|curva de saturação/i,v:['fig:hbcurva']},
 {rx:/hexocinase (I|IV)\b|hexocinase do (fígado|cérebro)|glicemia baixa|hexocinases I e IV/i,v:['tab:hk']},
 {rx:/reaç(ão|ões) \d|fosfo-hexose|aldolase|fase preparatória|enzimas indicadas|substratos da enzima hexocinase|hexocinase e da fosfofrutocinase|produto da reação catalisada pela hexocinase/i,v:['tab:glic']}];
window.QTAB={
 hk:{n:'Dados das duas hexocinases, como na prova P2 2024.1',html:`<table class="qtab"><thead><tr><th></th><th>Hexocinase I<br><span>cérebro</span></th><th>Hexocinase IV<br><span>fígado</span></th></tr></thead><tbody>
  <tr><th>KM para glicose</th><td>0,6 mM</td><td>7,6 mM</td></tr><tr><th>KM para ATP</th><td>1,2 mM</td><td>0,2 mM</td></tr><tr><th>kcat</th><td>100 s⁻¹</td><td>62 s⁻¹</td></tr></tbody></table>`},
 glic:{n:'Fase preparatória da glicólise, com as reações numeradas',html:`<ol class="qglic">
  <li><b>Glicose → glicose-6-fosfato</b><span>hexocinase · gasta ATP (sai ADP)</span></li>
  <li><b>Glicose-6-fosfato → frutose-6-fosfato</b><span>fosfo-hexose isomerase</span></li>
  <li><b>Frutose-6-fosfato → frutose-1,6-bisfosfato</b><span>fosfofrutocinase-1 · gasta ATP (sai ADP)</span></li>
  <li><b>Frutose-1,6-bisfosfato → gliceraldeído-3-fosfato + di-hidroxiacetona-fosfato</b><span>aldolase</span></li>
  <li><b>Di-hidroxiacetona-fosfato ⇄ gliceraldeído-3-fosfato</b><span>triose-fosfato isomerase</span></li></ol>`}};
