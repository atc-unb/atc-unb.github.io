/* Figuras mostradas junto das questões (pedido do Gabriel, 15/12/2026). Formato em modulo-1/visuais.js.
   svg:x vem de QSVG (projeções de Fischer desenhadas aqui). */
(function(){
const fischer=(topo,linhas,base)=>{const W=260,lh=38,y0=34;let s=`<svg viewBox="0 0 ${W} ${y0+lh*(linhas.length+1)+20}" width="${W}" style="max-width:100%;height:auto" role="img" font-family="Lexend,system-ui,sans-serif" font-size="17" fill="currentColor" stroke="currentColor">`;
 const cx=W/2;s+=`<text x="${cx}" y="${y0}" text-anchor="middle" stroke="none" font-weight="700">${topo}</text><text x="18" y="${y0}" font-size="13" stroke="none" opacity=".7">1</text>`;
 linhas.forEach((l,i)=>{const y=y0+lh*(i+1);s+=`<line x1="${cx}" y1="${y-lh+8}" x2="${cx}" y2="${y-8}" stroke-width="2"/>`;
  if(l==='C=O'){s+=`<text x="${cx}" y="${y+6}" text-anchor="middle" stroke="none" font-weight="700">C=O</text>`;}
  else{s+=`<text x="${cx-56}" y="${y+6}" text-anchor="end" stroke="none">${l[0]}</text><line x1="${cx-52}" y1="${y}" x2="${cx-10}" y2="${y}" stroke-width="2"/><text x="${cx}" y="${y+6}" text-anchor="middle" stroke="none">C</text><line x1="${cx+10}" y1="${y}" x2="${cx+52}" y2="${y}" stroke-width="2"/><text x="${cx+56}" y="${y+6}" stroke="none">${l[1]}</text>`;}
  s+=`<text x="18" y="${y+6}" font-size="13" stroke="none" opacity=".7">${i+2}</text>`;});
 const yb=y0+lh*(linhas.length+1);s+=`<line x1="${cx}" y1="${yb-lh+8}" x2="${cx}" y2="${yb-8}" stroke-width="2"/><text x="${cx}" y="${yb+6}" text-anchor="middle" stroke="none" font-weight="700">${base}</text><text x="18" y="${yb+6}" font-size="13" stroke="none" opacity=".7">${linhas.length+2}</text></svg>`;return s;};
window.QSVG={
 glicose:{n:'D-glicose linear, em Fischer (carbonos numerados à esquerda)',svg:fischer('CHO',[['H','OH'],['HO','H'],['H','OH'],['H','OH']],'CH₂OH')},
 frutose:{n:'D-frutose linear, em Fischer (carbonos numerados à esquerda)',svg:fischer('CH₂OH',['C=O',['HO','H'],['H','OH'],['H','OH']],'CH₂OH')}};
})();
window.QVIS=[
 {rx:/cerveja|cevada/i,e:/graxo|ômega|monoinsat|essencia/i,v:['tab:cerveja']},
 {rx:/glicose/i,e:/Fischer|linear|enantiômero da D-glicose|C5 à direita/i,v:['svg:glicose']},
 {rx:/frutose/i,e:/Fischer|linear/i,v:['svg:frutose']},
 {rx:/glicopiranose/i,v:['mol:glicopiranose']},
 {rx:/frutofuranose/i,v:['mol:frutofuranose']},
 {rx:/fosfatidilcolina/i,v:['mol:fosfatidilcolina']},
 {rx:/esfingomielina/i,v:['mol:esfingomielina']},
 {rx:/colesterol/i,e:/estrutura|anfif|fosfato|porção|triacil|glicerofosfo|colato|intercala/i,v:['mol:colesterol']},
 {rx:/colato/i,v:['mol:colato']},
 {rx:/seminolip/i,v:['mol:seminolipideo']},
 {rx:/esteárico/i,v:['mol:esteárico']},
 {rx:/palmítico/i,v:['mol:palmítico']},
 {rx:/oleico/i,v:['mol:oleico']},
 {rx:/linoleico/i,v:['mol:linoleico']},
 {rx:/linolênico/i,v:['mol:linolênico']},
 {rx:/16:0, 18:1\(Δ⁹\) e 18:3/i,v:['mol:tag']},
 {rx:/maltose/i,v:['fig:maltose']},
 {rx:/âncora de GPI/i,v:['fig:gpi']}];
window.QTAB={
 cerveja:{n:'Ácidos graxos da cevada e da cerveja citados na prova P3 2022.2',html:`<table class="qtab"><thead><tr><th>Ácido graxo</th><th>Notação</th></tr></thead><tbody>
  <tr><th>Palmítico</th><td>16:0</td></tr><tr><th>Esteárico</th><td>18:0</td></tr><tr><th>Linoleico</th><td>18:2 (Δ⁹,¹²)</td></tr><tr><th>Linolênico</th><td>18:3 (Δ⁹,¹²,¹⁵)</td></tr></tbody></table>`}};
