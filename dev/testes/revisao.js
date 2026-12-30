const {chromium}=require('/opt/node-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-proxy-server']});
const out=[];
for(const vp of [{n:'cel',width:390,height:844},{n:'pc',width:1280,height:900}])for(const tema of ['light','dark']){
 const ctx=await b.newContext({serviceWorkers:'block',viewport:vp});await ctx.addInitScript(t=>{try{localStorage.setItem('atc-tema',t)}catch(e){}},tema);
 const p=await ctx.newPage();let cur='';
 p.on('pageerror',e=>out.push(`${vp.n}/${tema} ${cur} PAGEERR ${e.message}`));
 p.on('console',m=>{if(m.type()==='error'&&!/ERR_FAILED|ERR_BLOCKED|jsdelivr|fonts/.test(m.text()))out.push(`${vp.n}/${tema} ${cur} CONSOLE ${m.text()}`)});
 p.on('response',r=>{if(r.url().includes('localhost')&&r.status()>=400)out.push(`${vp.n}/${tema} ${cur} HTTP${r.status()} ${r.url()}`)});
 await p.route('**/core/lib/supabase.js',r=>r.abort());await p.route('https://fonts.googleapis.com/**',r=>r.abort());await p.route('**/*supabase.co/**',r=>r.abort());
 const pages=['/','/perfil/','/painel/','/privacidade.html'];
 for(let m=1;m<=4;m++)for(const h of ['','#trilhas','#treino','#provas','#simulado','#lab','#montar','#cartoes','#erro','#lacunas','#dissertativas','#caderno','#vespera','#praticar','#revisar'])pages.push(`/modulo-${m}/${h}`);
 for(const u of pages){cur=u;await p.goto('http://localhost:8765'+u);await p.waitForTimeout(250);
  const r=await p.evaluate(()=>{const imgs=[...document.images].filter(i=>i.complete&&i.naturalWidth===0).map(i=>i.src);const sw=document.documentElement.scrollWidth;const main=document.querySelector('#main');return {imgs,over:sw>innerWidth+1?sw:0,vazio:main?main.innerText.trim().length<5:false,h1:document.querySelectorAll('h1').length}});
  if(r.imgs.length)out.push(`${vp.n}/${tema} ${u} IMGQUEBRADA ${r.imgs}`);if(r.over)out.push(`${vp.n}/${tema} ${u} OVERFLOW ${r.over}`);if(r.vazio)out.push(`${vp.n}/${tema} ${u} VAZIO`);if(r.h1!==1)out.push(`${vp.n}/${tema} ${u} H1=${r.h1}`);}
 // trilhas inteiras no celular claro (M1 e M4; M2/M3 já testados)
 if(vp.n==='cel')for(const m of [1,2,3,4]){const T=await (async()=>{await p.goto(`http://localhost:8765/modulo-${m}/#trilhas`);await p.waitForTimeout(200);return p.evaluate(()=>TRILHAS.map(t=>t.id))})();
  for(const t of T){cur=`m${m}/${t}`;await p.goto(`http://localhost:8765/modulo-${m}/#licao-${t}`);await p.waitForTimeout(200);
   for(let k=0;k<50;k++){const r=await p.evaluate(()=>{const sw=document.documentElement.scrollWidth;const bad=[...document.querySelectorAll('#main img')].filter(i=>i.complete&&i.naturalWidth===0).length;return {over:sw>innerWidth+1?sw:0,bad}});
    if(r.over)out.push(`${vp.n}/${tema} ${cur} passo ${k} OVERFLOW ${r.over}`);if(r.bad)out.push(`${vp.n}/${tema} ${cur} passo ${k} IMG`);
    const q=await p.$('#qslot .opt:not([disabled]), #qslot [data-v]:not([disabled])');if(q){try{await q.click({timeout:1500})}catch(e){}await p.waitForTimeout(50);}
    const nx=await p.$('[data-act=lnext]:not([disabled])');if(!nx)break;await nx.click();await p.waitForTimeout(60);}}}
 await ctx.close();}
console.log([...new Set(out)].join('\n')||'NADA');await b.close();})();
