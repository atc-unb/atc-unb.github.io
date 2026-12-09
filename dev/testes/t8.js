const {chromium}=require('/opt/npm-tools/node_modules/playwright');const fs=require('fs');
const MOCK=fs.readFileSync('/home/claude/work/atctest/mock-supabase.js','utf8');
const CFG=`window.ATC_CONFIG=${JSON.stringify({supabaseUrl:'https://x.supabase.co',supabaseKey:'anon',semestre:'2027.1',modulos:[{n:1,nome:'Química da vida',resumo:'a',cor:'#b0479f',pronto:false},{n:2,nome:'Proteínas e enzimas',resumo:'b',cor:'#a3127f',pronto:false},{n:3,nome:'Carboidratos, lipídeos e membranas',resumo:'c',cor:'#6a2c91',pronto:false},{n:4,nome:'Ácidos nucleicos e célula',resumo:'d',cor:'#4b2373',pronto:true}]})};`;
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-proxy-server']});
for(const vp of [{width:390,height:844,n:'m'},{width:1280,height:860,n:'d'}]){
const ctx=await b.newContext({viewport:{width:vp.width,height:vp.height},colorScheme:'light'});
await ctx.route('https://cdn.jsdelivr.net/**',r=>r.fulfill({body:MOCK,contentType:'text/javascript'}));
await ctx.route('https://fonts.googleapis.com/**',r=>r.abort());await ctx.route('**/core/config.js',r=>r.fulfill({body:CFG,contentType:'text/javascript'}));
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8765/modulo-4/');await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForTimeout(700);
await p.screenshot({path:`/tmp/n_${vp.n}_home.png`});
console.log(vp.n,'nav',await p.$$eval(vp.n==='m'?'#bnav a':'#nav a',x=>x.map(e=>e.innerText+(e.classList.contains('on')?'*':''))));
for(const h of ['praticar','revisar','treino','cartoes','caderno','trilhas','licao-t2','simulado','vespera']){await p.goto('http://localhost:8765/modulo-4/#'+h);await p.waitForTimeout(250);
 console.log(h,'| on:',await p.$$eval('#bnav a.on,#nav a.on',x=>x.map(e=>e.innerText).join('/')),'| sub:',await p.$$eval('.subnav a',x=>x.map(e=>e.innerText+(e.classList.contains('on')?'*':'')).join(',')));
 if(['praticar','revisar','treino'].includes(h))await p.screenshot({path:`/tmp/n_${vp.n}_${h}.png`});}
console.log('onde',await p.evaluate(()=>localStorage.getItem('atc-onde')));
await p.goto('http://localhost:8765/modulo-4/#inicio');await p.waitForTimeout(300);
await p.click('[data-act=quinze]');await p.waitForTimeout(300);
console.log('sessao',await p.$eval('.qtop',e=>e.innerText.replace(/\n/g,' ')));
for(let i=0;i<12;i++){const q=await p.$('#qc [data-v="1"], #qc .opt, #qc .wd, #qc [data-c]');if(!q)break;
  if(await p.$('#qc [data-c]')){await p.click('#qc [data-c]');await p.click('#qc [data-n]');}else await q.click();
  await p.waitForTimeout(80);await p.click('#snext');await p.waitForTimeout(80);}
await p.waitForTimeout(300);await p.screenshot({path:`/tmp/n_${vp.n}_fim.png`,fullPage:true});
console.log('fim',(await p.$eval('#main',e=>e.innerText)).slice(0,160).replace(/\n/g,' | '));
await p.click('[data-act=fc5]');await p.waitForTimeout(200);console.log('fc',await p.$eval('.qtop',e=>e.innerText.replace(/\n/g,' ')));
await p.goto('http://localhost:8765/modulo-4/#inicio');await p.reload();await p.waitForTimeout(500);
console.log('meta',await p.$eval('.meta .metatop',e=>e.innerText.replace(/\n/g,' ')));await p.click('[data-act=meta][data-n="10"]');
console.log('meta10',await p.$eval('.meta .metatop',e=>e.innerText.replace(/\n/g,' ')));
await p.screenshot({path:`/tmp/n_${vp.n}_home2.png`,fullPage:true});
console.log('ERRS',vp.n,errs);await ctx.close();}
await b.close();})();
