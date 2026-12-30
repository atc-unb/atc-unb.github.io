// "Para hoje", busca e convite do fim da trilha para o laboratório (28/12/2026), em 320, 390 e 1280 px, claro e escuro.
// SHOTS=pasta salva os prints.
const {chromium}=require('/opt/node-tools/node_modules/playwright');
const assert=require('assert'),fs=require('fs'),path=require('path');
const mock=fs.readFileSync(path.join(__dirname,'mock-supabase.js'),'utf8');
const U='http://localhost:8765',D=process.env.SHOTS;
/* semente: M2 com 2 erros e 3 vencidas de anteontem, 2 flashcards; M4 com 1 vencida; e coisas de hoje, que não podem entrar */
const semente=()=>{if(localStorage.getItem('SEMENTE'))return;localStorage.setItem('SEMENTE','1');const h=36e5,n=Date.now(),ont=n-30*h;
 const v=(b,w,d)=>({s:2,c:1,w,b,d}),st=q=>({q,lic:{t1:{done:true}},fc:{},xp:50,ts:n,hoje:{d:'',n:0}});
 const m2=st({v0:v(1,1,ont),v1:v(1,1,ont),v2:v(2,0,ont),v3:v(2,0,ont),v4:v(3,0,ont),v5:v(1,0,n-1000),v6:v(5,0,ont),v7:v(2,0,n+h),v9999:v(1,0,ont)});
 m2.fc={c0:{b:1,d:ont},c1:{b:2,d:ont},c2:{b:1,d:n-1000}};
 localStorage.setItem('atc-m2-v1',JSON.stringify(m2));localStorage.setItem('atc-m4-v1',JSON.stringify(st({v0:v(1,0,ont)})));
 localStorage.setItem('atc-onde',JSON.stringify({m:2,h:'licao-t9',txt:'Trilha 9: Cinética',ts:n}));};
const conta=()=>{const o=Date.now()-30*36e5,u='u-a@t.com';localStorage.setItem('atc-consent-v1','x');localStorage.setItem('MOCKSESSION',JSON.stringify({user:{id:u,email:'a@t.com',user_metadata:{nome_atc:'Ana'}}}));
 if(!localStorage.getItem('MOCKDB'))localStorage.setItem('MOCKDB',JSON.stringify({admins:[],perfis:[],respostas:[],reportes:[],progresso:[{user_id:u,modulo:3,ts:o,estado:{ts:o,q:{v1:{s:1,c:1,w:0,b:1,d:o}},lic:{},fc:{}}}]}));};
async function main(){const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-proxy-server']});const errs=[];
 const novo=async(w,h,tema,scripts)=>{const c=await b.newContext({viewport:{width:w,height:h},serviceWorkers:'block'});await c.addInitScript(t=>localStorage.setItem('atc-tema',t),tema);
  for(const s of scripts)await c.addInitScript(s);const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));
  await p.route(u=>!u.href.startsWith(U),r=>r.abort());await p.route('**/core/lib/supabase.js',r=>r.fulfill({contentType:'text/javascript',body:mock}));return [c,p];};
 for(const [w,h,tema] of [[320,640,'dark'],[390,844,'dark'],[390,844,'light'],[1280,900,'dark'],[1280,900,'light']]){
  const [c,p]=await novo(w,h,tema,[semente]);const shot=async n=>{if(D)await p.screenshot({path:`${D}/${w}-${tema}-${n}.png`});};
  const vaza=async q=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'rolagem lateral '+w+' '+q);
  // Para hoje
  await p.goto(U+'/');await p.waitForSelector('.hj');let t=await p.textContent('.hj');
  assert(/6 questões e 2 flashcards, incluindo 2 que você errou · Módulo 2/.test(t)&&/mais 1 de outro módulo/.test(t),t);await vaza('inicio');await shot('1-inicio');
  await p.click('.hj .btn');await p.waitForSelector('#qc');assert(/1 de 5/.test(await p.textContent('.qtop')),'código que não existe mais fica fora');await shot('2-sessao');
  for(let i=0;i<5;i++){await p.click('#qc [data-v="1"]');await p.click('#snext');}
  await vaza('fim');assert(/Agora 2 flashcards/.test(await p.textContent('main')));await p.click('[data-act=hojefc]');
  for(let i=0;i<2;i++){await p.click('.flash');await p.click('[data-g="2"]');}
  t=await p.textContent('main');assert(/Revisão do Módulo 2 feita/.test(t)&&/Seguir para o Módulo 4: 1 questão/.test(t),t);await shot('3-seguir');
  await p.click('main .btn.pri');await p.waitForURL(/modulo-4/);await p.waitForSelector('#qc');await p.click('#qc [data-v]');await p.click('#snext');
  assert(/Revisão de hoje completa/.test(await p.textContent('main')));await p.click('main .btn.pri');await p.waitForSelector('.hj.ok');assert(/Revisão de hoje feita/.test(await p.textContent('.hj')));await shot('4-feita');
  // Área do aluno: próxima trilha, atalhos, progresso e capas
  t=await p.textContent('.aula');assert(/Continue de onde parou|Próxima trilha/.test(t)&&/Cinética: Vmax, KM e kcat/.test(t),t);assert.equal(await p.getAttribute('.aula','href'),'modulo-2/#licao-t9');
  assert.equal(await p.$$eval('.atal a',x=>x.length),3);assert(/2 de 46/.test(await p.textContent('.prog')));
  assert.equal(await p.$$eval('.capa img',x=>x.filter(i=>i.complete&&i.naturalWidth>300).length),4,'capas carregam');
  // Busca na página inicial
  await p.click('.buscabtn');await p.waitForSelector('#bq');await shot('5-busca-vazia');await p.fill('#bq','km');await p.waitForSelector('.bit');await p.waitForTimeout(200);await vaza('busca');await shot('6-busca-km');
  await p.fill('#bq','hemogoblina');await p.waitForSelector('[data-bq=hemoglobina]:not(.bex *)');await shot('7-sugestao');await p.click('[data-bq=hemoglobina]');await p.waitForSelector('.bit');
  await p.fill('#bq','km');await p.waitForSelector('a.bit[href*="passo-t9-5"]');await p.waitForTimeout(200);
  await p.click('a.bit[href*="passo-t9-5"]');await p.waitForSelector('.modal.passo');assert(/constante de Michaelis/.test(await p.textContent('.modal.passo')));await vaza('passo');await shot('8-passo');
  await p.click('[data-mact=b]');await p.waitForSelector('.busca .bit');assert.equal(await p.inputValue('#bq'),'km','voltar traz a busca');
  await p.keyboard.press('Escape');await p.waitForFunction(()=>!document.querySelector('.busca'));
  // Busca dentro do módulo: o passo abre por cima, e questões e laboratório abrem na página
  await p.goto(U+'/modulo-2/');await p.click('#btnBusca');await p.fill('#bq','km');await p.waitForSelector('[data-bpasso="t9:4"]');await p.waitForTimeout(200);
  await p.click('[data-bpasso="t9:4"]');await p.waitForSelector('.modal.passo');await p.keyboard.press('Escape');
  assert(!await p.$('.modal.passo')&&await p.$('.busca'),'Esc fecha só o passo');
  await p.click('a.bit[href*="lab/curva"]');await p.waitForSelector('.l2graf');assert(!await p.$('.busca'));await p.goBack();await p.waitForSelector('.busca .bit');
  await p.click('a.bit[href*="questoes-"]');await p.waitForSelector('#qc');
  // Fim da trilha, laboratório e próxima trilha
  for(const [m,tr,sel,txt] of [[2,'t10','.l2nav','Sítios'],[4,'t3','.lab select','Forquilha'],[4,'t8','#ordsrc','LDL'],[3,'t7','.l3ag','triacil']]){
   await p.goto(`${U}/modulo-${m}/#licao-${tr}`);await p.reload();
   await p.evaluate(()=>{const id=location.hash.slice(7),n=TRILHAS.find(t=>t.id===id).cards.length,s=ATC.ST;s.lic[id]={step:n-1,ans:{[n-1]:true}};ATC.ST=s;ATC.redraw();});
   await p.click('#lnext');await p.waitForSelector('.convlab');await p.$eval('.convlab',x=>x.scrollIntoView({block:'end'}));await vaza('fim da trilha');if(tr==='t10')await shot('9-fim-trilha');
   await p.click('.convlab .btn');await p.waitForSelector(sel);assert(await p.$('.delab'));assert(new RegExp(txt,'i').test(await p.textContent('main')),txt);await vaza('lab');if(tr==='t10')await shot('10-lab');
   await p.click('.tabs button:nth-child(2)');assert(await p.$('.delab')&&await p.$('.subnav'),'menu continua ao trocar de aba');
   await p.click('.delab a');await p.waitForSelector('.licao');}
  // simulado não tem busca
  await p.goto(U+'/modulo-2/#simulado');await p.click('[data-act=simgo]');assert(!await p.isVisible('#btnBusca'));await p.keyboard.press('/');assert(!await p.$('.busca'));
  console.log('ok',w,tema);await c.close();}
 // aluno novo não vê o cartão; toda rota do catálogo abre
 {const [c,p]=await novo(390,844,'dark',[]);await p.goto(U+'/');await p.waitForSelector('.modc');assert(!await p.$('.hj')&&!await p.$('.atal'));assert(/Comece por aqui/.test(await p.textContent('.aula')));assert.equal(await p.getAttribute('.aula','href'),'modulo-1/#licao-t1');
  const A=await p.evaluate(()=>ATIVIDADES);
  for(const m in A)for(const a of A[m]){await p.goto(`${U}/modulo-${m}/#${a.rota}`);await p.waitForSelector('.tabs .on');await p.waitForFunction(n=>document.querySelector('.tabs .on').textContent===n,a.nome);
   for(const t in a.trilhas)assert(await p.evaluate(x=>TRILHAS.some(y=>y.id===x),t));}
  await c.close();}
 // conta: o progresso feito em outro aparelho aparece na página inicial
 {const [c,p]=await novo(390,844,'dark',[conta]);await p.goto(U+'/');await p.waitForSelector('.hj');assert(/Módulo 3/.test(await p.textContent('.hj')));await c.close();}
 console.log('ERRS',errs);assert.equal(errs.length,0);await b.close();}
main().catch(e=>{console.error(e);process.exit(1)});
