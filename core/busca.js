/* Busca do site: trilhas (passo a passo), atividades, questões e flashcards dos quatro módulos.
   O índice é montado na hora a partir dos próprios arquivos licoes.js e questoes.js, então não há nada para atualizar
   quando o conteúdo muda. Os arquivos só são baixados quando o aluno abre a busca pela primeira vez. */
(function(){
const C=window.ATC_CONFIG||{modulos:[]},MOD=window.MOD||null;
const RAIZ=/\/(modulo-\d|painel|perfil)\//.test(location.pathname)?'../':'./';
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LUPA='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg>';
const PRONTOS=C.modulos.filter(m=>m.pronto),COR=Object.fromEntries(C.modulos.map(m=>[m.n,m.cor]));

/* ---------- Texto: sem acento, minúsculo, letras gregas por extenso, índices (H₂O) como números ---------- */
const GREGO={'α':'alfa','β':'beta','γ':'gama','δ':'delta','ω':'omega','µ':'micro','μ':'micro','κ':'kapa','λ':'lambda','⁺':'zpz','+':'zpz'}; /* o + de íon gruda na palavra, para Na⁺ não se confundir com "na" */
const MEMO={};
const letra=ch=>MEMO[ch]!==undefined?MEMO[ch]:(MEMO[ch]=(()=>{if(GREGO[ch])return GREGO[ch];const x=ch.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase();return [...x].map(c=>GREGO[c]||(/[a-z0-9]/.test(c)?c:' ')).join('')||(/\p{M}/u.test(ch)?'':' ');})());
/* texto normalizado, com espaço nas pontas, e a posição de cada letra no original (para destacar o trecho) */
function normal(s){let o=' ';const pos=[0];for(let i=0;i<s.length;i++){const l=letra(s[i]);for(const c of l){if(c===' '&&o[o.length-1]===' ')continue;o+=c;pos.push(i);}}if(o[o.length-1]!==' '){o+=' ';pos.push(s.length);}return {o,pos};}
const limpa=h=>String(h||'').replace(/<br\s*\/?>|<\/(li|p|div|ul|ol)>/g,' ').replace(/<[^>]+>/g,'').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/\s+/g,' ').trim();

/* ---------- Índice ---------- */
let IDX=null,carregando=null;
const TIPO={pega:'Pegadinha do professor',prof:'Como caiu na prova',dia:'No dia a dia'};
/* lê o módulo dentro de um quadro invisível, para as variáveis dele não se misturarem com as da página
   (a regra de segurança do site não deixa executar texto baixado com fetch) */
function lerModulo(n){return new Promise((ok,erro)=>{const q=document.createElement('iframe');q.hidden=true;q.title='';q.setAttribute('aria-hidden','true');q.tabIndex=-1;
  const url=f=>new URL(`${RAIZ}modulo-${n}/${f}.js`,location.href).pathname;
  q.srcdoc=`<!DOCTYPE html><script src="${url('licoes')}"></script><script src="${url('questoes')}"></script>`;
  const fim=setTimeout(()=>{q.remove();erro(new Error('demorou'));},20000);
  q.onload=()=>{clearTimeout(fim);const j=q.contentWindow,w={};['TRILHAS','CARDS','VF','MC','OPEN','FIX'].forEach(k=>{w[k]=j[k]&&JSON.parse(JSON.stringify(j[k]));});q.remove();
    w.TRILHAS&&w.CARDS&&w.VF?ok(w):erro(new Error('modulo '+n));};
  document.body.appendChild(q);});}
function carrega(){if(IDX)return Promise.resolve();if(carregando)return carregando;
  carregando=Promise.all(PRONTOS.map(async m=>{const w=MOD&&MOD.n===m.n&&window.TRILHAS?window:await lerModulo(m.n),n=m.n,out={passos:[],cards:[],qs:[],atv:[]};
    const ent=(a,tit,txt,x)=>{const t=normal(tit),b=normal(txt);a.push(Object.assign({n,tit,txt,t,b},x));};
    w.TRILHAS.forEach((t,ti)=>{      ent(out.passos,t.titulo,t.sub||'',{trilha:t.id,peso:5,onde:`Trilha ${t.id.slice(1)} inteira · ${t.cards.length} passos`,ord:ti*100});
      t.cards.forEach((c,ci)=>{if(c.k==='q')return;let tit,txt,peso=0;const fig=c.k==='fig'||c.k==='img';
        if(c.k==='novo'){tit=limpa(c.w);txt=limpa(c.b);peso=4;}
        else if(c.k==='tab'){tit=limpa(c.h);txt=limpa([c.c.join(' · '),...c.r.map(r=>r.join(': '))].join('. '));}
        else if(fig){tit='Figura';txt=limpa(c.cap);peso=-1;}
        else{tit=limpa(c.h)||TIPO[c.k]||'';txt=limpa(c.b);peso=c.k==='t'?1:0;}
        ent(out.passos,tit,txt,{trilha:t.id,passo:ci,peso,onde:`Trilha ${t.id.slice(1)}, passo ${ci+1}`,ord:ti*100+ci});});});
    w.CARDS.forEach((c,i)=>ent(out.cards,limpa(c[1]),limpa(c[2]),{peso:0,ord:i}));
    const q=(pre,arr,f)=>arr.forEach((v,i)=>out.qs.push({n,id:pre+i,b:normal(f(v))}));
    q('v',w.VF,v=>v[1]);q('m',w.MC,v=>v[1]+' '+v[2].join(' '));q('o',w.OPEN,v=>v[1]);q('x',w.FIX,v=>v[1]);
    ((window.ATIVIDADES||{})[n]||[]).forEach((a,i)=>ent(out.atv,a.nome,a.desc,{rota:a.rota,extra:normal(a.termos),peso:0,ord:i}));
    return out;})).then(L=>{const j=k=>L.flatMap(x=>x[k]);IDX={passos:j('passos'),cards:j('cards'),qs:j('qs'),atv:j('atv')};})
   .finally(()=>{carregando=null;});
  return carregando;}

/* ---------- Procurar ---------- */
const VAZIAS=new Set('a o as os e um uma de da do das dos em no na nos nas que qual quais por para com como se ao aos eh sao'.split(' '));
function termos(q){const bruto=q.trim().split(/\s+/).filter(Boolean);
  if(bruto.length===1&&/^na$/i.test(q.trim())||bruto.includes('Na'))bruto.forEach((p,i)=>{if(/^na$/i.test(p)&&(p==='Na'||bruto.length===1))bruto[i]='Na+';});
  let ps=bruto.filter(p=>!VAZIAS.has(normal(p).o.trim()));if(!ps.length)ps=bruto;
  return [...new Set(ps.flatMap(p=>normal(p).o.trim().split(' ')).filter(Boolean))].map(t=>raiz((SIN.find(s=>s[0].test(t))||[0,t])[1]));}
/* outros nomes para o mesmo assunto */
const SIN=[[/^lipidio/,'lipid'],[/^(triglicer|triacilglicerol)/,'triacilglicer'],[/^adn$/,'dna'],[/^arn$/,'rna']];
/* plural simples: enzimas acha enzima, mutações acha mutação */
function raiz(t){if(t.length<5)return t;const s=semPlural(t);return s.length>5&&/[oa]$/.test(s)?s.slice(0,-1):s;} /* peptídico e peptídica */
function semPlural(t){if(/[co]oes$|[st]oes$/.test(t))return t.slice(0,-3);if(/ais$|eis$|ois$/.test(t))return t.slice(0,-2);return t.endsWith('s')&&!t.endsWith('se')&&!t.endsWith('is')?t.slice(0,-1):t;}
const tem=(o,t,solto)=>o.includes(t.length<=2&&!solto?` ${t} `:` ${t}`);
function nota(e,ts,frase,solto,todos){let s=0,n=0;for(const t of ts){const a=tem(e.t.o,t,solto),b=tem(e.b.o,t,solto)||(e.extra&&tem(e.extra.o,t,solto));if(!a&&!b){if(todos)return 0;continue;}n++;s+=(a?6:0)+(b?2:0);}
  if(!n)return 0;if(ts.length>1){if(e.t.o.includes(' '+frase))s+=6;else if(e.b.o.includes(' '+frase))s+=3;}
  return s+e.peso+(n-1)*4+(MOD&&MOD.n===e.n?1.5:0);}
function procura(q){const ts=termos(q);if(!ts.length)return null;const frase=ts.join(' ');
  const roda=(solto,todos)=>{const f=a=>a.map(e=>[nota(e,ts,frase,solto,todos),e]).filter(x=>x[0]>0).sort((a,b)=>b[0]-a[0]||a[1].n-b[1].n||a[1].ord-b[1].ord).map(x=>x[1]);
    const qs={};IDX.qs.forEach(e=>{if(todos&&ts.every(t=>tem(e.b.o,t,solto)))(qs[e.n]=qs[e.n]||[]).push(e.id);});
    return {ts,solto,passos:f(IDX.passos),cards:f(IDX.cards),atv:f(IDX.atv),qs,parcial:!todos};};
  const cheio=r=>r.passos.length||r.cards.length||r.atv.length||Object.keys(r.qs).length;
  let r=roda(false,true);if(!cheio(r))r=roda(true,true);
  if(!cheio(r)){r.sug=sugere(q);if(ts.length>1&&!r.sug){const p=roda(false,false);if(cheio(p))r=p;}}
  r.vazio=!cheio(r);return r;}
/* erro de digitação: a palavra conhecida mais parecida */
let VOC=null;
function vocab(){if(VOC)return VOC;VOC=new Map();[...IDX.passos,...IDX.cards,...IDX.atv].forEach(e=>(e.tit+' '+e.txt).split(/[^\p{L}\p{N}]+/u).forEach(p=>{if(p.length<4)return;const k=normal(p).o.trim();const x=VOC.get(k);if(x)x[1]++;else VOC.set(k,[p.toLowerCase(),1]);}));return VOC;}
function dist(a,b,max){if(Math.abs(a.length-b.length)>max)return 9;let p=Array.from({length:b.length+1},(_,i)=>i),pp=null;for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++){c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));if(pp&&i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])c[j]=Math.min(c[j],pp[j-2]+1);}pp=p;p=c;}return p[b.length];}
function sugere(q){let mudou=false;const V=vocab();const ps=q.trim().split(/\s+/).map(p=>{const k=normal(p).o.trim();if(k.length<4||k.includes(' '))return p;const r=raiz(k);for(const v of V.keys())if(v.startsWith(r))return p;
    const max=k.length>=8?2:1;let m=null;V.forEach(([orig,n],v)=>{const d=dist(k,v,max);if(d<=max&&(!m||d<m[0]||d===m[0]&&n>m[1]))m=[d,n,orig];});if(m){mudou=true;return m[2];}return p;});
  return mudou?ps.join(' '):null;}

/* ---------- Trecho com a palavra destacada ---------- */
function marca(s,N,ts,solto,tam){const ach=[];ts.forEach(t=>{const alvo=t.length<=2&&!solto?` ${t} `:` ${t}`;let i=-1;while((i=N.o.indexOf(alvo,i+1))>=0){let f=i+1+t.length;while(N.o[f]&&N.o[f]!==' ')f++;ach.push([N.pos[i+1],(N.pos[f-1]||0)+1]);}});
  ach.sort((a,b)=>a[0]-b[0]);let ini=0,fim=s.length;
  if(tam&&s.length>tam){const p=ach.length?ach[0][0]:0;ini=Math.max(0,p-45);if(ini>0){const e=s.indexOf(' ',ini);if(e>0&&e<p)ini=e+1;}fim=Math.min(s.length,ini+tam);if(fim<s.length){const e=s.lastIndexOf(' ',fim);if(e>ini)fim=e;}}
  let h=ini>0?'… ':'',at=ini;ach.forEach(([a,b])=>{if(a<at||a>=fim)return;b=Math.min(b,fim);h+=esc(s.slice(at,a))+'<mark>'+esc(s.slice(a,b))+'</mark>';at=b;});
  return h+esc(s.slice(at,fim))+(fim<s.length?' …':'');}

/* ---------- Tela ---------- */
let el=null,R=null,MAIS={},volta=null,tmr=null;
const selo=n=>`<span class="bmod" style="--mc:${COR[n]}">Módulo ${n}</span>`;
const link=(n,h)=>MOD&&MOD.n===n?'#'+h:`${RAIZ}modulo-${n}/#${h}`;
const EX=['KM','ômega-3','tampão','splicing','hemoglobina'];
function bloco(k,tit,itens,max,f){if(!itens.length)return '';const n=MAIS[k]?itens.length:Math.min(max,itens.length);
  return `<section class="bsec" id="bs-${k}"><h3>${tit} <span class="mut">${itens.length}</span></h3><ul>${itens.slice(0,n).map(x=>`<li>${f(x)}</li>`).join('')}</ul>${n<itens.length?`<button type="button" class="btn sm" data-bmais="${k}">Mostrar mais ${itens.length-n}</button>`:''}</section>`;}
function pintaRes(){const box=el.querySelector('#bres'),q=el.querySelector('#bq').value.trim(),st=el.querySelector('#bst');
  if(q.length<2){R=null;st.textContent='';box.innerHTML=`<p class="mut">Digite uma palavra da matéria. A busca olha os ${PRONTOS.length===1?'conteúdos do módulo':PRONTOS.length+' módulos'} de uma vez.</p><div class="bex"><span class="sm mut">Por exemplo:</span>${EX.map(x=>`<button type="button" class="chipb" data-bq="${x}">${x}</button>`).join('')}</div>`;return;}
  if(!IDX)return;
  R=procura(q);if(!R){box.innerHTML='';return;}
  const m=(s,N,t)=>marca(s,N,R.ts,R.solto,t),nq=Object.values(R.qs).reduce((s,x)=>s+x.length,0);
  if(R.vazio){st.textContent='Nada encontrado.';box.innerHTML=`<p><b>Nada encontrado para “${esc(q)}”.</b></p>${R.sug?`<p>Você quis dizer <button type="button" class="chipb" data-bq="${esc(R.sug)}">${esc(R.sug)}</button>?</p>`:'<p class="mut">Tente uma palavra só, ou o nome do jeito que aparece na aula.</p>'}`;return;}
  st.textContent=`${R.passos.length+R.cards.length+R.atv.length+nq} resultados.`;
  box.innerHTML=(R.parcial?'<p class="mut">Nada tem todas essas palavras juntas. Estes têm parte delas:</p>':'')
   +atalhos([['p','Trilhas',R.passos.length],['a','Prática',R.atv.length],['q','Questões',nq],['c','Flashcards',R.cards.length]])
   +bloco('p','Nas trilhas',R.passos,5,e=>`<a class="bit" href="${link(e.n,e.passo==null?'licao-'+e.trilha:`passo-${e.trilha}-${e.passo+1}`)}"${e.passo!=null&&MOD&&MOD.n===e.n?` data-bpasso="${e.trilha}:${e.passo}"`:''}><span class="bmeta">${selo(e.n)}${esc(e.onde)}</span><b>${m(e.tit,e.t)}</b><span class="btx">${m(e.txt,e.b,130)}</span></a>`)
   +bloco('a','Para testar na prática',R.atv,3,e=>`<a class="bit" href="${link(e.n,e.rota)}"><span class="bmeta">${selo(e.n)}${e.rota.startsWith('lab')?'Laboratório':'Montagens'}</span><b>${m(e.tit,e.t)}</b><span class="btx">${m(e.txt,e.b)}</span></a>`)
   +(nq?`<section class="bsec" id="bs-q"><h3>Questões <span class="mut">${nq}</span></h3><ul>${Object.entries(R.qs).sort((a,b)=>(MOD?(+b[0]===MOD.n)-(+a[0]===MOD.n):0)||b[1].length-a[1].length).map(([n,ids])=>`<li><a class="bit" href="${link(+n,'questoes-'+ids.slice(0,20).join('.'))}"><span class="bmeta">${selo(+n)}Provas antigas e treino</span><b>Treinar ${ids.length>20?'20 das '+ids.length:ids.length} ${ids.length===1?'questão':'questões'} com “${esc(q)}”</b></a></li>`).join('')}</ul></section>`:'')
   +bloco('c','Flashcards',R.cards,4,e=>`<details class="bit"><summary><span class="bmeta">${selo(e.n)}Toque para ver a resposta</span><b>${m(e.tit,e.t)}</b></summary><p>${m(e.txt,e.b)}</p></details>`);}
/* atalhos para cada grupo de resultados, para não rolar a lista toda no celular */
function atalhos(L){L=L.filter(x=>x[2]);return L.length<2?'':`<div class="bat" role="group" aria-label="Ir para">${L.map(([k,t,n])=>`<button type="button" class="chipb" data-bir="${k}">${t} <span class="mut">${n}</span></button>`).join('')}</div>`;}
function falhou(){el.querySelector('#bres').innerHTML='<p><b>Não deu para carregar a busca.</b> Confira a internet e tente de novo.</p><button type="button" class="btn" data-btenta="1">Tentar de novo</button>';}
function mostra(q){if(el)return;volta=document.activeElement;MAIS={};
  el=document.createElement('div');el.className='busca';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','Buscar no site');
  el.innerHTML=`<div class="bbox"><form class="btopo" role="search">${LUPA}<input id="bq" type="search" enterkeyhint="search" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="O que você procura?" placeholder="O que você procura?"><button type="button" class="btn sm" data-bx="1">Fechar</button></form><p id="bst" class="sr" role="status"></p><div id="bres"></div></div>`;
  document.body.appendChild(el);document.documentElement.classList.add('semrolar');
  const inp=el.querySelector('#bq');inp.value=q||'';inp.focus();pintaRes();
  const pega=()=>{if(!IDX&&inp.value.trim().length>=2)el.querySelector('#bres').innerHTML='<p class="mut">Procurando…</p>';carrega().then(()=>{if(el&&inp.value.trim().length>=2)pintaRes();}).catch(()=>{if(el)falhou();});};pega();
  inp.addEventListener('input',()=>{clearTimeout(tmr);tmr=setTimeout(()=>{if(!el)return;MAIS={};el.scrollTop=0;try{history.replaceState({busca:inp.value},'')}catch(e){}pintaRes();if(!IDX&&!carregando)pega();},120);});
  el.querySelector('form').addEventListener('submit',e=>{e.preventDefault();inp.blur();});
  el.addEventListener('click',e=>{if(e.target===el||e.target.closest('[data-bx]')){fecha();return;}
    const bq=e.target.closest('[data-bq]');if(bq){inp.value=bq.dataset.bq;inp.dispatchEvent(new Event('input'));inp.focus();return;}
    const mb=e.target.closest('[data-bmais]');if(mb){const sec=mb.closest('.bsec'),n=sec.querySelectorAll('li').length,k=mb.dataset.bmais;const i=[...el.querySelectorAll('.bsec')].indexOf(sec);MAIS[k]=true;pintaRes();const li=el.querySelectorAll('.bsec')[i].querySelectorAll('li')[n];const f=li&&li.querySelector('a,summary');f&&f.focus({preventScroll:true});return;}
    const ir=e.target.closest('[data-bir]');if(ir){const s=el.querySelector('#bs-'+ir.dataset.bir);s.scrollIntoView();const f=s.querySelector('a,summary');f&&f.focus({preventScroll:true});return;}
    if(e.target.closest('[data-btenta]')){pega();return;}
    const l=e.target.closest('a.bit');if(l&&!l.dataset.bpasso&&!e.ctrlKey&&!e.metaKey){if(l.hash.startsWith('#passo-'))try{sessionStorage.setItem('atc-da-busca','1')}catch(x){}if(MOD&&l.getAttribute('href')===location.hash)fecha();}
    /* passo do módulo em que o aluno já está: abre por cima da busca, sem sair do lugar */
    const p=e.target.closest('[data-bpasso]');if(p&&window.ATC&&ATC.abrirPasso&&!e.ctrlKey&&!e.metaKey){e.preventDefault();const [t,i]=p.dataset.bpasso.split(':');ATC.abrirPasso(t,+i);}});
  /* os atalhos de teclado das questões não podem reagir ao que acontece aqui dentro */
  el.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape'){e.preventDefault();fecha();return;}
    if(e.key==='Tab'){const f=[...el.querySelectorAll('input,button,a[href],summary')].filter(x=>x.offsetParent);const a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus();}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus();}}});}
function some(){if(!el)return;clearTimeout(tmr);el.remove();el=null;document.documentElement.classList.remove('semrolar');if(volta&&document.contains(volta))try{volta.focus({preventScroll:true})}catch(e){}}
/* A busca entra no histórico: o botão Voltar do celular fecha a busca, e voltar de um resultado traz a busca de novo. */
function abre(q){if(el)return;try{history.pushState({busca:q||''},'')}catch(e){}mostra(q);}
function fecha(){if(history.state&&history.state.busca!=null)history.back();else some();}
window.addEventListener('popstate',e=>{if(e.state&&e.state.busca!=null){some();mostra(e.state.busca);}else some();});
window.BUSCA={abrir:abre,procurar:async q=>{await carrega();return procura(q);}};

function monta(){const top=document.querySelector('.topin'),t=document.getElementById('btnTema');
  if(top&&!document.getElementById('btnBusca')){const b=document.createElement('button');b.type='button';b.id='btnBusca';b.className='iconbtn';b.innerHTML=LUPA;b.title='Buscar (tecla /)';b.setAttribute('aria-label','Buscar no site');b.onclick=()=>abre();
    if(t)t.before(b);else top.appendChild(b);}
  document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('[data-busca]'))abre();});
  document.addEventListener('keydown',e=>{if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!el&&!e.target.matches('input,textarea,select')&&!document.querySelector('.modal')&&!document.body.classList.contains('prova')){e.preventDefault();abre();}});
  if(history.state&&history.state.busca!=null)mostra(history.state.busca);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',monta);else monta();
})();
