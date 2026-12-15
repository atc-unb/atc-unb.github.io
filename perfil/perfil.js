/* Meu perfil: progresso e estatísticas do aluno em todos os módulos.
   Usa o progresso deste navegador e, com login, o que está salvo na conta. */
(function(){
const C=window.ATC_CONFIG,main=document.getElementById('main');
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pct=x=>Math.round(x*100);
const W=[0,.25,.5,.75,.9,1];
const dk=d=>{d=d||new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const LV=m=>m===0?['Não começou','var(--mut)']:m<.3?['Começando','var(--bad)']:m<.6?['Aprendendo','var(--warn)']:m<.85?['Quase lá','var(--p1)']:['Dominado','var(--ok)'];
const prontos=C.modulos.filter(m=>m.pronto);

/* conteúdo de cada módulo: qual questão pertence a qual trilha */
function carregarScript(src){return new Promise((ok,erro)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>erro(new Error(src));document.head.appendChild(s);});}
const CACHE={};
async function conteudo(n){if(CACHE[n])return CACHE[n];
  ['VF','FIX','MC','OPEN','MOLS','TRILHAS','PARTES','CARDS','MOD'].forEach(k=>{window[k]=undefined;});
  for(const f of ['modulo.js','licoes.js','questoes.js','figuras.js'])await carregarScript(`../modulo-${n}/${f}`);
  const T={};const add=(id,t)=>{T[id]=t;};
  (window.VF||[]).forEach((v,i)=>add('v'+i,v[0]));(window.FIX||[]).forEach((f,i)=>add('x'+i,f[0]));
  (window.MC||[]).forEach((m,i)=>add('m'+i,m[0]));(window.OPEN||[]).forEach((o,i)=>add('o'+i,o[0]));
  (window.MOLS||[]).forEach((m,i)=>add('mol'+i,'t1'));
  const trilhas=(window.TRILHAS||[]).map(t=>({id:t.id,titulo:t.titulo,parte:t.parte}));
  (window.TRILHAS||[]).forEach(tr=>tr.cards.forEach((c,ci)=>{if(c.k==='q')add('L'+tr.id+'_'+ci,tr.id);}));
  const porT={};Object.keys(T).forEach(id=>{(porT[T[id]]=porT[T[id]]||[]).push(id);});
  return CACHE[n]={T,porT,trilhas,titulo:(window.MOD||{}).titulo||''};}

/* progresso: o mais recente entre este navegador e a conta */
function local(n,uid){try{const s=JSON.parse(localStorage.getItem('atc-m'+n+'-v1')||'null');if(!s||typeof s!=='object')return null;
  if(s.uid&&uid&&s.uid!==uid)return null;return s;}catch(e){return null}}
function escolher(a,b){if(!a)return b;if(!b)return a;return (b.ts||0)>(a.ts||0)?b:a;}

async function todas(uid){const sb=NUVEM.sb;let out=[],de=0;const passo=1000;
  for(;;){const {data,error}=await sb.from('respostas').select('modulo,ok,criado_em').eq('user_id',uid).range(de,de+passo-1);
    if(error)throw error;out=out.concat(data||[]);if(!data||data.length<passo)break;de+=passo;}
  return out;}

function calcular(st,K){const q=st.q||{};let resp=0,tot=0,ok=0;
  Object.values(q).forEach(s=>{if(s&&s.s){resp++;tot+=s.s;ok+=s.c||0;}});
  const trilhas=K?K.trilhas.map(t=>{const ids=K.porT[t.id]||[];let m=0,seen=0,tt=0,oo=0;
    ids.forEach(id=>{const s=q[id];if(s){m+=W[s.b|0]||0;if(s.s){seen++;tt+=s.s;oo+=s.c||0;}}});
    return {id:t.id,titulo:t.titulo,dom:ids.length?m/ids.length:0,seen,n:ids.length,acc:tt?oo/tt:null,feita:!!(st.lic&&st.lic[t.id]&&st.lic[t.id].done)};}):[];
  const feitas=K?trilhas.filter(t=>t.feita).length:Object.values(st.lic||{}).filter(x=>x&&x.done).length;
  const ontem=new Date();ontem.setDate(ontem.getDate()-1);
  const seq=(st.last===dk()||st.last===dk(ontem))?(st.days||0):0;
  const sims=Array.isArray(st.sims)?st.sims:[];
  return {resp,tot,ok,acc:tot?ok/tot:null,trilhas,feitas,total:K?K.trilhas.length:null,dom:trilhas.length?trilhas.reduce((a,t)=>a+t.dom,0)/trilhas.length:0,
    xp:st.xp||0,seq,recorde:st.best||0,sims:sims.length,melhor:sims.length?Math.max(...sims.map(s=>s.nota||0)):null,ultimo:sims.length?sims[sims.length-1]:null};}

function barra(v,cor){return `<div class="bar"><i style="width:${pct(v)}%;background:${cor||'var(--p1)'}"></i></div>`;}
const num=x=>String(x).replace('.',',');

async function iniciar(){
  const u=NUVEM.user;const uid=u&&u.id;
  main.innerHTML='<p class="mut">Montando suas estatísticas…</p>';
  const nuvem={};let perfil=null,resp=null,erroNuvem=false;
  if(u){try{const sb=NUVEM.sb;
      const [p,g]=await Promise.all([sb.from('perfis').select('criado_em').eq('id',uid).maybeSingle(),sb.from('progresso').select('modulo,estado').eq('user_id',uid)]);
      perfil=p.data||null;(g.data||[]).forEach(r=>{nuvem[r.modulo]=r.estado;});
      resp=await todas(uid);}catch(e){erroNuvem=true;}}
  const mods=[];
  for(const m of C.modulos){if(!m.pronto){mods.push({m});continue;}
    let K=null;try{K=await conteudo(m.n);}catch(e){}
    const st=escolher(local(m.n,uid),nuvem[m.n]);mods.push({m,K,st,c:st?calcular(st,K):null});}
  desenhar(u,perfil,resp,mods,erroNuvem);}

function desenhar(u,perfil,resp,mods,erroNuvem){
  const com=mods.filter(x=>x.c);const soma=k=>com.reduce((a,x)=>a+(x.c[k]||0),0);
  const tot=soma('tot'),ok=soma('ok'),feitas=soma('feitas'),totalT=mods.filter(x=>x.K).reduce((a,x)=>a+x.K.trilhas.length,0);
  const seq=Math.max(0,...com.map(x=>x.c.seq)),sims=soma('sims');
  const melhor=com.map(x=>x.c.melhor).filter(x=>x!=null);
  const nome=u?(NUVEM.nome||u.email):'Visitante';const ini=(nome||'?').trim().charAt(0).toUpperCase();
  const desde=perfil&&perfil.criado_em?new Date(perfil.criado_em).toLocaleDateString('pt-BR',{day:'numeric',month:'long',year:'numeric'}):null;

  let h=`<div class="phead"><span class="big" aria-hidden="true">${esc(ini)}</span><div><h1>${esc(nome)}</h1>
    <div class="mut sm">${u?`${esc(u.email)}${desde?' · na plataforma desde '+desde:''}`:'Sem login: o progresso abaixo está só neste navegador.'}</div></div></div>`;
  if(!u&&NUVEM.ativo)h+=`<div class="card" style="margin:12px 0"><p style="margin-top:0">Entre com o Google para guardar o progresso na sua conta, continuar em outro aparelho e ver o histórico dos seus dias de estudo.</p><button class="btn pri" data-entrar>Entrar com Google</button></div>`;
  if(erroNuvem)h+=`<p class="mut sm">Não consegui buscar os dados da sua conta agora. Mostrando o que está neste navegador.</p>`;

  h+=`<div class="kpis k3">
    <div class="kpi"><b>${soma('xp')}</b><span>pontos de experiência (XP)</span></div>
    <div class="kpi"><b>${soma('resp')}</b><span>questões diferentes respondidas</span></div>
    <div class="kpi"><b>${tot?pct(ok/tot)+'%':'–'}</b><span>de acerto em ${tot} ${tot===1?'tentativa':'tentativas'}</span></div>
    <div class="kpi"><b>${feitas}/${totalT||'–'}</b><span>trilhas concluídas</span></div>
    <div class="kpi"><b>${seq} ${seq===1?'dia':'dias'}</b><span>seguidos estudando</span></div>
    <div class="kpi"><b>${sims?num(Math.max(...melhor)):'–'}</b><span>${sims?`melhor nota em ${sims} ${sims===1?'simulado':'simulados'}`:'nenhum simulado ainda'}</span></div></div>`;

  const breve=mods.filter(x=>!x.m.pronto);
  h+=`<h2>Por módulo</h2><div class="pmods">${mods.filter(x=>x.m.pronto).map(x=>{const m=x.m;
    const c=x.c;const lv=LV(c?c.dom:0);
    return `<div class="pmod" style="--mc:${esc(m.cor)}"><b>Módulo ${m.n} · P${m.n}</b><span class="sm mut" style="margin-top:-6px">${esc(m.nome)}</span>
      ${barra(c?c.dom:0,lv[1])}<span class="sm" style="color:${lv[1]};font-weight:600;margin-top:-4px">${lv[0]} · ${pct(c?c.dom:0)}% de domínio</span>
      <div class="lin"><span>Trilhas concluídas</span><b>${c?c.feitas:0}/${x.K?x.K.trilhas.length:'–'}</b></div>
      <div class="lin"><span>Questões respondidas</span><b>${c?c.resp:0}</b></div>
      <div class="lin"><span>Acerto</span><b>${c&&c.acc!=null?pct(c.acc)+'%':'–'}</b></div>
      <div class="lin"><span>Simulados</span><b>${c&&c.sims?`${c.sims} · melhor ${num(c.melhor)}`:'nenhum'}</b></div>
      <a class="btn sm ${c&&c.resp?'':'pri'}" href="../modulo-${m.n}/">${c&&(c.resp||c.feitas)?'Continuar o módulo':'Começar o módulo'} →</a></div>`;}).join('')}</div>
  ${breve.length?`<div class="breve"><span class="sm mut">Em breve:</span>${breve.map(x=>`<span class="bchip" style="--mc:${esc(x.m.cor)}"><i>${x.m.n}</i>${esc(x.m.nome)}</span>`).join('')}</div>`:''}`;

  /* pontos fortes e fracos, por módulo pronto */
  mods.filter(x=>x.K&&x.c).forEach(x=>{const tr=x.c.trilhas,vistas=tr.filter(t=>t.seen);
    const fortes=vistas.slice().sort((a,b)=>b.dom-a.dom).filter(t=>t.dom>0).slice(0,3);
    const fracas=tr.filter(t=>!fortes.includes(t)).sort((a,b)=>(a.seen?0:1)-(b.seen?0:1)||a.dom-b.dom).slice(0,3);
    const linha=t=>`<a class="trow tl" href="../modulo-${x.m.n}/#licao-${t.id}"><span>${esc(t.titulo)}</span>${barra(t.dom,LV(t.dom)[1])}<span class="sm" style="text-align:right;font-weight:700;color:${LV(t.dom)[1]}">${pct(t.dom)}%</span></a>`;
    h+=`<h2>Módulo ${x.m.n}: onde você está</h2>
    <div class="cols2"><div class="card"><h3 style="margin-top:0">Mais firme</h3>${fortes.length?`<div class="tlist">${fortes.map(linha).join('')}</div>`:'<p class="mut sm">Responda algumas questões para aparecer aqui.</p>'}</div>
    <div class="card"><h3 style="margin-top:0">Para revisar primeiro</h3><div class="tlist">${fracas.map(linha).join('')}</div>
     <p class="xs mut" style="margin-bottom:0">Trilhas que você ainda não começou entram aqui também.</p></div></div>
    <details><summary>Domínio em todas as ${tr.length} trilhas</summary><div class="tlist" style="margin-top:10px">${tr.map(t=>`<div class="trow"><span>${esc(t.titulo)}${t.feita?' <span style="color:var(--ok)" title="trilha concluída">✓</span>':''}</span>${barra(t.dom,LV(t.dom)[1])}<span class="xs mut" style="text-align:right">${pct(t.dom)}%</span></div>`).join('')}</div>
    <p class="xs mut">O domínio sobe quando você acerta a mesma ideia em dias diferentes, do mesmo jeito que no início do módulo.</p></details>`;});

  /* dias de estudo */
  h+=`<h2>Dias de estudo</h2>`;
  if(resp){const porDia={};resp.forEach(r=>{const k=dk(new Date(r.criado_em));porDia[k]=(porDia[k]||0)+1;});
    const hoje=new Date();hoje.setHours(0,0,0,0);const seg=(hoje.getDay()+6)%7;const ini=new Date(hoje);ini.setDate(hoje.getDate()-seg-28);
    let cel='';for(let i=0;i<35;i++){const d=new Date(ini);d.setDate(ini.getDate()+i);const k=dk(d),n=porDia[k]||0;
      if(d>hoje){cel+='<i style="visibility:hidden"></i>';continue;}
      const l=n===0?'':n<10?'l1':n<30?'l2':'l3';
      cel+=`<i class="${l}${k===dk(hoje)?' hoje':''}" title="${d.toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit'})}: ${n} ${n===1?'resposta':'respostas'}"></i>`;}
    const dias=Object.keys(porDia).length;const ult=resp.length?resp.map(r=>r.criado_em).sort().pop():null;
    h+=`<div class="card diasbox"><div class="heatwrap"><div class="heatlbl"><span>S</span><span>T</span><span>Q</span><span>Q</span><span>S</span><span>S</span><span>D</span></div><div class="heat">${cel}</div></div><div class="diastx">
      <p class="sm" style="margin-top:0">Últimas 5 semanas. ${dias} ${dias===1?'dia':'dias'} com estudo e ${resp.length} ${resp.length===1?'resposta':'respostas'} salvas na conta${ult?`. Última vez: ${new Date(ult).toLocaleDateString('pt-BR',{day:'numeric',month:'long'})}`:''}.</p>
      <p class="xs mut" style="margin-bottom:0">Quanto mais forte a cor, mais questões você respondeu no dia. No computador, passe o mouse sobre um dia para ver o número.</p></div></div>`;}
  else h+=`<p class="mut sm">${u?'Não foi possível carregar o histórico agora.':'Com login, aparece aqui um calendário com os dias em que você estudou.'}</p>`;

  /* apagar o próprio progresso */
  h+=`<h2>Começar do zero</h2><div class="card zerar" id="zerar"><p style="margin-top:0">Apaga o seu progresso de um módulo, de alguns ou de todos: trilhas, respostas, XP, simulados, flashcards e caderno de erros. Você escolhe quais no próximo passo.${u?' O que for apagado some da sua conta e dos números que a monitoria vê no painel.':' O que for apagado some deste navegador.'}</p>
    <button class="btn perigo" data-zerar="1">Apagar meu progresso</button></div>`;
  h+=`<p class="pgfoot">${u?'Esses números juntam o que está salvo na sua conta e neste navegador. ':''}<a href="../privacidade.html">Como seus dados são usados</a>.</p>`;
  main.innerHTML=h;
  const b=main.querySelector('[data-entrar]');if(b)b.onclick=()=>{const e=document.getElementById('btnEntrar');e&&e.click();};
  const z=main.querySelector('#zerar');const prontos=C.modulos.filter(m=>m.pronto);let escolha=[];
  const nomeEsc=()=>escolha.length===prontos.length?'de todos os módulos':escolha.length===1?`do Módulo ${escolha[0]}`:`dos Módulos ${escolha.slice(0,-1).join(', ')} e ${escolha[escolha.length-1]}`;
  const passo1=()=>{z.innerHTML=`<p style="margin-top:0"><b>O que você quer apagar?</b></p>
    <div class="zops" role="group" aria-label="Módulos para apagar"><label class="zop ztodos"><input type="checkbox" data-ztodos> <span><b>Todos os módulos</b></span></label>
    ${prontos.map(m=>`<label class="zop" style="--mc:${m.cor}"><input type="checkbox" data-zm="${m.n}"${escolha.includes(m.n)?' checked':''}> <span><b>Módulo ${m.n}</b> · ${esc(m.nome)}</span></label>`).join('')}</div>
    <div class="row" style="margin-top:12px"><button class="btn perigo" data-zerar="conf" disabled>Continuar</button><button class="btn" data-zerar="nao">Cancelar</button></div>`;
    const sync=()=>{escolha=[...z.querySelectorAll('[data-zm]:checked')].map(x=>+x.dataset.zm);z.querySelector('[data-ztodos]').checked=escolha.length===prontos.length;z.querySelector('[data-zerar=conf]').disabled=!escolha.length;};
    z.querySelectorAll('[data-zm]').forEach(x=>x.onchange=sync);
    z.querySelector('[data-ztodos]').onchange=e=>{z.querySelectorAll('[data-zm]').forEach(x=>x.checked=e.target.checked);sync();};
    sync();z.querySelector('input').focus();};
  z.addEventListener('click',async e=>{const t=e.target.closest('[data-zerar]');if(!t)return;const v=t.dataset.zerar;
    if(v==='1'){escolha=[];passo1();return;}
    if(v==='voltar'){passo1();return;}
    if(v==='conf'){z.innerHTML=`<p style="margin-top:0"><b>Você realmente quer apagar todo o seu progresso ${nomeEsc()}?</b></p><p class="sm">Isso não tem volta. Trilhas, respostas, XP, simulados, flashcards e caderno de erros ${escolha.length===1?'desse módulo':'desses módulos'} começam do zero${u?', neste aparelho, na sua conta e no painel da monitoria':' neste navegador'}.${escolha.length<prontos.length?' Os outros módulos ficam como estão.':''}</p>
      <div class="row"><button class="btn perigo" data-zerar="sim">Sim, apagar</button><button class="btn" data-zerar="voltar">Voltar</button></div>`;z.querySelector('[data-zerar=voltar]').focus();return;}
    if(v==='nao'){iniciar();return;}
    if(v==='sim'){z.querySelectorAll('button').forEach(x=>x.disabled=true);z.insertAdjacentHTML('beforeend','<p class="sm mut" style="margin-bottom:0">Apagando…</p>');
      const qual=nomeEsc();const erro=await apagarProgresso(u,escolha);
      if(erro){z.innerHTML=`<p style="margin-top:0"><b>Não deu certo apagar na sua conta.</b> ${esc(erro)}</p><p class="sm">Confira a internet e tente de novo.</p><button class="btn" data-zerar="nao">Voltar</button>`;return;}
      await iniciar();const zz=main.querySelector('#zerar');if(zz)zz.innerHTML=`<p style="margin:0"><b>Pronto, seu progresso ${qual} foi apagado.</b> Você pode começar de novo pela trilha 1.</p>`;}});}

async function apagarProgresso(u,mods){
  if(u&&NUVEM.sb){try{for(const n of mods){
    let r=await NUVEM.sb.from('respostas').delete().eq('user_id',u.id).eq('modulo',n);if(r.error)return r.error.message;
    r=await NUVEM.sb.from('progresso').delete().eq('user_id',u.id).eq('modulo',n);if(r.error)return r.error.message;}}catch(e){return e.message||String(e);}}
  try{mods.forEach(n=>localStorage.removeItem('atc-m'+n+'-v1'));
    const o=JSON.parse(localStorage.getItem('atc-onde')||'null');if(o&&mods.includes(o.m))localStorage.removeItem('atc-onde');
    const f=JSON.parse(localStorage.getItem('atc-fila')||'[]');if(Array.isArray(f)){const g=f.filter(r=>!mods.includes(r.modulo));if(g.length)localStorage.setItem('atc-fila',JSON.stringify(g));else localStorage.removeItem('atc-fila');}}catch(e){}
  return null;}

/* espera o login terminar de carregar e redesenha se a pessoa entrar ou sair */
let ultimo=null;
window.PERFIL_REDRAW=()=>iniciar().catch(()=>{});
function vigia(){if(!window.NUVEM||!NUVEM.pronto)return;const k=NUVEM.user?NUVEM.user.id:'';if(k!==ultimo){ultimo=k;iniciar().catch(e=>{main.innerHTML=`<p>Não consegui montar o perfil: ${esc(e.message)}</p>`;});}}
setInterval(vigia,400);vigia();
})();
