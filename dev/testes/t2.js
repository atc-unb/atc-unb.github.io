// Teste 2: login simulado, sincronização e painel
const {chromium}=require('/opt/npm-tools/node_modules/playwright');const fs=require('fs');
const MOCK=fs.readFileSync('/home/claude/work/atctest/mock-supabase.js','utf8');
const CFG=fs.readFileSync('/home/claude/work/atc/core/config.js','utf8').replace("supabaseUrl:''","supabaseUrl:'https://x.supabase.co'").replace("supabaseKey:''","supabaseKey:'anon'");
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-proxy-server']});
const ctx=await b.newContext({viewport:{width:1280,height:900}});
await ctx.route('https://cdn.jsdelivr.net/**',r=>r.fulfill({body:MOCK,contentType:'text/javascript'}));
await ctx.route('https://fonts.googleapis.com/**',r=>r.abort());
await ctx.route('**/core/config.js',r=>r.fulfill({body:CFG,contentType:'text/javascript'}));
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept('APAGAR'));
const L=async(...a)=>console.log(...a);
// aluno responde sem login
await p.goto('http://localhost:8765/modulo-4/#provas');await p.waitForTimeout(400);
await L('botao entrar',await p.$eval('#conta',e=>e.textContent.trim()));
await p.click('[data-act=prova]');await p.waitForTimeout(200);for(let i=0;i<3;i++){await p.click('.qcard [data-v]');await p.waitForTimeout(150);await p.click('[data-act=snext]');await p.waitForTimeout(150);}
// login
await p.click('#btnEntrar');await p.waitForTimeout(200);await L('modal',await p.$eval('#privbox h2',e=>e.textContent));
await p.screenshot({path:'/tmp/b_modal.png'});
await Promise.all([p.waitForNavigation(),p.click('#privOk')]);await p.waitForTimeout(5000);
await L('avatar',await p.$eval('#conta',e=>e.textContent.trim().slice(0,30)));
let db=await p.evaluate(()=>JSON.parse(localStorage.getItem('MOCKDB')));
await L('perfis',db.perfis.map(x=>x.email+' '+x.nome),'progresso',db.progresso.map(x=>x.modulo+':'+Object.keys(x.estado.q).length));
// responde logado -> respostas
await p.goto('http://localhost:8765/modulo-4/#provas');await p.waitForTimeout(500);await p.click('[data-act=prova]');await p.waitForTimeout(200);
for(let i=0;i<5;i++){await p.click('.qcard [data-v]');await p.waitForTimeout(120);await p.click('[data-act=snext]');await p.waitForTimeout(120);}
await p.waitForTimeout(5000);
db=await p.evaluate(()=>JSON.parse(localStorage.getItem('MOCKDB')));await L('respostas',db.respostas.length,db.respostas[0]);
// outro aparelho: limpa progresso local, entra de novo, deve puxar da nuvem
await p.evaluate(()=>{localStorage.removeItem('atc-m4-v1')});await p.goto('http://localhost:8765/modulo-4/');await p.waitForTimeout(1500);
await L('apos limpar local, q =',await p.evaluate(()=>Object.keys((JSON.parse(localStorage.getItem('atc-m4-v1')||'{}').q)||{}).length));
// aluno comum no painel
await p.goto('http://localhost:8765/painel/');await p.waitForTimeout(1500);await L('painel aluno:',await p.$eval('#main',e=>e.innerText.slice(0,120).replace(/\n/g,' ')));
// mais 2 alunos ficticios
await p.evaluate(()=>{const d=JSON.parse(localStorage.getItem('MOCKDB'));const ag=Date.now();
  for(const [id,nm,dias] of [['u-b','Bruna',1],['u-c','Caio',10]]){d.perfis.push({id,email:nm.toLowerCase()+'@unb.br',nome:nm,criado_em:new Date(ag-dias*864e5).toISOString(),ultimo_acesso:new Date(ag-dias*864e5).toISOString()});
   for(let i=0;i<12;i++)d.respostas.push({id:999+i,user_id:id,modulo:4,item:'v'+(i%4),trilha:'t'+(1+i%3),ok:i%3!==0,criado_em:new Date(ag-dias*864e5).toISOString()});}
  localStorage.setItem('MOCKDB',JSON.stringify(d));});
// admin
await p.evaluate(()=>{localStorage.removeItem('MOCKSESSION');localStorage.setItem('MOCKUSER','admin@teste.com')});
await p.goto('http://localhost:8765/painel/');await p.waitForTimeout(800);
await Promise.all([p.waitForNavigation(),p.evaluate(()=>{document.querySelector('#btnEntrar').click()})]).catch(()=>{});
await p.waitForTimeout(300);if(await p.$('#privOk')){await Promise.all([p.waitForNavigation(),p.click('#privOk')]);}
await p.waitForTimeout(2500);
await L('painel admin:',await p.$eval('#main',e=>e.innerText.slice(0,400).replace(/\n/g,' | ')));
await p.screenshot({path:'/tmp/b_painel.png',fullPage:true});
const dl=p.waitForEvent('download');await p.click('#csv');const d=await dl;await L('csv',await d.suggestedFilename());
await p.setViewportSize({width:390,height:844});await p.goto('http://localhost:8765/painel/');await p.waitForTimeout(2000);await p.screenshot({path:'/tmp/b_painel_m.png',fullPage:true});
await L('overflow',await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth));
await p.click('#limpar');await p.waitForTimeout(2500);db=await p.evaluate(()=>JSON.parse(localStorage.getItem('MOCKDB')));await L('apos limpar',db.perfis.length,db.respostas.length);
console.log('ERRS',errs);await b.close();})();
