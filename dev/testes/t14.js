// Proteções do site: biblioteca de login própria (a de verdade, sem o mock), regra de segurança (CSP), planilha do painel e busca.
const {chromium}=require('/opt/node-tools/node_modules/playwright');const assert=require('assert'),fs=require('fs');
const MOCK=fs.readFileSync(__dirname+'/mock-supabase.js','utf8'),U='http://localhost:8765';
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-proxy-server']});const errs=[];
const abre=async(mock)=>{const c=await b.newContext({viewport:{width:1280,height:900},acceptDownloads:true,serviceWorkers:'block'});const p=await c.newPage();
 p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(/Content Security Policy/i.test(m.text()))errs.push(m.text());});
 await p.route('https://fonts.googleapis.com/**',r=>r.fulfill({contentType:'text/css',body:''}));
 if(mock)await p.route('**/core/lib/supabase.js',r=>r.fulfill({body:MOCK,contentType:'text/javascript'}));return p;};
// 1) biblioteca de verdade: abre todas as páginas, e o botão de entrar leva ao Supabase com PKCE
let p=await abre(false);
for(const u of ['/','/modulo-1/','/modulo-2/','/modulo-3/','/modulo-4/','/painel/','/perfil/','/privacidade.html','/404.html']){await p.goto(U+u);await p.waitForTimeout(400);
 if(!/privacidade|404/.test(u))assert(await p.evaluate(()=>NUVEM.ativo&&!!NUVEM.sb.auth),'login ativo em '+u);}
let ida=null;await p.route('https://*.supabase.co/**',r=>{ida=r.request().url();return r.fulfill({contentType:'text/html',body:'ok'});});
await p.goto(U+'/');await p.evaluate(()=>localStorage.setItem('atc-convite-ate',String(Date.now()+1e9)));await p.reload();await p.click('#btnEntrar');await p.click('#privOk');await p.waitForURL(/supabase\.co/);
assert(/auth\/v1\/authorize\?provider=google/.test(ida)&&/code_challenge=/.test(ida),ida);
// 2) volta do Google: troca o código pela sessão e consulta o banco, com o endereço do Supabase simulado
p=await abre(false);const pedidos=[];const user={id:'00000000-0000-0000-0000-000000000002',aud:'authenticated',email:'a@t.com',user_metadata:{nome_atc:'Ana Teste'},app_metadata:{}};
const h={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'};
await p.route('https://*.supabase.co/**',r=>{const q=r.request(),u=q.url();if(q.method()==='OPTIONS')return r.fulfill({status:204,headers:h});pedidos.push(q.method()+' '+u.replace(/^https:..[^/]+/,'').split('?')[0]);
 const j=x=>r.fulfill({status:200,headers:h,contentType:'application/json',body:JSON.stringify(x)});
 if(u.includes('/authorize'))return r.fulfill({status:302,headers:{location:U+'/?code=abc'}});
 if(u.includes('/token')){const e=Math.floor(Date.now()/1000)+3600,b64=o=>Buffer.from(JSON.stringify(o)).toString('base64url');return j({access_token:b64({alg:'HS256',typ:'JWT'})+'.'+b64({sub:user.id,exp:e})+'.eA',refresh_token:'r',token_type:'bearer',expires_in:3600,expires_at:e,user});}
 if(u.includes('/rpc/eh_admin'))return j(false);return j([]);});
await p.goto(U+'/');await p.evaluate(()=>localStorage.setItem('atc-convite-ate',String(Date.now()+1e9)));await p.reload();await p.click('#btnEntrar');
await p.click('#privOk');await p.waitForFunction(()=>window.NUVEM&&NUVEM.nome==='Ana Teste',null,{timeout:15000});await p.waitForTimeout(500);
assert(pedidos.includes('POST /auth/v1/token')&&pedidos.includes('POST /rest/v1/perfis'),pedidos.join());console.log('login de verdade ok',pedidos.length,'pedidos');
// 3) código injetado ou de fora não roda
const inj=await p.evaluate(async()=>{window.X=0;const d=document.createElement('div');d.innerHTML='<img src=x onerror="X=1">';document.body.appendChild(d);const s=document.createElement('script');s.textContent='X=2';document.body.appendChild(s);
 const f=await new Promise(k=>{const e=document.createElement('script');e.src='https://example.com/a.js';e.onload=()=>k('rodou');e.onerror=()=>k('bloqueado');document.body.appendChild(e);});await new Promise(k=>setTimeout(k,300));return [X,f];});
assert.deepEqual(inj,[0,'bloqueado']);errs.length=0;
// 4) painel: fórmula no nome vira texto na planilha; botão Entrar funciona
p=await abre(true);await p.goto(U+'/painel/');await p.click('#pentrar');await p.waitForSelector('#privbox');
await p.evaluate(()=>{const t=new Date().toISOString();localStorage.setItem('atc-consent-v1','x');localStorage.setItem('MOCKSESSION',JSON.stringify({user:{id:'u-admin@teste.com',email:'admin@teste.com',user_metadata:{nome_atc:'Adm'}}}));
 const al=['=HYPERLINK("http://x","clique")','+1','-1','@SUM(1)','\t=1','Ana "Bia" Souza'];localStorage.setItem('MOCKDB',JSON.stringify({admins:[{email:'admin@teste.com'}],perfis:al.map((n,i)=>({id:'u'+i,email:'a'+i+'@t.com',nome:n,criado_em:t})),
 progresso:[],reportes:[],respostas:al.map((n,i)=>({user_id:'u'+i,modulo:4,item:'v0',trilha:'t1',ok:true,criado_em:t}))}));});
await p.goto(U+'/painel/?m=4');await p.waitForSelector('#csv');const [d]=await Promise.all([p.waitForEvent('download'),p.click('#csv')]);
const csv=fs.readFileSync(await d.path(),'utf8');for(const l of csv.trim().split('\n').slice(1))assert(!/^"[\s]*[=+\-@]/.test(l),l);
assert(csv.includes(`"'=HYPERLINK(""http://x"",""clique"")"`)&&csv.includes('"Ana ""Bia"" Souza"'),csv);console.log('planilha ok');
// 5) busca lê os quatro módulos sem sujar a página e avisa quando falha
p=await abre(false);await p.goto(U+'/modulo-2/');await p.evaluate(()=>localStorage.setItem('atc-convite-ate',String(Date.now()+1e9)));await p.reload();const antes=await p.evaluate(()=>TRILHAS[0].titulo);
await p.click('#btnBusca');await p.fill('#bq','splicing');await p.waitForSelector('a.bit[href*="modulo-4"]');assert.equal(await p.evaluate(()=>TRILHAS[0].titulo),antes);assert.equal(await p.$$eval('iframe',x=>x.length),0);
await p.route('**/modulo-1/licoes.js',r=>r.abort());await p.goto(U+'/');await p.click('.buscabtn');await p.fill('#bq','km');await p.waitForSelector('[data-btenta]');console.log('busca ok');
console.log('ERRS',errs);await b.close();if(errs.length)process.exit(1);})().catch(e=>{console.error(e);process.exit(1)});
