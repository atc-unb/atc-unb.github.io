const {chromium}=require('/opt/node-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-proxy-server']});
for(const [w,h,dark] of [[390,844,true],[768,1000,false]]){const p=await b.newPage({serviceWorkers:'block',viewport:{width:w,height:h},colorScheme:dark?'dark':'light'});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('**/core/lib/supabase.js',r=>r.abort());await p.route('https://fonts.googleapis.com/**',r=>r.abort());
for(const u of ['/','/modulo-4/','/modulo-4/#trilhas','/modulo-4/#licao-t5','/painel/']){await p.goto('http://localhost:8765'+u);await p.waitForTimeout(400);
 const ov=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth);if(ov)console.log('OVERFLOW',w,u);}
await p.goto('http://localhost:8765/');await p.waitForTimeout(300);await p.screenshot({path:`/tmp/c_home_${w}.png`});
console.log(w,'errs',errs);}
await b.close();})();
