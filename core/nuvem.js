/* Login com Google e salvamento na nuvem (Supabase).
   Se o Supabase não estiver configurado ou não carregar, o site funciona normalmente sem login. */
(function(){
const C=window.ATC_CONFIG||{};
const MOD=window.MOD||null;
const CONSENT='atc-consent-v1';
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const lsGet=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
const lsSet=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};

const N={ativo:false,pronto:false,user:null,admin:false,nome:'',
  salvar(){},resposta(){},entrar(){},sair(){},async reportar(){return false;}};
window.NUVEM=N;

const slot=()=>document.getElementById('conta');
function toastN(t){if(typeof window.toast==='function'){window.toast(t);return;}
  let el=document.getElementById('ntoast');if(!el){el=document.createElement('div');el.id='ntoast';el.className='ntoast';document.body.appendChild(el);}
  el.textContent=t;el.classList.add('on');clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove('on'),3200);}

/* ---------- Interface: botão de conta e aviso de privacidade ---------- */
function desenhar(){const el=slot();if(!el)return;
  if(!N.ativo){el.innerHTML='';return;}
  if(!N.user){el.innerHTML=`<button class="btn sm pri" id="btnEntrar">Entrar</button>`;
    el.querySelector('#btnEntrar').onclick=()=>avisoPrivacidade(true);return;}
  const ini=(N.nome||N.user.email||'?').trim().charAt(0).toUpperCase();
  el.innerHTML=`<div class="conta"><button class="avatar" id="btnConta" aria-haspopup="true" title="${esc(N.user.email)}">${esc(ini)}</button>
   <div class="cmenu" id="cmenu" hidden><b>${esc(N.nome||'Aluno')}</b><span class="xs mut">${esc(N.user.email)}</span>
   <span class="xs mut">Progresso salvo na sua conta</span>
   <a class="btn sm" href="${raiz()}perfil/">Meu perfil e estatísticas</a>
   ${N.admin?`<a class="btn sm" href="${raiz()}painel/">Painel do monitor</a>`:''}
   <button class="btn sm" id="btnNome">Trocar meu nome</button><button class="btn sm" id="btnPriv">Privacidade</button><button class="btn sm" id="btnSair">Sair</button></div></div>`;
  const m=el.querySelector('#cmenu');
  el.querySelector('#btnConta').onclick=e=>{e.stopPropagation();m.hidden=!m.hidden;const am=document.getElementById('amenu');if(am&&!am.hidden){am.hidden=true;const b=document.getElementById('brand');b&&b.setAttribute('aria-expanded','false');}};
  if(!N._fecha){N._fecha=1;document.addEventListener('click',e=>{const c=slot(),mm=document.getElementById('cmenu');if(mm&&c&&!c.contains(e.target))mm.hidden=true;});
    document.addEventListener('keydown',e=>{const mm=document.getElementById('cmenu');if(e.key==='Escape'&&mm&&!mm.hidden){mm.hidden=true;const bt=document.getElementById('btnConta');bt&&bt.focus();}});}
  el.querySelector('#btnSair').onclick=()=>N.sair();
  el.querySelector('#btnPriv').onclick=()=>avisoPrivacidade(false);
  el.querySelector('#btnNome').onclick=()=>pedirNome(false);}
function raiz(){return /\/(modulo-\d|painel|perfil)\//.test(location.pathname)?'../':'./';}

function avisoPrivacidade(paraEntrar){
  let d=document.getElementById('privbox');if(d)d.remove();
  d=document.createElement('div');d.id='privbox';d.className='modal';
  d.innerHTML=`<div class="mbox" role="dialog" aria-modal="true" aria-labelledby="privt">
   <h2 id="privt" style="margin-top:0">Antes de entrar</h2>
   <p>O login serve para salvar seu progresso e para a monitoria saber quais assuntos a turma mais erra.</p>
   <p><b>O que fica guardado:</b> o nome que você confirmar depois de entrar, seu e-mail do Google, as questões que você respondeu (acertou ou errou), as trilhas que fez e os avisos de erro que você mandar.</p>
   <p><b>Quem vê:</b> só o monitor responsável, no painel da monitoria. Nada disso vale nota nem vai para o professor com seu nome.</p>
   <p><b>Quanto tempo:</b> os dados são apagados no fim do semestre ${esc(C.semestre||'')}. Antes disso, você mesmo pode apagar o seu progresso quando quiser, em <b>Meu perfil e estatísticas</b> &gt; <b>Apagar meu progresso</b>, de um módulo ou de todos. Ele some da sua conta e também do painel da monitoria.</p>
   <p><b>Na tela do Google:</b> vai aparecer o endereço <span style="word-break:break-all">lmnkducdizmefwgmkhyz.supabase.co</span>. Esse nome estranho é o servidor que guarda o seu progresso com segurança (Supabase). Pode continuar.</p>
   <p class="mut sm">Não quer entrar? Tudo bem: o site funciona igual sem login, e o progresso fica só neste navegador.</p>
   <div class="row" style="margin-top:12px">${paraEntrar?`<button class="btn pri" id="privOk">Concordo, entrar com Google</button><button class="btn" id="privNo">Agora não</button>`:`<button class="btn pri" id="privNo">Fechar</button>`}</div></div>`;
  document.body.appendChild(d);
  d.addEventListener('click',e=>{if(e.target===d)d.remove();});
  d.querySelector('#privNo').onclick=()=>d.remove();
  const ok=d.querySelector('#privOk');if(ok)ok.onclick=()=>{lsSet(CONSENT,new Date().toISOString());d.remove();N.entrar();};
  d.addEventListener('keydown',e=>{if(e.key==='Escape'){const n=d.querySelector('#privNo');n&&n.click();}});
  (ok||d.querySelector('#privNo')).focus();}

/* ---------- Convite para entrar (pedido do Gabriel, 15/12/2026) ----------
   Quem abre o site sem estar logado vê, uma vez, um convite curto para entrar com o Google.
   "Agora não" guarda a data e o convite só volta depois de 3 dias. Entrar passa pela tela de privacidade. */
const CONVITE='atc-convite-ate';
function convidar(){if(!N.ativo||N.user||!slot())return;
  const ate=+lsGet(CONVITE)||0;if(Date.now()<ate)return;
  if(document.querySelector('.modal'))return;
  const d=document.createElement('div');d.id='convitebox';d.className='modal';
  d.innerHTML=`<div class="mbox convite" role="dialog" aria-modal="true" aria-labelledby="convt">
   <div class="convic" aria-hidden="true">☁️</div>
   <h2 id="convt" style="margin-top:0">Oi! Quer guardar o seu progresso?</h2>
   <p>Entrando com a sua conta do Google, tudo o que você fizer aqui fica salvo: trilhas, questões, flashcards e erros para revisar. Você continua de onde parou, no celular ou no computador.</p>
   <p class="mut sm">Sem entrar, o site funciona igual, mas o progresso fica só neste navegador e some se você limpar os dados ou trocar de aparelho.</p>
   <div class="row" style="margin-top:14px"><button class="btn pri" id="convOk">Entrar com Google</button><button class="btn" id="convNo">Agora não</button></div>
   <p class="xs mut" style="margin:10px 0 0">Na próxima tela você vê o que fica guardado e quem vê.</p></div>`;
  document.body.appendChild(d);
  const fecha=()=>{lsSet(CONVITE,String(Date.now()+3*864e5));d.remove();toastN('Tudo bem! Quando quiser, é só tocar em Entrar, no alto da tela.');};
  d.querySelector('#convNo').onclick=fecha;
  d.addEventListener('click',e=>{if(e.target===d)fecha();});
  d.addEventListener('keydown',e=>{if(e.key==='Escape')fecha();});
  d.querySelector('#convOk').onclick=()=>{d.remove();avisoPrivacidade(true);};
  d.querySelector('#convOk').focus();}

/* ---------- Nome confirmado pelo aluno ----------
   O nome do Google às vezes é um apelido ou um nome aleatório. No primeiro login o aluno confirma
   o nome (já vem preenchido com o do Google); ele fica no user_metadata da conta (nome_atc),
   neste navegador e na tabela perfis, que é o que o painel do monitor mostra. */
const NOMEK=id=>'atc-nome-'+id;
function pedirNome(primeira){if(!N.user)return;
  let d=document.getElementById('nomebox');if(d)d.remove();
  d=document.createElement('div');d.id='nomebox';d.className='modal';
  d.innerHTML=`<form class="mbox" role="dialog" aria-modal="true" aria-labelledby="nomet">
   <h2 id="nomet" style="margin-top:0">${primeira?'Qual é o seu nome?':'Trocar meu nome'}</h2>
   <p>${primeira?'É assim que a monitoria vai ver você. Se o nome do Google for um apelido, troque pelo seu nome e sobrenome. Dá para mudar depois no menu da sua conta.':'Esse é o nome que aparece para a monitoria.'}</p>
   <label class="sm b" for="nomein">Nome e sobrenome</label>
   <input id="nomein" class="inp" autocomplete="name" maxlength="60" value="${esc(N.nome||'')}" style="width:100%;min-height:48px;margin-top:6px;padding:10px 12px;border-radius:12px;border:1.5px solid var(--line);background:var(--bg);color:var(--ink);font-size:17px">
   <p class="sm" id="nomeerro" style="color:var(--no);min-height:1.2em;margin:6px 0 0"></p>
   <div class="row" style="margin-top:8px"><button class="btn pri" type="submit">Confirmar nome</button>${primeira?'':'<button class="btn" type="button" id="nomeNo">Cancelar</button>'}</div></form>`;
  document.body.appendChild(d);
  const inp=d.querySelector('#nomein');inp.focus();inp.select();
  const no=d.querySelector('#nomeNo');if(no){no.onclick=()=>d.remove();d.addEventListener('click',e=>{if(e.target===d)d.remove();});d.addEventListener('keydown',e=>{if(e.key==='Escape')d.remove();});}
  d.querySelector('form').onsubmit=async e=>{e.preventDefault();const nome=inp.value.replace(/\s+/g,' ').trim();
    if(nome.length<3||!/[A-Za-zÀ-ÿ]/.test(nome)){d.querySelector('#nomeerro').textContent='Escreva seu nome (pelo menos 3 letras).';inp.focus();return;}
    const bt=d.querySelector('[type=submit]');bt.disabled=true;bt.textContent='Salvando…';
    await salvarNome(nome);d.remove();desenhar();if(window.ATC&&ATC.redraw)ATC.redraw();if(window.PERFIL_REDRAW)PERFIL_REDRAW();
    const t=document.createElement('div');t.className='toast';t.textContent='Nome salvo: '+nome;document.body.appendChild(t);setTimeout(()=>t.remove(),2600);};}
async function salvarNome(nome){N.nome=nome;lsSet(NOMEK(N.user.id),nome);
  if(!N.sb)return;
  try{await N.sb.auth.updateUser({data:{nome_atc:nome}});}catch(e){}
  try{await N.sb.from('perfis').update({nome}).eq('id',N.user.id);}catch(e){}}
N.trocarNome=()=>pedirNome(false);

/* ---------- Supabase ---------- */
if(!(C.supabaseUrl&&C.supabaseKey&&window.supabase&&window.supabase.createClient)){
  N.pronto=true;document.addEventListener('DOMContentLoaded',desenhar);return;}
const sb=window.supabase.createClient(C.supabaseUrl,C.supabaseKey,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true,flowType:'pkce'}});
N.ativo=true;N.sb=sb;

N.entrar=async()=>{const {error}=await sb.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.href.split('#')[0]+location.hash}});
  if(error)toastN('Não foi possível abrir o login do Google. Tente de novo.');};
N.sair=async()=>{const uid=N.user&&N.user.id;await flush();await sb.auth.signOut();N.user=null;N.admin=false;
  /* o progresso já está na conta: tira deste navegador para a próxima pessoa não herdar */
  for(let n=1;n<=4;n++){const k='atc-m'+n+'-v1';try{const v=JSON.parse(localStorage.getItem(k)||'null');if(v&&v.uid&&v.uid===uid)localStorage.removeItem(k);}catch(e){}}
  if(window.ATC&&ATC.ST&&ATC.ST.uid===uid)ATC.ST={};
  desenhar();toastN('Você saiu. Seu progresso continua salvo na sua conta.');
  if(window.ATC)ATC.redraw();if(window.INICIO_REDRAW)INICIO_REDRAW();};

let fila=[],tSalvar=null,ultimoEstado=null,tFila=null;
const FK='atc-fila';
function guardarFila(){try{if(fila.length)localStorage.setItem(FK,JSON.stringify(fila.slice(-500)));else localStorage.removeItem(FK);}catch(e){}}
function recuperarFila(){try{const f=JSON.parse(localStorage.getItem(FK)||'[]');if(Array.isArray(f)&&f.length&&N.user){fila=f.filter(r=>r&&r.user_id===N.user.id).concat(fila);}localStorage.removeItem(FK);}catch(e){}}
N.reportar=async r=>{try{const {error}=await sb.from('reportes').insert({modulo:MOD?MOD.n:0,item:String(r.item).slice(0,40),tipo:r.tipo||'outro',texto:String(r.texto||'').slice(0,1000),trecho:String(r.trecho||'').slice(0,500)});return !error;}catch(e){return false;}};
N.resposta=r=>{if(!N.user||!MOD)return;fila.push({user_id:N.user.id,modulo:MOD.n,item:r.item,trilha:r.trilha,ok:r.ok,como:r.como});
  clearTimeout(tFila);tFila=setTimeout(flush,4000);if(fila.length>=20)flush();};
N.salvar=st=>{if(!N.user||!MOD)return;ultimoEstado=st;clearTimeout(tSalvar);tSalvar=setTimeout(enviarEstado,3000);};
async function enviarEstado(){if(!N.user||!MOD||!ultimoEstado)return;const st=ultimoEstado;ultimoEstado=null;
  const {error}=await sb.from('progresso').upsert({user_id:N.user.id,modulo:MOD.n,estado:st,atualizado_em:new Date().toISOString()});
  if(error){ultimoEstado=ultimoEstado||st;}}
async function flush(){clearTimeout(tFila);if(fila.length&&N.user){const lote=fila.splice(0,fila.length);
  let error=null;try{({error}=await sb.from('respostas').insert(lote));}catch(e){error=e;}if(error){fila=lote.concat(fila);guardarFila();}else guardarFila();}
  if(ultimoEstado){clearTimeout(tSalvar);await enviarEstado();}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')flush();});
window.addEventListener('pagehide',()=>{guardarFila();flush();});
window.addEventListener('online',()=>{flush();});

async function aoEntrar(user){
  if(N.user&&N.user.id===user.id)return;
  if(!lsGet(CONSENT)){N.user=null;desenhar();avisoConsentimentoPendente();return;}
  N.user=user;const md=user.user_metadata||{};const conf=md.nome_atc||lsGet(NOMEK(user.id));N.nome=conf||md.full_name||md.name||'';
  desenhar();
  try{await sb.from('perfis').upsert({id:user.id,email:user.email,nome:N.nome,semestre:C.semestre||null,consentiu_em:lsGet(CONSENT),ultimo_acesso:new Date().toISOString()});}catch(e){}
  try{const {data}=await sb.rpc('eh_admin');N.admin=!!data;}catch(e){N.admin=false;}
  recuperarFila();if(fila.length)flush();
  desenhar();
  if(MOD&&window.ATC)await sincronizar();
  else if(window.INICIO_REDRAW){await baixarTodos();INICIO_REDRAW();}
  if(window.ATC)ATC.redraw();
  if(!conf)pedirNome(true);
}
function avisoConsentimentoPendente(){avisoPrivacidade(true);
  const no=document.querySelector('#privNo');if(no)no.onclick=async()=>{document.getElementById('privbox').remove();await sb.auth.signOut();desenhar();};
  const ok=document.querySelector('#privOk');if(ok){ok.textContent='Concordo';ok.onclick=async()=>{lsSet(CONSENT,new Date().toISOString());document.getElementById('privbox').remove();
    const {data}=await sb.auth.getSession();if(data&&data.session)aoEntrar(data.session.user);};}}

/* Página inicial: traz da conta o progresso dos módulos que está mais novo que o deste navegador, para o "Para hoje"
   mostrar também o que foi feito em outro aparelho. Primeiro só a data de cada módulo; o progresso inteiro, só do que mudou. */
async function baixarTodos(){try{
  const {data,error}=await sb.from('progresso').select('modulo,ts:estado->ts').eq('user_id',N.user.id);if(error||!data)return;
  for(const r of data){const k='atc-m'+r.modulo+'-v1';let l=null;try{l=JSON.parse(lsGet(k)||'null');}catch(e){}
    const deOutro=l&&l.uid&&l.uid!==N.user.id,tem=l&&!deOutro&&(Object.keys(l.q||{}).length||Object.keys(l.lic||{}).length);
    if(tem&&(+r.ts||0)<=(l.ts||0))continue;
    const x=await sb.from('progresso').select('estado').eq('user_id',N.user.id).eq('modulo',r.modulo).maybeSingle();
    if(!x.error&&x.data&&x.data.estado&&(!tem||(x.data.estado.ts||0)>(l.ts||0)))lsSet(k,JSON.stringify(Object.assign({},x.data.estado,{uid:N.user.id})));}
 }catch(e){}}

async function sincronizar(){
  const {data,error}=await sb.from('progresso').select('estado,atualizado_em').eq('user_id',N.user.id).eq('modulo',MOD.n).maybeSingle();
  if(error)return;
  const local=ATC.ST;const nuvem=data&&data.estado;
  const deOutro=local&&local.uid&&local.uid!==N.user.id;          /* progresso de outra pessoa neste navegador */
  const temLocal=!deOutro&&local&&(Object.keys(local.q||{}).length||Object.keys(local.lic||{}).length);
  if(nuvem&&(!temLocal||(nuvem.ts||0)>(local.ts||0))){ATC.ST=Object.assign({},nuvem,{uid:N.user.id});toastN('Progresso da sua conta carregado.');}
  else if(temLocal){ATC.ST=Object.assign({},local,{uid:N.user.id});ultimoEstado=ATC.ST;await enviarEstado();}
  else ATC.ST={uid:N.user.id};
}

sb.auth.onAuthStateChange((ev,session)=>{
  if(session&&session.user)aoEntrar(session.user);
  else if(ev==='SIGNED_OUT'){N.user=null;N.admin=false;desenhar();}});
document.addEventListener('DOMContentLoaded',async()=>{desenhar();
  let logado=false;try{const {data}=await sb.auth.getSession();if(data&&data.session){logado=true;await aoEntrar(data.session.user);}}catch(e){}
  N.pronto=true;
  if(!logado&&!/[?&]code=/.test(location.search))setTimeout(convidar,1200);});
})();
