const {chromium}=require('/opt/node-tools/node_modules/playwright');const fs=require('fs');
const MOCK=fs.readFileSync(__dirname+'/mock-supabase.js','utf8');
const CFG=`window.ATC_CONFIG=${JSON.stringify({supabaseUrl:'https://x.supabase.co',supabaseKey:'anon',semestre:'2027.1',modulos:[{n:1,nome:'Química da vida',resumo:'a',cor:'#b0479f',pronto:false},{n:2,nome:'Proteínas e enzimas',resumo:'b',cor:'#a3127f',pronto:false},{n:3,nome:'Carboidratos, lipídeos e membranas',resumo:'c',cor:'#6a2c91',pronto:false},{n:4,nome:'Ácidos nucleicos e célula',resumo:'d',cor:'#4b2373',pronto:true}]})};`;
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-proxy-server']});
const ctx=await b.newContext({viewport:{width:390,height:844}});
await ctx.route('https://cdn.jsdelivr.net/**',r=>r.fulfill({body:MOCK,contentType:'text/javascript'}));
await ctx.route('https://fonts.googleapis.com/**',r=>r.abort());await ctx.route('**/core/config.js',r=>r.fulfill({body:CFG,contentType:'text/javascript'}));
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8765/');await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForTimeout(500);
console.log('home vazia:',await p.$eval('#continuar',e=>e.innerText.slice(0,80)));
// aluno anônimo responde e reporta
await p.goto('http://localhost:8765/modulo-4/#provas');await p.waitForTimeout(400);await p.click('[data-act=prova]');await p.waitForTimeout(200);
await p.click('#qc [data-v="1"]');await p.waitForTimeout(150);
await p.click('#qc [data-rep]');await p.waitForTimeout(150);
await p.screenshot({path:'/tmp/r_modal.png'});
await p.click('.repm [value=confuso]');await p.fill('#reptxt','No slide estava escrito diferente');await p.click('#repok');await p.waitForTimeout(300);
console.log('botao depois:',await p.$eval('#qc [data-rep]',e=>e.innerText+' disabled='+e.disabled));
console.log('db reportes:',await p.evaluate(()=>JSON.stringify(JSON.parse(localStorage.getItem('MOCKDB')).reportes.map(r=>[r.item,r.tipo,r.texto,r.user_id,r.modulo]))));
// flashcard report
await p.goto('http://localhost:8765/modulo-4/#cartoes');await p.waitForTimeout(300);await p.click('[data-act=fcgo]');await p.waitForTimeout(150);await p.click('.flash');await p.waitForTimeout(150);
console.log('fc rep:',await p.$$eval('[data-rep]',x=>x.map(e=>e.dataset.rep)));
// continuar
await p.goto('http://localhost:8765/modulo-4/#licao-t3');await p.waitForTimeout(300);await p.click('[data-act=lnext]');await p.waitForTimeout(150);await p.click('[data-act=lnext]');await p.waitForTimeout(150);
await p.goto('http://localhost:8765/');await p.waitForTimeout(500);console.log('continuar:',await p.$eval('#continuar',e=>e.innerText.replace(/\n/g,' | ')),'href',await p.$eval('#continuar a',e=>e.getAttribute('href')));
await p.screenshot({path:'/tmp/r_index.png'});
// menu instalar
await p.click('#brand');await p.waitForTimeout(150);console.log('instalar no menu:',!!await p.$('[data-menu=instalar]'));await p.click('[data-menu=instalar]');await p.waitForTimeout(150);console.log('modal inst:',await p.$eval('#instbox h2',e=>e.innerText));await p.click('#instok');
// SW
await p.waitForTimeout(1500);console.log('sw:',await p.evaluate(async()=>{const r=await navigator.serviceWorker.getRegistration();return r?r.active?'ativo':'instalando':'nenhum'}));
await p.reload();await p.waitForTimeout(1500);
// admin vê painel
await p.evaluate(()=>{localStorage.setItem('atc-consent-v1','x');localStorage.setItem('MOCKSESSION',JSON.stringify({user:{id:'u-a',email:'admin@teste.com',user_metadata:{full_name:'Admin',nome_atc:'Admin'}}}))});
await p.goto('http://localhost:8765/painel/');await p.waitForTimeout(2500);
console.log('painel:',(await p.$eval('#main',e=>e.innerText)).slice(0,600).replace(/\n/g,' | '));
await p.screenshot({path:'/tmp/r_painel.png',fullPage:true});
await p.click('[data-rep-ok]');await p.waitForTimeout(400);console.log('resolvido:',await p.evaluate(()=>JSON.parse(localStorage.getItem('MOCKDB')).reportes[0].resolvido),'| aberto agora:',await p.$$eval('.reps .repi:not(.feito)',x=>x.length));
p.once('dialog',d=>d.accept());await p.click('details summary');await p.click('[data-rep-del]');await p.waitForTimeout(400);console.log('apagado:',await p.evaluate(()=>JSON.parse(localStorage.getItem('MOCKDB')).reportes.length));
// offline
await p.goto('http://localhost:8765/modulo-4/');await p.waitForTimeout(1500);
await ctx.setOffline(true);await p.reload().catch(e=>console.log('reload offline err',e.message));await p.waitForTimeout(1500);
console.log('offline modulo:',await p.$eval('h1',e=>e.innerText).catch(()=>'FALHOU'));
await p.goto('http://localhost:8765/perfil/').catch(e=>console.log('perfil off',e.message));await p.waitForTimeout(1500);console.log('offline perfil:',await p.$eval('h1',e=>e.innerText).catch(()=>'FALHOU'));
await ctx.setOffline(false);
console.log('ERRS',errs);await b.close();})();
