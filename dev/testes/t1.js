// Teste 1: sem Supabase configurado (como fica antes de você criar a conta)
const {chromium}=require('/opt/node-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-proxy-server']});
const p=await b.newPage({serviceWorkers:'block',viewport:{width:1280,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('**/core/lib/supabase.js',r=>r.abort());await p.route('https://fonts.googleapis.com/**',r=>r.abort());
await p.goto('http://localhost:8765/');await p.waitForTimeout(400);await p.screenshot({path:'/tmp/a_home.png'});
console.log('mods',await p.$$eval('.modc',x=>x.length),'conta',await p.$eval('#conta',e=>e.innerHTML.length));
await p.click('a.modc');await p.waitForTimeout(600);
console.log('url',p.url(),'title',await p.$eval('h1',e=>e.textContent),'nav',await p.$$eval('#nav a',x=>x.length));
await p.screenshot({path:'/tmp/a_m4.png'});
// percorre todas as rotas
for(const h of ['trilhas','treino','provas','simulado','lab','montar','cartoes','erro','lacunas','dissertativas','caderno','vespera','licao-t5']){await p.goto('http://localhost:8765/modulo-4/#'+h);await p.waitForTimeout(250);
 const t=await p.$eval('#main',e=>e.innerText.slice(0,60).replace(/\n/g,' '));console.log(h,'|',t);}
// responde algo e confere localStorage
await p.goto('http://localhost:8765/modulo-4/#provas');await p.waitForTimeout(300);await p.click('[data-act=prova]');await p.waitForTimeout(300);
await p.click('.qcard [data-v]');await p.waitForTimeout(200);
console.log('key',await p.evaluate(()=>Object.keys(localStorage)),'q',await p.evaluate(()=>Object.keys(JSON.parse(localStorage.getItem('atc-m4-v1')).q).length));
await p.goto('http://localhost:8765/');await p.waitForTimeout(300);console.log('tag',await p.$$eval('.modc .st',x=>x.map(e=>e.textContent)));
console.log('painel'); await p.goto('http://localhost:8765/painel/');await p.waitForTimeout(1000);console.log(await p.$eval('#main',e=>e.innerText.slice(0,160)));
console.log('ERRS',errs);await b.close();})();
