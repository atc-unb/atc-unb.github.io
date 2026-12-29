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


/* ---------- Sítios da enzima (pedido do Gabriel, 15/12/2026; refeito em 28/12/2026) ----------
   Seis etapas guiadas, uma ideia por vez: só aparecem as peças daquela etapa, um passo de cada vez e, no fim,
   uma pergunta fácil. Resposta errada explica e deixa tentar de novo. A etapa 7 junta tudo, com 3 peças e dica. */
const PECAS={
 sub:{n:'Substrato',g:'o substrato'},
 comp:{n:'Inibidor competitivo',g:'o inibidor competitivo'},
 incomp:{n:'Inibidor incompetitivo',g:'o inibidor incompetitivo'},
 neg:{n:'Modulador alostérico negativo',g:'o modulador negativo'},
 pos:{n:'Modulador alostérico positivo',g:'o modulador positivo'},
 ncomp:{n:'Inibidor não competitivo',g:'o inibidor não competitivo'}};
const SITIOS={ativo:'<b>Sítio ativo</b>: o encaixe onde o substrato entra e a reação acontece.',alo:'<b>Sítio alostérico</b>: um segundo encaixe, longe do sítio ativo. O que se prende aqui muda a forma da enzima inteira.'};
/* passo: t = o que fazer, p = peça da vez (sem p, é a vez do botão), ok = quando ganha o ✓ */
const TRAB={t:'Toque em <b>Deixar a enzima trabalhar</b>.',ok:z=>!!z.ult};
const ETAPAS=[
 {n:'O substrato',i:'A enzima tem um encaixe, o <b>sítio ativo</b>. A molécula que entra ali para ser transformada se chama <b>substrato</b>.',
  s:[{t:'Coloque o <b>substrato</b> no sítio ativo (em cima).',p:'sub',ok:z=>z.ativo==='sub'},TRAB],
  q:'O produto saiu. E a enzima, como ficou?',o:[['Igual a antes, pronta para outro substrato'],['Foi gasta junto com o substrato','Olhe o desenho: a enzima continua lá, com o sítio ativo vazio.']],
  e:'A enzima não é gasta na reação. A mesma enzima transforma um substrato depois do outro.'},
 {n:'Inibidor competitivo',i:'Pense em dois carros e uma vaga só. O <b>inibidor competitivo</b> se parece com o substrato e disputa com ele a mesma vaga: o sítio ativo.',
  s:[{t:'Coloque o <b>inibidor competitivo</b> no sítio ativo (em cima).',p:'comp',ok:z=>z.ativo==='comp'},{t:'Agora tente colocar o <b>substrato</b> no mesmo sítio.',p:'sub',ok:z=>z.barrado}],
  q:'E se chegar muito substrato?',o:[['O inibidor continua ganhando sempre','Ele não fica preso para sempre: entra e sai. Quando a vaga abre e há muito substrato em volta, quem costuma entrar?'],['O substrato ganha a vaga quase sempre']],
  e:'Muito substrato vence a disputa. Por isso a Vmax fica igual, mas é preciso mais substrato para chegar à metade dela: o KM aumenta.'},
 {n:'Modulador positivo',i:'Existe um segundo encaixe, longe do sítio ativo: o <b>sítio alostérico</b>. O que se prende ali muda a forma da enzima inteira. O <b>modulador positivo</b> muda para melhor.',
  s:[{t:'Coloque o <b>modulador positivo</b> no sítio alostérico (embaixo).',p:'pos',ok:z=>z.alo==='pos'},{t:'Coloque o <b>substrato</b> no sítio ativo (em cima).',p:'sub',ok:z=>z.ativo==='sub'},TRAB],
  q:'Por que a enzima trabalhou mais rápido?',o:[['O sítio ativo mudou de forma e recebe melhor o substrato'],['O modulador entrou no sítio ativo','Olhe onde está a peça azul: embaixo, no sítio alostérico.']],
  e:'O modulador positivo se prende longe, mas o efeito chega ao sítio ativo. Esse efeito à distância é a alosteria.'},
 {n:'Modulador negativo',i:'O <b>modulador negativo</b> usa o mesmo segundo encaixe, só que muda a enzima para pior.',
  s:[{t:'Coloque o <b>modulador negativo</b> no sítio alostérico (embaixo).',p:'neg',ok:z=>z.alo==='neg'},{t:'Coloque o <b>substrato</b> no sítio ativo (em cima).',p:'sub',ok:z=>z.ativo==='sub'},TRAB],
  q:'Como o modulador negativo atrapalhou a enzima?',o:[['Ocupou o lugar do substrato','O substrato conseguiu entrar, então o lugar dele estava livre. Olhe a forma do sítio ativo.'],['Deformou o sítio ativo, mesmo estando longe']],
  e:'Ele fica no sítio alostérico e deforma o sítio ativo. O substrato encaixa mal, e a atividade cai.'},
 {n:'Inibidor não competitivo',i:'O nome já diz: ele <b>não compete</b> pela vaga do substrato. Prende-se em outro lugar, com ou sem substrato na enzima, e ela passa a trabalhar pior.',
  s:[{t:'Coloque o <b>substrato</b> no sítio ativo (em cima).',p:'sub',ok:z=>z.ativo==='sub'},{t:'Coloque o <b>inibidor não competitivo</b> fora do sítio ativo (embaixo).',p:'ncomp',ok:z=>z.alo==='ncomp'},TRAB],
  q:'Colocar mais substrato resolve?',o:[['Sim, o substrato vence a disputa','Isso vale para o competitivo. Aqui os dois estão em lugares diferentes, então não há disputa.'],['Não, porque eles não disputam o mesmo lugar']],
  e:'Mesmo com muito substrato, a enzima continua deformada. A Vmax diminui e o KM fica igual.'},
 {n:'Inibidor incompetitivo',i:'O <b>inibidor incompetitivo</b> só se prende depois que o substrato entrou. Enzima com substrato encaixado se chama <b>complexo ES</b>.',
  s:[{t:'Tente prender o <b>inibidor incompetitivo</b> na enzima vazia.',p:'incomp',ok:z=>z.recusado},{t:'Agora coloque o <b>substrato</b> no sítio ativo (em cima).',p:'sub',ok:z=>z.ativo==='sub'},{t:'Tente o <b>inibidor incompetitivo</b> de novo: toque no substrato encaixado.',p:'incomp',ok:z=>z.es==='incomp'},TRAB],
  q:'Quando o inibidor incompetitivo consegue se prender?',o:[['Só quando o substrato já está encaixado'],['A qualquer hora, até na enzima vazia','Lembre da sua primeira tentativa: com a enzima vazia, ele não se prendeu.']],
  e:'Ele se prende num lugar próprio, que só fica pronto quando o substrato encaixa. Aí tranca o complexo ES, e o produto não sai. A Vmax e o KM diminuem.'}];
const FIM=ETAPAS.length;
const PZDES=[
 {t:'Faça a enzima trabalhar <b>mais rápido</b> do que sozinha.',p:['sub','pos','neg'],d:'Prenda no sítio alostérico a peça que melhora a enzima. Depois coloque o substrato e deixe a enzima trabalhar.',ok:z=>z.ult==='produto'&&z.alo==='pos',e:'O modulador positivo, no sítio alostérico, melhorou a forma do sítio ativo.'},
 {t:'<b>Ocupe a vaga</b> do substrato com um inibidor.',p:['comp','ncomp','pos'],d:'A vaga do substrato é o sítio ativo, em cima. Qual peça disputa essa vaga?',ok:z=>z.ativo==='comp',e:'O inibidor competitivo ocupa o sítio ativo. Muito substrato vence essa disputa.'},
 {t:'Deixe a enzima pior com um <b>inibidor</b>, <b>sem ocupar</b> o sítio ativo.',p:['ncomp','comp','pos'],d:'Procure o inibidor que não compete pela vaga e coloque no sítio de baixo.',ok:z=>z.alo==='ncomp',e:'O inibidor não competitivo se prende fora do sítio ativo. Mais substrato não resolve.'},
 {t:'<b>Tranque</b> o complexo enzima-substrato para o produto não sair.',p:['sub','incomp','comp'],d:'Primeiro forme o complexo: coloque o substrato no sítio ativo. Depois use o inibidor que só se prende quando ele já está lá.',ok:z=>z.es==='incomp',e:'O inibidor incompetitivo só se prende no complexo ES e o tranca.'},
 {t:'<b>Diminua</b> a atividade usando um <b>modulador alostérico</b>.',p:['neg','pos','comp'],d:'Um modulador melhora a enzima e o outro piora. Você quer o que piora, no sítio alostérico (embaixo).',ok:z=>z.alo==='neg',e:'O modulador negativo, no sítio alostérico, deforma o sítio ativo.'}];
function abreEtapa(n){const z=S.pz||{prontas:{}};S.pz={etapa:n,prontas:z.prontas,des:z.des,dica:false,passo:0,sel:null,ativo:null,alo:null,es:null,ult:'',msg:'',barrado:false,recusado:false,feito:false,erros:{},resp:false};
 if(n===FIM&&!z.des)S.pz.des=pick(PZDES);}
function outroDes(){const a=S.pz.des;let d;do{d=pick(PZDES)}while(d===a);S.pz.des=d;abreEtapa(FIM);}
const guiada=()=>S.pz.etapa<FIM;
const passoAtual=()=>guiada()?ETAPAS[S.pz.etapa].s[S.pz.passo]:null;
function pzForma(){const z=S.pz;return z.alo==='neg'||z.alo==='ncomp'?'fechado':z.alo==='pos'?'aberto':'normal';}
function pzSVG(){const z=S.pz,f=pzForma(),sel=z.sel;
 const boca=f==='fechado'?'M128 52 L160 86 L192 52':f==='aberto'?'M118 52 L160 98 L202 52':'M124 52 L160 92 L196 52';
 const tri=(x,y,cls,r=30)=>`<path d="M${x-r} ${y-r*0.95} L${x} ${y+r*0.35} L${x+r} ${y-r*0.95} Z" class="${cls}"/>`;
 let pa='',pl='';
 if(z.ativo==='sub')pa+=tri(160,82,'l2p-sub',f==='fechado'?26:30);
 if(z.ativo==='comp')pa+=tri(160,82,'l2p-comp',28)+'<text x="160" y="74" text-anchor="middle" class="l2x">I</text>';
 if(z.es==='incomp')pa+=`<rect x="174" y="35" width="50" height="19" rx="6" class="l2p-incomp"/>`;
 if(z.alo){const cls={neg:'l2p-neg',pos:'l2p-pos',ncomp:'l2p-ncomp'}[z.alo];pl+=`<rect x="152" y="188" width="42" height="40" rx="6" class="${cls}"/><text x="173" y="214" text-anchor="middle" class="l2x">${z.alo==='pos'?'+':'−'}</text>`;}
 let g=`<svg viewBox="0 0 320 250" class="l2enz" role="img" aria-label="Enzima com sítio ativo em cima e sítio alostérico embaixo" font-family="Lexend,system-ui,sans-serif">
 <defs><radialGradient id="l2eg" cx=".4" cy=".35" r=".8"><stop offset="0" class="l2e1"/><stop offset="1" class="l2e2"/></radialGradient></defs>
 <path d="M60 70 Q70 40 ${boca.split(' ')[0].slice(1)} 52 ${boca.replace(/^M\S+ \S+ /,'')} Q252 40 262 72 Q296 128 262 180 Q240 218 196 214 L196 214 ${'L196 186 L150 186 L150 214'} Q90 222 62 186 Q26 130 60 70 Z" fill="url(#l2eg)" class="l2enzc"/>
 <g data-l2st="ativo" role="button" tabindex="0" aria-label="Sítio ativo" class="l2alvo${sel?' pode':''}"><rect x="104" y="20" width="112" height="82" rx="16" fill="transparent"/>${z.ativo?'':`<path d="${boca}" class="l2bolso"/>`}${pa}</g>
 <g data-l2st="alo" role="button" tabindex="0" aria-label="Sítio alostérico" class="l2alvo${sel?' pode':''}"><rect x="134" y="170" width="78" height="66" rx="14" fill="transparent"/>${z.alo?'':'<path d="M150 214 L150 186 L196 186 L196 214" class="l2bolso"/>'}${pl}</g>
 <text x="160" y="14" text-anchor="middle" class="l2rot">sítio ativo</text><text x="160" y="246" text-anchor="middle" class="l2rot">sítio alostérico</text>`;
 return g+'</svg>';}
function pzConfere(){const z=S.pz;
 if(guiada()){const s=ETAPAS[z.etapa].s;if(z.passo<s.length&&s[z.passo].ok(z))z.passo++;return;}
 if(!z.feito&&z.des.ok(z)){z.feito=true;z.prontas[FIM]=true;API.premio(true);}}
function pzColoca(st){const z=S.pz,p=z.sel;
 if(!p){
  if(!guiada()&&!z.feito){
   if(st==='ativo'&&z.ativo){const x=z.es||z.ativo;if(z.es)z.es=null;else z.ativo=null;z.ult='';z.msg=`Você tirou ${PECAS[x].g}.`;return;}
   if(st==='alo'&&z.alo){z.msg=`Você tirou ${PECAS[z.alo].g}. O sítio ativo voltou à forma normal.`;z.alo=null;z.ult='';return;}}
  const s=passoAtual();z.msg=SITIOS[st]+(s&&s.p?` Agora toque na peça <b>${PECAS[s.p].n}</b>.`:'');return;}
 if(p==='incomp'){
  if(z.ativo!=='sub'){z.recusado=true;z.sel=null;z.msg='Não se prendeu. Falta o substrato no sítio ativo.';pzConfere();return;}
  z.es='incomp';z.sel=null;z.ult='';z.msg='Prendeu! O inibidor trancou o complexo ES.';pzConfere();return;}
 const ativo=p==='sub'||p==='comp';
 if(st==='alo'&&ativo){z.msg=`Aqui não encaixa. O lugar d${PECAS[p].g} é o <b>sítio ativo</b>, em cima.`;return;}
 if(st==='ativo'&&!ativo){z.msg=`Aqui não encaixa. O lugar d${PECAS[p].g} é o sítio <b>de baixo</b>, longe do sítio ativo.`;return;}
 if(st==='ativo'){
  if(z.ativo){z.sel=null;z.barrado=z.ativo==='comp'&&p==='sub';
   z.msg=z.barrado?'Não entrou: a vaga está ocupada pelo inibidor.':`A vaga já está ocupada por: ${PECAS[z.ativo].n.toLowerCase()}.`;
   if(!guiada())z.msg+=' Para tirar, toque no sítio.';pzConfere();return;}
  z.ativo=p;z.msg=p==='comp'?'O inibidor competitivo ocupou a vaga do substrato.':pzForma()==='fechado'?'O substrato entrou, mas encaixou mal: o sítio ativo está deformado.':pzForma()==='aberto'?'O substrato encaixou com facilidade.':'O substrato encaixou: formou o complexo enzima-substrato (ES).';}
 else{if(z.alo){z.sel=null;z.msg='Este sítio já está ocupado. Para tirar a peça, toque no sítio.';return;}
  z.alo=p;z.msg=p==='pos'?'Encaixou embaixo, e o sítio ativo lá em cima ficou mais aberto.':'Encaixou embaixo, e o sítio ativo lá em cima ficou deformado.';}
 z.sel=null;z.ult='';pzConfere();}
function pzTrabalha(){const z=S.pz;
 if(z.ativo!=='sub'){z.msg=z.ativo==='comp'?'Nada acontece: o inibidor competitivo está na vaga, e ele não vira produto.':'Nada acontece: falta o substrato no sítio ativo.';z.ult='';return;}
 if(z.es){z.msg='Nada sai: o inibidor incompetitivo trancou o complexo ES.';z.ult='trancado';pzConfere();return;}
 const f=pzForma();z.ativo=null;z.ult='produto';
 z.msg=f==='aberto'?'Rápido! O substrato virou produto e saiu.':f==='fechado'?'Devagar... O substrato virou produto, mas a enzima trabalhou pior.':'O substrato virou produto e saiu.';pzConfere();}
function pzResponde(i){const z=S.pz,E=ETAPAS[z.etapa];if(z.resp)return;
 if(E.o[i][1])z.erros[i]=true;else{z.resp=true;z.prontas[z.etapa]=true;API.premio(!Object.keys(z.erros).length);}}
function pzPecas(ks,vez){const z=S.pz;return `<div class="l2pecas" role="group" aria-label="Peças">${ks.map(k=>`<button class="l2peca${z.sel===k?' on':''}${vez===k&&!z.sel?' vez':''}" data-l2pc="${k}" aria-pressed="${z.sel===k}"${vez!==undefined&&vez!==k?' disabled':''}><i class="l2ic l2p-${k}"></i>${PECAS[k].n}</button>`).join('')}</div>`;}
function pz(){if(!S.pz)abreEtapa(0);const z=S.pz,g=guiada(),E=ETAPAS[z.etapa];
 const nav=`<div class="l2nav" role="group" aria-label="Etapas">${ETAPAS.map(x=>x.n).concat('Sem ajuda').map((n,i)=>`<button data-l2e="${i}" class="${i===z.etapa?'on':''}${z.prontas[i]?' ok':''}" aria-label="Etapa ${i+1}: ${n}${z.prontas[i]?' (feita)':''}"${i===z.etapa?' aria-current="step"':''}>${z.prontas[i]&&i!==z.etapa?'✓':i+1}</button>`).join('')}</div>`;
 const estado=pzForma()!=='normal'?`<p class="l2estado ${pzForma()==='aberto'?'bom':'ruim'}">Sítio ativo ${pzForma()==='aberto'?'mais aberto':'deformado'}</p>`:'';
 const enz=dica=>`<div class="l2enzbox">${pzSVG()}</div>${estado}<p class="l1dica" role="status"${z.sel||z.msg||dica?'':' hidden'}>${z.sel?`Agora toque ${z.sel==='incomp'&&z.ativo==='sub'?'no substrato que está encaixado':'num sítio da enzima'}.`:z.msg||dica}</p>`;
 if(!g){const D=z.des;return `${nav}<h2 class="csub">7. Sem ajuda</h2>
 <div class="l1des"><b>Desafio:</b> ${D.t}</div>
 ${enz('Escolha uma peça aqui embaixo e depois toque num sítio.')}
 ${z.feito?`<div class="fb ok"><b class="v">Acertou!</b> ${D.e}</div>`:pzPecas(D.p)+(z.dica?`<p class="l2esc"><b>Dica:</b> ${D.d}</p>`:'')}
 <div class="row" style="margin-top:12px">${z.feito?'<button class="btn pri" data-l2z="novo">Próximo desafio →</button>':`${D.p.includes('sub')?`<button class="btn${z.ativo==='sub'?' pri':''}" data-l2z="trab">Deixar a enzima trabalhar</button>`:''}${z.dica?'':'<button class="btn" data-l2z="dica">Ver uma dica</button>'}<button class="btn" data-l2z="novo">Trocar de desafio</button>`}</div>`;}
 const s=passoAtual(),ks=[...new Set(E.s.map(x=>x.p).filter(Boolean))];
 const lista=s?`<div class="l2passo" data-passo="${z.passo}"><span class="l2pn">Passo ${z.passo+1} de ${E.s.length}</span>${s.t}</div>`:`<p class="l2pronto" data-passo="${z.passo}">✓ Montagem feita</p>`;
 const acao=s?(s.p?pzPecas(ks,s.p):'<button class="btn pri" data-l2z="trab">Deixar a enzima trabalhar</button>')
  :`<p class="qs" style="margin-top:4px">${E.q}</p>${E.o.map((o,i)=>`<button class="btn opt${z.resp&&!o[1]?' right':''}" data-l2r="${i}"${z.resp||z.erros[i]?' disabled':''}><kbd>${i+1}</kbd>${o[0]}</button>${z.erros[i]&&!z.resp?`<p class="l2esc"><b>Quase.</b> ${o[1]} Tente a outra.</p>`:''}`).join('')}
  ${z.resp?`<div class="fb ok"><b class="v">Isso!</b> ${E.e}</div>`:''}`;
 return `${nav}<h2 class="csub">${z.etapa+1}. ${E.n}</h2>
 <p style="margin:6px 0 0">${E.i}</p>${lista}
 ${enz(z.etapa?'':'Toque na peça <b>Substrato</b>, aqui embaixo, e depois num sítio da enzima.')}
 <div class="l2acao">${acao}</div>
 <div class="row" style="margin-top:12px">${z.resp?`<button class="btn pri" data-l2e="${z.etapa+1}">${z.etapa+1===FIM?'Agora sem ajuda →':'Próxima: '+ETAPAS[z.etapa+1].n.toLowerCase()+' →'}</button>`:''}${z.passo?`<button class="btn" data-l2e="${z.etapa}">Refazer esta etapa</button>`:''}</div>`;}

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
 const foca=q=>{const f=ROOT.querySelector(q);if(f)f.focus({preventScroll:true});};
 const et=e.target.closest('[data-l2e]');if(et){abreEtapa(+et.dataset.l2e);repz();ROOT.querySelector('#l2card').scrollIntoView({block:'start'});foca('.l2nav .on');return;}
 const pc=e.target.closest('[data-l2pc]');if(pc&&S.pz){const k=pc.dataset.l2pc;S.pz.sel=S.pz.sel===k?null:k;S.pz.msg='';repz();foca(`[data-l2pc="${k}"]`);return;}
 const st=e.target.closest('[data-l2st]');if(st&&S.pz){pzColoca(st.dataset.l2st);repz();foca(`[data-l2st="${st.dataset.l2st}"]`);return;}
 const rr=e.target.closest('[data-l2r]');if(rr&&S.pz){pzResponde(+rr.dataset.l2r);repz();foca(S.pz.resp?'[data-l2e].pri':'[data-l2r]:not([disabled])');return;}
 const zz=e.target.closest('[data-l2z]');if(zz){const a=zz.dataset.l2z;if(a==='trab')pzTrabalha();if(a==='dica')S.pz.dica=true;if(a==='novo')outroDes();repz();foca('[data-l2r],[data-l2z]');return;}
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
 /* aba pedida pela busca ou pelo fim da trilha; t = trilha de origem, para começar pelo assunto dela */
 abrir(aba,t){if(!TABS.some(x=>x[0]===aba))return;S.tab=aba;
  if(aba==='sitios'&&t==='t11')abreEtapa(2); /* modulador positivo */
  if(aba==='curva'&&t==='t9'){do{novoDes()}while(S.des.inib!=='nenhum');}}, /* achar o KM, ainda sem inibidor */
 render(main,api){API=api;ROOT=main;pinta();
  if(!main.dataset.l2on){main.dataset.l2on='1';main.addEventListener('click',e=>{if(location.hash.startsWith('#lab'))clique(e);});
   main.addEventListener('keydown',e=>{if(location.hash.startsWith('#lab')&&(e.key==='Enter'||e.key===' ')&&e.target.closest&&e.target.closest('[data-l2st]')){e.preventDefault();clique(e);}});}}};
})();
