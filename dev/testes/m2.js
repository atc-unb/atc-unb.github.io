const {chromium}=require('/opt/node-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-proxy-server']});
const p=await b.newPage({serviceWorkers:'block',viewport:{width:1280,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push('console:'+m.text())});
await p.route('**/core/lib/supabase.js',r=>r.abort());await p.route('https://fonts.googleapis.com/**',r=>r.abort());
await p.goto('http://localhost:8765/');await p.waitForTimeout(400);
console.log('mods',await p.$$eval('.modc',x=>x.map(e=>e.innerText.replace(/\n/g,' ').slice(0,60))));
await p.goto('http://localhost:8765/modulo-2/');await p.waitForTimeout(600);await p.screenshot({path:'/tmp/m2_home.png'});
for(const h of ['trilhas','praticar','revisar','treino','provas','simulado','cartoes','erro','lacunas','dissertativas','caderno','vespera','lab','montar']){await p.goto('http://localhost:8765/modulo-2/#'+h);await p.waitForTimeout(250);
 const t=await p.$eval('#main',e=>e.innerText.slice(0,90).replace(/\n/g,' '));console.log(h,'|',t);}
await p.goto('http://localhost:8765/modulo-2/#vespera');await p.waitForTimeout(300);await p.screenshot({path:'/tmp/m2_vesp.png',fullPage:true});
await p.goto('http://localhost:8765/modulo-2/#provas');await p.waitForTimeout(300);await p.screenshot({path:'/tmp/m2_provas.png',fullPage:true});
// todas as lições, todos os passos
for(let i=1;i<=11;i++){await p.goto('http://localhost:8765/modulo-2/#licao-t'+i);await p.waitForTimeout(200);
  let n=0;for(let k=0;k<40;k++){const q=await p.$('#qslot .opt, #qslot [data-v]');if(q){await q.click();await p.waitForTimeout(60);}
   const nx=await p.$('[data-act=lnext]:not([disabled])');if(!nx)break;await nx.click();await p.waitForTimeout(60);n++;}
  console.log('t'+i,'passos',n);}
// simulado
await p.goto('http://localhost:8765/modulo-2/#simulado');await p.waitForTimeout(200);await p.click('[data-act=simgo]');await p.waitForTimeout(300);
console.log('sim',await p.$eval('#main',e=>e.innerText.slice(0,120).replace(/\n/g,' ')));
await p.goto('http://localhost:8765/modulo-2/#treino');await p.waitForTimeout(200);console.log('kinds',await p.$$eval('[name=tk]',x=>x.map(e=>e.value)));
await p.click('[data-act=tgo]');await p.waitForTimeout(300);
for(let k=0;k<10;k++){const q=await p.$('.qcard [data-v]:not([disabled]), .qcard .opt:not([disabled]), .qcard .wd:not([disabled])');if(q){await q.click();await p.waitForTimeout(80);}const nx=await p.$('[data-act=next]');if(nx)await nx.click();await p.waitForTimeout(80);}
await p.screenshot({path:'/tmp/m2_treino.png',fullPage:true});
console.log('ERRS',errs);await b.close();})();
