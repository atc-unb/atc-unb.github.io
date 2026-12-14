const {chromium}=require('/opt/node-tools/node_modules/playwright');const fs=require('fs');
const MOCK=fs.readFileSync(__dirname+'/mock-supabase.js','utf8');
const CFG=fs.readFileSync(__dirname+'/../../core/config.js','utf8').replace("supabaseUrl:''","supabaseUrl:'https://x.supabase.co'").replace("supabaseKey:''","supabaseKey:'anon'");
const U='http://localhost:8765';const F=[];const note=(who,s)=>{F.push(who+': '+s);console.log(who+': '+s);};
async function ctxFor(b,opt,login){const c=await b.newContext(opt);
  await c.route('https://fonts.googleapis.com/**',r=>r.abort());
  if(login){await c.route('https://cdn.jsdelivr.net/**',r=>r.fulfill({body:MOCK,contentType:'text/javascript'}));await c.route('**/core/config.js',r=>r.fulfill({body:CFG,contentType:'text/javascript'}));}
  else await c.route('https://cdn.jsdelivr.net/**',r=>r.abort());
  return c;}
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-proxy-server']});
/* ---------- ANA: caloura, celular 360 ---------- */
{const c=await ctxFor(b,{viewport:{width:360,height:740},isMobile:true,hasTouch:true},true);const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto(U+'/');await p.waitForTimeout(500);await p.screenshot({path:'/tmp/ana1.png'});
 const hdr=await p.evaluate(()=>{const r=document.querySelector('.topin').getBoundingClientRect();return [r.width,document.querySelector('.topin').scrollWidth]});note('Ana','header home '+hdr);
 await p.click('a.modc');await p.waitForTimeout(600);await p.screenshot({path:'/tmp/ana2.png'});
 const top=await p.evaluate(()=>{const t=document.querySelector('.topin');return {sw:t.scrollWidth,cw:t.clientWidth,navsw:document.querySelector('#nav').scrollWidth,navcw:document.querySelector('#nav').clientWidth,conta:document.querySelector('#conta').getBoundingClientRect().right,vw:innerWidth}});note('Ana','header modulo '+JSON.stringify(top));
 // pequenos alvos de toque
 const small=await p.evaluate(()=>[...document.querySelectorAll('a,button')].filter(e=>e.offsetParent).map(e=>{const r=e.getBoundingClientRect();return [r.height,(e.innerText||e.title||'').trim().slice(0,25)]}).filter(x=>x[0]>0&&x[0]<32));note('Ana','alvos pequenos '+JSON.stringify(small.slice(0,8))+' total '+small.length);
 await p.goto(U+'/modulo-4/#licao-t1');await p.waitForTimeout(400);
 for(let i=0;i<6;i++){await p.screenshot({path:`/tmp/ana_l${i}.png`});const q=await p.$('#qslot [data-v],#qslot [data-i]');if(q){await q.click();await p.waitForTimeout(200);}
  const nx=await p.$('#lnext');if(!nx||await nx.isDisabled())break;await nx.click();await p.waitForTimeout(250);}
 note('Ana','erros JS '+errs.length+' '+errs.slice(0,2));await c.close();}
/* ---------- BRUNO: simulado e resumo ---------- */
{const c=await ctxFor(b,{viewport:{width:1366,height:768}},false);const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto(U+'/modulo-4/#simulado');await p.waitForTimeout(400);const t0=Date.now();await p.click('[data-act=simgo]');await p.waitForTimeout(300);note('Bruno','início: '+(await p.$eval('#main',e=>e.innerText.slice(0,40).replace(/\n/g,' | '))));
 let n=0;for(;n<45;n++){const q=await p.$('.qcard');if(!q)break;
  const o=await p.$('.qcard :is([data-v],[data-i],[data-w]) >> visible=true');if(o){await o.click();await p.waitForTimeout(80);}
  const ta=await p.$('.qcard textarea:not(.iain) >> visible=true');if(ta){await ta.fill('não sei');const see=await p.$('.qcard [data-a=see] >> visible=true');if(see){await see.click();await p.waitForTimeout(80);const g=await p.$('.qcard [data-g] >> visible=true');if(g)await g.click();}}
  const mol=await p.$('.qcard [data-c]:not([data-tutact]) >> visible=true');if(mol){await mol.click();const nn=await p.$('.qcard [data-n] >> visible=true');if(nn)await nn.click();}
  await p.waitForTimeout(80);const nx=await p.$('[data-act=snext]');if(!nx)break;if(await nx.isDisabled()){note('Bruno','travou na questão '+(n+1)+': '+(await p.$eval('.qcard',e=>e.innerText.slice(0,80))));break;}await nx.click();await p.waitForTimeout(100);}
 await p.waitForTimeout(300);note('Bruno','simulado: '+n+' telas; final: '+(await p.$eval('#main',e=>e.innerText.slice(0,120).replace(/\n/g,' | '))));
 await p.screenshot({path:'/tmp/bruno_fim.png'});
 await p.goto(U+'/modulo-4/#caderno');await p.waitForTimeout(300);note('Bruno','caderno: '+(await p.$eval('#main',e=>e.innerText.slice(0,100).replace(/\n/g,' | '))));
 await p.goto(U+'/modulo-4/#vespera');await p.waitForTimeout(300);note('Bruno','resumo h2: '+(await p.$$eval('#main h2',x=>x.map(e=>e.textContent).join(' / '))));
 await p.goto(U+'/modulo-4/');await p.waitForTimeout(300);note('Bruno','home: '+(await p.$eval('.hero .lead',e=>e.textContent)));
 note('Bruno','erros JS '+errs.length+' '+errs.slice(0,2));await c.close();}
/* ---------- CARLA: acessibilidade ---------- */
{const c=await ctxFor(b,{viewport:{width:640,height:450},colorScheme:'dark'},true);const p=await c.newPage();
 await p.goto(U+'/');await p.waitForTimeout(400);
 const seq=[];for(let i=0;i<8;i++){await p.keyboard.press('Tab');seq.push(await p.evaluate(()=>{const e=document.activeElement;const cs=getComputedStyle(e);return (e.tagName+':'+(e.innerText||e.getAttribute('aria-label')||'').trim().slice(0,18)+(cs.outlineStyle==='none'&&cs.boxShadow==='none'?' [SEM FOCO VISÍVEL]':''))}));}
 note('Carla','tab home: '+seq.join(' > '));
 const offModal=await p.evaluate(()=>{const e=document.querySelector('.modc.off .mut');return e?getComputedStyle(e).color+' op '+getComputedStyle(e.closest('.modc')).opacity:''});note('Carla','módulo em breve: '+offModal);
 await p.goto(U+'/modulo-4/#licao-t1');await p.waitForTimeout(400);
 const svgs=await p.$$eval('svg.fg',x=>x.map(s=>!!(s.getAttribute('role')||s.querySelector('title')||s.getAttribute('aria-label'))));note('Carla','figuras com descrição: '+svgs.filter(Boolean).length+'/'+svgs.length);
 const noName=await p.$$eval('button',x=>x.filter(e=>e.offsetParent&&!(e.innerText.trim()||e.getAttribute('aria-label')||e.title)).length);note('Carla','botões sem nome: '+noName);
 await p.goto(U+'/modulo-4/#provas');await p.waitForTimeout(300);await p.click('[data-act=prova]');await p.waitForTimeout(200);
 // só por cor? verifica se acerto/erro tem texto
 await p.click('.qcard [data-v]');await p.waitForTimeout(200);note('Carla','feedback texto: '+(await p.$eval('.fbx',e=>e.innerText.slice(0,40))));
 await p.keyboard.press('Tab');
 // Entrar com teclado: abre modal e foco vai para botão?
 await p.goto(U+'/');await p.waitForTimeout(300);await p.focus('#btnEntrar');await p.keyboard.press('Enter');await p.waitForTimeout(200);
 note('Carla','foco no modal: '+(await p.evaluate(()=>document.activeElement.textContent)));await p.keyboard.press('Escape');await p.waitForTimeout(150);note('Carla','Esc fecha modal: '+!(await p.$('#privbox')));
 const lang=await p.evaluate(()=>document.documentElement.lang);note('Carla','lang '+lang);
 await p.screenshot({path:'/tmp/carla.png'});await c.close();}
/* ---------- DIEGO: dois aparelhos e PC compartilhado ---------- */
{const c=await ctxFor(b,{viewport:{width:1280,height:800}},true);const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto(U+'/modulo-4/');await p.evaluate(()=>{localStorage.setItem('MOCKUSER','diego@unb.br');localStorage.setItem('atc-consent-v1','x')});
 await Promise.all([p.waitForNavigation(),p.click('#btnEntrar').then(()=>p.click('#privOk'))]);await p.waitForTimeout(1500);
 await p.goto(U+'/modulo-4/#provas');await p.waitForTimeout(400);await p.click('[data-act=prova]');for(let i=0;i<4;i++){await p.click('.qcard [data-v]');await p.click('[data-act=snext]');await p.waitForTimeout(100);}
 await p.waitForTimeout(4500);
 // sai
 await p.click('#btnConta');await p.click('#btnSair');await p.waitForTimeout(800);
 const localDepoisSair=await p.evaluate(()=>Object.keys((JSON.parse(localStorage.getItem('atc-m4-v1')||'{}').q)||{}).length);note('Diego','após sair, progresso local que fica no PC: '+localDepoisSair+' questões');
 // outra pessoa entra no mesmo PC
 await p.evaluate(()=>localStorage.setItem('MOCKUSER','fulana@unb.br'));
 await Promise.all([p.waitForNavigation(),p.click('#btnEntrar').then(()=>p.click('#privOk'))]);await p.waitForTimeout(5000);
 const db=await p.evaluate(()=>JSON.parse(localStorage.getItem('MOCKDB')));const pf=db.progresso.find(x=>x.user_id==='u-fulana@unb.br');
 note('Diego','Fulana entrou no mesmo PC: progresso dela na nuvem tem '+(pf?Object.keys(pf.estado.q).length:0)+' questões (deveria ser 0)');
 // recusar consentimento: sessão existe sem consentimento
 await p.evaluate(()=>{localStorage.removeItem('atc-consent-v1');});await p.reload();await p.waitForTimeout(800);
 note('Diego','sessão sem consentimento mostra aviso: '+!!(await p.$('#privbox')));
 if(await p.$('#privNo')){await p.click('#privNo');await p.waitForTimeout(500);note('Diego','depois de "agora não": logado? '+(await p.evaluate(()=>!!localStorage.getItem('MOCKSESSION'))));}
 note('Diego','erros JS '+errs.length+' '+errs.slice(0,2));await c.close();}
/* ---------- ELISA: tenta quebrar ---------- */
{const c=await ctxFor(b,{viewport:{width:1280,height:800}},false);const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 for(const u of ['/modulo-1/','/modulo-4/#nada','/modulo-4/#licao-t99','/modulo-4/#licao-','/painel/?m=9','/xyz']){const r=await p.goto(U+u);await p.waitForTimeout(400);
  note('Elisa',u+' -> HTTP '+(r?r.status():'(hash)')+' | '+(await p.evaluate(()=>(document.querySelector('h1')||document.body).innerText.slice(0,50).replace(/\n/g,' '))));}
 // localStorage corrompido
 await p.goto(U+'/modulo-4/');await p.evaluate(()=>localStorage.setItem('atc-m4-v1','{quebrado'));await p.reload();await p.waitForTimeout(400);note('Elisa','storage corrompido: '+(await p.$eval('h1',e=>e.textContent)));
 await p.evaluate(()=>localStorage.setItem('atc-m4-v1',JSON.stringify({q:null,lic:5})));await p.reload();await p.waitForTimeout(400);note('Elisa','storage com tipos errados: '+(await p.$eval('#main',e=>e.innerText.slice(0,40))));
 await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForTimeout(300);
 // dissertativa vazia
 await p.goto(U+'/modulo-4/#dissertativas');await p.waitForTimeout(300);const bt=await p.$('#main button');if(bt){await bt.click();await p.waitForTimeout(300);}
 const see=await p.$('[data-a=see]');if(see){await see.click();await p.waitForTimeout(200);note('Elisa','dissertativa em branco: '+(await p.$eval('.qcard',e=>e.innerText.slice(-120).replace(/\n/g,' | '))));}
 // lab com lixo
 await p.goto(U+'/modulo-4/#lab');await p.waitForTimeout(300);const inp=await p.$('#labin');if(inp){await inp.fill('<script>alert(1)</script>');await p.keyboard.press('Enter');await p.waitForTimeout(200);note('Elisa','lab com lixo: '+(await p.$eval('#labq',e=>e.innerText.slice(-80).replace(/\n/g,' '))));}
 // cliques repetidos
 await p.goto(U+'/modulo-4/#provas');await p.waitForTimeout(300);await p.click('[data-act=prova]');const o=await p.$('.qcard [data-v]');await o.click();await o.click({force:true}).catch(()=>{});await o.click({force:true}).catch(()=>{});
 const s=await p.evaluate(()=>JSON.parse(localStorage.getItem('atc-m4-v1')).q);note('Elisa','3 cliques na mesma resposta contam '+Object.values(s)[0].s+' vez(es)');
 note('Elisa','erros JS '+errs.length+' '+errs.slice(0,3));await c.close();}
fs.writeFileSync('/tmp/conselho.txt',F.join('\n'));console.log(F.join('\n'));await b.close();})();
