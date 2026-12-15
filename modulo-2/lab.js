/* Laboratório do Módulo 2 (pedido do Gabriel, 15/12/2026): curva da enzima, carga do peptídeo e exercícios gerados.
   Mesmo formato do modulo-1/lab.js: o app chama LABMOD.render(main, api); api.premio(ok) soma XP.
   Lições da régua do pKa aplicadas: o desafio confere sozinho ao soltar a barra, fora do alvo só aparece uma dica
   de direção (sem vermelho), alvos com folga, legenda escrita fora do gráfico e nada vaza em 320 px. */
(function(){
const v=n=>String(Math.round(n*100)/100).replace('.',',');
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuf=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
let S={tab:'sitios',pz:null,inib:'nenhum',s:2,des:null,pep:null,q:null};let API=null,ROOT=null;

/* ---------- Curva da enzima ---------- */
const KM=4,VMAX=100,SMAX=40;
const INIB={
 nenhum:{n:'Sem inibidor',km:KM,vm:VMAX,e:''},
 comp:{n:'Competitivo',km:KM*2,vm:VMAX,e:'Ocupa o sítio ativo e disputa a vaga com o substrato. Com muito substrato, a enzima chega à mesma Vmax, mas precisa de mais substrato para chegar à metade: o KM aumenta.'},
 naocomp:{n:'Não competitivo',km:KM,vm:VMAX/2,e:'Prende-se fora do sítio ativo, na enzima livre ou com substrato. Mais substrato não resolve: a Vmax cai e o KM fica igual.'},
 incomp:{n:'Incompetitivo',km:KM/2,vm:VMAX/2,e:'Só se prende quando o substrato já está no sítio (complexo ES) e tranca o complexo: a Vmax e o KM diminuem.'}};
const vel=(s,i)=>{const p=INIB[i];return p.vm*s/(p.km+s);};
function novoDes(){const ds=[
  {t:'Ache o KM da enzima sem inibidor: deixe a velocidade na metade da Vmax.',tipo:'s',inib:'nenhum',lo:KM-0.5,hi:KM+0.5,e:`Isso. A velocidade é metade da Vmax quando [S] = KM = ${KM} mM.`},
  {t:'Com o inibidor competitivo, ache o novo KM: deixe a velocidade na metade da Vmax.',tipo:'s',inib:'comp',lo:KM*2-0.8,hi:KM*2+0.8,e:`Isso. Com o competitivo, a metade da Vmax só chega em ${KM*2} mM: o KM aparente dobrou.`},
  {t:'Com o inibidor não competitivo, ache o KM: deixe a velocidade na metade da Vmax desta curva.',tipo:'s',inib:'naocomp',lo:KM-0.5,hi:KM+0.5,e:`Isso. A Vmax caiu para ${VMAX/2}, mas a metade dela (${VMAX/4}) chega no mesmo [S] = ${KM} mM: o KM não mudou.`},
  {t:'Escolha o inibidor que deixa a Vmax igual e aumenta o KM.',tipo:'i',alvo:'comp'},
  {t:'Escolha o inibidor que baixa a Vmax sem mudar o KM.',tipo:'i',alvo:'naocomp'},
  {t:'Escolha o inibidor que baixa a Vmax e também o KM.',tipo:'i',alvo:'incomp'}];
 let d;do{d=pick(ds)}while(S.des&&d.t===S.des.t);S.des={...d,feito:false,dica:''};
 if(d.tipo==='s'){S.inib=d.inib;S.s=d.inib==='comp'?1:d.lo>10?2:12;}else S.inib='nenhum';}
const escondeKM=()=>S.des&&S.des.tipo==='s'&&!S.des.feito;
function grafico(){const W=320,H=190,L=40,B=26,T=12,R=12,pw=W-L-R,ph=H-T-B;
 const X=s=>L+s/SMAX*pw,Y=y=>T+ph-y/110*ph;
 const curva=i=>{let d='';for(let k=0;k<=80;k++){const s=k/80*SMAX;d+=(k?'L':'M')+X(s).toFixed(1)+' '+Y(vel(s,i)).toFixed(1);}return d;};
 const p=INIB[S.inib],y=vel(S.s,S.inib);
 let g=`<svg viewBox="0 0 ${W} ${H}" class="l2graf" role="img" aria-label="Curva da velocidade em função da concentração de substrato" font-family="Lexend,system-ui,sans-serif">
 <line x1="${L}" y1="${T}" x2="${L}" y2="${T+ph}" class="l2eixo"/><line x1="${L}" y1="${T+ph}" x2="${L+pw}" y2="${T+ph}" class="l2eixo"/>
 <text x="${L-6}" y="${Y(100)+4}" text-anchor="end" class="l2tx">100</text><text x="${L-6}" y="${Y(50)+4}" text-anchor="end" class="l2tx">50</text><text x="${L-6}" y="${T+ph+4}" text-anchor="end" class="l2tx">0</text>
 ${[0,10,20,30,40].map(s=>`<text x="${X(s)}" y="${H-6}" text-anchor="middle" class="l2tx">${s}</text>`).join('')}`;
 if(S.inib!=='nenhum')g+=`<path d="${curva('nenhum')}" class="l2ref"/>`;
 g+=`<line x1="${L}" y1="${Y(p.vm)}" x2="${L+pw}" y2="${Y(p.vm)}" class="l2vmax"/>${escondeKM()?`<line x1="${L}" y1="${Y(p.vm/2)}" x2="${L+pw}" y2="${Y(p.vm/2)}" class="l2km"/>`:`<line x1="${X(p.km)}" y1="${Y(p.vm/2)}" x2="${X(p.km)}" y2="${T+ph}" class="l2km"/><line x1="${L}" y1="${Y(p.vm/2)}" x2="${X(p.km)}" y2="${Y(p.vm/2)}" class="l2km"/>`}
 <path d="${curva(S.inib)}" class="l2cur"/><circle cx="${X(S.s)}" cy="${Y(y)}" r="7" class="l2pt"/></svg>`;
 return g;}
function curvaRes(){const p=INIB[S.inib],y=vel(S.s,S.inib);
 return `<div class="l2leg"><span><i class="l2sw cur"></i>${S.inib==='nenhum'?'curva da enzima':'curva com inibidor'}</span>${S.inib!=='nenhum'?'<span><i class="l2sw ref"></i>sem inibidor</span>':''}<span><i class="l2sw vm"></i>Vmax</span><span><i class="l2sw km"></i>${escondeKM()?'metade da Vmax':'KM (metade da Vmax)'}</span></div>
 <p class="xs mut" style="margin:2px 0 0">Eixo horizontal: [S] em mM. Eixo vertical: velocidade.</p>
 <div class="l2nums"><div><span class="xs mut">velocidade agora</span><b>${Math.round(y)}</b></div><div><span class="xs mut">Vmax desta curva</span><b>${v(p.vm)}</b></div><div><span class="xs mut">KM desta curva</span><b>${escondeKM()?'?':v(p.km)+' mM'}</b></div></div>`;}
function desTxt(){const d=S.des;return `<b>Desafio:</b> ${d.t}<br><span class="sm">${d.tipo==='s'?'Mexa no [S]. Quando acertar, a resposta aparece sozinha.':'Toque num inibidor e olhe a curva. Quando acertar, a resposta aparece sozinha.'}</span>`;}
function desAct(){const d=S.des;
 const fb=d.feito?`<div class="fb ok" style="margin-top:10px"><b class="v">Acertou!</b> ${d.e}</div>`:d.dica?`<p class="l1dica">${d.dica}</p>`:'';
 return `${fb}<div class="row" style="margin-top:10px"><button class="btn${d.feito?' pri':''}" data-l2d="novo">${d.feito?'Próximo desafio →':'Trocar de desafio'}</button></div>`;}
function confereS(){const d=S.des;if(!d||d.feito||d.tipo!=='s')return;
 if(S.inib!==d.inib){d.dica=`Este desafio é com: <b>${INIB[d.inib].n.toLowerCase()}</b>. Toque nele lá em cima.`;}
 else if(S.s>=d.lo&&S.s<=d.hi){d.feito=true;d.dica='';API.premio(true);ROOT.querySelector('#l2g').innerHTML=grafico();ROOT.querySelector('#l2res').innerHTML=curvaRes();}
 else{const meta=INIB[d.inib].vm/2;d.dica=S.s<d.lo?`Ainda não: a velocidade está abaixo de ${v(meta)}. <b>Aumente</b> o [S].`:`Ainda não: a velocidade passou de ${v(meta)}. <b>Diminua</b> o [S].`;}
 ROOT.querySelector('#l2desact').innerHTML=desAct();}
function confereI(){const d=S.des;if(!d||d.feito||d.tipo!=='i')return;
 if(S.inib===d.alvo){d.feito=true;d.dica='';d.e=`${INIB[d.alvo].n}. ${INIB[d.alvo].e}`;API.premio(true);}
 else if(S.inib==='nenhum')d.dica='';
 else{const p=INIB[S.inib];d.dica=`Ainda não. O ${p.n.toLowerCase()} deixa a Vmax ${p.vm===VMAX?'igual':'menor'} e o KM ${p.km>KM?'maior':p.km<KM?'menor':'igual'}. Compare com a curva tracejada.`;}
 ROOT.querySelector('#l2desact').innerHTML=desAct();}
function curva(){if(!S.des)novoDes();
 return `<div class="l1des" id="l2destxt">${desTxt()}</div>
 <p class="sm b" style="margin:14px 0 6px">Inibidor</p>
 <div class="l2chips" role="group" aria-label="Escolha o inibidor">${Object.entries(INIB).map(([k,p])=>`<button class="chipb${S.inib===k?' on':''}" data-l2i="${k}" aria-pressed="${S.inib===k}">${p.n}</button>`).join('')}</div>
 <div class="l2graf-box" id="l2g">${grafico()}</div>
 <label class="sm b" for="l2s" style="display:block;margin-top:8px">Concentração de substrato [S]: <output id="l2sv">${v(S.s)} mM</output></label>
 <div class="l1ctl" style="margin:6px 0"><button class="btn l1pm" data-l2p="-0.5" aria-label="Diminuir o substrato">−</button>
 <input id="l2s" type="range" min="0" max="${SMAX}" step="0.5" value="${S.s}" aria-label="Concentração de substrato em mM" style="flex:1">
 <button class="btn l1pm" data-l2p="0.5" aria-label="Aumentar o substrato">+</button></div>
 <div id="l2desact">${desAct()}</div>
 <div id="l2res">${curvaRes()}</div>
 <p class="sm mut" style="margin-top:10px">Para lembrar: KM é o [S] que dá metade da Vmax. KM menor, maior afinidade.</p>`;}
function setS(x,solto){S.s=Math.min(SMAX,Math.max(0,Math.round(x*2)/2));const r=ROOT.querySelector('#l2s');if(r&&+r.value!==S.s)r.value=S.s;
 const o=ROOT.querySelector('#l2sv');if(o)o.textContent=v(S.s)+' mM';ROOT.querySelector('#l2g').innerHTML=grafico();ROOT.querySelector('#l2res').innerHTML=curvaRes();if(solto)confereS();}


/* ---------- Sítios da enzima: quebra-cabeça (pedido do Gabriel, 15/12/2026) ----------
   Toque numa peça e depois num sítio. Cada encaixe mostra o que acontece com a enzima. */
const PECAS={
 sub:{n:'Substrato',d:'A molécula que a enzima transforma. Tem a forma certa para o sítio ativo.'},
 comp:{n:'Inibidor competitivo',d:'Parece o substrato e disputa o sítio ativo com ele.'},
 incomp:{n:'Inibidor incompetitivo',d:'Só se prende quando o substrato já está no sítio ativo (complexo ES).'},
 neg:{n:'Modulador alostérico negativo',d:'Prende-se no sítio alostérico e deixa o sítio ativo com uma forma pior.'},
 pos:{n:'Modulador alostérico positivo',d:'Prende-se no sítio alostérico e deixa o sítio ativo com uma forma melhor.'},
 ncomp:{n:'Inibidor não competitivo',d:'Prende-se fora do sítio ativo, na enzima livre ou com substrato, e a enzima trabalha pior.'}};
const SITIOS={ativo:'Sítio ativo (catalítico): o bolso onde o substrato encaixa e a reação acontece.',alo:'Sítio alostérico (regulador): fica longe do sítio ativo. O que se prende aqui muda a forma da enzima inteira, e o sítio ativo muda junto.'};
const PZDES=[
 {t:'Faça a enzima transformar o substrato em produto.',ok:z=>z.ult==='produto'&&!z.alo,e:'O substrato encaixou no sítio ativo, virou produto e saiu. A enzima ficou livre e igual a antes: ela não é gasta na reação.'},
 {t:'Faça a enzima trabalhar mais rápido do que sozinha.',ok:z=>z.ult==='produto'&&z.alo==='pos',e:'O modulador positivo, no sítio alostérico, melhorou a forma do sítio ativo: o substrato encaixa mais fácil e a reação fica mais rápida.'},
 {t:'Bloqueie a enzima de um jeito que muito substrato consegue vencer.',ok:z=>z.ativo==='comp',e:'O inibidor competitivo ocupa o sítio ativo. Com muito substrato, ele ganha a disputa pela vaga mais vezes: a Vmax volta, só que o KM fica maior.'},
 {t:'Diminua a atividade da enzima sem ocupar o sítio ativo.',ok:z=>z.alo==='neg'||z.alo==='ncomp',e:'O que se prende fora do sítio ativo muda a forma da enzima. O sítio ativo fica pior, e mais substrato não resolve.'},
 {t:'Tranque o complexo enzima-substrato para o produto não sair.',ok:z=>z.ativo==='sub'&&z.es==='incomp',e:'O inibidor incompetitivo só se prende no complexo ES e o tranca: o produto não sai. A Vmax e o KM diminuem.'}];
function novoPZ(){let d;do{d=pick(PZDES)}while(S.pz&&S.pz.des&&d.t===S.pz.des.t);S.pz={sel:null,ativo:null,alo:null,es:null,ult:'',msg:'',des:d,feito:false};}
function pzForma(){const z=S.pz;return z.alo==='neg'||z.alo==='ncomp'?'fechado':z.alo==='pos'?'aberto':'normal';}
function pzSVG(){const z=S.pz,f=pzForma(),sel=z.sel;
 const boca=f==='fechado'?'M128 52 L160 86 L192 52':f==='aberto'?'M118 52 L160 98 L202 52':'M124 52 L160 92 L196 52';
 const tri=(x,y,cls,r=30)=>`<path d="M${x-r} ${y-r*0.95} L${x} ${y+r*0.35} L${x+r} ${y-r*0.95} Z" class="${cls}"/>`;
 let pa='',pl='';
 if(z.ativo==='sub')pa+=tri(160,82,'l2p-sub',f==='fechado'?26:30);
 if(z.ativo==='comp')pa+=tri(160,82,'l2p-comp',28)+'<text x="160" y="66" text-anchor="middle" class="l2x">I</text>';
 if(z.es==='incomp')pa+=`<rect x="136" y="38" width="48" height="18" rx="6" class="l2p-incomp"/>`;
 if(z.alo){const cls={neg:'l2p-neg',pos:'l2p-pos',ncomp:'l2p-ncomp'}[z.alo];pl+=`<rect x="152" y="188" width="42" height="40" rx="6" class="${cls}"/><text x="173" y="214" text-anchor="middle" class="l2x">${z.alo==='pos'?'+':'−'}</text>`;}
 let g=`<svg viewBox="0 0 320 250" class="l2enz" role="img" aria-label="Enzima com sítio ativo em cima e sítio alostérico embaixo" font-family="Lexend,system-ui,sans-serif">
 <defs><radialGradient id="l2eg" cx=".4" cy=".35" r=".8"><stop offset="0" class="l2e1"/><stop offset="1" class="l2e2"/></radialGradient></defs>
 <path d="M60 70 Q70 40 ${boca.split(' ')[0].slice(1)} 52 ${boca.replace(/^M\S+ \S+ /,'')} Q252 40 262 72 Q296 128 262 180 Q240 218 196 214 L196 214 ${'L196 186 L150 186 L150 214'} Q90 222 62 186 Q26 130 60 70 Z" fill="url(#l2eg)" class="l2enzc"/>
 <g data-l2st="ativo" role="button" tabindex="0" aria-label="Sítio ativo" class="l2alvo${sel?' pode':''}"><rect x="104" y="20" width="112" height="82" rx="16" fill="transparent"/>${z.ativo?'':`<path d="${boca}" class="l2bolso"/>`}${pa}</g>
 <g data-l2st="alo" role="button" tabindex="0" aria-label="Sítio alostérico" class="l2alvo${sel?' pode':''}"><rect x="134" y="170" width="78" height="66" rx="14" fill="transparent"/>${z.alo?'':'<path d="M150 214 L150 186 L196 186 L196 214" class="l2bolso"/>'}${pl}</g>
 <text x="160" y="14" text-anchor="middle" class="l2rot">sítio ativo</text><text x="160" y="246" text-anchor="middle" class="l2rot">sítio alostérico</text>`;
 return g+'</svg>';}
function pzConfere(){const z=S.pz;if(z.feito)return;if(z.des.ok(z)){z.feito=true;API.premio(true);}}
function pzColoca(st){const z=S.pz,p=z.sel;
 if(!p){if(st==='ativo'&&(z.ativo||z.es)){const x=z.es||z.ativo;if(z.es)z.es=null;else z.ativo=null;z.msg=`Você tirou: ${PECAS[x].n.toLowerCase()}.`;}
  else if(st==='alo'&&z.alo){z.msg=`Você tirou: ${PECAS[z.alo].n.toLowerCase()}. O sítio ativo voltou à forma normal.`;z.alo=null;}
  else z.msg=SITIOS[st];z.ult='';return;}
 const ativo=['sub','comp','incomp'].includes(p);
 if(st==='alo'&&ativo){z.msg=`Não encaixa: o sítio alostérico tem outra forma. ${PECAS[p].n} age no sítio ativo.`;return;}
 if(st==='ativo'&&!ativo){z.msg=`Não encaixa: o ${PECAS[p].n.toLowerCase()} se prende no sítio alostérico, longe do sítio ativo.`;return;}
 if(p==='incomp'){if(z.ativo!=='sub'){z.msg='Não se prende: o inibidor incompetitivo só encaixa quando o substrato já está no sítio ativo (no complexo ES). Coloque o substrato primeiro.';return;}
  z.es='incomp';z.sel=null;z.ult='';z.msg='Encaixou sobre o complexo ES e o trancou. Toque em "Deixar a enzima trabalhar" para ver o que acontece.';pzConfere();return;}
 if(st==='ativo'){if(z.ativo){z.msg=`O sítio ativo já está ocupado (${PECAS[z.ativo].n.toLowerCase()}). Substrato e inibidor competitivo disputam a mesma vaga: toque no sítio sem peça escolhida para tirar o que está lá.`;return;}
  if(p==='sub'&&pzForma()==='fechado')z.msg='O substrato entrou, mas o sítio ativo está deformado pelo que está no sítio alostérico: encaixa mal, e a reação fica lenta.';
  else z.msg=p==='sub'?'O substrato encaixou no sítio ativo: formou o complexo enzima-substrato (ES).':'O inibidor competitivo ocupou o sítio ativo. Enquanto ele estiver ali, o substrato não entra.';
  z.ativo=p;}
 else{if(z.alo){z.msg='O sítio alostérico já está ocupado. Toque nele sem peça escolhida para tirar.';return;}
  z.alo=p;z.msg=p==='pos'?'Encaixou no sítio alostérico. A enzima mudou de forma e o sítio ativo ficou mais aberto: o substrato encaixa melhor.':'Encaixou fora do sítio ativo. A enzima mudou de forma e o sítio ativo ficou deformado: mesmo com muito substrato, ela trabalha pior.';}
 z.sel=null;z.ult='';pzConfere();}
function pzTrabalha(){const z=S.pz;
 if(z.ativo!=='sub'){z.msg=z.ativo==='comp'?'Nada acontece: o inibidor competitivo está no sítio ativo, e ele não vira produto.':'Nada acontece: falta o substrato no sítio ativo.';z.ult='';return;}
 if(z.es){z.msg='O complexo ES está trancado pelo inibidor incompetitivo: o produto não sai.';z.ult='trancado';pzConfere();return;}
 const f=pzForma();z.ativo=null;z.ult='produto';
 z.msg=f==='aberto'?'Rápido! O substrato virou produto e saiu. Com o modulador positivo, isso acontece mais vezes por segundo.':f==='fechado'?'Devagar. O substrato virou produto, mas com o sítio ativo deformado a enzima trabalha bem menos.':'O substrato virou produto e saiu. A enzima ficou livre e igual a antes, pronta para o próximo.';pzConfere();}
function pz(){if(!S.pz)novoPZ();const z=S.pz;
 return `<div class="l1des"><b>Desafio:</b> ${z.des.t}<br><span class="sm">Toque numa peça e depois num sítio da enzima. Toque num sítio sem peça escolhida para saber o que ele faz ou para tirar a peça.</span></div>
 <p class="sm b" style="margin:12px 0 6px">Peças</p>
 <div class="l2pecas" role="group" aria-label="Peças">${Object.entries(PECAS).map(([k,p])=>`<button class="l2peca${z.sel===k?' on':''}" data-l2pc="${k}" aria-pressed="${z.sel===k}"><i class="l2ic l2p-${k}"></i>${p.n}</button>`).join('')}</div>
 ${z.sel?`<p class="l2esc"><b>${PECAS[z.sel].n}:</b> ${PECAS[z.sel].d} <b>Agora toque num sítio da enzima.</b></p>`:''}
 <div class="l2enzbox">${pzSVG()}</div>
 ${pzForma()!=='normal'?`<p class="l2estado ${pzForma()==='aberto'?'bom':'ruim'}">Sítio ativo ${pzForma()==='aberto'?'mais aberto: encaixa melhor':'deformado: encaixa mal'}</p>`:''}
 ${z.msg?`<p class="l1dica">${z.msg}</p>`:''}
 ${z.feito?`<div class="fb ok" style="margin-top:10px"><b class="v">Acertou!</b> ${z.des.e}</div>`:''}
 <div class="row" style="margin-top:10px"><button class="btn${z.ativo==='sub'&&!z.feito?' pri':''}" data-l2z="trab">Deixar a enzima trabalhar</button><button class="btn" data-l2z="limpa">Esvaziar a enzima</button><button class="btn${z.feito?' pri':''}" data-l2z="novo">${z.feito?'Próximo desafio →':'Trocar de desafio'}</button></div>
 <p class="sm mut" style="margin-top:10px">Para lembrar: o sítio ativo faz a reação; o sítio alostérico regula. O que encaixa no alostérico muda a forma da enzima toda.</p>`;}

/* ---------- Carga do peptídeo ---------- */
const AA={G:['Gly','glicina'],A:['Ala','alanina'],V:['Val','valina'],L:['Leu','leucina'],S:['Ser','serina'],F:['Phe','fenilalanina'],
 D:['Asp','aspartato',4,-1],E:['Glu','glutamato',4.2,-1],K:['Lys','lisina',10.5,1],R:['Arg','arginina',12.5,1],H:['His','histidina',6,1]};
const PHS=[[1,'muito ácido'],[7,'neutro'],[14,'muito básico']];
/* carga de cada grupo: ácido (perde H⁺ e fica −) ou básico (ganha H⁺ e fica +); com pH a mais de 1 unidade do pKa */
const carga=(pKa,tipo,ph)=>tipo<0?(ph>pKa?-1:0):(ph<pKa?1:0);
function novoPep(){let seq;do{const n=3+Math.floor(Math.random()*3);seq=Array.from({length:n},()=>pick(Object.keys(AA)));}while(!seq.some(x=>AA[x][2]));
 const [ph,nome]=pick(PHS);
 const gr=[{n:'ponta amino (−NH₃⁺ / −NH₂)',pKa:9,t:1},...seq.map((x,i)=>AA[x][2]?{n:`cadeia lateral de ${AA[x][1]} (${AA[x][0]}, posição ${i+1})`,pKa:AA[x][2],t:AA[x][3]}:null).filter(Boolean),{n:'ponta carboxila (−COOH / −COO⁻)',pKa:2,t:-1}];
 gr.forEach(g=>{g.c=carga(g.pKa,g.t,ph);g.esc=null;});S.pep={seq,ph,nome,gr,feito:false,msg:''};}
const sinal=c=>c>0?'+'+c:c<0?'−'+(-c):'0';
function pep(){if(!S.pep)novoPep();const P=S.pep;const tot=P.gr.reduce((s,g)=>s+(g.esc??0),0);
 return `<p class="qs">Qual é a carga de cada grupo do peptídeo <b>${P.seq.map(x=>AA[x][0]).join('-')}</b> em pH ${P.ph} (${P.nome})?</p>
 <p class="sm mut" style="margin-top:-4px">Só os grupos que ganham ou perdem H⁺ aparecem abaixo. Toque na carga de cada um.</p>
 <div class="l2grupos">${P.gr.map((g,i)=>{const cls=P.feito?(g.esc===g.c?' ok':' no'):'';
  return `<div class="l2gr${cls}"><div><b>${g.n}</b><br><span class="xs mut">pKa ≈ ${v(g.pKa)}${P.feito?` · em pH ${P.ph}: <b>${sinal(g.c)}</b>`:''}</span></div>
  <div class="l2cg" role="group" aria-label="Carga de ${g.n}">${[1,0,-1].map(c=>`<button class="chipb${g.esc===c?' on':''}" data-l2g="${i}" data-c="${c}" aria-pressed="${g.esc===c}"${P.feito?' disabled':''}>${sinal(c)}</button>`).join('')}</div></div>`;}).join('')}</div>
 <p class="l2tot">Soma das suas cargas: <b>${sinal(tot)}</b></p>
 <div class="l2pepfb">${P.msg}</div>
 <div class="row" style="margin-top:10px">${P.feito?'':'<button class="btn pri" data-l2="confpep">Conferir</button>'}<button class="btn${P.feito?' pri':''}" data-l2="novopep">${P.feito?'Outro peptídeo →':'Trocar de peptídeo'}</button></div>
 <p class="sm mut" style="margin-top:10px">Para lembrar: pH menor que o pKa, o H⁺ fica (COOH sem carga, NH₃⁺ positivo); pH maior, o H⁺ sai (COO⁻ negativo, NH₂ sem carga).</p>`;}
function confPep(){const P=S.pep;const falta=P.gr.filter(g=>g.esc===null).length;
 if(falta){P.msg=`<p class="l1dica">Falta escolher a carga de ${falta===1?'1 grupo':falta+' grupos'}.</p>`;ROOT.querySelector('.l2pepfb').innerHTML=P.msg;return;}
 const ok=P.gr.every(g=>g.esc===g.c);const nOk=P.gr.filter(g=>g.esc===g.c).length;const tot=P.gr.reduce((s,g)=>s+g.c,0);P.feito=true;
 P.msg=`<div class="fb ${ok?'ok':'no'}" style="margin-top:10px"><b class="v">${ok?'Certo!':nOk*2>=P.gr.length?'Quase.':'Ainda não.'}</b> Carga total em pH ${P.ph}: <b>${sinal(tot)}</b>. ${ok?'':'Os grupos com borda laranja mostram a carga certa embaixo do nome. '}Compare o pH com o pKa de cada grupo.</div>`;
 API.premio(ok);ROOT.querySelector('#l2card').innerHTML=pep();}

/* ---------- Exercícios gerados ---------- */
function novaQ(){const t=pick(['afin','afin','kcat','meia','inib','inib','reverte']);let q;
 if(t==='afin'){const a=pick([0.2,0.5,1,2,5]),b=pick([10,15,20,40]);const ord=Math.random()<.5;const A=ord?['A',a]:['A',b],B=ord?['B',b]:['B',a];
  const certo=A[1]<B[1]?0:1;q={p:`A enzima A tem KM = ${v(A[1])} mM e a enzima B tem KM = ${v(B[1])} mM para o mesmo substrato. Qual tem maior afinidade por ele?`,o:['A enzima A','A enzima B','As duas têm a mesma'],a:certo,
   e:`KM menor quer dizer que pouca concentração de substrato já leva à metade da Vmax: afinidade maior. Aqui, a enzima ${certo?'B':'A'}.`};}
 else if(t==='kcat'){const E=pick([0.1,0.2,0.5,1,2]),k=pick([50,100,200,400,1000]);const vm=Math.round(E*k*100)/100;const ok=k;
  const op=shuf([ok,Math.round(vm*E*100)/100,k*10,Math.round(k/10*100)/100].filter((x,i,a)=>a.indexOf(x)===i).slice(0,4));
  q={p:`Uma enzima a ${v(E)} µM tem Vmax = ${v(vm)} µM/s. Qual é o kcat?`,o:op.map(x=>v(x)+' s⁻¹'),a:op.indexOf(ok),e:`kcat = Vmax / [E] = ${v(vm)} / ${v(E)} = ${v(ok)} s⁻¹. É quantas moléculas de substrato cada enzima transforma por segundo.`};}
 else if(t==='meia'){const n=pick([1,3,9]);const pc={1:50,3:75,9:90}[n];const op=shuf([25,50,75,90,100].filter(x=>x!==pc).slice(0,3).concat(pc));
  q={p:`Se [S] = ${n===1?'KM':n+' × KM'}, a velocidade é que porcentagem da Vmax?`,o:op.map(x=>x+'%'),a:op.indexOf(pc),e:`v = Vmax · [S] / (KM + [S]). Com [S] = ${n===1?'KM':n+'·KM'}: ${n}/(1 + ${n}) = ${pc}%.`};}
 else if(t==='inib'){const k=pick(['comp','naocomp','incomp']);const ops=['Vmax igual e KM maior','Vmax menor e KM igual','Vmax menor e KM menor','Vmax maior e KM igual'];
  q={p:`O que um inibidor ${INIB[k].n.toLowerCase()} faz com a Vmax e o KM?`,o:ops,a:{comp:0,naocomp:1,incomp:2}[k],e:INIB[k].e};}
 else{q={p:'Para qual tipo de inibidor aumentar bastante a concentração de substrato reverte a inibição?',o:['Competitivo','Não competitivo','Incompetitivo','Irreversível'],a:0,e:INIB.comp.e};}
 S.q=q;}
function exercicio(){if(!S.q)novaQ();const q=S.q;
 return `<p class="qs">${q.p}</p>${q.o.map((o,i)=>`<button class="btn opt" data-l2o="${i}"><kbd>${i+1}</kbd>${o}</button>`).join('')}<div class="l2fb"></div>
 <div class="row" style="margin-top:10px"><button class="btn" data-l2="novaq">Outra pergunta</button></div>`;}

const repz=()=>{ROOT.querySelector('#l2card').innerHTML=pz();};
/* ---------- Montagem da tela ---------- */
const TABS=[['sitios','Sítios da enzima'],['curva','Curva da enzima'],['carga','Carga do peptídeo'],['exerc','Contas e inibidores']];
function pinta(){const corpo=S.tab==='sitios'?pz():S.tab==='curva'?curva():S.tab==='carga'?pep():exercicio();
 ROOT.innerHTML=`<h1>Laboratório de proteínas e enzimas</h1><p class="mut">Mexa na curva, monte cargas e faça contas da P2. Tudo é gerado na hora: faça quantos quiser.</p>
 <div class="tabs">${TABS.map(t=>`<button class="${S.tab===t[0]?'on':''}" data-l2tab="${t[0]}">${t[1]}</button>`).join('')}</div><div class="qcard" id="l2card">${corpo}</div>`;
 liga();}
function liga(){const r=ROOT.querySelector('#l2s');if(r){r.addEventListener('input',e=>setS(+e.target.value));r.addEventListener('change',e=>setS(+e.target.value,true));}}
function clique(e){const tb=e.target.closest('[data-l2tab]');if(tb){S.tab=tb.dataset.l2tab;pinta();return;}
 const pm=e.target.closest('[data-l2p]');if(pm){setS(S.s+(+pm.dataset.l2p),true);return;}
 const ib=e.target.closest('[data-l2i]');if(ib){S.inib=ib.dataset.l2i;ROOT.querySelectorAll('[data-l2i]').forEach(b=>{const on=b===ib;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);});
  ROOT.querySelector('#l2g').innerHTML=grafico();ROOT.querySelector('#l2res').innerHTML=curvaRes();if(S.des.tipo==='i')confereI();else if(S.des.dica||S.inib===S.des.inib)confereS();return;}
 if(e.target.closest('[data-l2d]')){novoDes();ROOT.querySelector('#l2card').innerHTML=curva();liga();return;}
 const pc=e.target.closest('[data-l2pc]');if(pc&&S.pz){const k=pc.dataset.l2pc;S.pz.sel=S.pz.sel===k?null:k;S.pz.msg='';repz();const f=ROOT.querySelector(`[data-l2pc="${k}"]`);if(f)f.focus();return;}
 const st=e.target.closest('[data-l2st]');if(st&&S.pz){pzColoca(st.dataset.l2st);repz();return;}
 const zz=e.target.closest('[data-l2z]');if(zz){const a=zz.dataset.l2z;if(a==='trab')pzTrabalha();if(a==='limpa'){const d=S.pz.des;novoPZ();S.pz.des=d;}if(a==='novo')novoPZ();repz();return;}
 const g=e.target.closest('[data-l2g]');if(g&&S.pep&&!S.pep.feito){S.pep.gr[+g.dataset.l2g].esc=+g.dataset.c;S.pep.msg='';ROOT.querySelector('#l2card').innerHTML=pep();
  const f=ROOT.querySelector(`[data-l2g="${g.dataset.l2g}"][data-c="${g.dataset.c}"]`);if(f)f.focus();return;}
 const o=e.target.closest('[data-l2o]');if(o&&S.q&&!S.q.resp){const i=+o.dataset.l2o;S.q.resp=true;const ok=i===S.q.a;
  ROOT.querySelectorAll('[data-l2o]').forEach((b,k)=>{b.disabled=true;if(k===S.q.a)b.classList.add('right');else if(k===i)b.classList.add('wrong');});
  ROOT.querySelector('.l2fb').innerHTML=`<div class="fb ${ok?'ok':'no'}"><b class="v">${ok?'Certo!':'Ainda não.'}</b> ${S.q.e}</div>`;API.premio(ok);return;}
 const b=e.target.closest('[data-l2]');if(b){const a=b.dataset.l2;
  if(a==='novaq'){novaQ();ROOT.querySelector('#l2card').innerHTML=exercicio();}
  if(a==='novopep'){novoPep();ROOT.querySelector('#l2card').innerHTML=pep();}
  if(a==='confpep')confPep();}}
window.LABMOD={desc:'encaixe nos sítios da enzima, curva com inibidores, carga do peptídeo e contas',
 render(main,api){API=api;ROOT=main;pinta();
  if(!main.dataset.l2on){main.dataset.l2on='1';main.addEventListener('click',e=>{if(location.hash.startsWith('#lab'))clique(e);});
   main.addEventListener('keydown',e=>{if(location.hash.startsWith('#lab')&&(e.key==='Enter'||e.key===' ')&&e.target.closest&&e.target.closest('[data-l2st]')){e.preventDefault();clique(e);}});}}};
})();
