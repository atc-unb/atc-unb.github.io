// Sítios da enzima (laboratório do Módulo 2): faz as 6 etapas guiadas e os 5 desafios sem ajuda,
// errando de propósito, em 320, 390 e 1280 px, nos temas claro e escuro. SHOTS=pasta salva os prints.
const {chromium}=require('/opt/node-tools/node_modules/playwright');
const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-proxy-server']});
const errs=[],D=process.env.SHOTS;
await Promise.all([[320,640],[390,844],[1280,900]].flatMap(t=>['dark','light'].map(m=>[...t,m])).map(async([w,h,tema])=>{
 const c=await b.newContext({serviceWorkers:'block',viewport:{width:w,height:h}});await c.addInitScript(t=>localStorage.setItem('atc-tema',t),tema);
 const p=await c.newPage();await p.route('**/core/lib/supabase.js',r=>r.abort());p.on('pageerror',e=>errs.push(e.message));
 await p.route(u=>!u.href.startsWith('http://localhost'),r=>r.abort());
 await p.goto('http://localhost:8765/modulo-2/#lab');await p.waitForSelector('.l2nav');
 const shot=async n=>{if(D)await p.screenshot({path:`${D}/${w}-${tema}-${n}.png`});};
 const vaza=async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'rolagem lateral '+w);
 const peca=k=>p.click(`[data-l2pc="${k}"]`),sitio=s=>p.click(`[data-l2st="${s}"]`),trab=()=>p.click('[data-l2z=trab]');
 const feitos=()=>p.$eval('[data-passo]',x=>+x.dataset.passo);
 const R=[[['sub','ativo'],0],[['comp','ativo'],['sub','ativo']],[['pos','alo'],['sub','ativo'],0],[['neg','alo'],['sub','ativo'],0],[['sub','ativo'],['ncomp','alo'],0],[['incomp','ativo'],['sub','ativo'],['incomp','ativo'],0]];
 const certo=[0,1,0,1,1,0];
 for(let i=0;i<6;i++){await shot(`e${i+1}-a`);let n=0;
  for(const a of R[i]){if(a){
     if(a[0]!=='incomp'){await peca(a[0]);await sitio(a[1]==='alo'?'ativo':'alo');assert.equal(await feitos(),n,'sítio errado não conta');}else await peca(a[0]);
     await sitio(a[1]);}else await trab();
   n++;assert.equal(await feitos(),n,`etapa ${i+1} passo ${n}`);await vaza();}
  await shot(`e${i+1}-b`);
  await p.click(`[data-l2r="${1-certo[i]}"]`);assert(await p.$('.l2acao .l2esc'),'explica o erro');assert(!await p.$('.fb.ok'));await shot(`e${i+1}-c`);
  await p.click(`[data-l2r="${certo[i]}"]`);assert(await p.$('.fb.ok'));await vaza();await shot(`e${i+1}-d`);
  await p.click('.btn.pri[data-l2e]');}
 const sol={'mais rápido':[['pos','alo'],['sub','ativo'],0],'Ocupe a vaga':[['comp','ativo']],'sem ocupar':[['ncomp','alo']],'Tranque':[['sub','ativo'],['incomp','ativo']],'Diminua':[['neg','alo']]};
 const vistos=new Set();for(let k=0;k<60&&vistos.size<5;k++){const t=await p.textContent('.l1des');const q=Object.keys(sol).find(x=>t.includes(x));assert(q,t);
  if(!vistos.has(q)){vistos.add(q);await p.click('[data-l2z=dica]');await shot('f-dica'+vistos.size);
   for(const a of sol[q]){if(a){await peca(a[0]);await sitio(a[1]);}else await trab();}
   assert(await p.$('.fb.ok'),q);await vaza();await shot('f-ok'+vistos.size);}
  await p.click('[data-l2z=novo]');}
 assert.equal(vistos.size,5);
 // desafio: dá para tirar peça e tentar de novo; teclado funciona
 await p.click('[data-l2e="0"]');await p.focus('[data-l2pc=sub]');await p.keyboard.press('Enter');await p.focus('[data-l2st=ativo]');await p.keyboard.press('Enter');assert.equal(await feitos(),1);
 for(const t of ['curva','carga','exerc','sitios']){await p.click(`[data-l2tab=${t}]`);await vaza();}
 console.log('ok',w,tema);await c.close();}));
console.log('ERRS',errs);assert.equal(errs.length,0);await b.close();})().catch(e=>{console.error(e);process.exit(1)});
