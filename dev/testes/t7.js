const {chromium}=require('/opt/npm-tools/node_modules/playwright');const fs=require('fs');
const MOCK=fs.readFileSync('/home/claude/work/atctest/mock-supabase.js','utf8');
const CFG=`window.ATC_CONFIG=${JSON.stringify({supabaseUrl:'https://x.supabase.co',supabaseKey:'anon',semestre:'2027.1',modulos:[{n:1,nome:'Química da vida',resumo:'a',cor:'#b0479f',pronto:false},{n:2,nome:'Proteínas e enzimas',resumo:'b',cor:'#a3127f',pronto:false},{n:3,nome:'Carboidratos, lipídeos e membranas',resumo:'c',cor:'#6a2c91',pronto:false},{n:4,nome:'Ácidos nucleicos e célula',resumo:'d',cor:'#4b2373',pronto:true}]})};`;
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-proxy-server']});
for(const vp of [{width:390,height:844,n:'m'},{width:1280,height:860,n:'d'}]){
const ctx=await b.newContext({viewport:{width:vp.width,height:vp.height},colorScheme:'dark'});
await ctx.route('https://cdn.jsdelivr.net/**',r=>r.fulfill({body:MOCK,contentType:'text/javascript'}));
await ctx.route('https://fonts.googleapis.com/**',r=>r.abort());await ctx.route('**/core/config.js',r=>r.fulfill({body:CFG,contentType:'text/javascript'}));
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8765/modulo-4/');await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForTimeout(800);
await p.click('#brand');await p.waitForTimeout(150);
console.log(vp.n,'resumo:',await p.$eval('[data-menu=a11y]',e=>e.innerText.replace(/\n/g,' | ')),'aberto?',await p.$eval('#a11ybox',e=>!e.hidden));
await p.click('[data-menu=a11y]');await p.waitForTimeout(150);
await p.screenshot({path:`/tmp/a_${vp.n}_menu.png`});
for(const k of ['contraste','texto','fonte','movimento','foco']){await p.click(`[data-a11y=${k}]`);await p.waitForTimeout(100);}
console.log('classes',await p.evaluate(()=>document.documentElement.className),'| store',await p.evaluate(()=>localStorage.getItem('atc-a11y')));
console.log('resumo:',await p.$eval('[data-menu=a11y]',e=>e.innerText.replace(/\n/g,' | ')),'| foco em',await p.evaluate(()=>document.activeElement.dataset.a11y));
const w=await p.evaluate(()=>{const r=document.getElementById('amenu').getBoundingClientRect();return [Math.round(r.left),Math.round(r.right),innerWidth,document.documentElement.scrollWidth]});console.log('menu x',w);
await p.screenshot({path:`/tmp/a_${vp.n}_menu_on.png`});
await p.click('[data-tema=light]');await p.waitForTimeout(100);await p.screenshot({path:`/tmp/a_${vp.n}_menu_light.png`});
await p.keyboard.press('Escape');await p.reload();await p.waitForTimeout(800);
console.log('apos reload',await p.evaluate(()=>document.documentElement.className+' tema='+document.documentElement.dataset.theme),'scrollW',await p.evaluate(()=>document.documentElement.scrollWidth));
await p.screenshot({path:`/tmp/a_${vp.n}_page.png`});
await p.keyboard.press('Tab');await p.keyboard.press('Tab');await p.screenshot({path:`/tmp/a_${vp.n}_focus.png`,clip:{x:0,y:0,width:vp.width,height:200}});
await p.click('#brand');await p.click('[data-menu=limpar]');await p.click('[data-tema=auto]');
console.log('limpo',await p.evaluate(()=>JSON.stringify([document.documentElement.className,document.documentElement.dataset.theme||'auto',localStorage.getItem('atc-a11y'),localStorage.getItem('atc-tema')])));
for(const u of ['/','/perfil/','/painel/','/privacidade.html']){await p.goto('http://localhost:8765'+u);await p.waitForTimeout(600);}
console.log('ERRS',vp.n,errs);await ctx.close();}
await b.close();})();
