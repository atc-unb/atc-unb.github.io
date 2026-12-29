/* "Para hoje": junta o que está na hora de revisar nos quatro módulos (página inicial e rota #hoje de cada módulo).
   Entra na lista: questão ou flashcard vencido que o aluno ainda não viu hoje, e questão errada que ele ainda não acertou de novo.
   Assim a lista acaba no mesmo dia: o que foi acertado hoje só volta amanhã em diante.
   Cada módulo entra com uma rodada curta (até 10 questões e 5 flashcards), para o aluno não ver uma pilha impossível. */
(function(){
const C=window.ATC_CONFIG||{modulos:[]};
const GAP=[0,10*60e3,60*60e3,6*3600e3,24*3600e3,48*3600e3]; /* iguais aos de core/app.js */
const MAXQ=10,MAXC=5,FEITO='atc-hoje';
const dia=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
const ler=(k,p)=>{try{return JSON.parse(localStorage.getItem(k)||'null')||p}catch(e){return p}};
const visto=s=>dia(s.d-(GAP[s.b]||0)); /* dia em que o item foi respondido, tirado da data em que ele vence */
function estado(n){const s=ler('atc-m'+n+'-v1',null);if(!s||typeof s!=='object')return null;
  const u=window.NUVEM&&NUVEM.user;return s.uid&&u&&s.uid!==u.id?null:s;}
/* st: estado do módulo. Devolve os códigos do que é para hoje, do mais urgente para o menos. */
function lista(st){const now=Date.now(),hoje=dia(now),q=[],c=[];let erros=0;
  Object.entries((st&&st.q)||{}).forEach(([id,s])=>{if(!s||!s.s||s.b>=5||!(s.d<=now))return;const errou=s.w>0&&s.b<=1;
    if(!errou&&visto(s)===hoje)return;q.push([errou?0:1,s.b,s.d,id]);});
  Object.entries((st&&st.fc)||{}).forEach(([id,s])=>{if(!s||!s.b||!(s.d<=now)||visto(s)===hoje)return;c.push([s.b,0,s.d,id]);});
  const ord=(a,b)=>a[0]-b[0]||a[1]-b[1]||a[2]-b[2];q.sort(ord);c.sort(ord);
  const qr=q.slice(0,MAXQ),cr=c.slice(0,MAXC);erros=qr.filter(x=>x[0]===0).length;
  return {q:qr.map(x=>x[3]),c:cr.map(x=>x[3]),erros,resto:q.length-qr.length+c.length-cr.length};}
const minutos=l=>Math.max(1,Math.round(l.q.length*.8+l.c.length*.4));
const feitos=()=>{const f=ler(FEITO,{});return f.d===dia(Date.now())&&Array.isArray(f.m)?f.m:[];};
function marcar(n){const m=feitos();if(!m.includes(n))m.push(n);try{localStorage.setItem(FEITO,JSON.stringify({d:dia(Date.now()),m}))}catch(e){}}
/* módulos com algo para hoje: primeiro o que o aluno usou por último, depois os que têm mais itens */
function modulos(){const onde=(ler('atc-onde',{})||{}).m,f=feitos();
  return C.modulos.filter(m=>m.pronto).map(m=>({m,feito:f.includes(m.n),...lista(estado(m.n))})).filter(x=>x.q.length||x.c.length)
   .sort((a,b)=>(b.m.n===onde)-(a.m.n===onde)||(b.q.length+b.c.length)-(a.q.length+a.c.length));}
const pl=(n,s,p)=>`${n} ${n===1?s:p}`;
const resumo=l=>[l.q.length?pl(l.q.length,'questão','questões'):'',l.c.length?pl(l.c.length,'flashcard','flashcards'):''].filter(Boolean).join(' e ');
const comecou=()=>C.modulos.some(m=>{const s=m.pronto&&estado(m.n);return s&&(Object.keys(s.q||{}).length||Object.keys(s.fc||{}).length);});
window.HOJE={lista,modulos,feitos,marcar,minutos,resumo,comecou};
})();
