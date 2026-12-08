/* Menu de navegação (clique no nome do topo) e botão de tema claro/escuro.
   Usado em todas as páginas: início, módulos, perfil e painel. */
(function(){
const C=window.ATC_CONFIG||{};
const MOD=window.MOD||null;
const TK='atc-tema';
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const RAIZ=/\/(modulo-\d|painel|perfil)\//.test(location.pathname)?'../':'./';
const PAG=/\/perfil\//.test(location.pathname)?'perfil':/\/painel\//.test(location.pathname)?'painel':MOD?'modulo':'inicio';

/* ---------- Tema ---------- */
const escuroSistema=()=>{try{return matchMedia('(prefers-color-scheme: dark)').matches}catch(e){return false}};
const temaAtual=()=>document.documentElement.dataset.theme||(escuroSistema()?'dark':'light');
function aplicarTema(t){document.documentElement.dataset.theme=t;try{localStorage.setItem(TK,t)}catch(e){}desenharBotaoTema();
  const m=document.getElementById('amenu');if(m&&!m.hidden)desenharMenu();}
try{const t=localStorage.getItem(TK);if(t==='light'||t==='dark')document.documentElement.dataset.theme=t;}catch(e){}
const SOL='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
const LUA='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z"/></svg>';
function desenharBotaoTema(){const b=document.getElementById('btnTema');if(!b)return;const esc_=temaAtual()==='dark';
  b.innerHTML=esc_?SOL:LUA;b.setAttribute('aria-label',esc_?'Mudar para o tema claro':'Mudar para o tema escuro');b.title=b.getAttribute('aria-label');}

/* ---------- Progresso local de cada módulo (para o menu) ---------- */
function resumoLocal(n){try{const s=JSON.parse(localStorage.getItem('atc-m'+n+'-v1')||'null');if(!s)return null;
  const u=window.NUVEM&&NUVEM.user;if(s.uid&&u&&s.uid!==u.id)return null;
  const lic=Object.values(s.lic||{}).filter(x=>x&&x.done).length,q=Object.keys(s.q||{}).length;return (lic||q)?{lic,q}:null;}catch(e){return null}}

/* ---------- Menu ---------- */
const IC={
 casa:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M3 11l9-7 9 7v9a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z"/></svg>',
 perfil:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
 painel:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
 mod:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h7v7H4zM13 5h7v7h-7zM4 14h7v6H4zM13 14h7v6h-7z"/></svg>'};
function item(href,icone,txt,atual){return `<a class="mi${atual?' atual':''}" href="${href}"${atual?' aria-current="page"':''}>${icone}<span>${txt}</span></a>`;}
function desenharMenu(){const m=document.getElementById('amenu');if(!m)return;
  const N=window.NUVEM||{};const escuro=temaAtual()==='dark';
  const mods=(C.modulos||[]).map(x=>{const aqui=MOD&&MOD.n===x.n;const l=x.pronto&&resumoLocal(x.n);
    const info=aqui?'Você está aqui':x.pronto?(l?`${l.lic} trilhas · ${l.q} questões`:'Disponível'):'Em breve';
    const corpo=`<span class="mnum" style="--mc:${esc(x.cor)}">${x.n}</span><span class="mtx"><b>Módulo ${x.n} · P${x.n}</b><span>${esc(x.nome)}</span></span><span class="mst">${info}</span>`;
    return x.pronto?`<a class="mmod${aqui?' atual':''}" href="${RAIZ}modulo-${x.n}/"${aqui?' aria-current="page"':''}>${corpo}</a>`:`<div class="mmod off" aria-disabled="true">${corpo}</div>`;}).join('');
  m.innerHTML=`<div class="msec">
     ${item(RAIZ,IC.casa,'Todos os módulos',PAG==='inicio')}
     ${MOD?item('#inicio',IC.mod,`Início do Módulo ${MOD.n}`,false):''}
     ${item(RAIZ+'perfil/',IC.perfil,'Meu perfil e estatísticas',PAG==='perfil')}
     ${N.admin?item(RAIZ+'painel/',IC.painel,'Painel do monitor',PAG==='painel'):''}
    </div>
    <div class="msec"><span class="mtit">Módulos</span>${mods}</div>
    <div class="msec"><span class="mtit">Aparência</span>
     <div class="seg" role="radiogroup" aria-label="Tema">
      <button role="radio" aria-checked="${!escuro}" data-tema="light">${SOL}Claro</button>
      <button role="radio" aria-checked="${escuro}" data-tema="dark">${LUA}Escuro</button>
     </div></div>
    ${N.ativo&&!N.user?`<div class="msec"><button class="btn pri sm" data-menu="entrar" style="width:100%">Entrar com Google</button><span class="xs mut">Para salvar o progresso na sua conta.</span></div>`:''}`;}
function abrir(){const m=document.getElementById('amenu'),b=document.getElementById('brand');desenharMenu();m.hidden=false;b.setAttribute('aria-expanded','true');
  const p=document.getElementById('cmenu');if(p)p.hidden=true;
  const f=m.querySelector('.mi.atual,.mi,a');f&&f.focus();}
function fechar(foco){const m=document.getElementById('amenu'),b=document.getElementById('brand');if(!m||m.hidden)return;m.hidden=true;b.setAttribute('aria-expanded','false');if(foco)b.focus();}

function montar(){
  const top=document.querySelector('.topin');if(!top)return;
  /* o nome no topo vira o botão do menu */
  let b=top.querySelector('.brand');
  if(b){const nb=document.createElement('button');nb.type='button';nb.className='brand';nb.id='brand';nb.innerHTML=b.innerHTML+'<span class="chev" aria-hidden="true"></span>';
    nb.setAttribute('aria-haspopup','true');nb.setAttribute('aria-expanded','false');nb.setAttribute('aria-controls','amenu');nb.title='Abrir o menu';
    b.replaceWith(nb);b=nb;}
  top.querySelectorAll('.back').forEach(x=>x.remove());
  const wrap=document.createElement('div');wrap.className='amwrap';b.before(wrap);wrap.appendChild(b);
  const m=document.createElement('nav');m.id='amenu';m.className='amenu';m.hidden=true;m.setAttribute('aria-label','Menu do site');wrap.appendChild(m);
  /* botão de tema, antes da conta */
  const t=document.createElement('button');t.type='button';t.id='btnTema';t.className='iconbtn';
  const conta=document.getElementById('conta');if(conta)conta.before(t);else top.appendChild(t);
  desenharBotaoTema();
  t.onclick=()=>aplicarTema(temaAtual()==='dark'?'light':'dark');
  b.onclick=e=>{e.stopPropagation();m.hidden?abrir():fechar();};
  m.addEventListener('click',e=>{const tb=e.target.closest('[data-tema]');if(tb){e.stopPropagation();aplicarTema(tb.dataset.tema);return;}
    if(e.target.closest('[data-menu=entrar]')){fechar();const en=document.getElementById('btnEntrar');en&&en.click();return;}
    if(e.target.closest('a'))fechar();});
  document.addEventListener('click',e=>{if(!wrap.contains(e.target))fechar();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')fechar(true);});
  try{matchMedia('(prefers-color-scheme: dark)').addEventListener('change',desenharBotaoTema);}catch(e){}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',montar);else montar();
window.ATCMENU={aplicarTema,temaAtual};
})();
