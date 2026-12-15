const {chromium}=require('/opt/node-tools/node_modules/playwright');const fs=require('fs');
const MOCK=fs.readFileSync(__dirname+'/mock-supabase.js','utf8');
const CFG=`window.ATC_CONFIG=${JSON.stringify({supabaseUrl:'https://x.supabase.co',supabaseKey:'anon',semestre:'2027.1',modulos:[{n:1,nome:'Química da vida',resumo:'a',cor:'#b0479f',pronto:false},{n:2,nome:'Proteínas e enzimas',resumo:'b',cor:'#a3127f',pronto:false},{n:3,nome:'Carboidratos, lipídeos e membranas',resumo:'c',cor:'#6a2c91',pronto:false},{n:4,nome:'Ácidos nucleicos e célula',resumo:'d',cor:'#4b2373',pronto:true}]})};`;
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-proxy-server']});
for(const vp of [{width:1280,height:860,n:'d'},{width:390,height:844,n:'m'}]){
const ctx=await b.newContext({viewport:{width:vp.width,height:vp.height},colorScheme:'light'});
await ctx.route('https://cdn.jsdelivr.net/**',r=>r.fulfill({body:MOCK,contentType:'text/javascript'}));
await ctx.route('https://fonts.googleapis.com/**',r=>r.abort());await ctx.route('**/core/config.js',r=>r.fulfill({body:CFG,contentType:'text/javascript'}));
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8765/modulo-4/');
await p.evaluate(()=>{localStorage.clear();localStorage.setItem('atc-consent-v1','x');const uid='u-admin@teste.com';
 localStorage.setItem('MOCKSESSION',JSON.stringify({user:{id:uid,email:'admin@teste.com',user_metadata:{full_name:'Gabriel Goulart',nome_atc:'Gabriel Goulart'}}}));
 const q={};for(let i=0;i<40;i++)q['v'+i]={s:2,c:i%3?2:1,b:i%3?3:1,d:0,w:i%3?0:1};
 const st={q,lic:{t1:{done:true},t2:{done:true},t3:{step:4}},fc:{},xp:620,days:3,last:'',combo:0,best:9,sims:[{d:'2026-12-01',nota:6.5,min:30},{d:'2026-12-05',nota:7.8,min:28}],ts:Date.now(),uid};
 const t=new Date();st.last=t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0');
 localStorage.setItem('atc-m4-v1',JSON.stringify(st));
 const resp=[];for(let d=0;d<30;d+=([1,2,4][d%3])){for(let k=0;k<(d*7)%35+1;k++)resp.push({id:resp.length+1,user_id:uid,modulo:4,item:'v'+k,trilha:'t1',ok:k%3>0,criado_em:new Date(Date.now()-d*864e5).toISOString()});}
 localStorage.setItem('MOCKDB',JSON.stringify({admins:[{email:'admin@teste.com'}],perfis:[{id:uid,email:'admin@teste.com',nome:'Gabriel Goulart',criado_em:'2026-12-08T20:16:48Z'}],progresso:[],respostas:resp}));});
await p.reload();await p.waitForTimeout(1500);
await p.screenshot({path:`/tmp/m_${vp.n}_head.png`,clip:{x:0,y:0,width:vp.width,height:Math.min(500,vp.height)}});
await p.click('#brand');await p.waitForTimeout(300);
console.log(vp.n,'menu itens:',await p.$$eval('#amenu a, #amenu button',x=>x.map(e=>e.innerText.replace(/\n/g,' ').trim()).filter(Boolean)));
await p.screenshot({path:`/tmp/m_${vp.n}_menu.png`});
await p.click('[data-menu=a11y]');await p.waitForTimeout(150);await p.click('#amenu [data-tema=dark]');await p.waitForTimeout(300);
console.log('tema',await p.evaluate(()=>document.documentElement.dataset.theme+' '+localStorage.getItem('atc-tema')));
await p.screenshot({path:`/tmp/m_${vp.n}_menu_dark.png`});
await p.keyboard.press('Escape');console.log('fechou',await p.$eval('#amenu',e=>e.hidden));
await p.click('#btnTema');console.log('botao ->',await p.evaluate(()=>document.documentElement.dataset.theme));
await p.click('#btnTema');
await p.click('#btnConta');await p.waitForTimeout(200);console.log('conta:',await p.$eval('#cmenu',e=>e.innerText.replace(/\n/g,' | ')));
await p.click('#cmenu a[href*=perfil]');await p.waitForTimeout(2500);
console.log('perfil url',p.url(),'| tema',await p.evaluate(()=>document.documentElement.dataset.theme));
console.log((await p.$eval('#main',e=>e.innerText)).slice(0,900));
await p.screenshot({path:`/tmp/p_${vp.n}_dark.png`,fullPage:true});
await p.click('#btnTema');await p.waitForTimeout(200);await p.screenshot({path:`/tmp/p_${vp.n}_light.png`,fullPage:true});
// menu no perfil e na home
await p.click('#brand');await p.waitForTimeout(200);console.log('menu perfil atual:',await p.$eval('#amenu .atual',e=>e.innerText));
await p.click('#amenu .mi >> nth=0');await p.waitForTimeout(800);console.log('home',p.url(),await p.$$eval('#brand',x=>x.length));
await p.goto('http://localhost:8765/painel/');await p.waitForTimeout(1500);console.log('painel brand',await p.$eval('#brand',e=>e.innerText),'| btnTema',await p.$$eval('#btnTema',x=>x.length));
// sem login
await p.evaluate(()=>{localStorage.removeItem('MOCKSESSION');});await p.goto('http://localhost:8765/perfil/');await p.waitForTimeout(1500);
console.log('SEM LOGIN:',(await p.$eval('#main',e=>e.innerText)).slice(0,300).replace(/\n/g,' | '));
await p.screenshot({path:`/tmp/p_${vp.n}_anon.png`,fullPage:true});
console.log('ERRS',vp.n,errs);await ctx.close();}
await b.close();})();
