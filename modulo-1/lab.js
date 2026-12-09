/* Laboratório do Módulo 1: régua do pKa, exercícios gerados na hora e moléculas para tocar.
   O app chama LABMOD.render(main, api); api.premio(ok) soma XP e api.esc escapa texto. */
(function(){
const ACIDOS=[
 ['ácido cafeico',4.62,'cafeato','P1 2022.1'],['ácido nicotínico',4.75,'nicotinato','P1 2022.1'],['ácido acético',4.76,'acetato','P1 2022.1'],
 ['ácido hialurônico',3.0,'hialuronato','P1 2024.1'],['ácido carbônico',6.4,'bicarbonato','P1 2024.1'],['ácido pantotênico',4.30,'pantotenato','P1 2025.1'],
 ['ácido úrico (1º próton)',5.80,'urato','P1 2023.1'],['cafeína protonada',0.7,'cafeína','P1 2022.1'],['ácido cítrico (1º próton)',3.1,'citrato (−1)','P1 2022.2'],
 ['ácido cítrico (3º próton)',6.4,'citrato (−3)','P1 2022.2'],['etanol',15.9,'etóxido','P1 2023.2'],['ácido lático',3.86,'lactato','corpo humano']];
const v=n=>String(Math.round(n*100)/100).replace('.',',');
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuf=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
let S={tab:'regua',acid:0,ph:7.4,q:null,mol:null};let API=null,ROOT=null;

/* ---------- Régua ---------- */
function regua(){const a=ACIDOS[S.acid];const fA=1/(1+Math.pow(10,a[1]-S.ph));const pA=Math.round(fA*100),pH_=100-pA;
 const dentro=Math.abs(S.ph-a[1])<=1+1e-9;
 let quem=Math.abs(S.ph-a[1])<0.05?'metade e metade (pH = pKa)':S.ph<a[1]?`predomina a forma protonada, ${a[0]} (HA)`:`predomina a forma desprotonada, ${a[2]} (A⁻)`;
 return `<label class="sm b" for="l1acid">Escolha o ácido</label>
 <select id="l1acid" class="ans" style="max-width:320px">${ACIDOS.map((x,i)=>`<option value="${i}" ${i===S.acid?'selected':''}>${x[0]} · pKa ${v(x[1])}</option>`).join('')}</select>
 <label class="sm b" for="l1ph" style="display:block;margin-top:14px">Arraste o pH: <span id="l1phv" class="h">${v(S.ph)}</span></label>
 <input id="l1ph" type="range" min="0" max="14" step="0.1" value="${S.ph}" style="width:100%;height:44px" aria-label="pH da solução">
 <div class="l1escala" aria-hidden="true">${[0,2,4,6,8,10,12,14].map(n=>`<span>${n}</span>`).join('')}</div>
 <div class="l1barra" role="img" aria-label="${pH_}% protonada e ${pA}% desprotonada">
  <div class="l1ha" style="width:${pH_}%">${pH_>=12?`HA ${pH_}%`:''}</div><div class="l1a" style="width:${pA}%">${pA>=12?`A⁻ ${pA}%`:''}</div></div>
 <div class="fb ${dentro?'ok':'no'}" style="margin-top:10px"><b class="v">${quem[0].toUpperCase()+quem.slice(1)}.</b>
  ${dentro?`O pH está dentro da faixa de tampão (${v(a[1]-1)} a ${v(a[1]+1)}): este par tampona aqui.`:`O pH está fora da faixa de tampão (${v(a[1]-1)} a ${v(a[1]+1)}): quase tudo está numa forma só, e o par não tampona.`}</div>
 <p class="sm mut" style="margin-top:8px">Para lembrar: pH menor que o pKa, o próton fica; pH maior, o próton sai. Sangue: 7,4. Fonte do pKa: ${a[3]}.</p>`;}

/* ---------- Exercícios gerados ---------- */
function novaQ(){const tipos=['predomina','predomina','faixa','tampona','forte','metade'];const t=pick(tipos);const a=pick(ACIDOS.filter(x=>x[1]<14));let q;
 if(t==='predomina'){const d=pick([-2.5,-1.6,-1,-0.6,0.6,1,1.4,2.6,3]);const ph=Math.max(0,Math.min(14,Math.round((a[1]+d)*10)/10));
  const r=ph<a[1]?0:1;q={p:`O ${a[0]} tem pKa ${v(a[1])}. Numa solução de pH ${v(ph)}, qual forma predomina?`,o:[`a protonada (${a[0]}, HA)`,`a desprotonada (${a[2]}, A⁻)`,'metade e metade'],a:r,
   e:`pH ${v(ph)} é ${r?'maior':'menor'} que o pKa ${v(a[1])}. ${r?'O próton sai: predomina A⁻.':'O próton fica: predomina HA.'}`};}
 else if(t==='metade'){q={p:`Em que pH metade das moléculas de ${a[0]} está protonada e metade desprotonada?`,o:shuf([v(a[1]),v(a[1]+1),v(a[1]-1),'7,0']),a:null,e:`No pH igual ao pKa: ${v(a[1])}.`};q.a=q.o.indexOf(v(a[1]));}
 else if(t==='faixa'){const ok=`${v(a[1]-1)} a ${v(a[1]+1)}`;q={p:`Qual é a faixa de tamponamento do ${a[0]} (pKa ${v(a[1])})?`,o:shuf([ok,`${v(a[1])} a ${v(a[1]+1)}`,`${v(a[1]-2)} a ${v(a[1]+2)}`,`${v(a[1]-1)} a ${v(a[1])}`]),a:null,e:`A faixa vai do pKa − 1 ao pKa + 1: ${ok}.`};q.a=q.o.indexOf(ok);}
 else if(t==='tampona'){const d=pick([-0.8,-0.4,0.3,0.7,1.8,-2.2,2.9,-3.4]);const ph=Math.max(0,Math.min(14,Math.round((a[1]+d)*10)/10));const sim=Math.abs(ph-a[1])<=1;
  q={p:`O ${a[0]} (pKa ${v(a[1])}) pode tamponar uma solução de pH ${v(ph)}?`,o:['Sim','Não'],a:sim?0:1,e:`A faixa é ${v(a[1]-1)} a ${v(a[1]+1)}. pH ${v(ph)} está ${sim?'dentro':'fora'}.`};}
 else {let b=pick(ACIDOS.filter(x=>x[1]!==a[1]));q={p:'Qual destes é o ácido mais forte?',o:shuf([`${a[0]} (pKa ${v(a[1])})`,`${b[0]} (pKa ${v(b[1])})`]),a:null,e:'Menor pKa, ácido mais forte (e base conjugada mais fraca).'};
  const forte=a[1]<b[1]?a:b;q.a=q.o.findIndex(s=>s.startsWith(forte[0]+' (pKa'));}
 S.q=q;}
function exercicio(){if(!S.q)novaQ();const q=S.q;
 return `<p class="qs">${q.p}</p>${q.o.map((o,i)=>`<button class="btn opt" data-l1o="${i}"><kbd>${i+1}</kbd>${o}</button>`).join('')}<div class="l1fb"></div>
 <div class="row" style="margin-top:10px"><button class="btn" data-l1="novaq">Outra pergunta</button></div>`;}

/* ---------- Moléculas para tocar ---------- */
/* átomos: [elemento, x, y]; ligações: [i, j, ordem] */
const MOLS=[
 {n:'etanol',at:[['C',90,110],['C',170,110],['O',250,110],['H',300,140],['H',90,50],['H',90,170],['H',40,110],['H',170,50],['H',170,170]],lg:[[0,1,1],[1,2,1],[2,3,1],[0,4,1],[0,5,1],[0,6,1],[1,7,1],[1,8,1]]},
 {n:'ureia',at:[['C',170,100],['O',170,40],['N',100,140],['N',240,140],['H',50,120],['H',100,195],['H',290,120],['H',240,195]],lg:[[0,1,2],[0,2,1],[0,3,1],[2,4,1],[2,5,1],[3,6,1],[3,7,1]]},
 {n:'ácido acético',at:[['C',90,110],['C',170,110],['O',220,55],['O',230,150],['H',290,150],['H',90,50],['H',90,170],['H',40,110]],lg:[[0,1,1],[1,2,2],[1,3,1],[3,4,1],[0,5,1],[0,6,1],[0,7,1]]},
 {n:'metilamina',at:[['C',110,110],['N',200,110],['H',250,70],['H',250,150],['H',110,50],['H',110,170],['H',55,110]],lg:[[0,1,1],[1,2,1],[1,3,1],[0,4,1],[0,5,1],[0,6,1]]},
 {n:'ácido fórmico',at:[['C',150,110],['O',200,55],['O',210,150],['H',270,150],['H',85,110]],lg:[[0,1,2],[0,2,1],[2,3,1],[0,4,1]]},
 {n:'acetonitrila',at:[['C',100,110],['C',180,110],['N',260,110],['H',100,50],['H',100,170],['H',45,110]],lg:[[0,1,1],[1,2,3],[0,3,1],[0,4,1],[0,5,1]]}];
const COR={C:['#c9ced6','#4b5563'],H:['#ffffff','#9aa3b1'],O:['#ff9a9a','#c42e2e'],N:['#8fc1ff','#2556b8']};
const viz=(m,i)=>m.lg.filter(l=>l[0]===i||l[1]===i).map(l=>l[0]===i?l[1]:l[0]);
const polarEl=e=>e==='O'||e==='N';
function resposta(m,tarefa){const r=new Set();m.at.forEach((a,i)=>{const vz=viz(m,i).map(j=>m.at[j][0]);
 if(tarefa==='neg'&&polarEl(a[0]))r.add(i);
 if(tarefa==='pos'&&((a[0]==='H'&&vz.some(polarEl))||(a[0]==='C'&&vz.some(polarEl))))r.add(i);
 if(tarefa==='doa'&&a[0]==='H'&&vz.some(polarEl))r.add(i);});return r;}
const TAREFAS={neg:'Toque nos átomos que ficam com carga parcial negativa (δ−).',pos:'Toque nos átomos que ficam com carga parcial positiva (δ+).',doa:'Toque nos hidrogênios que podem ser doados numa ligação de hidrogênio.'};
const EXPL={neg:'O δ− fica no átomo mais eletronegativo de cada ligação polar: aqui, os O e os N.',pos:'Ficam δ+ o C ligado a O ou N e o H ligado a O ou N. H ligado a carbono não tem δ (C–H é apolar).',doa:'Só o H preso a O ou N é doador. H preso a carbono nunca faz ligação de hidrogênio.'};
function novaMol(){const m=pick(MOLS);let t=pick(['neg','pos','doa']);if(t==='doa'&&resposta(m,'doa').size===0&&Math.random()<0.5)t='pos';S.mol={m,t,sel:new Set(),feito:false};}
function molSVG(){const {m,sel,feito,t}=S.mol;const certo=resposta(m,t);let s='';
 m.lg.forEach(([i,j,o])=>{const a=m.at[i],b=m.at[j];const dx=b[2]-a[2],dy=-(b[1]-a[1]),n=Math.hypot(dx,dy)||1;const offs=o===1?[0]:o===2?[-4,4]:[-6,0,6];
  offs.forEach(k=>{s+=`<line x1="${a[1]+dx/n*k}" y1="${a[2]+dy/n*k}" x2="${b[1]+dx/n*k}" y2="${b[2]+dy/n*k}" stroke="var(--ink)" stroke-width="2.4" opacity=".7"/>`;});});
 m.at.forEach((a,i)=>{const r=a[0]==='H'?15:20;const c=COR[a[0]];const on=sel.has(i);let anel='';
  if(feito){if(certo.has(i)&&on)anel='#16a34a';else if(certo.has(i))anel='#d97706';else if(on)anel='#dc2626';}else if(on)anel='#7c3aed';
  s+=`<g class="l1at" data-l1a="${i}" tabindex="0" role="button" aria-pressed="${on}" aria-label="${a[0]==='H'?'hidrogênio':a[0]==='C'?'carbono':a[0]==='O'?'oxigênio':'nitrogênio'} ${i+1}">
   <circle cx="${a[1]}" cy="${a[2]}" r="${r+9}" fill="transparent"/>${anel?`<circle cx="${a[1]}" cy="${a[2]}" r="${r+5}" fill="none" stroke="${anel}" stroke-width="4"/>`:''}
   <circle cx="${a[1]}" cy="${a[2]}" r="${r}" fill="${c[0]}" stroke="${c[1]}" stroke-width="1.5"/><text x="${a[1]}" y="${a[2]+6}" text-anchor="middle" style="font:800 ${a[0]==='H'?14:17}px system-ui;fill:#1f2937;pointer-events:none">${a[0]}</text></g>`;});
 return `<svg viewBox="0 0 340 220" class="fg l1mol" role="group" aria-label="Molécula de ${m.n}">${s}</svg>`;}
function moleculas(){if(!S.mol)novaMol();const {m,t}=S.mol;
 return `<p class="sm mut" style="margin:0">Molécula: <b>${m.n}</b> (todos os átomos aparecem)</p><p class="qs" style="margin:6px 0">${TAREFAS[t]}</p>
 <div id="l1molbox">${molSVG()}</div><div class="l1fb"></div>
 <div class="row" style="margin-top:10px"><button class="btn pri" data-l1="confmol">Conferir</button><button class="btn" data-l1="novamol">Outra molécula</button></div>`;}

/* ---------- Tela ---------- */
const TABS=[['regua','Régua do pKa'],['exerc','Quem predomina?'],['mol','Toque na molécula']];
function pinta(){const corpo=S.tab==='regua'?regua():S.tab==='exerc'?exercicio():moleculas();
 ROOT.innerHTML=`<h1>Laboratório de pH e polaridade</h1><p class="mut">Pratique o que mais cai na P1. Os exercícios são gerados na hora: faça quantos quiser.</p>
 <div class="tabs">${TABS.map(t=>`<button class="${S.tab===t[0]?'on':''}" data-l1tab="${t[0]}">${t[1]}</button>`).join('')}</div><div class="qcard" id="l1card">${corpo}</div>`;
 liga();}
function liga(){const ph=ROOT.querySelector('#l1ph');if(ph){ph.addEventListener('input',e=>{S.ph=+e.target.value;const c=ROOT.querySelector('#l1card');const foco=document.activeElement===ph;c.innerHTML=regua();liga();if(foco)ROOT.querySelector('#l1ph').focus();});
  ROOT.querySelector('#l1acid').addEventListener('change',e=>{S.acid=+e.target.value;S.ph=Math.round(ACIDOS[S.acid][1]*10)/10;ROOT.querySelector('#l1card').innerHTML=regua();liga();});}}
function clique(e){const tb=e.target.closest('[data-l1tab]');if(tb){S.tab=tb.dataset.l1tab;pinta();return;}
 const o=e.target.closest('[data-l1o]');if(o&&S.q&&!S.q.resp){const i=+o.dataset.l1o;S.q.resp=true;const ok=i===S.q.a;
  ROOT.querySelectorAll('[data-l1o]').forEach((b,k)=>{b.disabled=true;if(k===S.q.a)b.classList.add('right');else if(k===i)b.classList.add('wrong');});
  ROOT.querySelector('.l1fb').innerHTML=`<div class="fb ${ok?'ok':'no'}"><b class="v">${ok?'Certo!':'Ainda não.'}</b> ${S.q.e}</div>`;API.premio(ok);return;}
 const b=e.target.closest('[data-l1]');if(b){const a=b.dataset.l1;
  if(a==='novaq'){novaQ();ROOT.querySelector('#l1card').innerHTML=exercicio();}
  if(a==='novamol'){novaMol();ROOT.querySelector('#l1card').innerHTML=moleculas();}
  if(a==='confmol'&&S.mol&&!S.mol.feito){const certo=resposta(S.mol.m,S.mol.t);const sel=S.mol.sel;const ok=certo.size===sel.size&&[...certo].every(i=>sel.has(i));S.mol.feito=true;
   ROOT.querySelector('#l1molbox').innerHTML=molSVG();
   ROOT.querySelector('.l1fb').innerHTML=`<div class="fb ${ok?'ok':'no'}"><b class="v">${ok?'Certo!':'Ainda não.'}</b> ${EXPL[S.mol.t]} ${ok?'':'Verde: você acertou. Laranja: faltou marcar. Vermelho: não era.'}${certo.size===0?' Nesta molécula, nenhum átomo atende ao pedido.':''}</div>`;API.premio(ok);}
  return;}
 const at=e.target.closest('[data-l1a]');if(at&&S.mol&&!S.mol.feito){const i=+at.dataset.l1a;S.mol.sel.has(i)?S.mol.sel.delete(i):S.mol.sel.add(i);ROOT.querySelector('#l1molbox').innerHTML=molSVG();
  const nv=ROOT.querySelector(`[data-l1a="${i}"]`);if(nv&&e.type==='keydown')nv.focus();}}
window.LABMOD={desc:'régua do pKa, quem predomina e toque na molécula',
 render(main,api){API=api;ROOT=main;pinta();
  if(!main.dataset.l1on){main.dataset.l1on='1';main.addEventListener('click',e=>{if(location.hash.startsWith('#lab'))clique(e);});
   main.addEventListener('keydown',e=>{if(location.hash.startsWith('#lab')&&(e.key==='Enter'||e.key===' ')&&e.target.closest&&e.target.closest('[data-l1a]')){e.preventDefault();clique(e);}});}}};
})();
