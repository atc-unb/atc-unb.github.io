// Teste 11: convite para entrar com o Google (quem chega sem login)
const {chromium}=require('/opt/node-tools/node_modules/playwright');const fs=require('fs');
const MOCK=fs.readFileSync(__dirname+'/mock-supabase.js','utf8');
const CFG=fs.readFileSync(__dirname+'/../../core/config.js','utf8').replace("supabaseUrl:''","supabaseUrl:'https://x.supabase.co'").replace("supabaseKey:''","supabaseKey:'anon'");
const OUT=process.argv[2]||'/tmp';
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-proxy-server']});
for(const sc of ['dark','light']){
const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,colorScheme:sc});
await ctx.route('https://cdn.jsdelivr.net/**',r=>r.fulfill({body:MOCK,contentType:'text/javascript'}));
await ctx.route('https://fonts.googleapis.com/**',r=>r.abort());
await ctx.route('**/core/config.js',r=>r.fulfill({body:CFG,contentType:'text/javascript'}));
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8765/');await p.evaluate(()=>{localStorage.setItem('MOCKCONVITE','1');localStorage.removeItem('atc-convite-ate');localStorage.setItem('MOCKUSER','aluno@teste.com');});
await p.goto('http://localhost:8765/modulo-1/');await p.waitForTimeout(2000);
console.log(sc,'convite aparece',!!(await p.$('#convitebox')));await p.screenshot({path:OUT+`/convite-${sc}.png`});
await p.click('#convNo');await p.waitForTimeout(300);console.log('fechou',!(await p.$('#convitebox')),'toast',await p.evaluate(()=>(document.querySelector('.toast,#ntoast')||{}).textContent));
await p.reload();await p.waitForTimeout(2000);console.log('volta logo depois?',!!(await p.$('#convitebox')));
await p.evaluate(()=>localStorage.setItem('atc-convite-ate',String(Date.now()-1)));await p.reload();await p.waitForTimeout(2000);console.log('volta depois de 3 dias?',!!(await p.$('#convitebox')));
await p.click('#convOk');await p.waitForTimeout(200);console.log('abre privacidade',!!(await p.$('#privbox')));
await Promise.all([p.waitForNavigation(),p.click('#privOk')]);await p.waitForTimeout(1500);
console.log('logado',!!(await p.$('#btnConta')),'convite some',!(await p.$('#convitebox')));
await p.reload();await p.waitForTimeout(2000);console.log('logado não vê convite',!(await p.$('#convitebox')));
console.log('ERRS',errs);await ctx.close();}
await b.close();})();
