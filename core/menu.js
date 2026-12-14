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
/* Sem escolha guardada, o site abre no tema escuro (visual "Atlas da célula"). "Sistema" fica guardado como 'auto'. */
const escolhaTema=()=>{const t=document.documentElement.dataset.theme;return t==='light'||t==='dark'||t==='auto'?t:'dark';};
const temaAtual=()=>{const t=escolhaTema();return t==='auto'?(escuroSistema()?'dark':'light'):t;};
function aplicarTema(t){const r=document.documentElement;
  if(t!=='light'&&t!=='auto')t='dark';
  r.dataset.theme=t;try{localStorage.setItem(TK,t)}catch(e){}
  desenharBotaoTema();redesenhar();}

/* ---------- Acessibilidade ---------- */
const AK='atc-a11y';
const AJ=[['contraste','Alto contraste','Cores mais fortes e bordas bem marcadas'],['texto','Texto ampliado','Aumenta letras e botões em 15%'],
  ['foco','Foco reforçado','Contorno forte em volta do que está selecionado, para quem navega pelo teclado']];
const FORA=['fonte','movimento']; /* opções retiradas em 14/12/2026 a pedido do Gabriel */
function lerA11y(){try{const a=JSON.parse(localStorage.getItem(AK)||'{}');if(!a||typeof a!=='object')return {};
  if(FORA.some(k=>k in a)){FORA.forEach(k=>delete a[k]);localStorage.setItem(AK,JSON.stringify(a));}return a;}catch(e){return {}}}
function aplicarA11y(a){const r=document.documentElement;AJ.forEach(([k])=>r.classList.toggle('a11y-'+k,!!a[k]));FORA.forEach(k=>r.classList.remove('a11y-'+k));}
function trocarA11y(k){const a=lerA11y();a[k]=!a[k];if(!a[k])delete a[k];try{localStorage.setItem(AK,JSON.stringify(a))}catch(e){}aplicarA11y(a);redesenhar();}
function limparA11y(){try{localStorage.removeItem(AK)}catch(e){}aplicarA11y({});redesenhar();}
aplicarA11y(lerA11y());
let abertoA11y=false;try{abertoA11y=localStorage.getItem('atc-a11y-aberto')==='1';}catch(e){}
function redesenhar(){const m=document.getElementById('amenu');if(m&&!m.hidden){const f=document.activeElement&&document.activeElement.dataset;const chave=f&&(f.tema||f.a11y||f.menu);
  desenharMenu();if(chave){const el=m.querySelector(`[data-tema="${chave}"],[data-a11y="${chave}"],[data-menu="${chave}"]`);el&&el.focus();}}}
try{const t=localStorage.getItem(TK);if(t==='light'||t==='dark'||t==='auto')document.documentElement.dataset.theme=t;}catch(e){}
const SOL='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
const TELA='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>';
const LUA='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z"/></svg>';
function desenharBotaoTema(){const b=document.getElementById('btnTema');if(!b)return;const esc_=temaAtual()==='dark';
  b.innerHTML=esc_?SOL:LUA;b.setAttribute('aria-label',esc_?'Mudar para o tema claro':'Mudar para o tema escuro');b.title=b.getAttribute('aria-label');}

/* ---------- Progresso local de cada módulo (para o menu) ---------- */
function resumoLocal(n){try{const s=JSON.parse(localStorage.getItem('atc-m'+n+'-v1')||'null');if(!s)return null;
  const u=window.NUVEM&&NUVEM.user;if(s.uid&&u&&s.uid!==u.id)return null;
  const lic=Object.values(s.lic||{}).filter(x=>x&&x.done).length,q=Object.keys(s.q||{}).length;return (lic||q)?{lic,q}:null;}catch(e){return null}}

/* ---------- App instalável ---------- */
(function(){const h=document.head;const add=(t,a)=>{const e=document.createElement(t);Object.entries(a).forEach(([k,v])=>e.setAttribute(k,v));h.appendChild(e);};
  if(!h.querySelector('link[rel=manifest]'))add('link',{rel:'manifest',href:RAIZ+'manifest.webmanifest'});
  if(!h.querySelector('meta[name=theme-color]'))add('meta',{name:'theme-color',content:'#4b2373'});
  if(!h.querySelector('link[rel=apple-touch-icon]'))add('link',{rel:'apple-touch-icon',href:RAIZ+'icons/apple-180.png'});
  if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost')){const tinha=!!navigator.serviceWorker.controller;
    window.addEventListener('load',()=>navigator.serviceWorker.register(RAIZ+'sw.js').then(r=>{try{r.update()}catch(e){}}).catch(()=>{}));
    /* quando chega uma versão nova do site, avisa e oferece atualizar (sem recarregar no meio de uma resposta) */
    navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!tinha||document.getElementById('novaver'))return;
      const d=document.createElement('div');d.id='novaver';d.className='novaver';d.setAttribute('role','status');
      d.innerHTML='<span>Tem uma versão nova do site.</span><button class="btn sm pri" type="button">Atualizar</button>';
      d.querySelector('button').onclick=()=>location.reload();document.body.appendChild(d);});}})();
let pedidoInstalar=null;
const instalado=()=>{try{return matchMedia('(display-mode: standalone)').matches||navigator.standalone===true}catch(e){return false}};
const ehIOS=()=>/iphone|ipad|ipod/i.test(navigator.userAgent)&&!window.MSStream;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();pedidoInstalar=e;redesenhar();});
window.addEventListener('appinstalled',()=>{pedidoInstalar=null;redesenhar();});
function instalar(){if(pedidoInstalar){const p=pedidoInstalar;pedidoInstalar=null;p.prompt();p.userChoice.finally(()=>redesenhar());return;}
  let d=document.getElementById('instbox');if(d)d.remove();d=document.createElement('div');d.id='instbox';d.className='modal';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');
  d.innerHTML=`<div class="mbox" style="max-width:460px"><h2 style="margin-top:0">Instalar no celular</h2>${ehIOS()?
   `<ol class="inst"><li>No Safari, toque no botão <b>Compartilhar</b> (o quadrado com a seta para cima).</li><li>Role e toque em <b>Adicionar à Tela de Início</b>.</li><li>Toque em <b>Adicionar</b>. O ícone do ATC aparece junto dos seus apps.</li></ol>`:
   `<ol class="inst"><li>Abra o menu do navegador (os três pontinhos no canto).</li><li>Toque em <b>Instalar app</b> ou <b>Adicionar à tela inicial</b>.</li><li>Confirme. O ícone do ATC aparece junto dos seus apps.</li></ol>`}
   <p class="sm mut">Depois de instalado, o site abre em tela cheia e funciona mesmo sem internet. O que você responder offline vai para a sua conta quando a conexão voltar.</p><button class="btn pri" id="instok">Entendi</button></div>`;
  document.body.appendChild(d);const f=()=>d.remove();d.addEventListener('click',e=>{if(e.target===d)f();});d.querySelector('#instok').onclick=f;d.querySelector('#instok').focus();}

/* ---------- Menu ---------- */
const IC={
 casa:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M3 11l9-7 9 7v9a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z"/></svg>',
 perfil:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
 painel:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
 a11y:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="4.5" r="2"/><path d="M4 8.5l8 1.5 8-1.5M12 10v4.5M12 14.5l-3.5 6.5M12 14.5l3.5 6.5"/></svg>',
 contraste:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 010 18z" fill="currentColor"/></svg>',
 texto:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 19l5-13 5 13M4.8 14.5h6.4M14 19l3.5-9 3.5 9M15.2 16h4.6"/></svg>',
 fonte:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 19l5-13 5 13M4.8 14.5h6.4"/><circle cx="18" cy="15.5" r="3"/><path d="M21 12v7"/></svg>',
 movimento:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1M3 3l18 18"/></svg>',
 foco:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
 inst:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M12 7v7M9 11l3 3 3-3M10 18h4"/></svg>',
 mod:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h7v7H4zM13 5h7v7h-7zM4 14h7v6H4zM13 14h7v6h-7z"/></svg>'};
function resumoA11y(){const t={light:'Tema claro',dark:'Tema escuro',auto:'Tema do aparelho'}[escolhaTema()];const n=Object.keys(lerA11y()).length;
  return t+(n?` · ${n} ${n===1?'ajuste ativo':'ajustes ativos'}`:'');}
function item(href,icone,txt,atual){return `<a class="mi${atual?' atual':''}" href="${href}"${atual?' aria-current="page"':''}>${icone}<span>${txt}</span></a>`;}
function desenharMenu(){const m=document.getElementById('amenu');if(!m)return;
  const N=window.NUVEM||{};
  const mods=(C.modulos||[]).map(x=>{const aqui=MOD&&MOD.n===x.n;const l=x.pronto&&resumoLocal(x.n);
    const info=aqui?'Você está aqui':x.pronto?(l?`${l.lic} ${l.lic===1?"trilha":"trilhas"} · ${l.q} ${l.q===1?"questão":"questões"}`:'Disponível'):'Em breve';
    const corpo=`<span class="mnum" style="--mc:${esc(x.cor)}">${x.n}</span><span class="mtx"><b>Módulo ${x.n} · P${x.n}</b><span>${esc(x.nome)}</span></span><span class="mst">${info}</span>`;
    return x.pronto?`<a class="mmod${aqui?' atual':''}" href="${RAIZ}modulo-${x.n}/"${aqui?' aria-current="page"':''}>${corpo}</a>`:`<div class="mmod off" aria-disabled="true">${corpo}</div>`;}).join('');
  m.innerHTML=`<div class="msec">
     ${item(RAIZ,IC.casa,'Todos os módulos',PAG==='inicio')}
     ${MOD?item('#inicio',IC.mod,`Início do Módulo ${MOD.n}`,false):''}
     ${item(RAIZ+'perfil/',IC.perfil,'Meu perfil e estatísticas',PAG==='perfil')}
     ${N.admin?item(RAIZ+'painel/',IC.painel,'Painel do monitor',PAG==='painel'):''}
     ${!instalado()?`<button type="button" class="mi macc" data-menu="instalar">${IC.inst}<span class="mtx2"><span>Instalar no celular</span><span class="xs mut">abre como app e funciona sem internet</span></span></button>`:''}
    </div>
    <div class="msec"><span class="mtit">Módulos</span>${mods}</div>
    <div class="msec">
     <button type="button" class="mi macc" data-menu="a11y" aria-expanded="${abertoA11y}" aria-controls="a11ybox">${IC.a11y}<span class="mtx2"><span>Aparência e acessibilidade</span><span class="xs mut">${resumoA11y()}</span></span><span class="chev2" aria-hidden="true"></span></button>
     <div id="a11ybox" ${abertoA11y?'':'hidden'}>
      <div class="seg seg3" role="radiogroup" aria-label="Tema">
       ${[['light',SOL,'Claro'],['dark',LUA,'Escuro'],['auto',TELA,'Sistema']].map(([v,i,t])=>`<button type="button" role="radio" aria-checked="${escolhaTema()===v}" data-tema="${v}">${i}${t}</button>`).join('')}
      </div>
      <div class="arow"><span class="mtit" style="padding:0">Acessibilidade</span>${Object.keys(lerA11y()).length?'<button type="button" class="alink" data-menu="limpar">Voltar ao padrão</button>':''}</div>
      <div class="alist">${AJ.map(([k,t,d])=>{const on=!!lerA11y()[k];return `<button type="button" class="aopt" role="switch" aria-checked="${on}" data-a11y="${k}">${IC[k]}<span class="atx"><b>${t}</b><span>${d}</span></span><span class="sw" aria-hidden="true"></span></button>`;}).join('')}</div>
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
    const ab=e.target.closest('[data-a11y]');if(ab){e.stopPropagation();trocarA11y(ab.dataset.a11y);return;}
    if(e.target.closest('[data-menu=limpar]')){e.stopPropagation();limparA11y();const x=m.querySelector('[data-menu=a11y]');x&&x.focus();return;}
    if(e.target.closest('[data-menu=a11y]')){e.stopPropagation();abertoA11y=!abertoA11y;try{localStorage.setItem('atc-a11y-aberto',abertoA11y?'1':'0')}catch(e){}redesenhar();
      const x=m.querySelector('[data-menu=a11y]');x&&x.focus();if(abertoA11y){const bx=document.getElementById('a11ybox');bx&&bx.scrollIntoView({block:'nearest'});}return;}
    if(e.target.closest('[data-menu=instalar]')){fechar();instalar();return;}
    if(e.target.closest('[data-menu=entrar]')){fechar();const en=document.getElementById('btnEntrar');en&&en.click();return;}
    if(e.target.closest('a'))fechar();});
  document.addEventListener('click',e=>{if(!wrap.contains(e.target))fechar();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')fechar(true);});
  try{matchMedia('(prefers-color-scheme: dark)').addEventListener('change',desenharBotaoTema);}catch(e){}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',montar);else montar();
window.ATCMENU={aplicarTema,temaAtual,trocarA11y,limparA11y,instalar};
})();
