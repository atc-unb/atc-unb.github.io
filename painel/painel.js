/* Painel do monitor: só abre para e-mails da tabela "admins". */
(function(){
const C=window.ATC_CONFIG,main=document.getElementById('main');
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pct=x=>Math.round(x*100);
const DIA=864e5;
const dataBR=d=>d?new Date(d).toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit'}):'–';
const prontos=C.modulos.filter(m=>m.pronto);
let M=+(new URLSearchParams(location.search).get('m'));if(!prontos.some(m=>m.n===M))M=(prontos[prontos.length-1]&&prontos[prontos.length-1].n)||4;

function carregarScript(src){return new Promise((ok,erro)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>erro(new Error(src));document.head.appendChild(s);});}
const CACHE={};
async function conteudo(n){if(CACHE[n])return CACHE[n];for(const f of ['modulo.js','licoes.js','questoes.js'])await carregarScript(`../modulo-${n}/${f}`);
  const T={},TR={};(window.TRILHAS||[]).forEach(t=>TR[t.id]=t.titulo);
  (window.VF||[]).forEach((v,i)=>T['v'+i]={t:v[0],txt:'V/F: '+v[1]});
  (window.FIX||[]).forEach((f,i)=>T['x'+i]={t:f[0],txt:'Caça ao erro: '+f[1]});
  (window.MC||[]).forEach((m,i)=>T['m'+i]={t:m[0],txt:'Múltipla escolha: '+m[1]});
  (window.OPEN||[]).forEach((o,i)=>T['o'+i]={t:o[0],txt:'Dissertativa: '+o[1]});
  (window.TRILHAS||[]).forEach(tr=>tr.cards.forEach((c,ci)=>{if(c.k==='q')T['L'+tr.id+'_'+ci]={t:tr.id,txt:'Trilha: '+(c.q.s||c.q.q)};}));
  (window.CARDS||[]).forEach((c,i)=>T['c'+i]={t:c[0],txt:'Flashcard: '+c[1]});
  return CACHE[n]={T,TR,total:(window.TRILHAS||[]).length};}

async function tudo(tabela,filtro){const sb=NUVEM.sb;let out=[],de=0;const passo=1000;
  for(;;){let q=sb.from(tabela).select('*').range(de,de+passo-1);if(filtro)q=filtro(q);
    const {data,error}=await q;if(error)throw error;out=out.concat(data||[]);if(!data||data.length<passo)break;de+=passo;}
  return out;}

function tela(html){main.innerHTML=html;
  const e=document.getElementById('pentrar');if(e)e.onclick=()=>{const b=document.getElementById('btnEntrar');b&&b.click();};
  const r=document.getElementById('precarga');if(r)r.onclick=()=>location.reload();}
/* célula do CSV: texto que começa como fórmula (= + - @) ganha um apóstrofo, para o Excel não executar */
const celula=v=>{let s=String(v);if(typeof v!=='number'&&/^[\s\u0000-\u001f]*[=+\-@＝＋－＠]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';};

async function iniciar(){
  if(!NUVEM.ativo){tela(`<h1>Painel do monitor</h1><div class="card"><p>O login ainda não está configurado neste site (faltam os dados do Supabase em <code>core/config.js</code>).</p></div>`);return;}
  if(!NUVEM.user){tela(`<h1>Painel do monitor</h1><div class="card"><p>Entre com a conta Google do monitor para ver o painel.</p><button class="btn pri" id="pentrar">Entrar</button></div>`);return;}
  if(!NUVEM.admin){tela(`<h1>Painel do monitor</h1><div class="card"><p>Esta página é só para a monitoria. Sua conta (${esc(NUVEM.user.email)}) não tem acesso.</p><a class="btn" href="../">Voltar aos módulos</a></div>`);return;}
  tela('<p class="mut">Buscando os dados da turma…</p>');
  let K,perfis,prog,resp;REPS=[];
  try{[K,perfis,prog,resp]=await Promise.all([conteudo(M),tudo('perfis'),tudo('progresso',q=>q.eq('modulo',M)),tudo('respostas',q=>q.eq('modulo',M))]);
    try{REPS=await tudo('reportes',q=>q.eq('modulo',M));}catch(e){REPS=null;}}
  catch(e){tela(`<h1>Painel do monitor</h1><div class="card"><p>Não consegui buscar os dados: ${esc(e.message||e)}</p><button class="btn" id="precarga">Tentar de novo</button></div>`);return;}
  try{desenhar(K,perfis,prog,resp);}catch(e){tela(`<h1>Painel do monitor</h1><div class="card"><p>Erro ao montar o painel: ${esc(e.message)}</p></div>`);console.error(e);}}

let ORD={k:'ultimo',dir:-1},FILTRO='',REPS=[];
const TIPOS={gabarito:'Gabarito errado',confuso:'Texto confuso',digitacao:'Erro de digitação',outro:'Outra coisa'};
function repHTML(r,K,P){const q=r.trecho||(K.T[r.item]&&K.T[r.item].txt)||r.item;const a=r.user_id&&P[r.user_id];
  return `<div class="repi ${r.resolvido?'feito':''}"><div class="rtop"><span class="rtipo">${r.resolvido?'Resolvido · ':''}${esc(TIPOS[r.tipo]||'Aviso')}</span><span>${new Date(r.criado_em).toLocaleString('pt-BR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'})}</span><span>${a?esc(a.nome||a.email):r.user_id?'aluno':'sem login'}</span><span>${esc(r.item)}${K.T[r.item]&&K.TR[K.T[r.item].t]?' · '+esc(K.TR[K.T[r.item].t]):''}</span></div>
   <q>${esc(q.length>260?q.slice(0,260)+'…':q)}</q>${r.texto?`<div class="sm"><b>Comentário:</b> ${esc(r.texto)}</div>`:''}
   <div class="row" style="margin-top:8px"><button class="btn sm" data-rep-ok="${r.id}" data-v="${r.resolvido?0:1}">${r.resolvido?'Reabrir':'Marcar como resolvido'}</button><button class="btn sm" data-rep-del="${r.id}">Apagar</button></div></div>`;}
function desenhar(K,perfis,prog,resp){
  const agora=Date.now();
  const P=Object.fromEntries(perfis.map(p=>[p.id,p]));
  const porAluno={};
  resp.forEach(r=>{const a=porAluno[r.user_id]=porAluno[r.user_id]||{n:0,ok:0,ult:0,dias:new Set()};a.n++;if(r.ok)a.ok++;const t=Date.parse(r.criado_em);if(t>a.ult)a.ult=t;a.dias.add(r.criado_em.slice(0,10));});
  const progU=Object.fromEntries(prog.map(p=>[p.user_id,p]));
  const ids=new Set([...Object.keys(porAluno),...prog.map(p=>p.user_id)]);
  const alunos=[...ids].map(id=>{const p=P[id]||{},a=porAluno[id]||{n:0,ok:0,ult:0,dias:new Set()},g=progU[id];
    const lic=g&&g.estado&&g.estado.lic?Object.values(g.estado.lic).filter(x=>x&&x.done).length:0;
    const ult=Math.max(a.ult,g?Date.parse(g.atualizado_em):0,p.ultimo_acesso?Date.parse(p.ultimo_acesso):0);
    return {id,nome:p.nome||'(sem nome)',email:p.email||'',n:a.n,acc:a.n?a.ok/a.n:0,lic,dias:a.dias.size,ultimo:ult,xp:g&&g.estado?g.estado.xp||0:0};});
  const ativos7=alunos.filter(a=>agora-a.ultimo<7*DIA).length;
  const totOk=resp.filter(r=>r.ok).length;
  // por trilha
  const porT={};resp.forEach(r=>{const t=r.trilha||(K.T[r.item]&&K.T[r.item].t)||'?';const x=porT[t]=porT[t]||{n:0,ok:0};x.n++;if(r.ok)x.ok++;});
  const trilhas=Object.entries(porT).filter(([t])=>K.TR[t]).map(([t,x])=>({t,nome:K.TR[t],n:x.n,acc:x.ok/x.n})).sort((a,b)=>a.acc-b.acc);
  // por questão
  const porQ={};resp.forEach(r=>{const x=porQ[r.item]=porQ[r.item]||{n:0,err:0,us:new Set()};x.n++;if(!r.ok)x.err++;x.us.add(r.user_id);});
  const piores=Object.entries(porQ).filter(([,x])=>x.n>=3).map(([id,x])=>({id,n:x.n,us:x.us.size,erro:x.err/x.n,info:K.T[id]})).filter(q=>q.info).sort((a,b)=>b.erro-a.erro||b.n-a.n).slice(0,15);
  // adesão por semana
  const sem={};perfis.forEach(p=>{if(!p.criado_em||isNaN(Date.parse(p.criado_em)))return;const d=new Date(p.criado_em);const s=new Date(d);s.setDate(d.getDate()-((d.getDay()+6)%7));const k=s.toISOString().slice(0,10);sem[k]=(sem[k]||0)+1;});
  const semanas=Object.entries(sem).sort();let acum=0;const maxS=Math.max(1,...semanas.map(s=>s[1]));

  const ordenar=l=>l.slice().sort((a,b)=>{const k=ORD.k;const x=a[k],y=b[k];return (typeof x==='string'?x.localeCompare(y):x-y)*ORD.dir;});
  const lista=ordenar(alunos.filter(a=>!FILTRO||(a.nome+' '+a.email).toLowerCase().includes(FILTRO)));
  const th=(k,t)=>`<th data-ord="${k}">${t}${ORD.k===k?(ORD.dir>0?' ▲':' ▼'):''}</th>`;
  const cor=a=>a>=.75?'var(--ok)':a>=.5?'var(--warn)':'var(--bad)';

  tela(`<h1>Painel do monitor</h1>
  <div class="row">${prontos.map(m=>`<a class="btn sm ${m.n===M?'pri':''}" href="?m=${m.n}">Módulo ${m.n}</a>`).join('')}<span class="mut sm">Semestre ${esc(C.semestre)} · atualizado às ${new Date().toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})}</span><button class="btn sm" id="recarregar">Atualizar</button></div>
  <div class="kpis">
   <div class="kpi"><b>${perfis.length}</b><span>alunos cadastrados (todos os módulos)</span></div>
   <div class="kpi"><b>${alunos.length}</b><span>usaram o Módulo ${M}</span></div>
   <div class="kpi"><b>${ativos7}</b><span>ativos nos últimos 7 dias</span></div>
   <div class="kpi"><b>${resp.length}</b><span>respostas no módulo</span></div>
   <div class="kpi"><b>${resp.length?pct(totOk/resp.length)+'%':'–'}</b><span>acerto médio da turma</span></div>
  </div>
  ${REPS===null?`<div class="card" style="margin-bottom:14px"><p class="sm" style="margin:0">Os avisos de erro ainda não estão ligados no banco. Rode o arquivo <code>supabase/reportes.sql</code> no SQL Editor do Supabase.</p></div>`:`<div class="card" style="margin-bottom:14px;${REPS.some(r=>!r.resolvido)?'border-color:var(--warn)':''}"><h2 style="margin-top:0">Erros apontados pelos alunos ${REPS.filter(r=>!r.resolvido).length?`<span class="chip src">${REPS.filter(r=>!r.resolvido).length} em aberto</span>`:''}</h2>
   ${REPS.filter(r=>!r.resolvido).length?`<div class="reps">${REPS.filter(r=>!r.resolvido).sort((a,b)=>b.criado_em.localeCompare(a.criado_em)).map(r=>repHTML(r,K,P)).join('')}</div>`:'<p class="mut sm" style="margin:0">Nenhum aviso em aberto. Quando um aluno tocar em "Achei um erro" numa questão, o aviso aparece aqui.</p>'}
   ${REPS.some(r=>r.resolvido)?`<details style="margin-top:10px"><summary>${REPS.filter(r=>r.resolvido).length} já resolvidos</summary><div class="reps" style="margin-top:10px">${REPS.filter(r=>r.resolvido).map(r=>repHTML(r,K,P)).join('')}</div></details>`:''}</div>`}
  <div class="grid2" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:14px">
   <div class="card"><h2 style="margin-top:0">Assuntos com mais erro</h2>
    ${trilhas.length?trilhas.map(x=>`<div style="margin:8px 0"><div class="row" style="justify-content:space-between"><span class="sm">${esc(x.nome)}</span><b class="sm" style="color:${cor(x.acc)}">${pct(x.acc)}% de acerto</b></div><div class="mini"><i style="width:${pct(x.acc)}%;background:${cor(x.acc)}"></i></div><span class="xs mut">${x.n} respostas</span></div>`).join(''):'<p class="mut">Ainda sem respostas.</p>'}
   </div>
   <div class="card"><h2 style="margin-top:0">Adesão por semana</h2>
    ${semanas.length?semanas.map(([k,v])=>{acum+=v;return `<div class="row" style="flex-wrap:nowrap;margin:6px 0"><span class="xs mut" style="width:62px">${dataBR(k)}</span><div class="mini" style="flex:1"><i style="width:${100*v/maxS}%;background:var(--mod,var(--p1))"></i></div><span class="xs" style="width:90px;text-align:right">+${v} · total ${acum}</span></div>`}).join(''):'<p class="mut">Ninguém se cadastrou ainda.</p>'}
   </div>
  </div>
  <div class="card" style="margin-top:14px"><h2 style="margin-top:0">Questões que a turma mais erra</h2><p class="mut sm">Só entram questões com 3 respostas ou mais. Bom ponto de partida para a próxima monitoria.</p>
   ${piores.length?`<div class="scroll"><table class="ptbl"><thead><tr><th>Questão</th><th>Assunto</th><th>Erro</th><th>Respostas</th></tr></thead><tbody>${piores.map(q=>`<tr><td>${esc(q.info.txt.length>140?q.info.txt.slice(0,140)+'…':q.info.txt)}</td><td class="sm">${esc(K.TR[q.info.t]||'')}</td><td><b style="color:${cor(1-q.erro)}">${pct(q.erro)}%</b></td><td class="sm">${q.n} (${q.us} alunos)</td></tr>`).join('')}</tbody></table></div>`:'<p class="mut">Ainda não há respostas suficientes.</p>'}
  </div>
  <div class="card" style="margin-top:14px"><h2 style="margin-top:0">Alunos no Módulo ${M}</h2>
   <div class="row"><input id="busca" class="inp" placeholder="Buscar por nome ou e-mail" value="${esc(FILTRO)}" style="flex:1;min-width:200px;padding:8px 10px;border-radius:10px;border:1px solid var(--line);background:var(--bg);color:var(--ink);font:inherit"><button class="btn sm" id="csv">Baixar planilha (CSV)</button></div>
   <div class="scroll" style="margin-top:10px"><table class="ptbl"><thead><tr>${th('nome','Aluno')}${th('ultimo','Último acesso')}${th('lic','Trilhas')}${th('n','Respostas')}${th('acc','Acerto')}${th('dias','Dias de estudo')}</tr></thead>
   <tbody>${lista.map(a=>{const ina=agora-a.ultimo>7*DIA;return `<tr class="${ina?'inativo':''}"><td><b>${esc(a.nome)}</b><div class="xs mut">${esc(a.email)}</div></td><td class="sm">${a.ultimo?dataBR(a.ultimo):'–'}${ina?' <span class="xs" style="color:var(--warn)">parado há mais de 7 dias</span>':''}</td><td class="sm">${a.lic}/${K.total}</td><td class="sm">${a.n}</td><td class="sm">${a.n?`<b style="color:${cor(a.acc)}">${pct(a.acc)}%</b>`:'–'}</td><td class="sm">${a.dias}</td></tr>`}).join('')||`<tr><td colspan="6" class="mut">Nenhum aluno ainda.</td></tr>`}</tbody></table></div>
  </div>
  <div class="card" style="margin-top:14px;border-color:var(--bad)"><h2 style="margin-top:0">Fim do semestre</h2><p class="sm">Apaga todas as respostas, o progresso salvo e os cadastros, como prometido no aviso de privacidade. Baixe a planilha antes, se quiser guardar números gerais.</p><button class="btn sm" id="limpar" style="border-color:var(--bad);color:var(--bad)">Apagar os dados do semestre</button></div>`);

  document.querySelectorAll('[data-ord]').forEach(h=>h.onclick=()=>{const k=h.dataset.ord;ORD=ORD.k===k?{k,dir:-ORD.dir}:{k,dir:k==='nome'?1:-1};desenhar(K,perfis,prog,resp);});
  const b=document.getElementById('busca');b.oninput=()=>{FILTRO=b.value.toLowerCase();const pos=b.selectionStart;desenhar(K,perfis,prog,resp);const nb=document.getElementById('busca');nb.focus();nb.setSelectionRange(pos,pos);};
  document.getElementById('recarregar').onclick=iniciar;
  document.querySelectorAll('[data-rep-ok]').forEach(b=>b.onclick=async()=>{b.disabled=true;const v=b.dataset.v==='1';const {error}=await NUVEM.sb.from('reportes').update({resolvido:v}).eq('id',+b.dataset.repOk);
    if(error){alert('Não deu certo: '+error.message);b.disabled=false;return;}const r=REPS.find(x=>x.id===+b.dataset.repOk);if(r)r.resolvido=v;desenhar(K,perfis,prog,resp);});
  document.querySelectorAll('[data-rep-del]').forEach(b=>b.onclick=async()=>{if(!confirm('Apagar este aviso?'))return;b.disabled=true;const id=+b.dataset.repDel;const {error}=await NUVEM.sb.from('reportes').delete().eq('id',id);
    if(error){alert('Não deu certo: '+error.message);b.disabled=false;return;}REPS=REPS.filter(x=>x.id!==id);desenhar(K,perfis,prog,resp);});
  document.getElementById('csv').onclick=()=>{const linhas=[['nome','email','ultimo_acesso','trilhas_concluidas','respostas','acerto_%','dias_de_estudo']].concat(lista.map(a=>[a.nome,a.email,a.ultimo?new Date(a.ultimo).toISOString().slice(0,10):'',a.lic,a.n,a.n?pct(a.acc):'',a.dias]));
    const csv='﻿'+linhas.map(l=>l.map(celula).join(';')).join('\n');
    const u=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=u;a.download=`alunos-modulo-${M}-${C.semestre}.csv`;a.click();setTimeout(()=>URL.revokeObjectURL(u),2000);};
  document.getElementById('limpar').onclick=async()=>{const t=prompt('Isso apaga os dados de TODOS os alunos e não tem volta. Para confirmar, digite APAGAR');
    if(t!=='APAGAR')return;const {error}=await NUVEM.sb.rpc('limpar_semestre');if(error){alert('Não deu certo: '+error.message);return;}alert('Dados do semestre apagados.');iniciar();};
}

/* redesenha quando o login ou a permissão mudarem */
let ultimo=null;const vigia=()=>{const k=(NUVEM.user?NUVEM.user.id:'')+'|'+NUVEM.admin;if(k!==ultimo){ultimo=k;iniciar();}};vigia();setInterval(()=>{const k=(NUVEM.user?NUVEM.user.id:'')+'|'+NUVEM.admin;if(k!==ultimo){ultimo=k;iniciar();}},600);
})();
