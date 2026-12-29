{
/* ================= Menu do módulo ================= */
const NOMES={inicio:'Início',trilhas:'Trilhas',treino:'Treino rápido',provas:'Provas antigas',simulado:'Simulado',lab:'Laboratório',montar:'Montagens',cartoes:'Flashcards',erro:'Caça ao erro',lacunas:'Lacunas',dissertativas:'Dissertativas',caderno:'Caderno de erros',vespera:'Resumo da véspera',praticar:'Praticar',revisar:'Revisar'};
const GRUPOS=[
 {k:'inicio',nome:'Início',href:'#inicio',rotas:['inicio'],ic:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M3 11l9-7 9 7v9a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z"/></svg>'},
 {k:'estudar',nome:'Estudar',href:'#trilhas',rotas:['trilhas'],ic:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M4 19V5a2 2 0 012-2h12v16H6a2 2 0 00-2 2zm0 0a2 2 0 002 2h12"/></svg>'},
 {k:'praticar',nome:'Praticar',href:'#praticar',rotas:['praticar','treino','provas','simulado','erro','lacunas','dissertativas','montar','lab'],ic:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>'},
 {k:'revisar',nome:'Revisar',href:'#revisar',rotas:['revisar','cartoes','caderno','vespera'],ic:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5M12 7v5l3 2"/></svg>'}];
const grupoDe=h=>h.startsWith('licao-')?'estudar':(GRUPOS.find(g=>g.rotas.includes(h))||GRUPOS[0]).k;
(function(){
  const links=GRUPOS.map(g=>`<a href="${g.href}" data-g="${g.k}">${g.ic}<span>${g.nome}</span></a>`).join('');
  const nav=document.getElementById('nav');if(nav){nav.innerHTML=links;nav.setAttribute('aria-label','Seções do módulo');}
  const bn=document.createElement('nav');bn.id='bnav';bn.className='bnav';bn.setAttribute('aria-label','Seções do módulo');bn.innerHTML=links;document.body.appendChild(bn);
  document.body.classList.add('combnav');
  const b=document.getElementById('brand');if(b)b.innerHTML=`<i>${window.MOD.n}</i>Módulo ${window.MOD.n}`;
  document.documentElement.style.setProperty('--mod',window.MOD.cor||'#5b2a86');})();
/* ================= Utilidades ================= */
const $=s=>document.querySelector(s);
const main=$('#main');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[′’`´]/g,"'");
const pct=x=>Math.round(x*100);
const NOW=()=>Date.now();
const dayKey=d=>{d=d||new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const TR=Object.fromEntries(TRILHAS.map(t=>[t.id,t]));
const PCOL={1:'var(--p1)',2:'var(--p2)',3:'var(--p3)'};
const tcol=t=>PCOL[TR[t].parte];
const tchip=t=>`<span class="chip c${TR[t].parte}">${esc(TR[t].titulo)}</span>`;
const srcchip=s=>s?`<span class="chip src">${esc(s)}</span>`:'';

/* ================= Estado salvo ================= */
const MOD=window.MOD;
const KEY='atc-m'+MOD.n+'-v1';
let ST={q:{},lic:{},fc:{},xp:0,days:0,last:'',combo:0,best:0,sims:[],hoje:{d:'',n:0},meta:20};
function limpo(v){const b={q:{},lic:{},fc:{},xp:0,days:0,last:'',combo:0,best:0,sims:[]};if(!v||typeof v!=='object')return b;const o=Object.assign(b,v);
  ['q','lic','fc'].forEach(k=>{if(!o[k]||typeof o[k]!=='object'||Array.isArray(o[k]))o[k]={};});if(!Array.isArray(o.sims))o.sims=[];
  ['xp','days','combo','best'].forEach(k=>{if(typeof o[k]!=='number'||!isFinite(o[k]))o[k]=0;});if(typeof o.last!=='string')o.last='';
  if(!o.hoje||typeof o.hoje!=='object'||typeof o.hoje.d!=='string'||typeof o.hoje.n!=='number')o.hoje={d:'',n:0};
  if(typeof o.meta!=='number'||!(o.meta>=5&&o.meta<=200))o.meta=20;return o;}
try{const raw=localStorage.getItem(KEY);if(raw)ST=limpo(JSON.parse(raw));}catch(e){}
const save=()=>{ST.ts=Date.now();try{localStorage.setItem(KEY,JSON.stringify(ST))}catch(e){}if(window.NUVEM)NUVEM.salvar(ST);};
window.ATC={get ST(){return ST},set ST(v){ST=limpo(v);try{localStorage.setItem(KEY,JSON.stringify(ST))}catch(e){}},KEY,redraw:()=>go(),get items(){return ITEMS},abrirPasso:(t,s)=>openCard(t,s),abrirQuestoes:ids=>startSession(ids.map(i=>BYID[i]).filter(Boolean),{title:'Questões'})};

/* ================= Itens ================= */
const ITEMS=[];
VF.forEach((v,i)=>ITEMS.push({id:'v'+i,t:v[0],k:'vf',s:v[1],a:v[2],e:v[3],src:v[4]}));
FIX.forEach((f,i)=>ITEMS.push({id:'x'+i,t:f[0],k:'fix',s:f[1],w:f[2],r:f[3],e:f[4],src:f[5]}));
MC.forEach((m,i)=>ITEMS.push({id:'m'+i,t:m[0],k:'mc',q:m[1],o:m[2],a:m[3],e:m[4],src:m[5]}));
OPEN.forEach((o,i)=>ITEMS.push({id:'o'+i,t:o[0],k:'open',q:o[1],r:o[2],keys:o[3],src:o[4]}));
(window.MOLS||[]).forEach((m,i)=>ITEMS.push({id:'mol'+i,t:'t1',k:'mol',m}));
TRILHAS.forEach(tr=>tr.cards.forEach((c,ci)=>{if(c.k==='q'){const q=c.q;
  const it={id:'L'+tr.id+'_'+ci,t:tr.id,ci,les:true,src:q.src||''};
  if(q.tipo==='vf')Object.assign(it,{k:'vf',s:q.s,a:q.a,e:q.e});else Object.assign(it,{k:'mc',q:q.q,o:q.o,a:q.a,e:q.e});
  ITEMS.push(it);c.item=it;}}));
const BYID=Object.fromEntries(ITEMS.map(i=>[i.id,i]));
/* ================= Tutor ================= */
const CRX=CONCEITOS.map(c=>Object.assign(c,{re:new RegExp(c.rx,'i')}));
function conceptOf(it){const txt=it.k==='mol'?'nucleotídeo':(it.s||it.q||'');
  const c=CRX.find(c=>c.t===it.t&&c.re.test(txt));if(c){it.cx=true;return c;}
  return CRX.find(c=>c.t===it.t&&c.def)||CRX[0];}
ITEMS.forEach(it=>it.c=conceptOf(it).id);
OPEN.forEach((o,i)=>{const it=BYID['o'+i];if(it)it.kx=CHAVES[i]||[];});
let SAMPLE=null;
try{if(window.claude&&typeof window.claude.use==='function')window.claude.use('sample').then(s=>{SAMPLE=s||null;}).catch(()=>{});}catch(e){}
/* "Mais contexto" numa pergunta de trilha sem conceito próprio no tutor: mostra o passo que explicou o assunto */
function relembre(it,ok){const tr=TR[it.t];if(!tr||it.ci==null)return '';let ci=-1;
  for(let i=it.ci-1;i>=0;i--){const c=tr.cards[i];if(c.k!=='q'&&c.k!=='fig'&&c.k!=='img'&&c.k!=='tab'&&c.b){ci=i;break;}}
  if(ci<0)return '';const c=tr.cards[ci];const tit=c.h||(c.w?'Palavra nova: '+c.w:c.k==='pega'?'Pegadinha':c.k==='prof'?'Como o professor cobra':c.k==='dia'?'No dia a dia':'Para relembrar');
  return `<div class="tutor" data-tut="${it.id}" ${ok?'hidden':''}><div class="tuth">${ICON.tutor}<b>Para relembrar</b><span class="xs mut">${esc(tr.titulo)} · passo ${ci+1}</span></div>
   <h4>${esc(tit)}</h4><div class="relb">${c.b}</div>
   <div class="row"><button class="btn sm" data-tutact="rever" data-t="${tr.id}" data-s="${ci}">Voltar ao passo ${ci+1}</button></div></div>`;}
function tutorHTML(it,ok){const c=CRX.find(x=>x.id===it.c);if(!c)return '';
  /* dentro da trilha, o tutor só aparece quando o conceito tem a ver com a pergunta; senão a explicação do passo basta */
  if(it.les&&!it.cx)return relembre(it,ok);const tr=TR[c.t];
  const sim=S&&!S.sim&&ITEMS.some(o=>o.c===c.id&&o.id!==it.id&&!o.les&&!S.items.includes(o));
  return `<div class="tutor" data-tut="${it.id}" ${ok?'hidden':''}><div class="tuth">${ICON.tutor}<b>Tutor</b><span class="xs mut">${esc(tr.titulo)}</span></div>
   <h4>${esc(c.titulo)}</h4><p>${esc(c.txt)}</p><p class="arm"><b>Como o professor cobra:</b> ${esc(c.arm)}</p>
   <div class="row"><button class="btn sm" data-tutact="rever" data-t="${c.t}" data-s="${c.s}">Rever na trilha (passo ${c.s+1})</button>${sim?`<button class="btn sm" data-tutact="outra" data-c="${c.id}">Tentar outra parecida</button>`:''}${SAMPLE?`<button class="btn sm ai" data-tutact="ia">Perguntar ao tutor (IA)</button>`:''}</div>
   <div class="iabox" hidden><textarea class="iain" rows="2" placeholder="Escreva sua dúvida ou deixe em branco para o tutor explicar seu erro."></textarea><div class="row" style="margin-top:8px"><button class="btn sm pri" data-tutact="iago">Enviar</button></div><div class="iaout"></div></div></div>`;}


/* ================= Repetição espaçada (Leitner, intervalos curtos para a semana de prova) ================= */
const GAP=[0,10*60e3,60*60e3,6*3600e3,24*3600e3,48*3600e3];
const W=[0,.25,.5,.75,.9,1];
const qs=id=>ST.q[id]||{s:0,c:0,b:0,d:0,w:0};
function touchDay(){const t=dayKey();if(ST.last!==t){const y=new Date();y.setDate(y.getDate()-1);ST.days=(ST.last===dayKey(y))?ST.days+1:1;ST.last=t;}}
let REPLAY=false;
const hojeN=()=>ST.hoje&&ST.hoje.d===dayKey()?ST.hoje.n:0;
function contaHoje(){const d=dayKey();if(!ST.hoje||ST.hoje.d!==d)ST.hoje={d,n:0};ST.hoje.n++;
  const n=ST.hoje.n,i=DEGRAUS.indexOf(n);if(i>=0)setTimeout(()=>toast(i<DEGRAUS.length-1?`${n} respostas hoje! Próximo degrau: ${DEGRAUS[i+1]}. Bora?`:`${n} respostas hoje. Você passou do último degrau!`),400);}
/* Degraus do dia (pedido do Gabriel, 15/12/2026): em vez de uma meta fixa que "acaba", cada degrau alcançado mostra o próximo. */
const DEGRAUS=[10,25,50,100];
function rec(id,ok,how){if(REPLAY)return; // how: 'chute' | 'parcial'
  const s=Object.assign({},qs(id));s.s++;
  if(ok&&how!=='chute'&&how!=='parcial'){s.c++;s.b=Math.min(5,s.b+1);}
  else if(ok){s.c+=how==='parcial'?.5:1;s.b=Math.max(1,Math.min(s.b,1));}
  else{s.w++;s.b=1;s.lw=NOW();}
  s.d=NOW()+(ok&&!how?GAP[s.b]:2*60e3);
  ST.q[id]=s;touchDay();contaHoje();
  if(ok){ST.xp+=how?5:10;ST.combo++;ST.best=Math.max(ST.best,ST.combo);if(ST.combo&&ST.combo%5===0)toast(`Sequência de ${ST.combo} acertos!`);}
  else{ST.xp+=2;ST.combo=0;}
  save();hud();
  if(window.NUVEM){const it=BYID[id];NUVEM.resposta({item:id,trilha:it?it.t:null,ok:!!ok,como:how||null});}
}
function chute(id){const s=qs(id);s.b=1;s.d=NOW()+5*60e3;ST.q[id]=s;save();toast('Anotado: essa volta logo para revisão.');}
function mastery(t){const its=ITEMS.filter(i=>i.t===t);let sum=0;its.forEach(i=>sum+=W[qs(i.id).b]);return its.length?sum/its.length:0;}
function topicStats(t){const its=ITEMS.filter(i=>i.t===t);let seen=0,ok=0,tot=0,due=0;const n=NOW();
  its.forEach(i=>{const s=qs(i.id);if(s.s){seen++;ok+=s.c;tot+=s.s;if(s.d<=n&&s.b<5)due++;}});
  return {n:its.length,seen,acc:tot?ok/tot:0,due};}
const LV=m=>m===0?['Não começou','var(--mut)']:m<.3?['Começando','var(--bad)']:m<.6?['Aprendendo','var(--warn)']:m<.85?['Quase lá','var(--p1)']:['Dominado','var(--ok)'];
function overall(){let s=0;TRILHAS.forEach(t=>s+=mastery(t.id));return s/TRILHAS.length;}

/* ================= Interface comum ================= */
function hud(){$('#xp').textContent=ST.xp+' XP';}
let tt;function toast(m){document.querySelectorAll('.toast').forEach(x=>x.remove());const d=document.createElement('div');d.className='toast';d.textContent=m;document.body.appendChild(d);clearTimeout(tt);tt=setTimeout(()=>d.remove(),2200);$('#live').textContent=m;}
const ICON={
 trilha:'<svg viewBox="0 0 24 24" fill="none" stroke="var(--p1)" stroke-width="2"><path d="M4 19V5a2 2 0 012-2h12v16H6a2 2 0 00-2 2zm0 0a2 2 0 002 2h12"/></svg>',
 raio:'<svg viewBox="0 0 24 24" fill="none" stroke="var(--warn)" stroke-width="2"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>',
 prova:'<svg viewBox="0 0 24 24" fill="none" stroke="var(--p3)" stroke-width="2"><path d="M7 3h10l3 3v15H4V3h3zM8 10h8M8 14h8M8 18h5"/></svg>',
 relo:'<svg viewBox="0 0 24 24" fill="none" stroke="var(--p2)" stroke-width="2"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/></svg>',
 lab:'<svg viewBox="0 0 24 24" fill="none" stroke="var(--p1)" stroke-width="2"><path d="M9 3h6M10 3v6L4 19a2 2 0 002 3h12a2 2 0 002-3l-6-10V3"/></svg>',
 puzzle:'<svg viewBox="0 0 24 24" fill="none" stroke="var(--p2)" stroke-width="2"><path d="M4 7h4a2 2 0 114 0h4v4a2 2 0 110 4v4h-4a2 2 0 10-4 0H4v-4a2 2 0 100-4z"/></svg>',
 card:'<svg viewBox="0 0 24 24" fill="none" stroke="var(--p3)" stroke-width="2"><rect x="3" y="5" width="14" height="14" rx="2"/><path d="M7 3h12a2 2 0 012 2v12"/></svg>',
 lupa:'<svg viewBox="0 0 24 24" fill="none" stroke="var(--bad)" stroke-width="2"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6M7 10h6"/></svg>',
 texto:'<svg viewBox="0 0 24 24" fill="none" stroke="var(--p1)" stroke-width="2"><path d="M4 6h16M4 12h10M4 18h13"/></svg>',
 caneta:'<svg viewBox="0 0 24 24" fill="none" stroke="var(--p2)" stroke-width="2"><path d="M4 20l4-1 11-11-3-3L5 16zM14 6l3 3"/></svg>',
 erro:'<svg viewBox="0 0 24 24" fill="none" stroke="var(--bad)" stroke-width="2"><path d="M5 4h11l3 3v13H5zM9 11l6 6M15 11l-6 6"/></svg>',
 tutor:'<svg viewBox="0 0 24 24" fill="none" stroke="var(--p1)" stroke-width="2"><path d="M12 3l9 4-9 4-9-4 9-4zM7 9v5c0 2 2.5 3.5 5 3.5s5-1.5 5-3.5V9M21 7v6"/></svg>',
 resumo:'<svg viewBox="0 0 24 24" fill="none" stroke="var(--warn)" stroke-width="2"><path d="M6 3h12v18l-6-4-6 4z"/></svg>'};

/* ================= Rotas ================= */
const ROUTES={praticar:vPraticar,revisar:vRevisar,inicio:vHome,trilhas:vTrilhas,treino:vTreino,provas:vProvas,simulado:vSimulado,lab:vLab,montar:vMontar,cartoes:vCartoes,erro:vErro,lacunas:vLacunas,dissertativas:vDiss,caderno:vCaderno,vespera:vVespera,hoje:vHoje};
let S=null; // sessão de questões ativa
const HUBS=['praticar','revisar'];
function go(){const saiu=LS&&location.hash!=='#licao-'+LS.id?{id:LS.id,step:LS.step}:null;S=null;LS=null;FC=null;document.body.classList.remove('prova');if(MODAL){MODAL=null;document.querySelectorAll('.modal.passo').forEach(x=>x.remove());}
  let h=(location.hash||'#inicio').slice(1);
  /* endereços vindos da busca e do fim da trilha: #lab/aba, #montar/aba, #passo-t7-5, #questoes-v1.m3 */
  const ab=/^(lab|montar)\/(\w+)$/.exec(h),ps=/^passo-(t\d+)-(\d+)$/.exec(h),qq=/^questoes-([\w.]+)$/.exec(h);
  if(ab){h=ab[1];abreAba(h,ab[2]);}if(DELAB&&!(ab&&DELAB.rota===ab[0]))DELAB=null;
  if(ps&&TR[ps[1]]&&TR[ps[1]].cards[ps[2]-1])h='trilhas';
  if(ROUTES[h]&&h!=='inicio'&&h!=='hoje'&&!HUBS.includes(h)&&!MOD.recursos.includes(h))h='inicio';
  if(!ROUTES[h]&&!(h.startsWith('licao-')&&TR[h.slice(6)]))h='inicio';
  const g=grupoDe(h);document.body.classList.toggle('foco',h.startsWith('licao-'));
  document.querySelectorAll('#nav a,#bnav a').forEach(a=>{const on=a.dataset.g===g;a.classList.toggle('on',on);if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
  if(h.startsWith('licao-')&&TR[h.slice(6)])vLicao(h.slice(6));else (ROUTES[h]||vHome)();
  if((g==='praticar'||g==='revisar')&&!HUBS.includes(h))moldura(h);
  if(ps&&h==='trilhas'){let vb=false;try{vb=!!sessionStorage.getItem('atc-da-busca');sessionStorage.removeItem('atc-da-busca');}catch(e){}openCard(ps[1],ps[2]-1,vb);}
  if(qq){const its=qq[1].split('.').map(i=>BYID[i]).filter(Boolean);if(its.length)startSession(shuf(its),{title:'Questões da busca',again:()=>startSession(shuf(its),{title:'Questões da busca'})});}
  const pendente=saiu&&!(ST.lic[saiu.id]&&ST.lic[saiu.id].done)&&saiu.step>0;
  if(h!=='inicio'&&h!=='hoje'&&!ps&&!(pendente&&!h.startsWith('licao-')))marcarLugar(h);
  window.scrollTo(0,0);hud();
  if(pendente)toast(`Seu lugar ficou salvo no passo ${saiu.step+1}. Volte quando quiser.`);}
/* abre o laboratório ou as montagens já na aba pedida; t = trilha de onde o aluno veio, para começar pelo assunto dela */
let DELAB=null;
function abreAba(h,aba){const t=DELAB&&DELAB.rota===h+'/'+aba?DELAB.t:null;
  if(h==='lab'){if(window.LABMOD)LABMOD.abrir(aba,t);else if(['comp','trans','trad','tudo'].includes(aba))LAB.tab=aba;}
  else if(['forq','ord','mol'].includes(aba)){MT.tab=aba;if(aba==='ord'&&t)MT.o={t7:0,t8:6}[t]||0;}}
/* menu da seção e, para quem veio do fim de uma trilha, o caminho de volta. Pode ser chamada de novo quando a tela é redesenhada. */
function moldura(h){if(main.querySelector('.subnav'))return;const tr=DELAB&&TR[DELAB.t],nx=tr&&TRILHAS[TRILHAS.indexOf(tr)+1];
  main.insertAdjacentHTML('afterbegin',subnav(grupoDe(h),h)+(tr?`<div class="delab"><span class="sm">Você veio da trilha <b>${esc(tr.titulo)}</b>.</span><span class="row"><button class="btn sm" data-act="treinoT" data-t="${tr.id}">Treinar esta trilha</button>${nx?`<a class="btn sm" href="#licao-${nx.id}">Próxima trilha →</a>`:''}</span></div>`:''));}
function subnav(g,h){const G=GRUPOS.find(x=>x.k===g);const rs=G.rotas.filter(r=>!HUBS.includes(r)&&MOD.recursos.includes(r));
  return `<nav class="subnav" aria-label="${G.nome}"><a class="subvolta" href="${G.href}">← ${G.nome}</a>${rs.map(r=>`<a href="#${r}" class="${r===h?'on':''}"${r===h?' aria-current="page"':''}>${NOMES[r]}</a>`).join('')}</nav>`;}
/* guarda onde o aluno parou, para o "Continuar de onde parei" */
function marcarLugar(h){let txt=NOMES[h]||h;if(h.startsWith('licao-')){const t=TR[h.slice(6)];txt=`Trilha ${t.id.slice(1)}: ${t.titulo}`;}
  try{localStorage.setItem('atc-onde',JSON.stringify({m:MOD.n,h,txt,ts:Date.now()}))}catch(e){}}
window.addEventListener('hashchange',go);

/* ================= Catálogo dos modos ================= */
const MODOS={
 trilhas:['trilha','Trilhas passo a passo',()=>TRILHAS.length+' lições curtas com checagem a cada passo','~10 min cada'],
 treino:['raio','Treino rápido',()=>'questões misturadas, primeiro o que você erra','~8 min'],
 provas:['prova','Provas antigas',()=>'as afirmações reais das provas, com o gabarito','~15 min por prova'],
 simulado:['relo','Simulado '+MOD.prova,()=>'30 questões no formato da prova, nota de 0 a 10','~40 min'],
 erro:['lupa','Caça ao erro',()=>'ache a palavra que o professor trocou','~8 min'],
 lacunas:['texto','Lacunas',()=>'escolha a palavra certa no texto','~5 min'],
 dissertativas:['caneta','Dissertativas',()=>'escreva e compare com o gabarito','~15 min'],
 montar:['puzzle','Montagens',()=>'forquilha, rotas das proteínas e moléculas','~5 min'],
 lab:['lab','Laboratório',()=>window.LABMOD?LABMOD.desc:'fita complementar, transcrição e tradução','~5 min'],
 cartoes:['card','Flashcards',()=>CARDS.length+' cartões com repetição espaçada','~5 min'],
 caderno:['erro','Caderno de erros',()=>'tudo o que você errou, para refazer','~5 min'],
 vespera:['resumo','Resumo da véspera',()=>'o módulo inteiro em tabelas curtas','~20 min de leitura']};
function modeCard(r,badge){const m=MODOS[r];if(!m)return '';return `<a class="mode" href="#${r}">${ICON[m[0]]}<b>${m[1]}</b><span>${m[2]()}</span><em class="tempo">${m[3]}</em>${badge?`<strong class="mbadge">${badge}</strong>`:''}</a>`;}
const rotasDo=g=>GRUPOS.find(x=>x.k===g).rotas.filter(r=>!HUBS.includes(r)&&MOD.recursos.includes(r));
function vencidas(){const now=NOW();return ITEMS.filter(i=>{const s=qs(i.id);return s.s&&s.d<=now&&s.b<5});}
function fcVencidos(){const now=NOW();return CARDS.filter((c,i)=>{const s=ST.fc['c'+i];return s&&s.b&&s.d<=now;}).length;}
function metaHTML(){const n=hojeN(),i=DEGRAUS.findIndex(d=>n<d),prox=i<0?null:DEGRAUS[i];
  const p=prox?pct(n/prox):100;
  const msg=n===0?'Responda a primeira e comece a subir os degraus.':prox?`Faltam ${prox-n} para o degrau de ${prox}.`:`Você passou de ${DEGRAUS[DEGRAUS.length-1]} hoje. Que dia!`;
  return `<div class="meta"><div class="metatop"><span>Hoje</span><b>${n} ${n===1?'resposta':'respostas'}</b></div><div class="bar"><i style="width:${Math.min(100,p)}%;background:${prox?'var(--p1)':'var(--ok)'}"></i></div>
   <div class="metach"><span class="degs" aria-label="Degraus do dia">${DEGRAUS.map(d=>`<span class="deg${n>=d?' on':''}">${n>=d?'✓ ':''}${d}</span>`).join('')}</span><span class="xs mut">${msg}</span></div></div>`;}

/* ================= Praticar e Revisar ================= */
function vPraticar(){
  main.innerHTML=`<h1>Praticar</h1><p class="lead mut">Escolha um jeito de treinar. Na dúvida, comece pelo treino rápido: ele mistura os assuntos e traz primeiro o que você errou.</p>
  <div class="row" style="margin:6px 0 18px"><button class="btn pri big" data-act="quinze">Treinar 15 minutos</button><span class="sm mut">o site escolhe as questões por você</span></div>
  <div class="modes">${rotasDo('praticar').map(r=>modeCard(r)).join('')}</div>`;}
function vRevisar(){const v=vencidas().length,f=fcVencidos(),e=ITEMS.filter(i=>qs(i.id).w>0&&qs(i.id).b<3).length;
  main.innerHTML=`<h1>Revisar</h1><p class="lead mut">Revisar no momento certo é o que faz a matéria ficar. O site avisa quando uma questão ou um cartão está na hora de voltar.</p>
  <div class="card revhoje">${v||f?`<p style="margin-top:0"><b>Para revisar agora:</b> ${v} ${v===1?'questão':'questões'} e ${f} ${f===1?'flashcard':'flashcards'}.</p>
    <div class="row">${v?`<button class="btn g big" data-act="revisar">Revisar ${Math.min(v,20)} ${v===1?'questão':'questões'}</button>`:''}${f?`<button class="btn big" data-act="fcgo">Revisar flashcards</button>`:''}</div>`
   :`<p style="margin:0">Nada vencido agora. Quando você responder questões e cartões, eles voltam aqui no dia certo.</p>`}</div>
  <div class="modes" style="margin-top:16px">${rotasDo('revisar').map(r=>modeCard(r,r==='cartoes'&&f?f+' vencidos':r==='caderno'&&e?e+' para refazer':'')).join('')}</div>`;}

/* ================= Início ================= */
function examInfo(){if(!MOD.dataProva)return `Prepare-se para a ${MOD.prova}`;const n=new Date();const ex=new Date(MOD.dataProva+'T08:00:00');const d=Math.ceil((new Date(ex.getFullYear(),ex.getMonth(),ex.getDate())-new Date(n.getFullYear(),n.getMonth(),n.getDate()))/864e5);
  return d>1?`Faltam ${d} dias para a ${MOD.prova} (${ex.toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'numeric'})})`:d===1?'A prova é amanhã':d===0?'A prova é hoje. Revise o resumo e o caderno de erros.':'Prova realizada';}
function nextStep(){
  const t=TRILHAS.find(t=>!(ST.lic[t.id]&&ST.lic[t.id].done));
  if(t){const st=ST.lic[t.id]&&ST.lic[t.id].step?' (continuar)':'';return {txt:`Estudar: ${t.titulo}${st}`,href:'#licao-'+t.id};}
  const weak=TRILHAS.map(t=>[t.id,mastery(t.id)]).sort((a,b)=>a[1]-b[1])[0];
  if(weak[1]<.85)return {txt:`Treinar o ponto mais fraco: ${TR[weak[0]].titulo}`,act:'treinoT',t:weak[0]};
  return {txt:'Fazer um simulado completo',href:'#simulado'};}
function ring(v){const r=80,c=2*Math.PI*r;return `<svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="${r}" fill="none" stroke="var(--bg3)" stroke-width="18"/><circle cx="100" cy="100" r="${r}" fill="none" stroke="var(--p1)" stroke-width="18" stroke-linecap="round" stroke-dasharray="${c*v} ${c}" opacity="${v>0?1:0}" transform="rotate(-90 100 100)"/></svg><div class="ringtxt"><b>${pct(v)}%</b><span class="mut sm">domínio geral</span></div>`;}
/* arte do topo de cada módulo: algo que lembre o conteúdo dele */
function helix(){const W=840,H=46,svg=c=>`<svg class="helix" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${c}</svg>`;
  if(MOD.n===1){/* moléculas de água ligadas por ligações de hidrogênio, com um átomo de vez em quando */
    let s='';for(let i=0;i<20;i++){const x=24+i*42,up=i%2===0,y=up?17:29,f=up?1:-1;
      if(i%5===2){s+=`<ellipse cx="${x}" cy="23" rx="15" ry="6" fill="none" stroke="var(--p1)" stroke-width="1.2" opacity=".7"/><ellipse cx="${x}" cy="23" rx="15" ry="6" fill="none" stroke="var(--p3)" stroke-width="1.2" opacity=".7" transform="rotate(60 ${x} 23)"/><ellipse cx="${x}" cy="23" rx="15" ry="6" fill="none" stroke="var(--p2)" stroke-width="1.2" opacity=".7" transform="rotate(-60 ${x} 23)"/><circle cx="${x}" cy="23" r="3.5" fill="var(--warn)"/>`;continue;}
      const h1x=x-9,h2x=x+9,hy=y+8*f;
      s+=`<line x1="${x}" y1="${y}" x2="${h1x}" y2="${hy}" stroke="var(--mut)" stroke-width="2.5" opacity=".7"/><line x1="${x}" y1="${y}" x2="${h2x}" y2="${hy}" stroke="var(--mut)" stroke-width="2.5" opacity=".7"/><circle cx="${x}" cy="${y}" r="6.5" fill="#e0565b"/><circle cx="${h1x}" cy="${hy}" r="4" fill="#e9edf7" stroke="var(--mut)" stroke-width=".8"/><circle cx="${h2x}" cy="${hy}" r="4" fill="#e9edf7" stroke="var(--mut)" stroke-width=".8"/>`;
      if(i%5!==1&&i%5!==4&&i<19)s+=`<line x1="${h2x+4}" y1="${hy}" x2="${x+42-6}" y2="${up?29:17}" stroke="var(--p1)" stroke-width="1.5" stroke-dasharray="2 3" opacity=".8"/>`;}
    return svg(s);}
  if(MOD.n===2){/* cadeia de aminoácidos: contas no colar, cada uma com sua cadeia lateral */
    let s='',d='';const C=['#f08c2e','#8e5bd8','#2e9e5b','#3b6fd8','#d9534f'];for(let i=0;i<58;i++){const x=i*14.5+8,y=23+13*Math.sin(i*.38);d+=(i?'L':'M')+x.toFixed(1)+' '+y.toFixed(1);s+=`<circle cx="${x}" cy="${y}" r="5" fill="${C[(i*7)%5]}" opacity=".85"/>`;}
    return svg(`<path d="${d}" fill="none" stroke="var(--mut)" stroke-width="2" opacity=".5"/>${s}`);}
  if(MOD.n===3){/* bicamada lipídica com proteínas e açúcares */
    let s='';for(let i=0;i<60;i++){const x=i*14+7;if(i%12===5||i%12===6)continue;
      s+=`<path d="M${x-2} 10 q2 5 0 11 M${x+2} 10 q-2 5 0 11 M${x-2} 36 q2 -5 0 -11 M${x+2} 36 q-2 -5 0 -11" stroke="#c9a46a" stroke-width="1.4" fill="none" opacity=".75"/><circle cx="${x}" cy="7" r="4.2" fill="#6f8fe8"/><circle cx="${x}" cy="39" r="4.2" fill="#6f8fe8"/>`;}
    for(let k=0;k<5;k++){const x=12*14*k+5.5*14+7;s+=`<rect x="${x-12}" y="3" width="24" height="40" rx="11" fill="#3fbf7f" opacity=".85"/><polygon points="${[0,1,2,3,4,5].map(j=>((x+18)+5*Math.cos(j*Math.PI/3)).toFixed(1)+','+(8+5*Math.sin(j*Math.PI/3)).toFixed(1)).join(' ')}" fill="#f2c14e" stroke="#b9882a" stroke-width=".8"/>`;}
    return svg(s);}
  let s='';for(let i=0;i<60;i++){const x=i*14+7,y1=23+16*Math.sin(i*.45),y2=23-16*Math.sin(i*.45);s+=`<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="${['#2e9e5b','#d9534f','#3b6fd8','#8e5bd8'][i%4]}" stroke-width="3" opacity=".55"/><circle cx="${x}" cy="${y1}" r="3.5" fill="var(--p1)"/><circle cx="${x}" cy="${y2}" r="3.5" fill="var(--p3)"/>`}return svg(s);}
function progTable(){
  return `<div class="tw"><table class="ptab"><thead><tr><th>Trilha</th><th class="hide">Lição</th><th>Domínio</th><th class="n hide">Acertos</th><th class="n hide">Revisar</th><th></th></tr></thead><tbody>${TRILHAS.map(t=>{
   const m=mastery(t.id),lv=LV(m),s=topicStats(t.id),L=ST.lic[t.id]||{};const steps=t.cards.length;
   const lic=L.done?'<span style="color:var(--ok);font-weight:700">Concluída</span>':L.step?`${L.step}/${steps}`:'<span class="mut">a fazer</span>';
   return `<tr><td><span class="dot" style="background:${tcol(t.id)}"></span>${esc(t.titulo)}</td><td class="hide sm">${lic}</td>
    <td><div class="bar"><i style="width:${pct(m)}%;background:${lv[1]}"></i></div><span class="lvl" style="color:${lv[1]}">${lv[0]} · ${pct(m)}%</span></td>
    <td class="n hide sm">${s.seen?pct(s.acc)+'%':'–'}<div class="xs mut">${s.seen}/${s.n} vistas</div></td><td class="n sm hide">${s.due||'–'}</td>
    <td class="n"><span class="pacts">${L.done?`<a class="btn sm pbtn prever" href="#licao-${t.id}" aria-label="Rever a trilha ${esc(t.titulo)}" title="Rever a trilha">↺</a>`:''}<a class="btn sm pbtn" href="${L.done?'#treino':'#licao-'+t.id}" ${L.done?`data-act="treinoT" data-t="${t.id}"`:''}>${L.done?'Treinar':'Estudar'}</a></span></td></tr>`;}).join('')}</tbody></table></div>`;}
function vHome(){
  const o=overall(),nx=nextStep(),done=TRILHAS.filter(t=>ST.lic[t.id]&&ST.lic[t.id].done).length;
  const seen=Object.keys(ST.q).length,due=ITEMS.filter(i=>{const s=qs(i.id);return s.s&&s.d<=NOW()&&s.b<5}).length;
  const today=dayKey();const plan=MOD.plano||[];
  const comecou=done>0||seen>=10;
  const bNx=c=>nx.href?`<a class="btn ${c} big" href="${nx.href}">${esc(nx.txt)} →</a>`:`<button class="btn ${c} big" data-act="${nx.act}" data-t="${nx.t}">${esc(nx.txt)} →</button>`;
  const b15=c=>`<button class="btn ${c} big" data-act="quinze">Treinar 15 minutos</button>`;
  main.innerHTML=`${helix()}<section class="hero"><div><span class="chip c1">Do Átomo à Célula · Módulo ${MOD.n} · ${MOD.prova}</span>
   <h1>${esc(MOD.titulo)}</h1>
   <p class="lead">${examInfo()}. Aprenda passo a passo e treine com as afirmações reais das provas antigas.</p>
   <div class="row">${comecou?b15('pri')+bNx(''):bNx('pri')+b15('')}</div>${metaHTML()}</div>
   <div class="ringbox">${ring(o)}</div></section>
  <div class="stats"><div class="stat"><b>${done}/${TRILHAS.length}</b><span>trilhas concluídas</span></div><div class="stat"><b>${seen}</b><span>questões já respondidas</span></div><div class="stat"><b>${due}</b><span>para revisar agora</span></div><div class="stat"><b>${ST.days||0} ${ST.days===1?'dia':'dias'}</b><span>seguidos · recorde ${ST.best} acertos</span></div></div>${comecou?'':`<div class="card comoest"><h2 class="csub" style="margin-top:0">Como estudar aqui</h2><ol><li><b>Estude a trilha 1.</b> Cada passo explica uma ideia e termina com uma pergunta fácil.</li><li><b>Treine.</b> Depois de cada trilha, faça as questões dela, que vêm das provas antigas.</li><li><b>Revise.</b> O que você errar volta nos dias seguintes até ficar na cabeça.</li></ol></div>`}
  <h2>Mapa de progresso</h2><p class="mut sm">A barra de cada trilha enche quando você acerta as questões dela em dias diferentes. Se errar, a questão volta mais cedo para você revisar.</p>
  ${progTable()}
  ${due?`<p><button class="btn g" data-act="revisar">Revisar as ${due} questões vencidas</button></p>`:''}
  ${plan.length?`<h2>Plano de estudo</h2><div class="plan">${plan.map(p=>`<div class="${p[0]===today?'now':''}"><b>${p[1]}</b>${p[2]}</div>`).join('')}</div>`:''}
  <h2>Tudo o que dá para fazer</h2>
  ${['estudar','praticar','revisar'].map(g=>`<h3 class="gtit">${GRUPOS.find(x=>x.k===g).nome}</h3><div class="modes">${rotasDo(g).map(r=>modeCard(r)).join('')}</div>`).join('')}
  <p><a class="btn" href="../">← Ver todos os módulos</a></p>
  <p class="pgfoot">${window.NUVEM&&NUVEM.user?'Seu progresso fica salvo na sua conta e neste navegador.':'Seu progresso fica salvo neste navegador. Entre com o Google para guardar na sua conta e continuar em outro aparelho.'} Feito a partir de anotações de aula e dos gabaritos das provas ${Object.keys(MOD.provas).join(', ')}.</p>`;}

/* ================= Trilhas ================= */
/* frequência nas provas antigas, por trilha */
const PROVAS=[...new Set(ITEMS.filter(i=>!i.les&&i.src).flatMap(i=>i.src.match(/20\d\d\.\d/g)||[]))].sort();
const FREQ=(()=>{const ex=ITEMS.filter(i=>!i.les&&i.k!=='fix'&&i.src&&/20\d\d\.\d/.test(i.src));const f={};
  TRILHAS.forEach(t=>{const its=ex.filter(i=>i.t===t.id);const ps=new Set(its.flatMap(i=>i.src.match(/20\d\d\.\d/g)));f[t.id]={n:its.length,p:Math.round(1000*its.length/ex.length)/10,provas:ps.size};});
  const ord=TRILHAS.map(t=>t.id).sort((a,b)=>f[b].n-f[a].n);ord.forEach((id,i)=>f[id].rank=i+1);f._total=ex.length;return f;})();
/* sinal só positivo: nunca marcar um assunto como pouco cobrado (decisão do Gabriel, 14/12/2026) */
const freqChip=id=>{const f=FREQ[id];return PROVAS.length>=3&&f.provas===PROVAS.length?`<span class="fchip">Caiu em todas as provas</span>`:'';};
const pqBox=t=>t.pq?`<p class="pqbox"><b>Por que isso importa</b>${esc(t.pq)}</p>`:'';
function vTrilhas(){
  main.innerHTML=`<h1>Trilhas</h1><p class="mut">Cada trilha é uma sequência curta: explica, mostra o desenho, traz o exemplo do dia a dia, a pegadinha do professor e uma pergunta para você responder antes de seguir.</p>
  ${PARTES.map(p=>`<h2 style="color:${PCOL[p.n]}">Parte ${p.n} · ${p.nome}</h2><div class="tgrid">${TRILHAS.filter(t=>t.parte===p.n).map(t=>{const L=ST.lic[t.id]||{},m=mastery(t.id),lv=LV(m);
   return `<a class="tcard" href="#licao-${t.id}" style="--pc:${PCOL[p.n]}"><span class="xs mut">Trilha ${t.id.slice(1)} · ${t.cards.length} passos · ~${t.min} min</span><b>${esc(t.titulo)}</b><span class="mut">${esc(t.sub)}</span>${freqChip(t.id)}
   <div class="bar"><i style="width:${pct(m)}%;background:${lv[1]}"></i></div><div class="foot"><span>${L.done?'Concluída · toque para rever':L.step?'Parou no passo '+(L.step+1):'Começar'}</span><span style="color:${lv[1]}">${lv[0]}</span></div></a>`}).join('')}</div>`).join('')}`;}

function cardHTML(c,tr){
  const kinds={dia:'NO DIA A DIA',pega:'PEGADINHA DO PROFESSOR',prof:'COMO CAIU NA PROVA'};
  if(c.k==='t')return `<h2>${c.h}</h2><div>${c.b}</div>`;
  if(kinds[c.k])return `<span class="kind">${kinds[c.k]}</span><div style="font-size:18px">${c.b}</div>`;
  if(c.k==='tab')return `<h2>${c.h}</h2>${tableHTML(c.c,c.r)}`;
  if(c.k==='novo')return `<span class="kind">PALAVRA NOVA</span><p class="novo-w">${c.w}</p><div>${c.b}</div>`;
  if(c.k==='img')return `<figure class="slide"><img src="${c.src}" alt="${esc(c.alt||'')}" loading="lazy" tabindex="0" title="Toque para ampliar"></figure><p class="figcap">${c.cap||''}${c.cred?` <span class="cred">${c.cred}</span>`:''}</p>`;
  if(c.k==='fig')return `<div class="figbox" tabindex="0" title="Toque para ampliar" role="img" aria-label="${esc(String(c.cap||'Figura').replace(/<[^>]+>/g,''))}">${FIG[c.f]()}</div><p class="figcap">${c.cap||''}</p>`;
  if(c.k==='q')return `<span class="kind" style="color:${PCOL[tr.parte]}">SUA VEZ</span><div id="qslot"></div>`;
  return '';}
/* toque numa figura (slide ou desenho) abre em tela cheia, maior que no cartão; dá para arrastar e usar o zoom do celular */
function abreZoom(alvo){const ehImg=alvo.tagName==='IMG';const d=document.createElement('div');d.className='zoom';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label','Figura ampliada');
 const miolo=ehImg?`<img src="${alvo.getAttribute('src')}" alt="${esc(alvo.alt)}">`:alvo.innerHTML;
 d.innerHTML=`<div class="zoomin cabe${ehImg?'':' zsvg'}">${miolo}</div><p class="zoomdica">Para ver maior, vire o celular de lado ou toque em Ampliar e arraste.</p><div class="row zoombt"><button class="btn sm" data-z="mais">Ampliar</button><button class="btn sm pri" data-z="fechar">Fechar</button></div>`;
 const fecha=()=>{d.remove();document.removeEventListener('keydown',esc_);try{alvo.focus()}catch(e){}};const esc_=e=>{if(e.key==='Escape')fecha();};
 const zi=d.querySelector('.zoomin'),bm=d.querySelector('[data-z=mais]');
 bm.onclick=()=>{const g=zi.classList.toggle('cabe');bm.textContent=g?'Ampliar':'Ver inteira';d.querySelector('.zoomdica').textContent=g?'Para ver maior, vire o celular de lado ou toque em Ampliar e arraste.':'Arraste para ver as partes.';zi.scrollTo(0,0);};
 d.querySelector('[data-z=fechar]').onclick=fecha;d.addEventListener('click',e=>{if(e.target===d)fecha();});document.addEventListener('keydown',esc_);
 document.body.appendChild(d);d.querySelector('[data-z=fechar]').focus();}
document.addEventListener('click',e=>{if(!e.target.closest)return;const im=e.target.closest('figure.slide img');if(im){abreZoom(im);return;}const fb=e.target.closest('.figbox');if(fb&&!e.target.closest('.zoom'))abreZoom(fb);});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.classList&&(e.target.classList.contains('figbox')||e.target.matches('figure.slide img'))){e.preventDefault();abreZoom(e.target);}});
function tableHTML(cols,rows){return `<div class="tw"><table class="t stack"><thead><tr>${cols.map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map((x,i)=>`<td data-l="${esc(cols[i]||'')}">${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;}

let LS=null; // estado da lição
function vLicao(id){
  const tr=TR[id];const L=ST.lic[id]||{step:0};let step=Math.min(L.done?0:(L.step||0),tr.cards.length-1);
  LS={id,step,answered:Object.assign({},L.ans||{})};drawLicao();}
function drawLicao(){
  const tr=TR[LS.id],c=tr.cards[LS.step],n=tr.cards.length,isQ=c.k==='q',ans=LS.answered[LS.step];
  const PN=(PARTES.find(p=>p.n===tr.parte)||{}).nome;
  main.innerHTML=`<div class="licao" style="--pc:${PCOL[tr.parte]}"><div class="lhead"><a href="#trilhas" class="lx" aria-label="Sair da trilha. Seu lugar fica salvo" title="Sair (seu lugar fica salvo)">✕</a>
  <div class="pbar" role="progressbar" aria-label="Progresso na trilha" aria-valuemin="1" aria-valuemax="${n}" aria-valuenow="${LS.step+1}"><i style="width:${pct((LS.step+1)/n)}%"></i></div><span class="lcont" aria-hidden="true">${LS.step+1}/${n}</span></div>
  <span class="lkick">Trilha ${tr.id.slice(1)}${PN?' · '+esc(PN):''}${LS.step<n-1?` · faltam ~${Math.max(1,Math.ceil((tr.min||10)*(n-LS.step-1)/n))} min`:' · último passo'}</span><h1 class="lh1">${esc(tr.titulo)}</h1>${LS.step===0?freqChip(tr.id)+pqBox(tr):''}
  <div class="lcard k-${c.k}">${cardHTML(c,tr)}</div>
  <div class="lnav"><button class="btn lprev" data-act="lprev" ${LS.step===0?'disabled':''} aria-label="Voltar ao passo anterior">←</button><span class="mut sm lnum">Passo ${LS.step+1} de ${n}</span>
  <button class="btn pri" data-act="lnext" id="lnext" ${isQ&&!ans?'disabled':''}>${LS.step===n-1?'Concluir trilha':'Continuar →'}</button></div></div>`;
  if(isQ){const slot=$('#qslot');renderQ(c.item,slot,(ok)=>{if(REPLAY){const b=$('#lnext');if(b)b.disabled=false;return;}const lg=(slot._log||[]).slice();LS.answered[LS.step]=lg.length?lg:true;const Lx=ST.lic[LS.id]=ST.lic[LS.id]||{};Lx.ans=Object.assign(Lx.ans||{},{[LS.step]:LS.answered[LS.step]});save();const b=$('#lnext');if(b){b.disabled=false;b.focus();}},{inline:true,done:ans});}
  ST.lic[LS.id]=Object.assign(ST.lic[LS.id]||{},{step:LS.step});save();}
function lessonDone(){
  const tr=TR[LS.id];const first=!(ST.lic[tr.id]&&ST.lic[tr.id].done);ST.lic[tr.id]={done:true,step:0,ans:(ST.lic[tr.id]||{}).ans||{}};if(first)ST.xp+=50;save();hud();
  const nx=TRILHAS[TRILHAS.indexOf(tr)+1];document.body.classList.remove('foco');
  main.innerHTML=`<div class="qwrap fim" style="text-align:center"><div class="endbig" style="color:${PCOL[tr.parte]}">✓</div><h1>Trilha concluída</h1><p class="lead mut">${esc(tr.titulo)}${first?' · +50 XP':''}</p>
  <p>Agora fixe com recuperação ativa: 10 questões só desta trilha, incluindo as da prova.</p>
  <div class="fimops"><button class="btn pri big" data-act="treinoT" data-t="${tr.id}">Treinar esta trilha</button><button class="btn big" data-act="rever" data-t="${tr.id}">↺ Rever a trilha do começo</button>${nx?`<a class="btn big" href="#licao-${nx.id}">Próxima: ${esc(nx.titulo)} →</a>`:'<a class="btn big" href="#simulado">Ir para o simulado →</a>'}</div>${convitePratica(tr.id)}</div>`;
  LS=null;}
/* convite do fim da trilha para a atividade do laboratório ou das montagens que treina o mesmo assunto (core/atividades.js) */
function convitePratica(t){const a=((window.ATIVIDADES||{})[MOD.n]||[]).find(x=>x.trilhas[t]);if(!a)return '';
  return `<div class="card convlab"><span class="convlic">${ICON[a.rota.startsWith('lab')?'lab':'puzzle']}</span><div><h2 class="csub">Quer testar isso na prática?</h2><p>${esc(a.trilhas[t])}</p><a class="btn" href="#${a.rota}" data-act="delab" data-t="${t}">Abrir ${esc(a.nome)} →</a></div></div>`;}

/* ================= Renderização de questões ================= */
/* Figura junto da questão quando ela fala de uma molécula, tabela ou gráfico (regras em modulo-N/visuais.js) */
function qvis(it){const R=window.QVIS;if(!R||it.les||it.k==='mol')return '';
  const txt=[it.s,it.q,(it.o||[]).join(' ')].filter(Boolean).join(' ');const ks=[];
  R.forEach(r=>{if(r.rx.test(txt)&&(!r.e||r.e.test(txt))&&(!r.n||!r.n.test(txt)))r.v.forEach(k=>{if(!ks.includes(k))ks.push(k);});});
  const vs=ks.slice(0,3).map(k=>{const [t,id]=k.split(':');
    if(t==='mol'&&window.QMOL&&QMOL[id])return {n:QMOL[id].n,h:QMOL[id].svg,f:1};
    if(t==='svg'&&window.QSVG&&QSVG[id])return {n:QSVG[id].n,h:QSVG[id].svg,f:1};
    if(t==='fig'&&FIG[id])return {n:'',h:FIG[id](),f:1};
    if(t==='tab'&&window.QTAB&&QTAB[id])return {n:QTAB[id].n,h:QTAB[id].html,f:0};return null;}).filter(Boolean);
  if(!vs.length)return '';
  return `<div class="qvis${vs.length>1?' duas':''}">${vs.map(v=>`<figure>${v.f?`<div class="figbox" tabindex="0" title="Toque para ampliar" role="img" aria-label="${esc(v.n||'Figura')}">${v.h}</div>`:v.h}${v.n||v.f?`<figcaption>${esc(v.n)}${v.f?`${v.n?' · ':''}<span class="zdica">toque para ampliar</span>`:''}</figcaption>`:''}</figure>`).join('')}</div>`;}
function renderQ(it,el,cb,opt={}){
  el._log=[];if(el._lg)el.removeEventListener('click',el._lg,true);
  const head=(opt.inline?'':`<div class="row" style="margin-bottom:6px">${tchip(it.t)}${srcchip(it.src)}</div>`)+qvis(it);
  if(it.k==='vf'){
    el.innerHTML=`${head}<p class="qs">${esc(it.s)}</p><div class="vfb"><button class="btn" data-v="1"><kbd>V</kbd>Verdadeiro</button><button class="btn" data-v="0"><kbd>F</kbd>Falso</button></div><div class="fbx"></div>`;
    el.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{if(el.dataset.done)return;el.dataset.done=1;const ch=b.dataset.v==='1',ok=ch===it.a;
      el.querySelectorAll('[data-v]').forEach(x=>{x.disabled=true;if((x.dataset.v==='1')===it.a)x.classList.add('right');else if(x===b)x.classList.add('wrong');});
      rec(it.id,ok);fb(el,ok,`Gabarito: <b>${it.a?'Verdadeiro':'Falso'}</b>. ${esc(it.e)}`,it,ch?'Verdadeiro':'Falso');cb&&cb(ok);});
  } else if(it.k==='mc'){
    const ord=shuf(it.o.map((x,i)=>i));
    el.innerHTML=`${head}<p class="qs">${esc(it.q)}</p>${ord.map((i,k)=>`<button class="btn opt" data-i="${i}"><kbd>${k+1}</kbd>${esc(it.o[i])}</button>`).join('')}<div class="fbx"></div>`;
    el.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{if(el.dataset.done)return;el.dataset.done=1;const ok=+b.dataset.i===it.a;
      el.querySelectorAll('[data-i]').forEach(x=>{x.disabled=true;if(+x.dataset.i===it.a)x.classList.add('right');else if(x===b)x.classList.add('wrong');});
      rec(it.id,ok);fb(el,ok,esc(it.e),it,it.o[+b.dataset.i]);cb&&cb(ok);});
  } else if(it.k==='fix'){
    // palavras clicáveis; acerta quem tocar uma palavra dentro de um dos trechos errados
    const spans=[];it.w.forEach(w=>{const p=it.s.indexOf(w);if(p>=0)spans.push([p,p+w.length]);});
    const toks=[];it.s.replace(/\S+/g,(m,off)=>{toks.push([m,off,off+m.length]);return m;});
    const inW=t=>spans.some(s=>t[1]<s[1]&&t[2]>s[0]);
    el.innerHTML=`${head}<p class="sm mut">Esta frase é <b>falsa</b>. Toque na palavra que o professor trocou.</p><p class="words">${toks.map((t,i)=>`<button class="wd" data-w="${i}">${esc(t[0])}</button>`).join(' ')}</p><div class="fbx"></div>`;
    el.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{if(el.dataset.done)return;el.dataset.done=1;const t=toks[+b.dataset.w],ok=inW(t);
      el.querySelectorAll('[data-w]').forEach(x=>{x.disabled=true;if(inW(toks[+x.dataset.w]))x.classList.add('sol');});if(!ok)b.classList.add('miss');
      rec(it.id,ok);fb(el,ok,`Troca certa: <span class="fixok">${esc(it.r)}</span>. ${esc(it.e)}`,it,'tocou na palavra “'+t[0]+'”');cb&&cb(ok);});
  } else if(it.k==='open'){
    el.innerHTML=`${head}<p class="qs">${esc(it.q)}</p><textarea placeholder="Escreva com suas palavras, como na prova. Depois compare."></textarea><div class="row" style="margin-top:10px"><button class="btn pri" data-a="see">Ver resposta do gabarito</button></div><div class="fbx"></div>`;
    el.querySelector('[data-a=see]').onclick=()=>{const txt=norm(el.querySelector('textarea').value);
      const raw=el.querySelector('textarea').value;el.dataset.ans=raw;
      const ks=it.keys.map((k,i)=>{const alts=k.split('|');return [alts[0],alts.some(a=>txt.includes(norm(a))),(it.kx||[])[i]||''];});
      el.querySelector('[data-a=see]').remove();
      el.querySelector('.fbx').innerHTML=`<div class="fb" style="background:var(--bg2);border:1px solid var(--line)"><b>Resposta esperada:</b> ${esc(it.r)}<p class="sm" style="margin-bottom:4px">O que o professor procura na sua resposta:</p>
       <div class="keyl">${ks.map(k=>`<div class="${k[1]?'y':'n'}"><span>${k[1]?'✓':'✗'} ${esc(k[0])}</span>${k[2]?`<small>${esc(k[2])}</small>`:''}</div>`).join('')}</div>
       <p class="xs mut">A marcação procura palavras exatas. Se você disse o mesmo com outras palavras, conta como certo.</p>
       ${SAMPLE?`<div class="row"><button class="btn sm ai" data-a="cia">Corrigir meu texto com o tutor (IA)</button></div><div class="iaout2 iaout"></div>`:''}
       <p class="sm">Como foi?</p><div class="row"><button class="btn" data-g="2">Acertei</button><button class="btn" data-g="1">Parcial</button><button class="btn" data-g="0">Errei</button>${repBtn(it.id)}</div></div>${tutorHTML(it,true)}`;
      const cia=el.querySelector('[data-a=cia]');if(cia)cia.onclick=()=>corrigirIA(cia,it,raw);
      el.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{if(el.dataset.done)return;el.dataset.done=1;const g=+b.dataset.g;rec(it.id,g>0,g===1?'parcial':undefined);
        const tt=el.querySelector('.tutor');if(tt)tt.hidden=false;
        el.querySelectorAll('[data-g]').forEach(x=>x.disabled=true);b.classList.add(g?'right':'wrong');cb&&cb(g>0,g===1);});};
  } else if(it.k==='mol'){
    const m=it.m;const others=shuf(MOLS.filter(x=>x.n!==m.n&&x.c===m.c)).slice(0,3).map(x=>x.n);while(others.length<3)others.push(shuf(MOLS.filter(x=>x.n!==m.n&&!others.includes(x.n)))[0].n);
    const names=shuf([m.n,...others]);
    el.innerHTML=`${head}<p class="qs">Classifique a molécula (como na prova 2025.2) e dê o nome.</p><div class="molbox">${mol(m.o)}</div>
     <p class="sm" style="margin:12px 0 6px"><b>1.</b> Ela é:</p><div class="row">${Object.entries(MOLCLS).map(([k,v])=>`<button class="btn" data-c="${k}">${v}</button>`).join('')}</div>
     <p class="sm" style="margin:12px 0 6px"><b>2.</b> Qual o nome?</p><div class="row">${names.map(n=>`<button class="btn" data-n="${esc(n)}">${esc(n)}</button>`).join('')}</div><div class="fbx"></div>`;
    let c1=null,n1=null;const fin=()=>{if(c1===null||n1===null)return;el.dataset.done=1;const ok=c1===m.c&&n1===m.n;
      el.querySelectorAll('[data-c]').forEach(x=>{x.disabled=true;if(x.dataset.c===m.c)x.classList.add('right');else if(x.dataset.c===c1)x.classList.add('wrong');});
      el.querySelectorAll('[data-n]').forEach(x=>{x.disabled=true;if(x.dataset.n===m.n)x.classList.add('right');else if(x.dataset.n===n1)x.classList.add('wrong');});
      rec(it.id,ok);fb(el,ok,`${esc(m.n)}: ${MOLCLS[m.c]}. ${molWhy(m)}`,it,MOLCLS[c1]+', '+n1);cb&&cb(ok);};
    el.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{if(el.dataset.done)return;c1=b.dataset.c;el.querySelectorAll('[data-c]').forEach(x=>x.style.outline=x===b?'3px solid var(--p1)':'');fin();});
    el.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{if(el.dataset.done)return;n1=b.dataset.n;el.querySelectorAll('[data-n]').forEach(x=>x.style.outline=x===b?'3px solid var(--p1)':'');fin();});
  }
  el._lg=e=>{if(el.dataset.done||REPLAY)return;const b=e.target.closest('[data-v],[data-i],[data-w],[data-c],[data-n],[data-g],[data-a="see"]');if(!b||!el.contains(b))return;
    const k=['v','i','w','c','n','g','a'].find(x=>b.dataset[x]!==undefined);const ta=el.querySelector('textarea');el._log.push({s:`[data-${k}="${b.dataset[k]}"]`,t:ta?ta.value:null});};el.addEventListener('click',el._lg,true);
  if(Array.isArray(opt.done)){REPLAY=true;try{opt.done.forEach(x=>{const ta=el.querySelector('textarea');if(ta&&x.t!=null)ta.value=x.t;const b=el.querySelector(x.s);if(b)b.click();});}finally{REPLAY=false;}
    el.querySelectorAll('textarea').forEach(t=>t.readOnly=true);const fx=el.querySelector('.fbx');if(fx)fx.insertAdjacentHTML('afterbegin','<p class="xs mut" style="margin:6px 0">Sua resposta anterior neste passo:</p>');
    const tt=el.querySelector('.tutor');if(tt)tt.hidden=false;return;}
  if(opt.done){el.dataset.done=1;el.querySelectorAll('button').forEach(b=>b.disabled=true);el.querySelector('.fbx')&&(el.querySelector('.fbx').innerHTML='<p class="mut sm">Você já respondeu este passo.</p>');}
}
function molWhy(m){const o=m.o;const ring=(o.base==='A'||o.base==='G')?'dois anéis (purina)':'um anel (pirimidina)';
  if(!o.acucar)return `Só a base: ${ring}, sem açúcar.`;
  const s=o.acucar==='ribose'?'ribose (OH no C2′)':'desoxirribose (H no C2′)';
  return o.fosf?`Base de ${ring} + ${s} + ${o.fosf} fosfato${o.fosf>1?'s':''}.`:`Base de ${ring} + ${s}, sem fosfato.`;}
function fb(el,ok,html,it,ans){const box=el.querySelector('.fbx');el.dataset.ans=ans||'';
  box.innerHTML=`<div class="fb ${ok?'ok':'no'}" role="status"><b class="v">${ok?'Certo!':'Ainda não.'}</b> ${html}<div class="row" style="margin-top:8px">${ok&&it&&!it.les?`<button class="btn sm" data-a="ch">Foi chute</button>`:''}${ok?`<button class="btn sm" data-a="mais">Mais contexto</button>`:''}${it?repBtn(it.id):''}</div></div>${it?tutorHTML(it,ok):''}`;
  const ch=box.querySelector('[data-a=ch]');if(ch)ch.onclick=()=>{chute(it.id);ch.disabled=true;ch.textContent='Anotado';const t=box.querySelector('.tutor');if(t)t.hidden=false;};
  const mais=box.querySelector('[data-a=mais]');if(mais)mais.onclick=()=>{const t=box.querySelector('.tutor');if(t){t.hidden=!t.hidden;mais.textContent=t.hidden?'Mais contexto':'Fechar contexto';}};
  $('#live').textContent=ok?'Certo':'Errado';}
async function askTutor(btn){const tut=btn.closest('.tutor'),host=btn.closest('[data-ans]')||tut.parentElement.parentElement;const it=BYID[tut.dataset.tut];const c=CRX.find(x=>x.id===it.c);
  const out=tut.querySelector('.iaout'),q=tut.querySelector('.iain').value.trim();if(!SAMPLE){out.textContent='O tutor com IA só funciona dentro do Claude.';return;}
  const enun=it.k==='vf'?`Afirmação (V ou F): ${it.s}\nGabarito: ${it.a?'Verdadeiro':'Falso'}. ${it.e}`:it.k==='fix'?`Frase falsa: ${it.s}\nTrecho errado: ${it.w.join(' / ')}. Correção: ${it.r}. ${it.e}`:it.k==='mc'?`Pergunta: ${it.q}\nResposta certa: ${it.o[it.a]}. ${it.e}`:it.k==='open'?`Pergunta dissertativa: ${it.q}\nResposta do gabarito: ${it.r}`:`Molécula: ${it.m.n} (${MOLCLS[it.m.c]})`;
  const prompt=`Você é tutor de um estudante de Enfermagem da UnB que vai fazer a ${MOD.temaIA}. O professor cobra V ou F trocando uma palavra (lugar, enzima, sentido 5′/3′, número, classe de molécula).\n\n${enun}\nResposta do estudante: ${host.dataset.ans||'(não informada)'}\nConceito: ${c?c.titulo+'. '+c.txt:''}\n\n${q?'Dúvida do estudante: '+q:'Explique por que a resposta do estudante está errada ou incompleta e qual é o raciocínio certo.'}\n\nResponda em português do Brasil, no máximo 130 palavras, linguagem simples, com um exemplo do dia a dia ou do hospital quando ajudar, e termine com uma frase curta de como não cair nessa pegadinha na prova. Não use travessões nem listas longas. Siga o gabarito do professor (para ele, "fita codificante" é a fita lida pela RNA polimerase e o quepe é cotranscricional).`;
  btn.disabled=true;out.textContent='Pensando…';
  try{const r=await SAMPLE(prompt,{modelTier:'default',onText:({text})=>{out.textContent=text;}});out.textContent=r.text;}
  catch(e){out.textContent=e&&e.code==='rate_limited'?'Muitas perguntas seguidas. Espere um pouco e tente de novo.':e&&e.code==='not_granted'?'O tutor com IA não foi autorizado nesta página.':'Não consegui falar com o tutor agora.';}
  btn.disabled=false;}
async function corrigirIA(btn,it,txt){const out=btn.parentElement.parentElement.querySelector('.iaout2');if(!SAMPLE)return;
  if(!txt.trim()){out.textContent='Escreva sua resposta antes de pedir a correção.';return;}
  const prompt=`Você corrige uma questão dissertativa da ${MOD.temaIA} (UnB), seguindo o gabarito do professor.\nPergunta: ${it.q}\nResposta do gabarito: ${it.r}\nPontos esperados: ${it.kx.join(' | ')}\nResposta do estudante: ${txt}\n\nAvalie com justiça (sinônimos e palavras diferentes valem se a ideia estiver certa). Responda em português do Brasil, sem travessões, neste formato:\nNota: X de 10\nAcertou: uma frase\nFaltou ou está errado: uma ou duas frases\nComo escrever na prova: a resposta ideal em até duas frases, com as palavras que o professor espera.`;
  btn.disabled=true;out.textContent='Corrigindo…';
  try{const r=await SAMPLE(prompt,{modelTier:'default',onText:({text})=>{out.textContent=text;}});out.textContent=r.text;}
  catch(e){out.textContent=e&&e.code==='rate_limited'?'Muitas correções seguidas. Espere um pouco.':'Não consegui corrigir agora.';}
  btn.disabled=false;}
/* ================= Achei um erro ================= */
const repBtn=id=>`<button class="btn sm rep" data-rep="${esc(id)}" title="Avisar a monitoria">⚑ Achei um erro</button>`;
function trechoDe(id){if(/^c\d+$/.test(id)){const c=CARDS[+id.slice(1)];return c?c[1]+' → '+c[2]:'';}const it=BYID[id];if(!it)return '';
  return it.k==='vf'?it.s:it.k==='fix'?it.s:it.k==='mol'?'Molécula: '+it.m.n:(it.q||'');}
function abrirReporte(id){document.querySelectorAll('.modal.repm').forEach(x=>x.remove());const tr=trechoDe(id);
  const d=document.createElement('div');d.className='modal repm';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-labelledby','rept');
  d.innerHTML=`<div class="mbox" style="max-width:520px"><h2 id="rept" style="margin-top:0">Achei um erro nesta questão</h2>
   <p class="sm mut" style="margin-top:-4px">${esc(tr.length>220?tr.slice(0,220)+'…':tr)}</p>
   <p class="sm" style="margin-bottom:6px"><b>O que está errado?</b></p>
   <div class="row repopts" role="radiogroup">${[['gabarito','O gabarito está errado'],['confuso','O texto está confuso'],['digitacao','Erro de digitação'],['outro','Outra coisa']].map(([v,t],i)=>`<label class="chipr"><input type="radio" name="reptipo" value="${v}" ${i===0?'checked':''}>${t}</label>`).join('')}</div>
   <textarea id="reptxt" rows="3" maxlength="1000" placeholder="Se quiser, explique (por exemplo: no slide da aula estava diferente)." style="margin-top:10px"></textarea>
   <div class="row" style="margin-top:12px"><button class="btn pri" id="repok">Enviar para a monitoria</button><button class="btn" id="repno">Cancelar</button></div>
   <p class="xs mut" style="margin-bottom:0">O aviso vai para o painel do monitor. ${window.NUVEM&&NUVEM.user?'Ele aparece com o seu nome.':'Sem login, ele chega sem o seu nome.'}</p></div>`;
  document.body.appendChild(d);const fechar=()=>d.remove();
  d.addEventListener('click',e=>{if(e.target===d)fechar();});d.addEventListener('keydown',e=>{if(e.key==='Escape'){e.stopPropagation();fechar();}});
  d.querySelector('#repno').onclick=fechar;
  d.querySelector('#repok').onclick=async()=>{const b=d.querySelector('#repok');b.disabled=true;b.textContent='Enviando…';
    const tipo=(d.querySelector('[name=reptipo]:checked')||{}).value||'outro',texto=d.querySelector('#reptxt').value.trim();
    const ok=window.NUVEM&&NUVEM.ativo?await NUVEM.reportar({item:id,tipo,texto,trecho:tr}):false;
    if(ok){fechar();toast('Obrigado! A monitoria vai conferir essa questão.');const rb=document.querySelector(`[data-rep="${CSS.escape(id)}"]`);if(rb){rb.disabled=true;rb.textContent='✓ Aviso enviado';}return;}
    const corpo=encodeURIComponent(`Módulo ${MOD.n}, questão ${id}\n${tr}\n\nProblema: ${tipo}\n${texto}`);
    d.querySelector('.mbox').insertAdjacentHTML('beforeend',`<p class="sm" style="color:var(--bad)">Não consegui enviar agora (sem internet?). <a href="mailto:gabrielgoulart12238@gmail.com?subject=${encodeURIComponent('Erro em questão do site ATC')}&body=${corpo}">Mandar por e-mail</a></p>`);
    b.disabled=false;b.textContent='Tentar de novo';};
  d.querySelector('[name=reptipo]').focus();}
document.addEventListener('click',e=>{const b=e.target.closest('[data-rep]');if(!b||b.disabled)return;e.stopPropagation();abrirReporte(b.dataset.rep);},true);

/* Revisão de um passo da trilha sem sair da sessão */
let MODAL=null;
function openCard(t,s,busca){MODAL={t,s,busca,foco:document.activeElement};drawModal('x');}
function fechaModal(){const f=MODAL&&MODAL.foco;MODAL=null;document.querySelectorAll('.modal.passo').forEach(x=>x.remove());if(f&&document.contains(f)&&f!==document.body)f.focus({preventScroll:true});}
function drawModal(foco){document.querySelectorAll('.modal').forEach(x=>x.remove());if(!MODAL)return;const tr=TR[MODAL.t],c=tr.cards[MODAL.s],n=tr.cards.length;
  const d=document.createElement('div');d.className='modal passo';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label','Passo da trilha '+tr.titulo);
  d.innerHTML=`<div class="mbox" style="--pc:${PCOL[tr.parte]}"><div class="lhead"><span class="chip c${tr.parte}">Trilha ${tr.id.slice(1)} · ${esc(tr.titulo)} · passo ${MODAL.s+1} de ${n}</span><button class="btn sm" data-mact="x">Fechar</button></div>
   <div class="lcard k-${c.k}" style="margin-top:10px">${c.k==='q'?`<span class="kind">PERGUNTA DESTE PASSO</span><p class="qs">${esc(c.q.s||c.q.q)}</p><p class="sm mut">Resposta: <b>${c.q.tipo==='vf'?(c.q.a?'Verdadeiro':'Falso'):esc(c.q.o[c.q.a])}</b>. ${esc(c.q.e)}</p>`:cardHTML(c,tr)}</div>
   <div class="lnav"><button class="btn" data-mact="p" ${MODAL.s===0?'disabled':''}>← Passo anterior</button><button class="btn" data-mact="n" ${MODAL.s===n-1?'disabled':''}>Próximo passo →</button></div>
   ${LS||S?'':`<div class="row modmais">${MODAL.busca?'<button class="btn sm" data-mact="b">← Voltar para a busca</button>':''}<a class="btn sm" href="#licao-${tr.id}">Estudar esta trilha</a></div>`}</div>`;
  d.addEventListener('click',e=>{const b=e.target.closest('[data-mact]');if(e.target===d||(b&&b.dataset.mact==='x')){fechaModal();return;}if(!b)return;if(b.dataset.mact==='b'){history.back();return;}if(b.dataset.mact==='p')MODAL.s--;if(b.dataset.mact==='n')MODAL.s++;drawModal(b.dataset.mact);});
  document.body.appendChild(d);const fo=d.querySelector(`[data-mact=${foco||'x'}]:not([disabled])`)||d.querySelector('[data-mact=x]');fo.focus();}
document.addEventListener('click',e=>{const b=e.target.closest('[data-tutact]');if(!b)return;const act=b.dataset.tutact;
  if(act==='rever')openCard(b.dataset.t,+b.dataset.s);
  else if(act==='outra'){if(!S)return;const cur=S.items[S.i];const pool=shuf(ITEMS.filter(o=>o.c===b.dataset.c&&o.id!==cur.id&&!o.les&&!S.items.includes(o)));if(!pool.length){toast('Não há outra questão desse ponto.');return;}
    S.items.splice(S.i+1,0,pool[0]);b.disabled=true;b.textContent='Ela vem na próxima';const nb=$('#snext');if(nb)nb.textContent='Próxima →';}
  else if(act==='ia'){const box=b.closest('.tutor').querySelector('.iabox');box.hidden=!box.hidden;if(!box.hidden)box.querySelector('textarea').focus();}
  else if(act==='iago')askTutor(b);});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&MODAL)fechaModal();});

/* ================= Sessões ================= */
function pick(topics,kinds,n){
  const now=NOW();let pool=ITEMS.filter(i=>!i.les&&topics.includes(i.t)&&kinds.includes(i.k));
  const due=pool.filter(i=>{const s=qs(i.id);return s.s&&s.d<=now&&s.b<5}).sort((a,b)=>qs(a.id).b-qs(b.id).b);
  const fresh=shuf(pool.filter(i=>!qs(i.id).s));
  const rest=pool.filter(i=>qs(i.id).s&&!due.includes(i)).sort((a,b)=>qs(a.id).d-qs(b.id).d);
  const out=[];for(const arr of [due,fresh,rest])for(const i of arr){if(out.length>=n)break;if(!out.includes(i))out.push(i);}
  return shuf(out);}
function startSession(items,opt){if(!items.length){toast('Nenhuma questão nesse filtro.');return;}
  S={items,i:0,res:[],opt,t0:NOW()};document.body.classList.toggle('prova',!!opt.sim);drawS();}
function drawS(){
  const it=S.items[S.i],n=S.items.length;
  main.innerHTML=`<div class="qwrap"><div class="qtop"><span>${esc(S.opt.title)}</span><span>${S.i+1} de ${n}${ST.combo>=3?` · <span class="combo">${ST.combo} seguidas</span>`:''}</span></div>
   <div class="pbar"><i style="width:${pct(S.i/n)}%"></i></div><div class="qcard" id="qc"></div>
   <div class="lnav"><button class="btn" data-act="sexit">Sair</button><button class="btn pri" id="snext" data-act="snext" disabled>${S.i===n-1?'Ver resultado':'Próxima →'}</button></div></div>`;
  renderQ(it,$('#qc'),(ok,parcial)=>{S.res[S.i]={id:it.id,ok,parcial};const b=$('#snext');b.disabled=false;if(it.k!=='open')b.focus();});}
function endSession(){
  document.body.classList.remove('prova');const r=S.res.filter(Boolean),n=S.items.length;let pts=0;r.forEach(x=>pts+=x.ok?(x.parcial?.5:1):0);
  const nota=n?pts/n*10:0;const byT={};S.items.forEach((it,i)=>{const x=S.res[i];byT[it.t]=byT[it.t]||[0,0];byT[it.t][1]++;if(x&&x.ok)byT[it.t][0]+=x.parcial?.5:1;});
  const wrong=S.items.filter((it,i)=>!(S.res[i]&&S.res[i].ok));
  if(S.opt.sim){ST.sims.push({d:dayKey(),nota:Math.round(nota*10)/10,min:Math.round((NOW()-S.t0)/60000)});save();}
  const title=S.opt.title,again=S.opt.again,hj=S.opt.hoje;if(hj&&r.length===n&&!HJ.c.length)HOJE.marcar(MOD.n);
  const tt=S.opt.trilha&&TR[S.opt.trilha],nxT=tt&&TRILHAS[TRILHAS.indexOf(tt)+1];
  const segue=hj?(HJ.c.length?`<button class="btn pri" data-act="hojefc">Agora ${HJ.c.length===1?'1 flashcard':HJ.c.length+' flashcards'} →</button>`:hojeSegue()):tt?(nxT?`<a class="btn pri" href="#licao-${nxT.id}">Próxima trilha: ${esc(nxT.titulo)} →</a>`:'<a class="btn pri" href="#simulado">Última trilha feita. Ir para o simulado →</a>'):'';
  main.innerHTML=`<div class="qwrap"><span class="chip">${esc(title)}</span><div class="row" style="align-items:flex-end;gap:16px;margin:12px 0"><div class="endbig" style="color:${nota>=7?'var(--ok)':nota>=5?'var(--warn)':'var(--bad)'}">${nota.toFixed(1).replace('.',',')}</div><div class="mut">nota de 0 a 10<br>${pts.toString().replace('.',',')} de ${n} · ${Math.round((NOW()-S.t0)/60000)} min</div></div>
   ${tableHTML(['Trilha','Acertos'],Object.entries(byT).map(([t,v])=>[esc(TR[t].titulo),`${String(v[0]).replace('.',',')}/${v[1]}`]))}
   ${wrong.length?`<h2>Revise o que errou</h2><div class="list">${wrong.map(itemSummary).join('')}</div>`:'<p>Gabaritou. Bora para a próxima.</p>'}
   ${S.opt.quinze?`<div class="card" style="margin-top:16px"><p style="margin-top:0"><b>Para fechar:</b> 5 flashcards rápidos, menos de 2 minutos.</p><button class="btn pri" data-act="fc5">Fazer 5 flashcards</button></div>`:''}
   ${metaHTML()}
   <div class="row" style="margin-top:18px">${segue}${wrong.length?`<button class="btn${segue?'':' pri'}" data-act="redoWrong">Refazer só os erros</button>`:''}${hj?'':`<button class="btn" data-act="again">${tt?'Mais questões desta trilha':'Outra rodada'}</button>`}<a class="btn" href="#inicio">Ver progresso</a></div></div>`;
  LAST={wrong,again};S=null;}
let LAST=null;
function itemSummary(it){
  if(it.k==='vf')return `<div class="li"><span class="pill ${it.a?'v':'f'}">${it.a?'V':'F'}</span> ${esc(it.s)}<div class="xs mut" style="margin-top:4px">${esc(it.e)} ${it.src?'· '+esc(it.src):''}</div></div>`;
  if(it.k==='fix')return `<div class="li"><span class="pill f">F</span> ${esc(it.s)}<div class="xs" style="margin-top:4px">Troque <s>${esc(it.w.join(' / '))}</s> por <b class="fixok">${esc(it.r)}</b>. ${esc(it.e)}</div></div>`;
  if(it.k==='mc')return `<div class="li">${esc(it.q)}<div class="xs" style="margin-top:4px">Resposta: <b>${esc(it.o[it.a])}</b>. ${esc(it.e)}</div></div>`;
  if(it.k==='open')return `<div class="li">${esc(it.q)}<div class="xs" style="margin-top:4px"><b>Gabarito:</b> ${esc(it.r)}</div></div>`;
  if(it.k==='mol')return `<div class="li">${esc(it.m.n)}: ${MOLCLS[it.m.c]}</div>`;return '';}

/* ================= Treino ================= */
const TEMMOL=(window.MOLS||[]).length>0;
let TSEL={t:TRILHAS.map(t=>t.id),k:['vf','fix','mc',...(TEMMOL?['mol']:[]),'open'],n:10};
function vTreino(pre){
  if(pre&&typeof pre==='string')TSEL.t=[pre];
  const kinds=[['vf','V ou F'],['fix','Caça ao erro'],['mc','Múltipla escolha'],['mol','Moléculas'],['open','Dissertativas']].filter(k=>k[0]!=='mol'||TEMMOL);
  main.innerHTML=`<h1>Treino rápido</h1><p class="mut">As questões vêm misturadas (isso fixa mais do que estudar um assunto de cada vez). Primeiro entram as vencidas e as que você errou, depois as novas.</p>
  <div class="row" style="margin:4px 0 14px"><button class="btn pri big" data-act="tgo">Começar ${TSEL.n} questões</button><span class="mut sm">ou escolha abaixo os assuntos, os tipos e quantas</span></div>
  <div class="card"><h2 class="csub" style="margin-top:0">Assuntos</h2><div class="chips">${TRILHAS.map(t=>`<label><input type="checkbox" name="tt" value="${t.id}" ${TSEL.t.includes(t.id)?'checked':''}>${esc(t.titulo)}</label>`).join('')}</div>
  <div class="row" style="margin:8px 0"><button class="btn sm" data-act="tall">Todos</button><button class="btn sm" data-act="tnone">Nenhum</button></div>
  <h2 class="csub">Tipos</h2><div class="chips">${kinds.map(k=>`<label><input type="checkbox" name="tk" value="${k[0]}" ${TSEL.k.includes(k[0])?'checked':''}>${k[1]}</label>`).join('')}</div>
  <h2 class="csub">Quantas</h2><div class="chips">${[10,20,40].map(n=>`<label><input type="radio" name="tn" value="${n}" ${TSEL.n===n?'checked':''}>${n} questões</label>`).join('')}</div>
  <p style="margin-top:18px"><button class="btn pri big" data-act="tgo">Começar</button></p></div>`;}
function readTSel(){TSEL.t=[...document.querySelectorAll('[name=tt]:checked')].map(x=>x.value);TSEL.k=[...document.querySelectorAll('[name=tk]:checked')].map(x=>x.value);TSEL.n=+(document.querySelector('[name=tn]:checked')||{value:10}).value;}

/* ================= Provas antigas ================= */
const TEMA=MOD.provas;const ANOS=Object.keys(TEMA);
function examItems(a){return ITEMS.filter(i=>!i.les&&i.src&&i.src.includes(a)&&i.k!=='fix');}
function vProvas(){
  main.innerHTML=`<h1>Provas antigas</h1><p class="mut">As afirmações das ${MOD.prova} anteriores, com o gabarito do professor e o porquê. Ele repete muito: quem domina estas, entra na prova sabendo o padrão.</p>
  <div class="tgrid">${ANOS.map(a=>{const its=examItems(a),seen=its.filter(i=>qs(i.id).s).length,ok=its.filter(i=>qs(i.id).b>=2).length;
   return `<button class="tcard" style="--pc:var(--p3);text-align:left;cursor:pointer;border-left:1px solid var(--line);border-right:1px solid var(--line);border-bottom:1px solid var(--line)" data-act="prova" data-a="${a}"><span class="xs mut">${MOD.prova} ${a}</span><b>${TEMA[a]}</b><span class="mut">${its.length} itens</span><div class="bar"><i style="width:${its.length?pct(ok/its.length):0}%;background:var(--p3)"></i></div><div class="foot"><span>${seen} respondidos</span><span>${ok} firmes</span></div></button>`}).join('')}</div>
  ${MOD.padroes?`<h2>Os padrões das provas</h2>${tableHTML(['O professor troca…','Exemplo'],MOD.padroes)}`:''}`;}

/* ================= Simulado ================= */
function vSimulado(){
  const h=ST.sims.slice(-6).reverse();
  main.innerHTML=`<h1>Simulado ${MOD.prova}</h1><p class="mut">30 questões no formato do professor: 18 de V ou F, 4 de caça ao erro, ${TEMMOL?'4 de múltipla escolha, 2 de moléculas':'6 de múltipla escolha'} e 2 dissertativas. Todas as trilhas misturadas. Sem consulta.</p>
  <div class="card"><p>Dica: faça como se fosse a prova. Leia a afirmação inteira e procure a palavra trocada antes de marcar.</p><button class="btn m big" data-act="simgo">Começar simulado</button></div>
  ${h.length?`<h2>Seus simulados</h2>${tableHTML(['Data','Nota','Tempo'],h.map(s=>[s.d.split('-').reverse().join('/'),String(s.nota).replace('.',','),s.min+' min']))}`:''}`;}
function simItems(){const all=TRILHAS.map(t=>t.id);const take=(k,n,pref)=>{let p=ITEMS.filter(i=>!i.les&&i.k===k);if(pref)p=p.sort((a,b)=>(b.src?1:0)-(a.src?1:0)+Math.random()-.5);return shuf(p).slice(0,n)};
  let vf=[];const byT={};shuf(ITEMS.filter(i=>!i.les&&i.k==='vf')).forEach(i=>{(byT[i.t]=byT[i.t]||[]).push(i)});
  all.forEach(t=>{if(byT[t]&&byT[t].length)vf.push(byT[t].shift())});vf=vf.concat(shuf(Object.values(byT).flat()).slice(0,18-vf.length));
  return shuf([...vf.slice(0,18),...take('fix',4),...take('mc',TEMMOL?4:6),...(TEMMOL?take('mol',2):[]),...take('open',2)]);}

/* ================= Caça ao erro, dissertativas ================= */
function vErro(){main.innerHTML=`<h1>Caça ao erro</h1><p class="mut">É assim que o professor corrige: ele risca a palavra errada e escreve a certa. Aqui toda frase é falsa. Sua missão é achar a palavra trocada.</p>
  <div class="card"><p>${FIX.length} frases, quase todas tiradas das provas antigas.</p><div class="row"><button class="btn pri big" data-act="fixgo">Começar (15 frases)</button><button class="btn big" data-act="fixall">Todas</button></div></div>`;}
function vDiss(){main.innerHTML=`<h1>Dissertativas</h1><p class="mut">Escrever a resposta antes de ver o gabarito é uma das formas mais fortes de fixar. Depois a plataforma marca as palavras-chave que você usou e você mesmo se corrige.</p>
  <div class="card"><div class="row"><button class="btn pri big" data-act="opengo">Começar (8 perguntas)</button><button class="btn big" data-act="openall">Todas (${OPEN.length})</button></div></div>
  <h2>Banco de perguntas</h2><div class="list">${OPEN.map(o=>`<details class="li"><summary>${esc(o[1])} ${o[4]?`<span class="chip src">${esc(o[4])}</span>`:''}</summary><p class="sm">${esc(o[2])}</p></details>`).join('')}</div>`;}

/* ================= Caderno de erros ================= */
function vCaderno(){
  const errs=ITEMS.filter(i=>qs(i.id).w>0).sort((a,b)=>(qs(b.id).lw||0)-(qs(a.id).lw||0));
  const open=errs.filter(i=>qs(i.id).b<3);
  main.innerHTML=`<h1>Caderno de erros</h1><p class="mut">Tudo o que você já errou. Uma questão sai daqui quando você acerta ela de novo em momentos diferentes (nível 3 ou mais).</p>
  ${open.length?`<p><button class="btn pri big" data-act="cadgo">Refazer ${Math.min(open.length,20)} erros</button></p>`:''}
  ${errs.length?TRILHAS.filter(t=>errs.some(i=>i.t===t.id)).map(t=>`<h2 style="color:${tcol(t.id)}">${esc(t.titulo)}</h2><div class="list">${errs.filter(i=>i.t===t.id).map(i=>`<div style="opacity:${qs(i.id).b>=3?.55:1}">${itemSummary(i)}</div>`).join('')}</div>`).join(''):'<div class="card"><p style="margin-top:0">Nenhum erro guardado ainda. Quando você errar uma questão, ela aparece aqui para você refazer.</p><div class="row"><button class="btn pri" data-act="quinze">Treinar 15 minutos</button><a class="btn" href="#treino">Treino rápido</a></div></div>'}`;}

/* ================= Laboratório de sequências ================= */
const COD={};(()=>{const b='UCAG',aa='FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG';let k=0;for(const x of b)for(const y of b)for(const z of b)COD[x+y+z]=aa[k++];})();
const AA3={F:'Phe',L:'Leu',S:'Ser',Y:'Tyr',C:'Cys',W:'Trp',P:'Pro',H:'His',Q:'Gln',R:'Arg',I:'Ile',M:'Met',T:'Thr',N:'Asn',K:'Lys',V:'Val',A:'Ala',D:'Asp',E:'Glu',G:'Gly'};
// tabela no formato do slide: 1ª base na linha, 2ª na coluna, 3ª dentro da célula
const comp={A:'T',T:'A',G:'C',C:'G'},compR={A:'U',T:'A',G:'C',C:'G'};
const rnd=(n,al='ACGT')=>Array.from({length:n},()=>al[Math.floor(Math.random()*al.length)]).join('');
let LAB={tab:'comp'};
function vLab(){
  if(window.LABMOD){main.innerHTML='';const cx=document.createElement('div');main.appendChild(cx);LABMOD.render(cx,{premio:ok=>{ST.xp+=ok?8:1;if(ok)ST.combo++;else ST.combo=0;touchDay();save();hud();},esc});return;}
  const tabs=[['comp','Fita complementar'],['trans','Transcrição'],['trad','Tradução'],['tudo','Do gene à proteína']];
  main.innerHTML=`<h1>Laboratório de sequências</h1><p class="mut">Gere quantas sequências quiser. Se travar, abra o passo a passo, entenda, e faça a próxima sozinho.</p>
  <div class="tabs">${tabs.map(t=>`<button class="${LAB.tab===t[0]?'on':''}" data-act="labtab" data-t="${t[0]}">${t[1]}</button>`).join('')}</div><div id="labq" class="qcard"></div>
  <h2>Tabela do código genético</h2><p class="mut sm">Leia a 1ª base na linha, a 2ª na coluna e ache a 3ª dentro da célula. Digite um códon para destacar:</p>
  <input class="ans" id="codsearch" maxlength="3" placeholder="ex.: GGA" style="max-width:200px"><div id="codres" class="sm" style="margin:6px 0"></div>${codonTable()}`;
  moldura('lab');labNew();$('#codsearch').addEventListener('input',e=>{const v=e.target.value.toUpperCase().replace(/T/g,'U').replace(/[^ACGU]/g,'');document.querySelectorAll('.codons span').forEach(s=>s.classList.toggle('hl',v.length===3&&s.dataset.c===v));
   $('#codres').textContent=v.length===3?`${v} → ${COD[v]==='*'?'parada':AA3[COD[v]]+(v==='AUG'?' (início)':'')}`:'';});}
function codonTable(){const b='UCAG';let h='<div class="codons">';for(const x of b)for(const y of b){h+='<div>';for(const z of b){const c=x+y+z,a=COD[c];h+=`<span data-c="${c}" class="${a==='*'?'stop':c==='AUG'?'start':''}">${c} ${a==='*'?'parada':AA3[a]}</span>`}h+='</div>'}return h+'</div>';}
function labNew(){
  const el=$('#labq');const t=LAB.tab;let q,ans,steps;
  if(t==='comp'){const s=rnd(8+Math.floor(Math.random()*4));const c=[...s].map(x=>comp[x]).join('');ans=[...c].reverse().join('');
    q=`<p>Escreva a fita complementar de</p><div class="seq">5′-${s}-3′</div><p class="sm mut">Responda no sentido 5′→3′ (só as letras).</p>`;
    steps=`<ol><li>Pareie letra a letra: ${s} → ${c}</li><li>As pontas ficam ao contrário: 3′-${c}-5′</li><li>Leia de trás para frente: <b>5′-${ans}-3′</b></li></ol>`;}
  else if(t==='trans'){const s=rnd(9+Math.floor(Math.random()*3));ans=[...[...s].map(x=>compR[x]).join('')].reverse().join('');
    q=`<p>A RNA polimerase lê esta fita (a codificante, na linguagem do professor):</p><div class="seq">5′-${s}-3′</div><p class="sm mut">Escreva o RNA no sentido 5′→3′.</p>`;
    steps=`<ol><li>Leitura 3′→5′, então vire a fita: 3′-${[...s].reverse().join('')}-5′</li><li>Pareie com U no lugar de T (A→U, T→A, G→C, C→G): <b>5′-${ans}-3′</b></li><li>Confira: o RNA é antiparalelo à fita lida e não tem T.</li></ol>`;}
  else {const nC=3+Math.floor(Math.random()*3);const sense=Object.keys(COD).filter(c=>COD[c]!=='*');let orf='AUG';const prot=['Met'];
    for(let i=0;i<nC;i++){const c=sense[Math.floor(Math.random()*sense.length)];orf+=c;prot.push(AA3[COD[c]]);}
    const stop=['UAA','UAG','UGA'][Math.floor(Math.random()*3)];orf+=stop;const pre=rnd(2+Math.floor(Math.random()*3),'CGU'),post=rnd(3,'ACGU');
    const mrna=pre+orf+post;ans=prot.join('-');const tri=orf.match(/.{3}/g);
    let li=[];
    if(t==='trad'){q=`<p>Traduza o mRNA:</p><div class="seq">5′-${mrna}-3′</div><p class="sm mut">Use os nomes de 3 letras separados por hífen. Ex.: Met-Phe-Gly</p>`;}
    else{const lida=[...mrna].reverse().map(x=>({A:'T',U:'A',G:'C',C:'G'})[x]).join('');
      q=`<p>Esta é a fita lida pela RNA polimerase (a codificante, na linguagem do professor):</p><div class="seq">5′-${lida}-3′</div><p class="sm mut">Faça o mRNA, ache o AUG e traduza. Responda a proteína (Met-...).</p>`;
      li.push(`Vire a fita lida e pareie com U no lugar de T. mRNA: 5′-${mrna}-3′`);}
    li.push(`Procure o primeiro AUG a partir da ponta 5′: ${pre}<b>AUG</b>…`,`Separe em trincas a partir dele: ${tri.join(' · ')}`,`Traduza até a parada: <b>${ans}</b>. O ${stop} não vira aminoácido; o que vem antes do AUG e depois da parada não é traduzido.`);
    steps='<ol>'+li.map(x=>`<li>${x}</li>`).join('')+'</ol>';}
  LAB.ans=ans;
  el.innerHTML=`${q}<input class="ans" id="labin" autocomplete="off" spellcheck="false"><div class="row" style="margin-top:10px"><button class="btn pri" data-act="labok">Conferir</button><button class="btn" data-act="labnew">Nova sequência</button></div>
   <details><summary>Ver passo a passo</summary>${steps}</details><div class="fbx"></div>`;
  const inp=$('#labin');inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();labCheck();}});}
function labCheck(){const v=$('#labin').value;const el=$('#labq');let ok;
  if(LAB.tab==='comp'||LAB.tab==='trans'){const c=v.toUpperCase().replace(/5[′']?|3[′']?|-|\s/g,'').replace(/[^ACGTU]/g,'');ok=c===LAB.ans;}
  else{const c=norm(v).replace(/[^a-z]/g,' ').trim().split(/\s+/).filter(Boolean).filter(x=>x!=='stop'&&x!=='parada');ok=c.join('-')===norm(LAB.ans);}
  ST.xp+=ok?8:1;if(ok){ST.combo++;}else ST.combo=0;touchDay();save();hud();
  const tip=(!ok&&LAB.tab==='trans'&&/T/i.test(v))?' Lembre: RNA usa U, nunca T.':'';
  el.querySelector('.fbx').innerHTML=`<div class="fb ${ok?'ok':'no'}"><b class="v">${ok?'Certo!':'Ainda não.'}</b>${tip} Resposta: <span class="seq" style="display:inline-block;padding:2px 8px">${LAB.tab==='comp'||LAB.tab==='trans'?'5′-'+LAB.ans+'-3′':LAB.ans}</span>${ok?'':' Abra o passo a passo e tente outra.'}</div>`;}

/* ================= Montagens ================= */
const ORDS=[
 {n:'Insulina: do ribossomo ao sangue',i:['Ribossomo no citosol começa a traduzir o mRNA','Sai o peptídeo sinal e a SRP se liga, pausando a tradução','O ribossomo encaixa no translocador do RER e a proteína entra no lúmen','Dobramento e pontes dissulfeto no RER','Vesícula leva a proteína à face cis do Golgi','Modificação e separação na face trans do Golgi','Armazenada em vesícula secretória','Exocitose quando a glicemia sobe']},
 {n:'Enzima do lisossomo',i:['Tradução começa no citosol e continua no RER','N-glicosilação no lúmen do RER','Vesícula até o Golgi','No Golgi recebe a manose-6-fosfato','Vesícula da rede trans até o endossomo','Chega ao lisossomo e funciona em pH ácido']},
 {n:'DNA polimerase (proteína nuclear)',i:['Gene transcrito no núcleo','mRNA processado e exportado pelo poro','Tradução inteira em ribossomo livre no citosol','Proteína pronta com sinal de localização nuclear','Entra no núcleo pelo poro nuclear']},
 {n:'Do gene ao mRNA maduro',i:['Fatores de transcrição se ligam ao promotor','RNA polimerase II lê a fita 3′→5′','Quepe 5′ colocado durante a transcrição','Splicing remove os íntrons','Clivagem da ponta 3′ e cauda poli-A','mRNA maduro sai pelo poro nuclear']},
 {n:'Fita atrasada',i:['Helicase abre a dupla hélice','Primase faz um primer de RNA','DNA polimerase III estende o primer (fragmento de Okazaki)','DNA polimerase I troca o primer por DNA','DNA ligase une os fragmentos']},
 {n:'Tradução',i:['Subunidade menor, mRNA e tRNA iniciador se juntam no AUG','Entra a subunidade maior','Aminoacil-tRNA entra no sítio A','Formação da ligação peptídica','Translocação: o ribossomo anda um códon','Códon de parada no sítio A e entra o fator de liberação']},
 {n:'LDL: de fora até a digestão',i:['LDL se liga ao receptor na membrana','Endocitose forma uma vesícula (com actina)','Vesícula funde com o endossomo inicial','Receptor volta à membrana (reciclagem)','Carga segue ao endossomo tardio','Lisossomo digere com hidrolases ácidas']}];
let MT={tab:'forq',o:0,sel:[]};
function vMontar(){
  const tabs=[['forq','Forquilha de replicação'],['ord','Ordene os passos'],['mol','Classifique moléculas']];
  main.innerHTML=`<h1>Montagens</h1><p class="mut">Atividades de montar: a prova 2023.1 pediu para nomear as enzimas da forquilha; a 2025.2 pediu para classificar moléculas.</p>
  <div class="tabs">${tabs.map(t=>`<button class="${MT.tab===t[0]?'on':''}" data-act="mttab" data-t="${t[0]}">${t[1]}</button>`).join('')}</div><div id="mtb"></div>`;moldura('montar');
  const b=$('#mtb');
  if(MT.tab==='forq'){const names=FQ.map(f=>f[1]);
    b.innerHTML=`<div class="qcard"><p class="qs">Escreva o nome da enzima em cada número (prova 2023.1).</p><div class="figbox">${FIG.forquilha(false)}</div>
     <div class="lab">${FQ.map(f=>`<label><b>${f[0]}</b><select data-f="${f[0]}"><option value="">escolha…</option>${shuf(names).map(n=>`<option>${n}</option>`).join('')}</select></label>`).join('')}</div>
     <div class="row" style="margin-top:12px"><button class="btn pri" data-act="forqok">Conferir</button><button class="btn" data-act="forqshow">Ver com os nomes</button></div><div class="fbx"></div></div>`;}
  else if(MT.tab==='ord'){const sc=ORDS[MT.o];MT.sel=[];MT.shuf=shuf(sc.i.map((x,i)=>i));
    b.innerHTML=`<div class="row" style="margin-bottom:10px"><select id="ordsel">${ORDS.map((o,i)=>`<option value="${i}" ${i===MT.o?'selected':''}>${esc(o.n)}</option>`).join('')}</select></div>
     <div class="qcard"><p class="qs">${esc(sc.n)}: toque nos passos na ordem certa.</p><div class="ord" id="ordsrc">${MT.shuf.map(i=>`<button class="btn" data-act="ordpick" data-i="${i}">${esc(sc.i[i])}</button>`).join('')}</div>
     <h3>Sua ordem</h3><div class="ord" id="orddst"></div><div class="row" style="margin-top:12px"><button class="btn" data-act="ordundo">Desfazer</button><button class="btn pri" data-act="ordok" id="ordok" disabled>Conferir</button></div><div class="fbx"></div></div>`;
    $('#ordsel').onchange=e=>{MT.o=+e.target.value;vMontar();};drawOrd();}
  else{b.innerHTML=`<div class="card"><p>Como na prova 2025.2: base púrica (R), base pirimídica (M), nucleosídeo (S) ou nucleotídeo (T). Truque: conte os anéis, veja se tem açúcar, veja se tem fosfato.</p>${tableHTML(['Tem…','Então é'],[['só anel(éis) com N, sem açúcar','base: 2 anéis = R, 1 anel = M'],['base + açúcar','nucleosídeo (S)'],['base + açúcar + fosfato(s)','nucleotídeo (T)']])}<button class="btn pri big" data-act="molgo">Classificar 8 moléculas</button></div>`;}}
function drawOrd(){const sc=ORDS[MT.o];$('#orddst').innerHTML=MT.sel.length?MT.sel.map((i,k)=>`<div class="slot" data-k="${k}"><b>${k+1}</b>${esc(sc.i[i])}</div>`).join(''):'<div class="slot"><span class="mut">Toque nos passos acima…</span></div>';
  document.querySelectorAll('#ordsrc button').forEach(x=>{const u=MT.sel.includes(+x.dataset.i);x.classList.toggle('used',u);x.disabled=u;});$('#ordok').disabled=MT.sel.length!==sc.i.length;}

/* ================= Flashcards ================= */
let FC=null;
function vCartoes(){
  const now=NOW();const st=i=>ST.fc['c'+i]||{b:0,d:0};
  const due=CARDS.map((c,i)=>i).filter(i=>st(i).b&&st(i).d<=now).length,nw=CARDS.filter((c,i)=>!st(i).b).length;
  main.innerHTML=`<h1>Flashcards</h1><p class="mut">Olhe a frente, responda em voz alta ou de cabeça, vire e seja honesto. “Errei” volta em 1 minuto; “Fácil” só volta mais tarde.</p>
  <div class="stats" style="grid-template-columns:repeat(3,minmax(0,1fr))"><div class="stat"><b>${CARDS.length}</b><span>cartões</span></div><div class="stat"><b>${due}</b><span>vencidos</span></div><div class="stat"><b>${nw}</b><span>novos</span></div></div>
  <div class="card"><h2 class="csub" style="margin-top:0">Assunto</h2><select id="fct" aria-label="Assunto dos cartões"><option value="">Todos</option>${TRILHAS.map(t=>`<option value="${t.id}">${esc(t.titulo)}</option>`).join('')}</select>
  <p style="margin-top:14px"><button class="btn pri big" data-act="fcgo">Começar (20 cartões)</button></p></div>`;}
function fcStart(t,n){const now=NOW();const st=i=>ST.fc['c'+i]||{b:0,d:0};let idx=CARDS.map((c,i)=>i).filter(i=>!t||CARDS[i][0]===t);
  const due=idx.filter(i=>st(i).b&&st(i).d<=now).sort((a,b)=>st(a).b-st(b).b),nw=shuf(idx.filter(i=>!st(i).b)),rest=idx.filter(i=>st(i).b&&st(i).d>now).sort((a,b)=>st(a).d-st(b).d);
  FC={q:[...due,...nw,...rest].slice(0,n||20),i:0,flip:false};fcDraw();}
function fcStartIds(ids){const q=ids.map(i=>+i.slice(1)).filter(i=>CARDS[i]);if(!q.length)return;FC={q,i:0,flip:false,hoje:true};fcDraw();window.scrollTo(0,0);}
/* ================= Para hoje (chega pelo cartão da página inicial, core/parahoje.js) ================= */
let HJ=null;
function vHoje(){
  /* respostas de perguntas que saíram do site não podem ficar pendentes para sempre */
  let velho=false;Object.entries(ST.q).forEach(([i,s])=>{if(s&&!BYID[i]&&s.b<5){s.b=5;velho=true;}});Object.entries(ST.fc).forEach(([i,s])=>{if(s&&!CARDS[+i.slice(1)]&&s.b){s.b=0;velho=true;}});if(velho)save();
  HJ=HOJE.lista(ST);const its=HJ.q.map(i=>BYID[i]);
  if(its.length)startSession(shuf(its),{title:'Para hoje · Módulo '+MOD.n,hoje:true,again:()=>vHoje()});
  else if(HJ.c.length)fcStartIds(HJ.c);
  else main.innerHTML=`<div class="qwrap" style="text-align:center"><div class="endbig" style="color:var(--ok)">✓</div><h1>Nada para revisar aqui hoje</h1><p class="mut">O que você acertou hoje volta nos próximos dias.</p><div class="row" style="justify-content:center">${hojeSegue()}<a class="btn" href="#inicio">Ir para o Módulo ${MOD.n}</a></div></div>`;}
/* próximo módulo com revisão pendente, ou a volta para a página inicial */
function hojeSegue(){const p=HOJE.modulos().find(x=>x.m.n!==MOD.n&&!x.feito);
  return p?`<a class="btn pri" href="../modulo-${p.m.n}/#hoje">Seguir para o Módulo ${p.m.n}: ${HOJE.resumo(p)} →</a><a class="btn" href="../">Parar por aqui</a>`:'<a class="btn pri" href="../">Revisão de hoje completa. Voltar ao início →</a>';}
function fcDraw(){if(FC&&FC.hoje&&FC.i>=FC.q.length){HOJE.marcar(MOD.n);
    main.innerHTML=`<div class="qwrap" style="text-align:center"><div class="endbig" style="color:var(--ok)">✓</div><h1>Revisão do Módulo ${MOD.n} feita</h1><p class="mut">O que você acertou volta nos próximos dias. O que errou volta mais cedo.</p><div class="fimops">${hojeSegue()}</div></div>`;return;}
  if(!FC||FC.i>=FC.q.length){main.innerHTML=`<div class="qwrap" style="text-align:center"><div class="endbig" style="color:var(--p3)">✓</div><h1>Rodada concluída</h1><div class="row" style="justify-content:center"><button class="btn pri" data-act="fcgo2">Mais 20</button><a class="btn" href="#inicio">Início</a></div></div>`;return;}
  const c=CARDS[FC.q[FC.i]];
  main.innerHTML=`<div class="qwrap"><div class="qtop"><span>Flashcards</span><span>${FC.i+1} de ${FC.q.length}</span></div><div class="pbar"><i style="width:${pct(FC.i/FC.q.length)}%;background:var(--p3)"></i></div>
   <div class="qcard flash${FC.flip?' virado':''}" data-act="fcflip" role="button" tabindex="0"><div>${tchip(c[0])}</div><div class="fr" style="margin-top:12px">${esc(c[1])}</div>${FC.flip?`<div class="bk">${esc(c[2])}</div>`:`<p class="mut sm" style="margin-top:16px">toque para virar${matchMedia('(hover:hover)').matches?' (ou aperte espaço)':''}</p>`}</div>
   ${FC.flip?`<div class="row" style="justify-content:center;margin-top:14px"><button class="btn wrong" data-act="fcg" data-g="0">Errei</button><button class="btn" data-act="fcg" data-g="1">Difícil</button><button class="btn right" data-act="fcg" data-g="2">Fácil</button></div><p style="text-align:center;margin-top:10px">${repBtn('c'+FC.q[FC.i])}</p>`:''}</div>`;}
function fcGrade(g){const id='c'+FC.q[FC.i];const s=ST.fc[id]||{b:0,d:0};
  if(g===0){s.b=1;s.d=NOW()+60e3;}else if(g===1){s.b=Math.max(1,s.b);s.d=NOW()+GAP[Math.max(1,s.b)]/2;}else{s.b=Math.min(5,s.b+1);s.d=NOW()+GAP[s.b];}
  ST.fc[id]=s;ST.xp+=g?4:1;touchDay();contaHoje();save();hud();if(g===0)FC.q.push(FC.q[FC.i]);FC.i++;FC.flip=false;fcDraw();}

/* ================= Lacunas ================= */
let LC={i:0};
function vLacunas(){const L=LACUNAS[LC.i];let k=0;
  const html=esc(L.texto).replace(/\[([^\]|]+)\|([^\]]+)\]/g,(m,a,b)=>{const o=Math.random()<.5;const id=k++;return `<span class="cz" data-z="${id}" data-a="${esc(a)}">${(o?[a,b]:[b,a]).map(x=>`<button data-act="cz" data-v="${esc(x)}">${x}</button>`).join('')}</span>`;});
  main.innerHTML=`<h1>Lacunas</h1><p class="mut">Um texto com palavras faltando, como nas questões de completar das provas. Em cada par, toque na opção certa. Depois confira tudo de uma vez.</p>
  <div class="tabs">${LACUNAS.map((l,i)=>`<button class="${i===LC.i?'on':''}" data-act="lctab" data-i="${i}">${esc(l.titulo)}</button>`).join('')}</div>
  <div class="qcard"><div class="cloze">${html}</div><div class="row" style="margin-top:14px"><button class="btn pri" data-act="lcok">Conferir</button><button class="btn" data-act="lcreset">Recomeçar</button></div><div class="fbx"></div></div>`;}

/* ================= Resumo da véspera ================= */
function vVespera(){main.innerHTML=window.VESPERA?VESPERA():'<h1>Resumo</h1><p class="mut">Em breve.</p>';
  const hs=[...main.querySelectorAll('h2')];if(hs.length>2){hs.forEach((h,i)=>h.id='vs'+i);
   const nav=document.createElement('nav');nav.className='sumario';nav.setAttribute('aria-label','Partes do resumo');
   nav.innerHTML='<span class="xs mut">Ir para:</span>'+hs.map((h,i)=>`<a class="chipb" href="#vespera" data-vs="vs${i}">${esc(h.textContent)}</a>`).join('');
   (main.querySelector('p.mut')||main.querySelector('h1')).after(nav);
   nav.addEventListener('click',e=>{const a=e.target.closest('[data-vs]');if(!a)return;e.preventDefault();const h=document.getElementById(a.dataset.vs);h.scrollIntoView({behavior:'smooth'});h.setAttribute('tabindex','-1');h.focus({preventScroll:true});});}}

/* ================= Ações ================= */
const ACT={
 rever(b){document.body.classList.add('foco');vLicao(b.dataset.t);window.scrollTo(0,0);},
 delab(b){DELAB={t:b.dataset.t,rota:b.getAttribute('href').slice(1)};},
 hojefc(){fcStartIds(HJ?HJ.c:[]);},
 lprev(){if(LS.step>0){LS.step--;drawLicao();}},
 lnext(){const n=TR[LS.id].cards.length;if(LS.step<n-1){LS.step++;drawLicao();window.scrollTo(0,0);}else lessonDone();},
 treinoT(b){const t=b.dataset.t;startSession(pick([t],['vf','fix','mc','mol','open'],10),{title:'Treino: '+TR[t].titulo,trilha:t,again:()=>ACT.treinoT(b)});},
 quinze(){const now=NOW();const ok=i=>!i.les&&i.k!=='open';
   const due=ITEMS.filter(i=>ok(i)&&qs(i.id).s&&qs(i.id).d<=now&&qs(i.id).b<5).sort((a,b)=>qs(a.id).b-qs(b.id).b).slice(0,6);
   let base=TRILHAS.filter(t=>ST.lic[t.id]&&(ST.lic[t.id].done||ST.lic[t.id].step)).map(t=>t.id);if(!base.length)base=[TRILHAS[0].id];
   const fracas=base.sort((a,b)=>mastery(a)-mastery(b)).slice(0,2);
   const resto=pick(fracas,['vf','fix','mc','mol'],12).filter(i=>!due.includes(i));
   startSession(shuf([...due,...resto].slice(0,12)),{title:'Sessão de 15 minutos',quinze:true,again:()=>ACT.quinze()});},
 fc5(){FC_T='';fcStart('',5);},
 revisar(){const now=NOW();const its=ITEMS.filter(i=>qs(i.id).s&&qs(i.id).d<=now&&qs(i.id).b<5).sort((a,b)=>qs(a.id).b-qs(b.id).b).slice(0,20);startSession(shuf(its),{title:'Revisão das vencidas',again:()=>ACT.revisar()});},
 tall(){document.querySelectorAll('[name=tt]').forEach(x=>x.checked=true)},tnone(){document.querySelectorAll('[name=tt]').forEach(x=>x.checked=false)},
 tgo(){readTSel();if(!TSEL.t.length||!TSEL.k.length){toast('Escolha ao menos um assunto e um tipo.');return;}startSession(pick(TSEL.t,TSEL.k,TSEL.n),{title:'Treino rápido',again:()=>ACT.tgo2()});},
 tgo2(){startSession(pick(TSEL.t,TSEL.k,TSEL.n),{title:'Treino rápido',again:()=>ACT.tgo2()});},
 snext(){if(!S)return;if(S.i<S.items.length-1){S.i++;drawS();}else endSession();},
 sexit(){if(S&&S.res.filter(Boolean).length&&S.i>0){endSession();}else{S=null;location.hash='#inicio';go();}},
 redoWrong(){if(LAST)startSession(shuf(LAST.wrong),{title:'Refazendo os erros',again:LAST.again});},
 again(){if(LAST&&LAST.again)LAST.again();},
 prova(b){const a=b.dataset.a;startSession(examItems(a),{title:MOD.prova+' '+a+' · '+TEMA[a],again:()=>ACT.prova(b)});},
 simgo(){startSession(simItems(),{title:'Simulado '+MOD.prova,sim:true,again:()=>ACT.simgo()});},
 fixgo(){startSession(shuf(ITEMS.filter(i=>i.k==='fix')).slice(0,15),{title:'Caça ao erro',again:()=>ACT.fixgo()});},
 fixall(){startSession(shuf(ITEMS.filter(i=>i.k==='fix')),{title:'Caça ao erro (todas)',again:()=>ACT.fixall()});},
 opengo(){startSession(pick(TRILHAS.map(t=>t.id),['open'],8),{title:'Dissertativas',again:()=>ACT.opengo()});},
 openall(){startSession(ITEMS.filter(i=>i.k==='open'),{title:'Dissertativas (todas)',again:()=>ACT.openall()});},
 cadgo(){const its=ITEMS.filter(i=>qs(i.id).w>0&&qs(i.id).b<3).slice(0,20);startSession(shuf(its),{title:'Caderno de erros',again:()=>{location.hash='#caderno';go();}});},
 labtab(b){LAB.tab=b.dataset.t;vLab();},labnew(){labNew();},labok(){labCheck();},
 mttab(b){MT.tab=b.dataset.t;vMontar();},
 forqok(){let ok=0;document.querySelectorAll('[data-f]').forEach(s=>{const f=FQ[+s.dataset.f-1];const r=s.value===f[1];if(r)ok++;s.style.borderColor=r?'var(--ok)':'var(--bad)';s.style.background=r?'var(--oks)':'var(--bads)';});
   const all=ok===FQ.length;ST.xp+=ok*2;touchDay();save();hud();
   document.querySelector('#mtb .fbx').innerHTML=`<div class="fb ${all?'ok':'no'}"><b class="v">${ok}/${FQ.length}</b> ${all?'Forquilha completa.':'Os vermelhos estão trocados. Confira com os nomes e tente de novo.'}</div>`;},
 forqshow(){document.querySelector('#mtb .figbox').innerHTML=FIG.forquilha(true);},
 ordpick(b){MT.sel.push(+b.dataset.i);drawOrd();},ordundo(){MT.sel.pop();drawOrd();},
 ordok(){const sc=ORDS[MT.o];let ok=0;document.querySelectorAll('#orddst .slot').forEach((s,k)=>{const r=MT.sel[k]===k;if(r)ok++;s.classList.add(r?'ok':'no');});
   const all=ok===sc.i.length;ST.xp+=all?15:3;touchDay();save();hud();
   document.querySelector('#mtb .fbx').innerHTML=`<div class="fb ${all?'ok':'no'}"><b class="v">${ok}/${sc.i.length} no lugar certo.</b>${all?'':`<ol class="sm">${sc.i.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>`}<div class="row"><button class="btn" data-act="ordagain">De novo</button><button class="btn" data-act="ordnext">Próximo cenário</button></div></div>`;
   document.querySelectorAll('#ordsrc button').forEach(x=>x.disabled=true);$('#ordok').disabled=true;},
 ordagain(){vMontar();},ordnext(){MT.o=(MT.o+1)%ORDS.length;vMontar();},
 molgo(){startSession(shuf(ITEMS.filter(i=>i.k==='mol')).slice(0,8),{title:'Classifique moléculas',again:()=>ACT.molgo()});},
 fcgo(){const t=($('#fct')||{}).value;FC_T=t;fcStart(t);},fcgo2(){fcStart(FC_T);},
 fcflip(){if(FC&&!FC.flip){FC.flip=true;fcDraw();}},fcg(b){fcGrade(+b.dataset.g);},
 cz(b){const z=b.closest('.cz');if(z.classList.contains('ok')||z.classList.contains('no'))return;z.querySelectorAll('button').forEach(x=>x.classList.toggle('sel',x===b));},
 lctab(b){LC.i=+b.dataset.i;vLacunas();},lcreset(){vLacunas();},
 lcok(){const zs=[...document.querySelectorAll('.cz')];if(!document.querySelector('.cz .sel')){toast('Escolha uma opção em cada par antes de conferir.');return;}let ok=0,emp=0;zs.forEach(z=>{const s=z.querySelector('.sel');if(!s){emp++;z.classList.add('no');z.querySelectorAll('button').forEach(x=>{if(x.dataset.v===z.dataset.a)x.classList.add('sel')});return;}
   const r=s.dataset.v===z.dataset.a;if(r)ok++;else z.querySelectorAll('button').forEach(x=>x.classList.toggle('sel',x.dataset.v===z.dataset.a));z.classList.add(r?'ok':'no');});
   ST.xp+=ok;touchDay();save();hud();
   document.querySelector('.qcard .fbx').innerHTML=`<div class="fb ${ok===zs.length?'ok':'no'}"><b class="v">${ok}/${zs.length}</b> ${emp?`(${emp} em branco) `:''}Os pares em vermelho agora mostram a opção certa.</div>`;}
};
let FC_T='';
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a&&!a.dataset.act&&a.getAttribute('href')===(location.hash||'#inicio')){e.preventDefault();go();return;}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b||b.disabled)return;const f=ACT[b.dataset.act];if(f){if(b.tagName==='A'&&b.dataset.act==='treinoT')e.preventDefault();f(b,e);}});
document.addEventListener('keydown',e=>{if(e.target.matches('input,textarea,select'))return;
  const qc=document.querySelector('#qc')||document.querySelector('#qslot');
  if(qc&&!qc.dataset.done){const k=e.key.toLowerCase();
    if(k==='v'){const b=qc.querySelector('[data-v="1"]');b&&b.click();}
    else if(k==='f'){const b=qc.querySelector('[data-v="0"]');b&&b.click();}
    else if(/^[1-4]$/.test(k)){const b=qc.querySelectorAll('.opt')[+k-1];b&&b.click();}}
  if(e.key==='Enter'){const b=$('#snext')||$('#lnext');if(b&&!b.disabled&&document.activeElement!==b){e.preventDefault();b.click();}}
  if(e.key===' '&&FC&&document.querySelector('.flash')){e.preventDefault();if(!FC.flip)ACT.fcflip();}
  if(LS&&!S&&e.key==='ArrowRight'){const b=$('#lnext');b&&!b.disabled&&b.click();}
  if(LS&&!S&&e.key==='ArrowLeft'){ACT.lprev();}});

go();
}
