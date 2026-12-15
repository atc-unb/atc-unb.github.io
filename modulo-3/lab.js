/* Laboratório do Módulo 3 (pedido do Gabriel, 15/12/2026): monte o ácido graxo, como cada coisa atravessa a membrana
   e ligações dos açúcares. Mesmo formato do modulo-1/lab.js: o app chama LABMOD.render(main, api).
   Lições da régua do pKa aplicadas: o desafio confere sozinho, sem botão de confirmar; fora do alvo só uma dica
   (sem vermelho); legenda fora do desenho; alvos de toque grandes; nada vaza em 320 px. */
(function(){
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuf=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
const SUP={0:'⁰',1:'¹',2:'²',3:'³',4:'⁴',5:'⁵',6:'⁶',7:'⁷',8:'⁸',9:'⁹'};
const sup=n=>String(n).split('').map(c=>SUP[c]).join('');
let S={tab:'graxo',ag:null,q:null,t:null};let API=null,ROOT=null;

/* ---------- Monte o ácido graxo ---------- */
const AGS=[
 {n:'ácido palmitoleico',c:16,d:[9]},{n:'ácido oleico',c:18,d:[9]},{n:'ácido linoleico',c:18,d:[9,12]},
 {n:'ácido α-linolênico',c:18,d:[9,12,15]},{n:'ácido araquidônico',c:20,d:[5,8,11,14]},{n:'ácido eicosapentaenoico (EPA)',c:20,d:[5,8,11,14,17]}];
/* Saturados (palmítico 16:0, esteárico 18:0) ficaram fora: não há dupla para marcar e o desafio confundia (Gabriel, 15/12/2026). */
const nota=(c,d)=>`${c}:${d.length}${d.length?`(Δ${d.map(sup).join(',')})`:''}`;
const omega=(c,d)=>d.length?c-Math.max(...d):null;
function novoAG(){let a;do{a=pick(AGS)}while(S.ag&&a.n===S.ag.alvo.n);
 const modo=a.d.length&&Math.random()<.35?'omega':'nota';
 S.ag={alvo:a,modo,sel:new Set(),feito:false,dica:''};}
function confAG(){const A=S.ag,a=A.alvo,d=[...A.sel].sort((x,y)=>x-y);
 const certo=A.modo==='nota'?(d.length===a.d.length&&d.every((x,i)=>x===a.d[i])):(d.length===a.d.length&&omega(a.c,d)===omega(a.c,a.d)&&d.every((x,i)=>!i||x-d[i-1]===3));
 if(certo&&!A.feito){A.feito=true;A.dica='';API.premio(true);}
 else if(!certo){
  if(A.modo==='nota'){const falta=a.d.filter(x=>!A.sel.has(x)),sobra=d.filter(x=>!a.d.includes(x));
   A.dica=d.length===0?'':sobra.length?`A dupla em ${sobra.map(x=>x+'=' +(x+1)).join(' e ')} não está na notação. O Δ conta a partir da carboxila: o carbono da COOH é o 1.`:falta.length?`Bom caminho. ${falta.length===1?'Falta 1 dupla.':'Faltam '+falta.length+' duplas.'}`:'';}
  else{const w=d.length?omega(a.c,d):null;
   A.dica=d.length===0?'':d.length<a.d.length?`Faltam ${a.d.length-d.length===1?'1 dupla':(a.d.length-d.length)+' duplas'}.`:d.length>a.d.length?'Duplas demais.':d.some((x,i)=>i&&x-d[i-1]!==3)?'Nos ácidos graxos naturais, as duplas ficam a cada 3 carbonos (uma dupla, dois carbonos simples, outra dupla).':`Este é ômega-${w}. O ômega conta a partir do outro lado, o do CH₃: ${a.c} − ${Math.max(...d)} = ${w}.`;}}}
function desenhoAG(){const A=S.ag,c=A.alvo.c,dx=18,W=64+dx*(c-1)+24,H=96,y0=58,y1=34;
 const P=i=>[58+dx*(i-1),i%2?y0:y1];
 let s=`<svg viewBox="0 0 ${W} ${H}" class="l3ag" role="img" aria-label="Cadeia de ${c} carbonos com ${A.sel.size} duplas" font-family="Lexend,system-ui,sans-serif">`;
 s+=`<text x="${P(1)[0]-4}" y="${y0+5}" text-anchor="end" class="l3t b">HOOC</text>`;
 for(let i=1;i<c;i++){const [x1,y1_]=P(i),[x2,y2]=P(i+1);const dup=A.sel.has(i);
  s+=`<line x1="${x1}" y1="${y1_}" x2="${x2}" y2="${y2}" class="l3lg${dup?' dup':''}"/>`;
  if(dup){const L=Math.hypot(x2-x1,y2-y1);let px=-(y2-y1)/L*5,py=(x2-x1)/L*5;if(Math.sign(py)!==Math.sign((y0+y1)/2-(y1_+y2)/2)){px=-px;py=-py;}s+=`<line x1="${x1+px+(x2-x1)*.15}" y1="${y1_+py+(y2-y1_)*.15}" x2="${x2+px-(x2-x1)*.15}" y2="${y2+py-(y2-y1_)*.15}" class="l3lg dup"/>`;}}
 for(let i=1;i<=c;i++){const [x,y]=P(i);const mostra=i>1&&(A.sel.has(i)||A.sel.has(i-1)||i%3===0&&i<c-1);
  if(mostra)s+=`<text x="${x}" y="${i%2?y+20:y-9}" text-anchor="middle" class="l3t${A.sel.has(i)||A.sel.has(i-1)?' on':''}">${i}</text>`;}
 s+=`<text x="${P(c)[0]+4}" y="${(c%2?y0:y1)+(c%2?20:-9)}" text-anchor="start" class="l3t w">ω</text></svg>`;return s;}
function comoLer(a,modo){const ds=a.d.map(x=>`Δ${sup(x)} → ligação <b>${x}–${x+1}</b>`).join('; ');
 if(modo==='nota')return `<details class="l3ler" open><summary>Como ler ${nota(a.c,a.d)}</summary><ol>
  <li><b>${a.c}</b>, antes dos dois-pontos: número de carbonos. O desenho já tem ${a.c}; o carbono 1 é o da COOH.</li>
  <li><b>${a.d.length}</b>, depois dos dois-pontos: quantas duplas você vai marcar.</li>
  <li><b>Δ${a.d.map(sup).join(',')}</b>: em que carbono cada dupla começa, contando a partir da COOH. A dupla Δ${sup(a.d[0])} liga o carbono ${a.d[0]} ao ${a.d[0]+1}.</li></ol>
  <p class="sm" style="margin:6px 0 0">Então toque em: ${ds}.</p></details>`;
 const w=omega(a.c,a.d),u=a.c-w,lista=[...a.d].reverse();
 return `<details class="l3ler" open><summary>Como achar um ômega-${w}</summary><ol>
  <li><b>Ômega-${w}</b>: a última dupla começa no ${w}º carbono contando do <b>outro lado</b>, o do CH₃ (ω).</li>
  <li>Com ${a.c} carbonos, esse é o carbono ${a.c} − ${w} = <b>${u}</b> contando da COOH: ligação <b>${u}–${u+1}</b>.</li>
  ${lista.length>1?`<li>Nos ácidos graxos naturais, as outras duplas vêm a cada 3 carbonos, voltando para a COOH: ${lista.slice(1).map(x=>`<b>${x}–${x+1}</b>`).join(', ')}.</li>`:''}</ol></details>`;}
function graxo(){if(!S.ag)novoAG();const A=S.ag,a=A.alvo,d=[...A.sel].sort((x,y)=>x-y);
 const pedido=A.modo==='nota'?`Monte o <b>${a.n}</b>, <b>${nota(a.c,a.d)}</b>.`:`Monte um ácido graxo <b>ômega-${omega(a.c,a.d)}</b> com <b>${a.c} carbonos</b> e <b>${a.d.length} ${a.d.length===1?'dupla':'duplas'}</b>.`;
 const w=omega(a.c,d);
 return `<div class="l1des"><b>Desafio:</b> ${pedido}<br><span class="sm">Toque nas ligações para virar dupla (toque de novo para desfazer). Quando acertar, a resposta aparece sozinha.</span></div>
 ${A.feito?'':comoLer(a,A.modo)}
 <div class="l3agbox">${desenhoAG()}</div>
 <p class="l3sua">Sua molécula: <b>${nota(a.c,d)}</b>${d.length?` · ômega-${w}`:' · saturada'}</p>
 <p class="sm b" style="margin:10px 0 6px">Ligações (o carbono 1 é o da COOH)</p>
 <div class="l3lig">${Array.from({length:a.c-1},(_,k)=>k+1).map(i=>`<button class="chipb${A.sel.has(i)?' on':''}" data-l3b="${i}" aria-pressed="${A.sel.has(i)}"${A.feito?' disabled':''}>${i}${A.sel.has(i)?'=':'–'}${i+1}</button>`).join('')}</div>
 ${A.feito?`<div class="fb ok" style="margin-top:12px"><b class="v">Acertou!</b> ${a.n[0].toUpperCase()+a.n.slice(1)}: ${nota(a.c,a.d)}${a.d.length?`, ômega-${omega(a.c,a.d)} (${a.c} − ${Math.max(...a.d)}). ${omega(a.c,a.d)===3||omega(a.c,a.d)===6?'Ômega-3 e ômega-6 são essenciais: o corpo humano não faz duplas depois do carbono 9.':''}`:', saturado: nenhuma dupla.'}</div>`:A.dica?`<p class="l1dica">${A.dica}</p>`:''}
 <div class="row" style="margin-top:10px"><button class="btn${A.feito?' pri':''}" data-l3="novoag">${A.feito?'Próximo ácido graxo →':'Trocar de ácido graxo'}</button>${!A.feito&&A.sel.size?'<button class="btn" data-l3="limpag">Desfazer tudo</button>':''}</div>
 <p class="sm mut" style="margin-top:10px">Para lembrar: Δ conta da carboxila (COOH = carbono 1); ômega conta do outro lado, do CH₃.</p>`;}

/* ---------- Como atravessa a membrana ---------- */
const MODOS=['Difusão simples pela bicamada','Difusão facilitada por canal','Difusão facilitada por carreador (uniporte)','Transporte ativo primário (gasta ATP direto)','Transporte ativo secundário (cotransporte)'];
const CASOS=[
 ['O O₂ entra na célula, a favor do gradiente.',0,'É pequeno e apolar: passa sozinho pela bicamada, sem proteína e sem gasto de energia.'],
 ['O CO₂ sai da célula, a favor do gradiente.',0,'Pequeno e apolar, atravessa a bicamada sozinho.'],
 ['Um hormônio esteroide, como o cortisol, entra na célula.',0,'Esteroides são hidrofóbicos: passam pela bicamada sem transportador.'],
 ['A água entra na célula do rim pela aquaporina.',1,'A aquaporina é um canal: um poro por onde a água passa a favor do gradiente, sem gastar energia.'],
 ['O K⁺ sai da célula pelo canal de vazamento, a favor do gradiente.',1,'Íons não atravessam a bicamada sozinhos. Pelo canal, o K⁺ passa a favor do gradiente, sem energia.'],
 ['O Na⁺ entra no neurônio quando um canal se abre.',1,'Canal aberto, Na⁺ entra a favor do gradiente: difusão facilitada, sem gasto de energia.'],
 ['A glicose entra na hemácia pelo GLUT1, a favor do gradiente.',2,'O GLUT é um carreador: prende a glicose, muda de forma e solta do outro lado. A favor do gradiente, sem energia. Leva uma molécula só: uniporte.'],
 ['A frutose entra no enterócito pelo GLUT5.',2,'Carreador a favor do gradiente, uma molécula só: difusão facilitada (uniporte).'],
 ['A glicose sai do enterócito para o sangue pelo GLUT2.',2,'Dentro do enterócito há mais glicose do que no sangue: ela sai a favor do gradiente pelo carreador.'],
 ['A Na⁺/K⁺-ATPase põe 3 Na⁺ para fora e 2 K⁺ para dentro.',3,'Os dois vão contra o gradiente, e a própria bomba quebra ATP: transporte ativo primário.'],
 ['O Ca²⁺ é bombeado do citosol para dentro do retículo.',3,'Contra o gradiente, com uma bomba que gasta ATP (Ca²⁺-ATPase): ativo primário.'],
 ['O H⁺ é bombeado para dentro do lisossomo, que fica ácido.',3,'Contra o gradiente, por uma bomba que gasta ATP (V-ATPase): ativo primário.'],
 ['A glicose entra no enterócito pelo SGLT1, junto com Na⁺, contra o gradiente da glicose.',4,'A glicose sobe o gradiente pegando carona no Na⁺, que desce o dele. O SGLT1 não gasta ATP; quem paga é o gradiente de Na⁺ feito pela bomba: ativo secundário (simporte).'],
 ['O trocador Na⁺/Ca²⁺ põe Ca²⁺ para fora enquanto Na⁺ entra.',4,'O Ca²⁺ sai contra o gradiente usando a entrada do Na⁺, em sentidos opostos: ativo secundário (antiporte).']];
function novoT(){let c;do{c=pick(CASOS)}while(S.t&&c===S.t.c);S.t={c,resp:false};}
function transp(){if(!S.t)novoT();const c=S.t.c;
 return `<p class="qs">${c[0]} Como ele atravessa a membrana?</p>${MODOS.map((o,i)=>`<button class="btn opt" data-l3t="${i}"><kbd>${i+1}</kbd>${o}</button>`).join('')}<div class="l3tfb"></div>
 <div class="row" style="margin-top:10px"><button class="btn" data-l3="novot">Outra situação</button></div>
 <p class="sm mut" style="margin-top:10px">Para decidir: passa pela bicamada sozinho? Vai a favor ou contra o gradiente? Quem paga a energia?</p>`;}

/* ---------- Açúcares: ligação e redutor ---------- */
const DISS=[
 {n:'maltose',l:'Glc(α1→4)Glc',r:true,c:'1 e 4',x:'O carbono 1 da segunda glicose fica livre.'},
 {n:'isomaltose',l:'Glc(α1→6)Glc',r:true,c:'1 e 6',x:'O carbono 1 da segunda glicose fica livre.'},
 {n:'lactose',l:'Gal(β1→4)Glc',r:true,c:'1 e 4',x:'O carbono 1 da glicose fica livre.'},
 {n:'celobiose',l:'Glc(β1→4)Glc',r:true,c:'1 e 4',x:'O carbono 1 da segunda glicose fica livre.'},
 {n:'sacarose',l:'Glc(α1↔2β)Fru',r:false,c:'1 e 2',x:'A ligação une o carbono 1 da glicose ao carbono 2 da frutose: os dois carbonos anoméricos estão presos.'},
 {n:'trealose',l:'Glc(α1↔1α)Glc',r:false,c:'1 e 1',x:'A ligação une os carbonos 1 das duas glicoses: nenhum carbono anomérico fica livre.'}];
const POLI=[['amilose','α1→4, sem galhos'],['amilopectina','α1→4 com galhos α1→6 a cada 24 a 30 glicoses'],['glicogênio','α1→4 com galhos α1→6 a cada 8 a 12 glicoses'],['celulose','β1→4, sem galhos']];
function novaQ(){const t=pick(['red','red','red','carb','poli']);let q;
 if(t==='red'){const d=pick(DISS);q={p:`A ${d.n}, <b>${d.l}</b>, é açúcar redutor?`,o:['Sim','Não'],a:d.r?0:1,e:`${d.x} ${d.r?'Com um carbono anomérico livre, o anel pode abrir e reduzir o cobre do reativo: é redutor.':'Sem carbono anomérico livre, o anel não abre: não é redutor.'}`};}
 else if(t==='carb'){const d=pick(DISS);const op=shuf(['1 e 4','1 e 6','1 e 2','1 e 1']);q={p:`Na ${d.n}, <b>${d.l}</b>, quais carbonos participam da ligação glicosídica?`,o:op.map(x=>'Carbonos '+x),a:op.indexOf(d.c),e:`Leia os números dentro do parêntese: ${d.l}. ${d.x}`};}
 else{const p=pick(POLI);const op=shuf(POLI.map(x=>x[1]));const art={amilose:'da',amilopectina:'da',glicogênio:'do',celulose:'da'}[p[0]];q={p:`Como são as ligações ${art} <b>${p[0]}</b>?`,o:op,a:op.indexOf(p[1]),e:`${p[0][0].toUpperCase()+p[0].slice(1)}: ${p[1]}. ${p[0]==='celulose'?'A ligação β deixa as cadeias retas e presas umas às outras, e nossas enzimas não a quebram.':'As ligações α são quebradas pelas nossas enzimas (amilases).'}`};}
 S.q=q;}
function acucar(){if(!S.q)novaQ();const q=S.q;
 return `<p class="qs">${q.p}</p>${q.o.map((o,i)=>`<button class="btn opt" data-l3o="${i}"><kbd>${i+1}</kbd>${o}</button>`).join('')}<div class="l3fb"></div>
 <div class="row" style="margin-top:10px"><button class="btn" data-l3="novaq">Outra pergunta</button></div>
 <p class="sm mut" style="margin-top:10px">Para lembrar: redutor é o açúcar com um carbono anomérico livre (que não está na ligação).</p>`;}

/* ---------- Montagem da tela ---------- */
const TABS=[['graxo','Monte o ácido graxo'],['transp','Atravessa como?'],['acucar','Ligações dos açúcares']];
function corpo(){return S.tab==='graxo'?graxo():S.tab==='transp'?transp():acucar();}
function pinta(){ROOT.innerHTML=`<h1>Laboratório de açúcares, lipídeos e membranas</h1><p class="mut">Monte, decida e confira o que mais cai na P3. Tudo é gerado na hora: faça quantos quiser.</p>
 <div class="tabs">${TABS.map(t=>`<button class="${S.tab===t[0]?'on':''}" data-l3tab="${t[0]}">${t[1]}</button>`).join('')}</div><div class="qcard" id="l3card">${corpo()}</div>`;}
const repinta=()=>{ROOT.querySelector('#l3card').innerHTML=corpo();};
function resp(sel,obj,fbSel,i){const ok=i===obj.a;
 ROOT.querySelectorAll(sel).forEach((b,k)=>{b.disabled=true;if(k===obj.a)b.classList.add('right');else if(k===i)b.classList.add('wrong');});
 ROOT.querySelector(fbSel).innerHTML=`<div class="fb ${ok?'ok':'no'}"><b class="v">${ok?'Certo!':'Ainda não.'}</b> ${obj.e}</div>`;API.premio(ok);}
function clique(e){const tb=e.target.closest('[data-l3tab]');if(tb){S.tab=tb.dataset.l3tab;pinta();return;}
 const bd=e.target.closest('[data-l3b]');if(bd&&S.ag&&!S.ag.feito){const i=+bd.dataset.l3b,A=S.ag;
  if(A.sel.has(i))A.sel.delete(i);
  else if(A.sel.has(i-1)||A.sel.has(i+1)){A.dica='Duas duplas seguidas no mesmo carbono não aparecem nos ácidos graxos naturais. Escolha outra ligação.';repinta();return;}
  else A.sel.add(i);
  confAG();repinta();const f=ROOT.querySelector(`[data-l3b="${i}"]`);if(f&&!f.disabled)f.focus();return;}
 const t=e.target.closest('[data-l3t]');if(t&&S.t&&!S.t.resp){S.t.resp=true;resp('[data-l3t]',{a:S.t.c[1],e:S.t.c[2]},'.l3tfb',+t.dataset.l3t);return;}
 const o=e.target.closest('[data-l3o]');if(o&&S.q&&!S.q.resp){S.q.resp=true;resp('[data-l3o]',S.q,'.l3fb',+o.dataset.l3o);return;}
 const b=e.target.closest('[data-l3]');if(b){const a=b.dataset.l3;
  if(a==='novoag')novoAG();if(a==='limpag'){S.ag.sel.clear();S.ag.dica='';}if(a==='novot')novoT();if(a==='novaq')novaQ();repinta();}}
window.LABMOD={desc:'monte o ácido graxo, transporte na membrana e açúcar redutor',
 render(main,api){API=api;ROOT=main;pinta();
  if(!main.dataset.l3on){main.dataset.l3on='1';main.addEventListener('click',e=>{if(location.hash.startsWith('#lab'))clique(e);});}}};
})();
