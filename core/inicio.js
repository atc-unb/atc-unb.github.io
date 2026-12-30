/* Página inicial */
(function(){
 const C=window.ATC_CONFIG,TR=window.TRILHAS_RESUMO,CAPA=n=>`<img src="core/capas/capa-${n}.webp" alt="" width="900" height="900" decoding="async">`,esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const $=i=>document.getElementById(i),ler=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}},est=n=>ler('atc-m'+n+'-v1')||{};
 const feita=(n,t)=>{const l=(est(n).lic||{})[t.id];return !!(l&&l.done)},feitas=n=>TR[n].filter(t=>feita(n,t)).length;
 const mods=C.modulos.filter(m=>m.pronto);
 /* próxima aula: a trilha em que o aluno parou; se já terminou, a primeira que falta, começando pelo módulo dele */
 function proxima(){const o=ler('atc-onde'),h=o&&/^licao-(t\d+)$/.exec(o.h||''),m0=o&&mods.find(m=>m.n===o.m);
  if(h&&m0){const t=TR[m0.n].find(x=>x.id===h[1]);if(t&&!feita(m0.n,t))return {m:m0,t};}
  for(const m of [m0,...mods].filter(Boolean)){const t=TR[m.n].find(t=>!feita(m.n,t));if(t)return {m,t};}return null;}
 function aula(novo){const p=proxima();if(!p){const o=ler('atc-onde'),m=(o&&mods.find(m=>m.n===o.m))||mods[mods.length-1];
   $('aula').innerHTML=`<a class="aula" style="--mc:${m.cor}" href="modulo-${m.n}/#simulado"><span class="arte">${CAPA(m.n)}</span><span class="info"><span class="kick">Você concluiu todas as trilhas</span><b class="tt">Hora do simulado</b><span class="onde">Módulo ${m.n} · ${esc(m.nome)}</span><span class="pe"><span class="btn pri big">Fazer o simulado <span aria-hidden="true">▶</span></span></span></span></a>`;return;}
  const {m,t}=p,l=(est(m.n).lic||{})[t.id]||{},s=l.step||0,min=Math.max(1,Math.ceil((t.min||10)*(t.p-s)/t.p));
  $('aula').innerHTML=`<a class="aula" style="--mc:${m.cor}" href="modulo-${m.n}/#licao-${t.id}"><span class="arte">${CAPA(m.n)}</span><span class="info"><span class="kick">${novo?'Comece por aqui':s?'Continue de onde parou':'Próxima trilha'}</span><b class="tt">${esc(t.t)}</b><span class="onde">Módulo ${m.n} · Trilha ${t.id.slice(1)}</span>
   ${s?`<span class="linha"><i style="width:${Math.round(s/t.p*100)}%"></i></span>`:''}<span class="pe"><span class="btn pri big">${s?'Continuar':'Começar'} <span aria-hidden="true">▶</span></span><span class="falta">${s?`Passo ${s+1} de ${t.p}<br>faltam ~${min} min`:`${t.p} passos<br>~${min} min`}</span></span></span></a>`;}
 /* atalhos do módulo da vez, para quem quer treinar em vez de seguir a trilha */
 function atalhos(novo){const o=ler('atc-onde'),m=(o&&mods.find(m=>m.n===o.m))||(proxima()||{}).m;if(novo||!m)return;
  $('aula').insertAdjacentHTML('beforeend',`<nav class="atal" aria-label="Atalhos do Módulo ${m.n}"><span>Módulo ${m.n}:</span><a href="modulo-${m.n}/#treino">Questões</a><a href="modulo-${m.n}/#simulado">Simulado</a><a href="modulo-${m.n}/#vespera">Véspera</a></nav>`);}
 function prog(novo){const box=$('prog');
  if(novo){box.innerHTML=`<section class="prog"><h2>O que tem aqui</h2><ul class="ofere"><li><b>Trilhas curtas</b> que explicam do zero, com desenhos e slides do professor</li><li><b>Questões das provas antigas</b> com gabarito comentado</li><li><b>Flashcards, simulado e resumo da véspera</b></li></ul></section>`;return;}
  const tot=mods.reduce((s,m)=>s+TR[m.n].length,0),f=mods.reduce((s,m)=>s+feitas(m.n),0),q=mods.reduce((s,m)=>s+Object.keys(est(m.n).q||{}).length,0),v=f/tot,c=2*Math.PI*42;
  box.innerHTML=`<section class="prog"><h2>Seu progresso</h2><div class="pgr">${f?`<div class="anel"><svg viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="ga" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7d9bff"/><stop offset="1" stop-color="#b98cff"/></linearGradient></defs><circle cx="50" cy="50" r="42" fill="none" stroke="var(--bg3)" stroke-width="10"/><circle cx="50" cy="50" r="42" fill="none" stroke="url(#ga)" stroke-width="10" stroke-linecap="round" stroke-dasharray="${c*v} ${c}" transform="rotate(-90 50 50)"/></svg><b>${Math.round(v*100)}%<small>das trilhas</small></b></div>`:""}
   <dl><div><dt>trilhas concluídas</dt><dd>${f}<small> de ${tot}</small></dd></div><div><dt>questões respondidas</dt><dd>${q}</dd></div></dl></div></section>`;}
 function modulos(){$('mods').innerHTML=C.modulos.map(m=>{const n=TR[m.n].length,f=feitas(m.n),ok=f===n;
  const c=`<span class="arte">${CAPA(m.n)}</span><span class="info"><span class="kick">Módulo ${m.n} · P${m.n}</span><b class="tt">${esc(m.nome)}</b><span class="ass">${esc(m.curto)}</span>${m.pronto?`<span class="linha"><i style="width:${Math.round(f/n*100)}%"></i></span><span class="st">${ok?'✓ Trilhas concluídas':f?`${f} de ${n} trilhas`:`${n} trilhas`}</span>`:'<span class="st">Em breve</span>'}</span>`;
  return m.pronto?`<a class="capa modc" style="--mc:${m.cor}" href="modulo-${m.n}/">${c}</a>`:`<div class="capa modc off" aria-disabled="true">${c}</div>`;}).join('');}
 function paraHoje(){const box=document.getElementById('parahoje'),L=HOJE.modulos(),falta=L.filter(x=>!x.feito),fez=HOJE.feitos().length;
  if(!L.length){box.innerHTML=HOJE.comecou()?`<div class="hj ok"><span class="hjok" aria-hidden="true">✓</span><p><b>${fez?'Revisão de hoje feita.':'Nada para revisar hoje.'}</b> <span class="mut">Bom momento para uma trilha nova.</span></p></div>`:'';return;}
  const chip=x=>`<a class="hjm" style="--mc:${x.m.cor}" href="modulo-${x.m.n}/#hoje"><span class="hjn">${x.m.n}</span><span><b>${HOJE.resumo(x)}</b><span class="sm mut">Módulo ${x.m.n}</span></span></a>`;
  if(!falta.length){box.innerHTML=`<div class="hj ok"><span class="hjok" aria-hidden="true">✓</span><p><b>Revisão de hoje feita.</b> <span class="mut">Se quiser mais, ainda tem coisa guardada:</span></p><div class="hjms">${L.map(chip).join('')}</div></div>`;return;}
  const a=falta[0];
  /* mostra só a primeira rodada: uma pilha grande desanima */
  const resto=falta.slice(1).reduce((s,x)=>s+x.q.length+x.c.length,0),e=a.erros,todas=e&&e===a.q.length;
  const oque=todas?`<b>${e===1?'1 questão':e+' questões'} que você errou</b>${a.c.length?` e ${a.c.length===1?'1 flashcard':a.c.length+' flashcards'}`:''}`:`<b>${HOJE.resumo(a)}</b>${e?`, incluindo ${e===1?'1 que você errou':e+' que você errou'}`:' para rever'}`;
  box.innerHTML=`<section class="hj hjc" aria-labelledby="hjt"><div><h2 id="hjt">Para hoje</h2><p>${oque} · Módulo ${a.m.n} <span class="mut">~${HOJE.minutos(a)} min${resto?`. Depois, mais ${resto} de outro${falta.length>2?'s módulos':' módulo'}`:''}</span></p></div><a class="btn big" href="modulo-${a.m.n}/#hoje">Revisar</a></section>`;}

 window.INICIO_REDRAW=()=>{const novo=!HOJE.comecou()&&!mods.some(m=>feitas(m.n))&&!ler('atc-onde'),nome=window.NUVEM&&NUVEM.nome?NUVEM.nome.split(' ')[0]:'';
  document.body.classList.toggle('jaestuda',!novo);
  $('ola').textContent=novo?'Boas-vindas à monitoria de Do Átomo à Célula':nome?`Oi, ${nome}!`:'Bom te ver de novo!';$('olasub').textContent=novo?'Um módulo para cada prova da disciplina.':'';
  aula(novo);atalhos(novo);prog(novo);paraHoje();modulos();
  const nuv=window.NUVEM&&NUVEM.ativo;$('conta2').innerHTML=nuv&&NUVEM.user?'':'<p class="mut sm semconta">Você pode usar sem conta: o progresso fica neste navegador. Entrando com o Google, ele vai junto para qualquer aparelho, e a monitoria vê quais assuntos a turma mais erra.'+(nuv?' <button type="button" class="lk" id="vpriv">O que acontece com meus dados?</button>':'')+'</p>';};INICIO_REDRAW();
 window.addEventListener('pageshow',e=>{if(e.persisted)INICIO_REDRAW();});
 document.addEventListener('click',e=>{if(e.target&&e.target.id==='vpriv'){const b=document.querySelector('#btnEntrar')||document.querySelector('#btnPriv');if(b)b.click();}});
})();
