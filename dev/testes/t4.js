const {chromium}=require('/opt/node-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-proxy-server']});const p=await b.newPage({serviceWorkers:'block'});await p.route('**/core/lib/supabase.js',r=>r.abort());const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8765/modulo-4/#licao-t1');await p.waitForTimeout(500);
let n=0;while(!(await p.$('#qslot'))&&n<30){await p.click('#lnext');n++;}
const k=await p.evaluate(()=>document.querySelector('#qslot [data-v]')?'vf':document.querySelector('#qslot [data-i]')?'mc':'other');
// answer wrong
await p.evaluate(()=>{const s=document.querySelector('#qslot');const bs=[...s.querySelectorAll('[data-v],[data-i]')];const wrong=bs.find(b=>{return true});wrong.click();});
const st1=await p.evaluate(()=>[...document.querySelectorAll('#qslot .right,#qslot .wrong')].map(x=>x.className+':'+x.innerText).join('|'));
const xp1=await p.evaluate(()=>localStorage.getItem('atc-m4-v1').length);
await p.click('#lnext');await p.click('[data-act=lprev]');
const back=await p.evaluate(()=>({marks:[...document.querySelectorAll('#qslot .right,#qslot .wrong')].map(x=>x.className+':'+x.innerText).join('|'),fb:document.querySelector('#qslot .fbx').innerText.slice(0,160),next:!document.querySelector('#lnext').disabled,q:localStorage.getItem('atc-m4-v1').length}));
await p.goto('http://localhost:8765/modulo-4/#trilhas');await p.waitForTimeout(300);await p.goto('http://localhost:8765/modulo-4/#licao-t1');await p.waitForTimeout(400);
n=0;while(!(await p.$('#qslot'))&&n<30){await p.click('#lnext');n++;}
const again=await p.evaluate(()=>document.querySelector('#qslot .fbx').innerText.slice(0,100));
await p.screenshot({path:'/tmp/back.png'});
console.log(k,st1,'\nBACK',JSON.stringify(back),xp1,'\nAGAIN',again,'\nERRS',errs);await b.close();})();
