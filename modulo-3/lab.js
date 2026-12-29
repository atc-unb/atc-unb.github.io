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

/* ---------- Monte o ácido graxo ----------
   Terceira versão (Gabriel, 15/12/2026): a tela segue a ordem "o que montar → como ler → desenho → ligações".
   O "como ler" tem uma linha por dupla, com ✓ quando o aluno marca a ligação certa. Além do ácido graxo livre,
   há triacilglicerídeos (3 cadeias) e fosfolipídeos (2 cadeias), como nas provas. Sem desafio de ômega. */
const AG={palm:['palmítico',16,[]],este:['esteárico',18,[]],palmo:['palmitoleico',16,[9]],ole:['oleico',18,[9]],lin:['linoleico',18,[9,12]],
 alin:['α-linolênico',18,[9,12,15]],araq:['araquidônico',20,[5,8,11,14]],epa:['eicosapentaenoico (EPA)',20,[5,8,11,14,17]]};
const MOLS3=[
 {t:1,n:'ácido oleico',c:['ole']},{t:1,n:'ácido linoleico',c:['lin']},{t:1,n:'ácido α-linolênico',c:['alin']},{t:1,n:'ácido palmitoleico',c:['palmo']},
 {t:1,n:'ácido araquidônico',c:['araq']},{t:1,n:'ácido eicosapentaenoico (EPA)',c:['epa']},
 {t:3,n:'triacilglicerídeo da prova P3 2023.2',c:['palm','ole','alin']},{t:3,n:'triacilglicerídeo',c:['ole','lin','palm']},{t:3,n:'triacilglicerídeo',c:['este','ole','lin']},
 {t:2,n:'fosfatidilcolina',c:['palm','ole']},{t:2,n:'fosfatidiletanolamina',c:['este','araq']},{t:2,n:'fosfatidilserina',c:['este','ole']}];
const nota=(c,d)=>`${c}:${d.length}${d.length?`(Δ${d.map(sup).join(',')})`:''}`;
const omega=(c,d)=>d.length?c-Math.max(...d):null;
function novoAG(){let m;do{m=pick(MOLS3)}while(S.ag&&m===S.ag.m);
 S.ag={m,cad:m.c.map(k=>({k,n:AG[k][0],c:AG[k][1],d:AG[k][2],sel:new Set()})),feito:false,aviso:''};}
const cadOk=c=>c.sel.size===c.d.length&&c.d.every(x=>c.sel.has(x));
function desenho(ch,livre){const c=ch.c,dx=17,W=60+dx*(c-1)+24,H=90,y0=56,y1=32;
 const P=i=>[54+dx*(i-1),i%2?y0:y1];
 let s=`<svg viewBox="0 0 ${W} ${H}" class="l3ag" role="img" aria-label="Cadeia de ${c} carbonos com ${ch.sel.size} duplas" font-family="Lexend,system-ui,sans-serif">`;
 s+=`<text x="${P(1)[0]-5}" y="${y0+5}" text-anchor="end" class="l3t b">${livre?'HOOC':'O=C'}</text>`;
 for(let i=1;i<c;i++){const [x1,ya]=P(i),[x2,yb]=P(i+1);const dup=ch.sel.has(i),certo=ch.d.includes(i);
  s+=`<line x1="${x1}" y1="${ya}" x2="${x2}" y2="${yb}" class="l3lg${dup?' dup':''}${dup&&!certo?' fora':''}"/>`;
  if(dup){const L=Math.hypot(x2-x1,yb-ya);let px=-(yb-ya)/L*5,py=(x2-x1)/L*5;if(Math.sign(py)!==Math.sign((y0+y1)/2-(ya+yb)/2)){px=-px;py=-py;}
   s+=`<line x1="${x1+px+(x2-x1)*.15}" y1="${ya+py+(yb-ya)*.15}" x2="${x2+px-(x2-x1)*.15}" y2="${yb+py-(yb-ya)*.15}" class="l3lg dup${certo?'':' fora'}"/>`;}}
 for(let i=2;i<=c;i++){const [x,y]=P(i);const mark=ch.d.includes(i)||ch.d.includes(i-1)||ch.sel.has(i)||ch.sel.has(i-1);
  if(mark||i%3===0)s+=`<text x="${x}" y="${i%2?y+19:y-8}" text-anchor="middle" class="l3t${mark?' on':''}">${i}</text>`;}
 return s+'</svg>';}
function blocoCad(ch,ci,mol,feito){const livre=mol.t===1;const extra=[...ch.sel].filter(x=>!ch.d.includes(x)).sort((a,b)=>a-b);
 const onde=mol.t===1?'':mol.t===3?`<span class="xs mut">presa ao carbono ${ci+1} do glicerol</span>`:`<span class="xs mut">presa ao carbono ${ci+1} do glicerol${ci===1?' (o carbono 3 leva o fosfato e a cabeça polar)':''}</span>`;
 const linhas=[`<li><b>${ch.c}</b> → ${ch.c} carbonos (o carbono 1 é o ${livre?'da COOH':'do C=O'}).</li>`,
  `<li><b>:${ch.d.length}</b> → ${ch.d.length?`marque ${ch.d.length} ${ch.d.length===1?'dupla':'duplas'}`:'nenhuma dupla: cadeia saturada, nada para marcar'}.</li>`,
  ...ch.d.map(x=>`<li class="${ch.sel.has(x)?'ok':''}"><b>Δ${sup(x)}</b> → dupla entre o carbono ${x} e o ${x+1}: toque em <b>${x}–${x+1}</b>${ch.sel.has(x)?' <span class="l3v">✓</span>':''}</li>`),
  ...extra.map(x=>`<li class="no">A dupla ${x}=${x+1} não está na notação. Toque nela de novo para desfazer.</li>`)];
 return `<div class="l3cad${cadOk(ch)?' pronta':''}">
 <div class="l3cadtit">${mol.t>1?`<b>Cadeia ${ci+1}</b> · `:''}<b class="l3nota">${nota(ch.c,ch.d)}</b> · ${ch.n} ${cadOk(ch)?'<span class="l3v">✓</span>':''}<br>${onde}</div>
 <ol class="l3ler">${linhas.join('')}</ol>
 <div class="l3agbox">${desenho(ch,livre)}</div>
 ${ch.d.length?`<div class="l3lig" role="group" aria-label="Ligações da cadeia ${ci+1}">${Array.from({length:ch.c-1},(_,k)=>k+1).map(i=>`<button class="chipb${ch.sel.has(i)?' on':''}" data-l3b="${ci}:${i}" aria-pressed="${ch.sel.has(i)}"${feito?' disabled':''}>${i}${ch.sel.has(i)?'=':'–'}${i+1}</button>`).join('')}</div>`:''}
 </div>`;}
function glicerol(A){const m=A.m,rows=[0,1,2].map(i=>i<A.cad.length?nota(A.cad[i].c,A.cad[i].d):'fosfato + cabeça polar');
 return `<svg viewBox="0 0 330 118" class="l3gli" role="img" aria-label="Glicerol com ${A.cad.length} cadeias" font-family="Lexend,system-ui,sans-serif">
 <rect x="6" y="6" width="70" height="106" rx="12" class="l3glib"/><text x="41" y="62" text-anchor="middle" class="l3t b">glicerol</text>
 ${rows.map((r,i)=>{const y=24+i*35,cad=i<A.cad.length,ok=cad&&cadOk(A.cad[i]);return `<line x1="76" y1="${y}" x2="84" y2="${y}" class="l3lg"/><text x="88" y="${y+4}" class="l3t">C${i+1}</text><line x1="108" y1="${y}" x2="124" y2="${y}" class="l3lg"/><text x="130" y="${y+5}" class="l3t ${cad?'b':''}${ok?' on':''}">${cad?`cadeia ${i+1}: ${r}${ok?' ✓':''}`:r}</text>`;}).join('')}</svg>`;}
function graxo(){if(!S.ag)novoAG();const A=S.ag,m=A.m;
 const tit=m.t===1?`Monte o <b>${m.n}</b>`:m.t===3?`Monte o <b>${m.n}</b> com as cadeias ${A.cad.map(c=>nota(c.c,c.d)).join(', ')}`:`Monte a <b>${m.n}</b> com as cadeias ${A.cad.map(c=>nota(c.c,c.d)).join(' e ')}`;
 const intro=m.t===3?'Um triacilglicerídeo é um glicerol com 3 cadeias de ácido graxo, uma em cada carbono. Monte uma de cada vez.':m.t===2?'Um fosfolipídeo como este tem 2 cadeias de ácido graxo no glicerol. O terceiro carbono leva o fosfato e a cabeça polar.':'Leia a notação e toque nas ligações que viram dupla.';
 const res=A.feito?`<div class="fb ok" style="margin-top:12px"><b class="v">Acertou!</b> ${A.cad.map(c=>`${nota(c.c,c.d)} (${c.n}): ${c.d.length?(c.d.length===1?'monoinsaturado':'poli-insaturado')+`, ômega-${omega(c.c,c.d)}`:'saturado'}`).join('; ')}.</div>`:'';
 return `<div class="l1des"><b>Desafio:</b> ${tit}.<br><span class="sm">${intro}</span></div>
 ${m.t>1?`<div class="l3agbox">${glicerol(A)}</div>`:''}
 ${A.aviso?`<p class="l1dica">${A.aviso}</p>`:''}
 ${A.cad.map((ch,ci)=>blocoCad(ch,ci,m,A.feito)).join('')}
 ${res}
 <div class="row" style="margin-top:10px"><button class="btn${A.feito?' pri':''}" data-l3="novoag">${A.feito?'Próxima molécula →':'Trocar de molécula'}</button></div>`;}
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
const TABS=[['graxo','Monte os lipídeos'],['transp','Atravessa como?'],['acucar','Ligações dos açúcares']];
function corpo(){return S.tab==='graxo'?graxo():S.tab==='transp'?transp():acucar();}
function pinta(){ROOT.innerHTML=`<h1>Laboratório de açúcares, lipídeos e membranas</h1><p class="mut">Monte, decida e confira o que mais cai na P3. Tudo é gerado na hora: faça quantos quiser.</p>
 <div class="tabs">${TABS.map(t=>`<button class="${S.tab===t[0]?'on':''}" data-l3tab="${t[0]}">${t[1]}</button>`).join('')}</div><div class="qcard" id="l3card">${corpo()}</div>`;}
const repinta=()=>{ROOT.querySelector('#l3card').innerHTML=corpo();};
function resp(sel,obj,fbSel,i){const ok=i===obj.a;
 ROOT.querySelectorAll(sel).forEach((b,k)=>{b.disabled=true;if(k===obj.a)b.classList.add('right');else if(k===i)b.classList.add('wrong');});
 ROOT.querySelector(fbSel).innerHTML=`<div class="fb ${ok?'ok':'no'}"><b class="v">${ok?'Certo!':'Ainda não.'}</b> ${obj.e}</div>`;API.premio(ok);}
function clique(e){const tb=e.target.closest('[data-l3tab]');if(tb){S.tab=tb.dataset.l3tab;pinta();return;}
 const bd=e.target.closest('[data-l3b]');if(bd&&S.ag&&!S.ag.feito){const [ci,i]=bd.dataset.l3b.split(':').map(Number),ch=S.ag.cad[ci];S.ag.aviso='';
  if(ch.sel.has(i))ch.sel.delete(i);
  else if(ch.sel.has(i-1)||ch.sel.has(i+1))S.ag.aviso='Duas duplas vizinhas, no mesmo carbono, não aparecem nos ácidos graxos naturais. Escolha outra ligação.';
  else ch.sel.add(i);
  if(S.ag.cad.every(cadOk)){S.ag.feito=true;API.premio(true);}
  repinta();const f=ROOT.querySelector(`[data-l3b="${ci}:${i}"]`);if(f&&!f.disabled)f.focus();return;}
 const t=e.target.closest('[data-l3t]');if(t&&S.t&&!S.t.resp){S.t.resp=true;resp('[data-l3t]',{a:S.t.c[1],e:S.t.c[2]},'.l3tfb',+t.dataset.l3t);return;}
 const o=e.target.closest('[data-l3o]');if(o&&S.q&&!S.q.resp){S.q.resp=true;resp('[data-l3o]',S.q,'.l3fb',+o.dataset.l3o);return;}
 const b=e.target.closest('[data-l3]');if(b){const a=b.dataset.l3;
  if(a==='novoag')novoAG();if(a==='novot')novoT();if(a==='novaq')novaQ();repinta();}}
window.LABMOD={desc:'monte ácidos graxos, triacilglicerídeos e fosfolipídeos, transporte na membrana e açúcares',
 /* aba pedida pela busca ou pelo fim da trilha; t = trilha de origem, para começar pelo assunto dela */
 abrir(aba,t){if(!TABS.some(x=>x[0]===aba))return;S.tab=aba;
  const cad={t6:1,t7:3,t8:2}[t];if(aba==='graxo'&&cad){do{novoAG()}while(S.ag.m.t!==cad);}
  if(aba==='acucar'&&(t==='t4'||t==='t5')){const poli=t==='t5';do{novaQ()}while(/^Como são as ligações/.test(S.q.p)!==poli);}},
 render(main,api){API=api;ROOT=main;pinta();
  if(!main.dataset.l3on){main.dataset.l3on='1';main.addEventListener('click',e=>{if(location.hash.startsWith('#lab'))clique(e);});}}};
})();
