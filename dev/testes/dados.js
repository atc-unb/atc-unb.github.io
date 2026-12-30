const fs=require('fs'),path=require('path'),vm=require('vm');const R=__dirname+'/../../';const out=[];
const sw=fs.readFileSync(R+'sw.js','utf8');const base=eval(sw.match(/const BASE=(\[[\s\S]*?\]);/)[1]);
base.forEach(f=>{if(f==='./'||f.endsWith('/'))return;if(!fs.existsSync(R+f))out.push('SW: falta '+f);});
for(let m=1;m<=4;m++){const D=R+`modulo-${m}/`;
 const html=fs.readFileSync(D+'index.html','utf8');const scripts=[...html.matchAll(/src="([^"]+)"/g)].map(x=>x[1]);
 scripts.forEach(s=>{const f=path.resolve(D,s);if(!s.startsWith('http')&&!fs.existsSync(f))out.push(`M${m}: index.html aponta ${s} inexistente`);});
 fs.readdirSync(D).filter(f=>f.endsWith('.js')).forEach(f=>{if(!base.includes(`modulo-${m}/${f}`))out.push(`M${m}: ${f} fora do BASE do sw.js`);});
 if(fs.existsSync(D+'img'))fs.readdirSync(D+'img').forEach(f=>{if(!base.includes(`modulo-${m}/img/${f}`))out.push(`M${m}: img/${f} fora do BASE`);});
 const ctx={console};ctx.window=ctx;vm.createContext(ctx);
 const ld=f=>{if(fs.existsSync(D+f))vm.runInContext(fs.readFileSync(D+f,'utf8'),ctx);};
 ['modulo.js','figuras.js','figuras2.js','licoes.js','questoes.js','tutor.js'].forEach(f=>{try{ld(f)}catch(e){out.push(`M${m}: ${f} erro ao carregar: ${e.message}`)}});
 const W=ctx.window;const T=W.TRILHAS||[];const tids=new Set(T.map(t=>t.id));const F=W.FIG||{};
 T.forEach(t=>t.cards.forEach((c,i)=>{
  if(c.k==='fig'&&!F[c.f])out.push(`M${m} ${t.id}#${i}: figura ${c.f} não existe`);
  if(c.k==='fig'&&F[c.f]){try{F[c.f]()}catch(e){out.push(`M${m} ${t.id}#${i}: figura ${c.f} quebra: ${e.message}`)}}
  if(c.k==='img'&&!fs.existsSync(D+c.src))out.push(`M${m} ${t.id}#${i}: imagem ${c.src} não existe`);
  if(c.k==='img'&&!c.alt)out.push(`M${m} ${t.id}#${i}: imagem sem alt`);
  if(c.k==='q'){const q=c.q;if(q.tipo==='mc'&&!(q.a>=0&&q.a<q.o.length))out.push(`M${m} ${t.id}#${i}: mc com resposta fora`);if(q.tipo==='vf'&&typeof q.a!=='boolean')out.push(`M${m} ${t.id}#${i}: vf sem booleano`);}
  if(!['t','novo','fig','img','tab','dia','pega','prof','q'].includes(c.k))out.push(`M${m} ${t.id}#${i}: tipo ${c.k} desconhecido`);
  if(c.k==='tab'&&c.r.some(r=>r.length!==c.c.length))out.push(`M${m} ${t.id}#${i}: tabela com linha de tamanho errado`);}));
 const chk=(nome,arr,ti)=>(arr||[]).forEach((x,i)=>{if(!tids.has(x[ti]))out.push(`M${m} ${nome}[${i}]: trilha ${x[ti]} não existe`);});
 chk('VF',W.VF,0);chk('FIX',W.FIX,0);chk('MC',W.MC,0);chk('OPEN',W.OPEN,0);chk('CARDS',W.CARDS,0);
 (W.VF||[]).forEach((x,i)=>{if(typeof x[2]!=='boolean')out.push(`M${m} VF[${i}] gabarito não booleano`);if(!x[3])out.push(`M${m} VF[${i}] sem explicação`);});
 (W.MC||[]).forEach((x,i)=>{if(!(x[3]>=0&&x[3]<x[2].length))out.push(`M${m} MC[${i}] índice fora`);if(new Set(x[2]).size!==x[2].length)out.push(`M${m} MC[${i}] opção repetida`);});
 (W.FIX||[]).forEach((x,i)=>{const tr=Array.isArray(x[2])?x[2]:[x[2]];tr.forEach(t=>{if(!x[1].includes(t))out.push(`M${m} FIX[${i}] trecho "${t}" não está na frase`)});});
 const vfs=new Map();(W.VF||[]).forEach((x,i)=>{const k=x[1].trim().toLowerCase();if(vfs.has(k))out.push(`M${m} VF[${i}] repete VF[${vfs.get(k)}]${W.VF[vfs.get(k)][2]!==x[2]?' COM GABARITO DIFERENTE':''}`);vfs.set(k,i);});
 if(W.CHAVES&&W.OPEN&&W.CHAVES.length!==W.OPEN.length)out.push(`M${m} CHAVES ${W.CHAVES.length} x OPEN ${W.OPEN.length}`);
 (W.CONCEITOS||[]).forEach(c=>{if(c.s===0||c.s===-1||c.s==null)out.push(`M${m} tutor ${c.id}: passo não encontrado (${c.s})`);if(c.t&&!tids.has(c.t))out.push(`M${m} tutor ${c.id}: trilha ${c.t}`);});
 const MOD=W.MOD||{};const provas=Object.keys(MOD.provas||{});
 [...(W.VF||[]),...(W.MC||[]),...(W.FIX||[])].forEach(x=>{const s=x[x.length-1];const ano=(String(s).match(/20\d\d\.\d/)||[])[0];if(ano&&provas.length&&!provas.includes(ano))out.push(`M${m}: fonte ${s} sem prova cadastrada`);});
 console.log(`M${m}: trilhas ${T.length}, VF ${(W.VF||[]).length}, FIX ${(W.FIX||[]).length}, MC ${(W.MC||[]).length}, OPEN ${(W.OPEN||[]).length}, CARDS ${(W.CARDS||[]).length}, conceitos ${(W.CONCEITOS||[]).length}, provas ${provas}`);}
/* regra de segurança (CSP): nenhum código dentro do HTML nem de servidor externo */
['404.html','index.html','privacidade.html','painel/index.html','perfil/index.html',...[1,2,3,4].map(m=>`modulo-${m}/index.html`)].forEach(f=>{const h=fs.readFileSync(R+f,'utf8');
 if(!h.includes("script-src 'self';"))out.push(f+': sem a regra de segurança');if(/<script>|<script[^>]+src="(https?:)?\/\/|\son\w+="/.test(h))out.push(f+': código que a regra de segurança bloqueia');});
if(fs.readFileSync(R+'core/trilhas.js','utf8')!==require('../trilhas.js'))out.push('core/trilhas.js está velho: rodar node dev/trilhas.js');
console.log([...new Set(out)].join('\n')||'NADA');
