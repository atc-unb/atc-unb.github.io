/* Ilustrações próprias do Módulo 3, segunda leva (trilhas 1, 2, 4, 5, 7, 8, 9, 10 e 11). Desenhos originais do site.
   As formas têm cor própria; o texto fora delas usa var(--ink) para funcionar no tema claro e no escuro. */
(function(){
const F=window.FIG;
const T=(x,y,s,c='sm halo',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" class="${c}">${s}</text>`;
const TD=(x,y,s,sz=13,a='middle',w=800,cor='#1f2937')=>`<text x="${x}" y="${y}" text-anchor="${a}" style="fill:${cor};font-size:${sz}px;font-weight:${w}">${s}</text>`;
const svg=(vb,body,label)=>`<svg viewBox="${vb}" role="img" aria-label="${label}" class="fg g3">${body}</svg>`;
const rg=(id,c1,c2)=>`<radialGradient id="${id}" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset=".3" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></radialGradient>`;
const lg=(id,c1,c2,h=0)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${h?1:0}" y2="${h?0:1}"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>`;
const sombra=id=>`<filter id="${id}" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="#000" flood-opacity=".28"/></filter>`;
const seta=(id,c)=>`<marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:${c}"/></marker>`;
const lead=(x1,y1,x2,y2)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" style="stroke:var(--ink);stroke-width:1.2;opacity:.65" stroke-dasharray="3 2"/>`;
const flecha=(x1,y1,x2,y2,id,c='#64748b',w=2.4)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" marker-end="url(#${id})"/>`;
const f1=v=>(+v).toFixed(1);
/* hexágono (anel de açúcar), ponta para cima */
const hex=(cx,cy,r,fill,st='#9d174d',w=2)=>`<polygon points="${[0,1,2,3,4,5].map(i=>{const a=Math.PI/3*i-Math.PI/2;return f1(cx+r*Math.cos(a))+','+f1(cy+r*Math.sin(a));}).join(' ')}" fill="${fill}" stroke="${st}" stroke-width="${w}" stroke-linejoin="round"/>`;
const pent=(cx,cy,r,fill,st='#3730a3',w=2)=>`<polygon points="${[0,1,2,3,4].map(i=>{const a=Math.PI*2/5*i-Math.PI/2;return f1(cx+r*Math.cos(a))+','+f1(cy+r*Math.sin(a));}).join(' ')}" fill="${fill}" stroke="${st}" stroke-width="${w}" stroke-linejoin="round"/>`;
/* fosfolipídeo: cabeça em (x,y); dir 1 = caudas para baixo, -1 = para cima */
const pl=(x,y,dir,fill,kink=false,L=34)=>{const t=(dx)=>{if(!kink||dx>0)return `<line x1="${x+dx}" y1="${y+dir*5}" x2="${x+dx}" y2="${y+dir*L}" stroke="#64748b" stroke-width="1.8"/>`;
 return `<polyline points="${x+dx},${y+dir*5} ${x+dx},${y+dir*L*.45} ${x+dx-7},${y+dir*L*.75} ${x+dx-7},${y+dir*L}" fill="none" stroke="#64748b" stroke-width="1.8"/>`;};
 return t(-2.5)+t(2.5)+`<circle cx="${x}" cy="${y}" r="5.5" fill="${fill}"/>`;};
function fischer(x,y,topo,g,base,dest,dy=26){let o=T(x,y,topo,'sm b halo');let yy=y+6;
 g.forEach(([e,d],i)=>{const cy=yy+dy*(i+1)-6;o+=`<line x1="${x}" y1="${cy-dy+10}" x2="${x}" y2="${cy-6}" style="stroke:var(--ink);stroke-width:1.6"/>`;
  if(dest&&dest.includes(i))o+=`<rect x="${x-44}" y="${cy-13}" width="88" height="20" rx="6" fill="none" stroke="#eab308" stroke-width="2.4"/>`;
  o+=T(x,cy+2,'C','sm b')+`<line x1="${x-24}" y1="${cy-3}" x2="${x-8}" y2="${cy-3}" style="stroke:var(--ink);stroke-width:1.6"/><line x1="${x+8}" y1="${cy-3}" x2="${x+24}" y2="${cy-3}" style="stroke:var(--ink);stroke-width:1.6"/>`+T(x-27,cy+2,e,'sm b','end')+T(x+27,cy+2,d,'sm b','start');});
 const yb=yy+dy*(g.length+1)-6;o+=`<line x1="${x}" y1="${yb-dy+10}" x2="${x}" y2="${yb-6}" style="stroke:var(--ink);stroke-width:1.6"/>`+T(x,yb+8,base,'sm b halo');return o;}
const caixaCO=(x,y)=>`<rect x="${x-26}" y="${y-13}" width="52" height="18" rx="5" fill="none" stroke="#2563eb" stroke-width="2"/>`;

/* ---------- t1: contando os carbonos ---------- */
F.tamanho=()=>{let s='';
 s+=fischer(70,26,'H–C=O',[['H','OH']],'CH₂OH')+caixaCO(70,26);
 s+=fischer(205,26,'H–C=O',[['H','OH'],['H','OH'],['H','OH']],'CH₂OH')+caixaCO(205,26);
 s+=fischer(340,26,'H–C=O',[['H','OH'],['HO','H'],['H','OH'],['H','OH']],'CH₂OH')+caixaCO(340,26);
 [[70,'triose: 3 C','gliceraldeído'],[205,'pentose: 5 C','ribose'],[340,'hexose: 6 C','glicose']].forEach(([x,a,b])=>{s+=T(x,198,a,'h halo')+T(x,216,b,'sm halo');});
 return svg('0 0 410 224',s,'Três aldoses em projeção de Fischer, com a carbonila marcada em cima: gliceraldeído, uma triose de 3 carbonos; ribose, uma pentose de 5 carbonos; glicose, uma hexose de 6 carbonos');};

/* ---------- t1: mono, oligo e polissacarídeo ---------- */
F.tamcolar=()=>{const p='tc';let s=`<defs>${rg(p+'g','#fde68a','#d97706')}</defs>`;
 const b=(x,y)=>hex(x,y,8.5,`url(#${p}g)`,'#92400e',1.4);
 const fila=(y,n,x0=22)=>{let o='';for(let i=0;i<n;i++)o+=b(x0+i*18,y);return o;};
 s+=T(12,22,'Monossacarídeo','sm b halo','start')+T(398,22,'1 peça (glicose)','sm halo','end')+fila(42,1);
 s+=T(12,78,'Dissacarídeo','sm b halo','start')+T(398,78,'2 peças (maltose)','sm halo','end')+fila(98,2);
 s+=T(12,134,'Oligossacarídeo','sm b halo','start')+T(398,134,'de 2 a 20 peças','sm halo','end')+fila(154,7);
 s+=T(12,190,'Polissacarídeo','sm b halo','start')+T(398,190,'mais de 20 (amido)','sm halo','end')+fila(210,19,22);
 for(let i=0;i<5;i++)s+=b(130+i*17,226+i*0);
 s+=`<line x1="112" y1="216" x2="124" y2="224" stroke="#92400e" stroke-width="1.4"/>`+T(394,214,'…','h halo','end');
 return svg('0 0 410 240',s,'Pelo tamanho: monossacarídeo é uma peça só; dissacarídeo, duas; oligossacarídeo, de 2 a 20 peças; polissacarídeo, mais de 20 peças, como o amido, que pode ter ramos');};

/* ---------- t2: lendo a projeção de Fischer ---------- */
F.lerfischer=()=>{let s='';
 s+=fischer(170,26,'H–C=O',[['H','OH'],['HO','H'],['H','OH'],['H','OH']],'CH₂OH',[3])+caixaCO(170,26);
 [[26,1],[52,2],[78,3],[104,4],[130,5],[164,6]].forEach(([y,n])=>{s+=`<circle cx="92" cy="${y-5}" r="10" fill="#475569"/>`+TD(92,y,String(n),12,'middle',800,'#fff');});
 s+=T(78,198,'número do carbono','xs halo','start');
 s+=lead(222,21,250,21)+T(254,26,'carbonila em cima','sm b halo','start')+T(254,42,'(C1 numa aldose)','xs halo','start');
 s+=lead(222,74,250,82)+T(254,80,'cada cruz é um','sm halo','start')+T(254,96,'carbono; leia o lado','sm halo','start')+T(254,112,'de cada OH','sm halo','start');
 s+=lead(216,126,250,140)+T(254,146,'C5: último quiral','sm b halo','start')+T(254,163,'OH à direita = D','sm halo','start')+T(254,180,'OH à esquerda = L','sm halo','start');
 return svg('0 0 410 206',s,'D-glicose em projeção de Fischer com os carbonos numerados de 1 a 6 de cima para baixo: a carbonila fica em cima; cada cruz é um carbono e o que importa é o lado de cada OH; o carbono 5, o último quiral, com o OH à direita, faz dela um açúcar D');};

/* ---------- t4: duas peças viram uma corrente ---------- */
F.condensa=()=>{const p='cd';let s=`<defs>${lg(p+'g','#fce7f3','#f9a8d4')}${rg(p+'w','#bae6fd','#0284c7')}${seta(p+'a','#64748b')}</defs>`;
 const gl=(x,y)=>hex(x,y,28,`url(#${p}g)`)+TD(x,y+5,'glicose',11,'middle',800,'#831843');
 s+=gl(44,74)+gl(160,74);
 s+=T(84,62,'OH','sm b halo')+T(118,62,'HO','sm b halo')+T(80,108,'C1','xs b halo')+T(124,108,'C4','xs b halo');
 s+=`<ellipse cx="101" cy="58" rx="26" ry="14" fill="none" stroke="#0284c7" stroke-width="2" stroke-dasharray="4 3"/>`;
 s+=flecha(206,74,246,74,p+'a')+flecha(246,90,206,90,p+'a');
 s+=gl(286,74)+gl(380,74);
 s+=`<line x1="310" y1="74" x2="356" y2="74" stroke="#7f1d1d" stroke-width="2.4"/><circle cx="333" cy="74" r="9" fill="#dc2626" stroke="#fff" stroke-width="1.5"/>`+TD(333,78.5,'O',12,'middle',800,'#fff');
 s+=`<path d="M333,134 C322,148 322,160 333,164 C344,160 344,148 333,134Z" fill="url(#${p}w)"/>`+T(350,150,'sai H₂O','sm b halo','start');
 s+=T(226,58,'junta','xs b halo')+T(226,112,'separa','xs b halo');
 s+=T(101,150,'cada peça dá um pedaço','sm halo')+T(101,168,'para formar uma água','sm halo');
 s+=T(333,124,'ligação O-glicosídica','sm b halo');
 s+=T(226,188,'hidrólise: a água','xs halo')+T(226,202,'entra e separa','xs halo');
 return svg('0 0 420 208',s,'Duas glicoses se unem: o OH do carbono 1 de uma e o OH do carbono 4 da outra liberam uma molécula de água, e as duas ficam presas por um oxigênio, a ligação O-glicosídica; na hidrólise, a água entra de novo e separa as peças');};

/* ---------- t4: maltose, lactose e sacarose ---------- */
F.dissac=()=>{const p='ds';let s=`<defs>${lg(p+'g','#fce7f3','#f9a8d4')}${lg(p+'a','#dcfce7','#86efac')}${lg(p+'f','#e0e7ff','#a5b4fc')}</defs>`;
 const glc=(x,y)=>hex(x,y,24,`url(#${p}g)`)+TD(x,y+5,'Glc',12,'middle',800,'#831843');
 const gal=(x,y)=>hex(x,y,24,`url(#${p}a)`,'#166534')+TD(x,y+5,'Gal',12,'middle',800,'#14532d');
 const fru=(x,y)=>pent(x,y,24,`url(#${p}f)`)+TD(x,y+6,'Fru',12,'middle',800,'#312e81');
 const liga=(y,txt)=>`<line x1="198" y1="${y}" x2="238" y2="${y}" stroke="#7f1d1d" stroke-width="2.4"/><circle cx="218" cy="${y}" r="7" fill="#dc2626"/>`+T(218,y-14,txt,'sm b halo');
 const livre=(x,y)=>`<circle cx="${x}" cy="${y}" r="7" fill="#facc15" stroke="#a16207" stroke-width="1.4"/>`;
 const linha=(y,nome,comp,a,b,lig,red)=>{let o=T(12,y-4,nome,'h halo','start')+T(12,y+14,comp,'xs halo','start');o+=a(176,y)+liga(y,lig)+b(262,y);
  if(red)o+=livre(284,y);
  o+=`<circle cx="318" cy="${y}" r="6" fill="${red?'#16a34a':'#dc2626'}"/>`+T(330,y+5,red?'redutora':'não redutora','sm b halo','start');return o;};
 s+=linha(46,'Maltose','glicose + glicose',glc,glc,'α1→4',1);
 s+=linha(118,'Lactose','galactose + glicose',gal,glc,'β1→4',1);
 s+=linha(190,'Sacarose','glicose + frutose',glc,fru,'α1→β2',0);
 s+=livre(20,236)+T(34,241,'carbono anomérico livre: o açúcar é redutor','sm halo','start');
 return svg('0 0 430 252',s,'Maltose: glicose ligada a glicose por alfa 1 para 4, com o carbono anomérico da segunda glicose livre, redutora. Lactose: galactose ligada a glicose por beta 1 para 4, com um carbono anomérico livre, redutora. Sacarose: glicose ligada a frutose por alfa 1 para beta 2, os dois carbonos anoméricos presos, não redutora');};

/* ---------- t5: hélice do amido e fibra da celulose ---------- */
F.fibra=()=>{const p='fb';let s=`<defs>${rg(p+'g','#fde68a','#d97706')}${rg(p+'c','#bbf7d0','#16a34a')}</defs>`;
 const pts=[];for(let i=0;i<20;i++){const t=i*.62;pts.push({x:24+i*8.6,y:90+30*Math.sin(t),z:Math.cos(t)});}
 s+=`<polyline points="${pts.map(q=>f1(q.x)+','+f1(q.y)).join(' ')}" fill="none" stroke="#92400e" stroke-width="1.4" opacity=".6"/>`;
 pts.slice().sort((a,b)=>a.z-b.z).forEach(q=>{s+=`<g opacity="${(.55+.45*(q.z+1)/2).toFixed(2)}">${hex(q.x,q.y,6+2*(q.z+1)/2,`url(#${p}g)`,'#92400e',1.2)}</g>`;});
 s+=T(100,152,'Amilose (α1→4)','h halo')+T(100,170,'enrola em hélice','sm halo')+T(100,186,'(o amido se quebra fácil)','xs halo');
 [44,78,112].forEach((y,k)=>{for(let i=0;i<11;i++)s+=hex(232+i*16,y,7.5,`url(#${p}c)`,'#166534',1.2);
  if(k<2)for(let i=0;i<11;i+=2)s+=`<line x1="${232+i*16}" y1="${y+9}" x2="${232+i*16}" y2="${y+25}" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="3 2"/>`;});
 s+=T(310,152,'Celulose (β1→4)','h halo')+T(310,170,'fios retos grudados por','sm halo')+T(310,186,'ligações de hidrogênio (azul)','sm halo');
 return svg('0 0 420 196',s,'A amilose, com ligações alfa 1 para 4, enrola em hélice; a celulose, com ligações beta 1 para 4, forma fios retos que se grudam lado a lado por ligações de hidrogênio, formando fibras');};

/* ---------- t5: proteoglicano ---------- */
F.proteoglicano=()=>{const p='pg';let s=`<defs>${lg(p+'p','#e9d5ff','#9333ea')}${rg(p+'a','#fde68a','#d97706')}${rg(p+'b','#fecaca','#dc2626')}${rg(p+'w','#bae6fd','#0284c7')}${sombra(p+'sh')}</defs>`;
 const gota=(x,y)=>`<path d="M${x},${y-7} C${x-5},${y} ${x-5},${y+4} ${x},${y+5} C${x+5},${y+4} ${x+5},${y} ${x},${y-7}Z" fill="url(#${p}w)" opacity=".85"/>`;
 [[30,30],[90,22],[150,36],[230,24],[300,34],[370,26],[60,186],[140,196],[210,184],[290,198],[360,188],[396,110],[16,110]].forEach(([x,y])=>{s+=gota(x,y);});
 for(let i=0;i<11;i++){const x=48+i*30,up=i%2===0;
  for(let j=1;j<=4;j++){const y=up?110-j*15:110+j*15;s+=`<circle cx="${x}" cy="${y}" r="6" fill="url(#${p}${j%2?'a':'b'})"/>`;if(j%2===0)s+=TD(x,y+4,'−',11,'middle',800,'#fff');}}
 s+=`<rect x="34" y="102" width="344" height="16" rx="8" fill="url(#${p}p)" stroke="#6b21a8" stroke-width="1.4" filter="url(#${p}sh)"/>`;
 s+=T(206,224,'proteína central (roxa) com correntes de açúcar','sm b halo')+T(206,242,'cheias de cargas − que seguram água (gotas azuis)','sm halo');
 return svg('0 0 412 252',s,'Proteoglicano: uma proteína central com muitas correntes de glicosaminoglicanos presas dos dois lados, como uma escova; as correntes têm cargas negativas e seguram muita água ao redor, o que amortece a cartilagem');};

/* ---------- t5: glicoproteína O-ligada e N-ligada ---------- */
F.oligado=()=>{const p='ol';let s=`<defs>${rg(p+'r','#e5e7eb','#6b7280')}${rg(p+'s','#bbf7d0','#16a34a')}${rg(p+'n','#bfdbfe','#2563eb')}${rg(p+'g','#fef08a','#ca8a04')}</defs>`;
 for(let i=0;i<15;i++){const x=24+i*26,y=170+(i%2?6:-6);const f=i===4?'s':i===10?'n':'r';s+=`<circle cx="${x}" cy="${y}" r="10" fill="url(#${p}${f})"/>`;}
 s+=TD(128,168,'Ser',10,'middle',800,'#14532d')+TD(284,180,'Asn',10,'middle',800,'#1e3a8a');
 const ac=(x,y)=>hex(x,y,8,`url(#${p}g)`,'#a16207',1.2);
 s+=`<line x1="128" y1="154" x2="128" y2="134" stroke="#7f1d1d" stroke-width="2"/><circle cx="128" cy="130" r="7" fill="#dc2626"/>`+TD(128,134,'O',10,'middle',800,'#fff');
 s+=`<line x1="128" y1="123" x2="128" y2="84" stroke="#a16207" stroke-width="1.4"/>`+ac(128,112)+ac(128,94)+ac(116,80)+ac(140,80);
 s+=`<line x1="284" y1="162" x2="284" y2="146" stroke="#1e3a8a" stroke-width="2"/><circle cx="284" cy="140" r="7" fill="#2563eb"/>`+TD(284,144,'N',10,'middle',800,'#fff');
 s+=`<path d="M284,133 L284,96 M284,96 L262,72 M284,96 L306,72 M262,72 L262,40 M306,72 L306,40" fill="none" stroke="#a16207" stroke-width="1.4"/>`;
 [[284,122],[284,104],[270,84],[298,84],[262,60],[306,60],[262,42],[306,42]].forEach(([x,y])=>{s+=ac(x,y);});
 s+=T(128,30,'O-ligada','h halo')+T(128,48,'no O do OH','xs halo')+T(128,62,'de Ser ou Thr','xs halo');
 s+=T(406,30,'N-ligada','h halo','end')+T(406,48,'no N da amida','xs halo','end')+T(406,62,'da asparagina','xs halo','end');
 s+=T(200,212,'proteína (cada bolinha é um aminoácido)','sm halo');
 return svg('0 0 412 222',s,'Glicoproteína: na O-ligada, a corrente de açúcar se prende ao oxigênio do OH de uma serina ou treonina; na N-ligada, ao nitrogênio da amida de uma asparagina');};

/* ---------- t7: por que gordura e não açúcar ---------- */
F.energia=()=>{const p='ei';let s=`<defs>${lg(p+'f','#fef08a','#eab308')}${lg(p+'c','#fbcfe8','#db2777')}${rg(p+'w','#bae6fd','#0284c7')}${rg(p+'g','#bbf7d0','#16a34a')}${rg(p+'o','#fef9c3','#eab308')}</defs>`;
 s+=T(100,18,'Energia em 1 grama','sm b halo');
 s+=`<line x1="24" y1="170" x2="184" y2="170" style="stroke:var(--ink);stroke-width:1.4;opacity:.5"/>`;
 s+=`<rect x="44" y="${170-108}" width="44" height="108" rx="6" fill="url(#${p}f)" stroke="#a16207"/>`+T(66,54,'9 kcal','sm b halo');
 s+=`<rect x="116" y="${170-48}" width="44" height="48" rx="6" fill="url(#${p}c)" stroke="#9d174d"/>`+T(138,114,'4 kcal','sm b halo');
 s+=T(66,188,'gordura','sm halo')+T(138,188,'carboidrato','sm halo');
 s+=T(314,18,'Guardar ocupa quanto?','sm b halo');
 for(let i=0;i<7;i++){const a=i/7*Math.PI*2;s+=`<circle cx="${f1(262+16*Math.cos(a))}" cy="${f1(90+16*Math.sin(a))}" r="9" fill="url(#${p}g)"/>`;}
 s+=`<circle cx="262" cy="90" r="9" fill="url(#${p}g)"/>`;
 const gota=(x,y)=>`<path d="M${x},${y-8} C${x-6},${y} ${x-6},${y+5} ${x},${y+6} C${x+6},${y+5} ${x+6},${y} ${x},${y-8}Z" fill="url(#${p}w)"/>`;
 [[226,58],[298,58],[222,116],[302,120],[262,48],[262,134],[236,140],[290,40]].forEach(([x,y])=>{s+=gota(x,y);});
 s+=`<circle cx="372" cy="92" r="28" fill="url(#${p}o)" stroke="#a16207"/>`;
 s+=T(262,166,'glicogênio','sm b halo')+T(262,182,'+ 2 g de água','xs halo')+T(262,196,'por grama','xs halo');
 s+=T(372,166,'gordura','sm b halo')+T(372,182,'guardada','xs halo')+T(372,196,'sem água','xs halo');
 return svg('0 0 420 204',s,'Um grama de gordura rende cerca de 9 quilocalorias, contra 4 de um grama de carboidrato; além disso, o glicogênio guarda cerca de 2 gramas de água por grama, e a gordura é guardada sem água');};

/* ---------- t7: adipócito ---------- */
F.adipocito=()=>{const p='ad';let s=`<defs>${rg(p+'c','#fff7ed','#fdba74')}${rg(p+'o','#fef9c3','#eab308')}${rg(p+'n','#e9d5ff','#7c3aed')}${sombra(p+'sh')}</defs>`;
 s+=`<circle cx="130" cy="110" r="94" fill="url(#${p}c)" stroke="#c2410c" stroke-width="2.4" filter="url(#${p}sh)"/>`;
 s+=`<circle cx="140" cy="112" r="80" fill="url(#${p}o)" stroke="#ca8a04" stroke-width="1.4"/>`;
 s+=`<ellipse cx="48" cy="106" rx="9" ry="26" fill="url(#${p}n)" stroke="#5b21b6"/>`;
 s+=lead(200,70,250,44)+T(254,40,'gota de gordura','sm b halo','start')+T(254,56,'(triacilglicerídeos):','xs halo','start')+T(254,70,'quase a célula toda','xs halo','start');
 s+=lead(52,80,250,104)+T(254,104,'núcleo espremido','sm b halo','start')+T(254,120,'na borda','xs halo','start');
 s+=lead(176,196,250,166)+T(254,164,'fina camada','sm b halo','start')+T(254,180,'de citoplasma','xs halo','start');
 return svg('0 0 412 214',s,'Adipócito, a célula de gordura: uma gota enorme de triacilglicerídeos ocupa quase a célula toda, o núcleo fica achatado na borda e sobra só uma camada fina de citoplasma');};

/* ---------- t7: digestão da gordura ---------- */
F.lipase=()=>{const p='lp';let s=`<defs>${rg(p+'o','#fef9c3','#eab308')}${seta(p+'a','#64748b')}</defs>`;
 s+=`<circle cx="56" cy="78" r="42" fill="url(#${p}o)" stroke="#ca8a04"/>`+T(56,148,'gota grande','sm b halo');
 s+=flecha(106,78,142,78,p+'a')+T(124,64,'bile','xs b halo');
 [[172,58,13],[200,82,16],[176,104,11],[214,54,10],[226,104,12],[160,82,9]].forEach(([x,y,r])=>{s+=`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${p}o)" stroke="#ca8a04"/>`;});
 s+=T(194,148,'gotinhas','sm b halo')+T(194,164,'(mais superfície)','xs halo');
 s+=flecha(246,78,282,78,p+'a')+T(264,64,'lipase','xs b halo')+T(264,98,'+ água','xs halo');
 const zig=(x,y,n=7)=>{let d=`M${x},${y}`;for(let i=1;i<=n;i++)d+=` L${x+i*10},${y+(i%2?-5:5)}`;return `<path d="${d}" fill="none" stroke="#475569" stroke-width="2.4" stroke-linejoin="round"/>`;};
 s+=T(296,40,'HOOC','xs b halo','start')+zig(334,36)+T(296,60,'HOOC','xs b halo','start')+zig(334,56);
 s+=`<rect x="296" y="82" width="26" height="40" rx="6" fill="#bae6fd" stroke="#0369a1"/>`+zig(322,92,8);
 s+=T(338,148,'ácidos graxos +','sm b halo')+T(338,164,'monoacilglicerídeo','sm b halo');
 return svg('0 0 420 172',s,'Digestão da gordura: a bile espalha a gota grande em gotinhas, com mais superfície; a lipase quebra as ligações éster com água e libera ácidos graxos e monoacilglicerídeo');};

/* ---------- t8: lipídeo de membrana na água ---------- */
F.interface=()=>{const p='if';let s=`<defs>${rg(p+'h','#bfdbfe','#2563eb')}${lg(p+'g','#e0f2fe','#7dd3fc')}</defs>`;
 s+=`<rect x="0" y="0" width="412" height="96" fill="#38bdf8" opacity=".16"/><rect x="0" y="96" width="412" height="112" fill="#facc15" opacity=".18"/>`;
 for(let i=0;i<22;i++){const x=10+i*18;s+=pl(x,96,1,`url(#${p}h)`,i%3===1,36);}
 for(let i=0;i<14;i++){const x=24+((i*53)%380),y=18+((i*29)%60);s+=`<circle cx="${x}" cy="${y}" r="2.6" fill="#0284c7" opacity=".7"/>`;}
 const tx=300,ty=150;s+=`<rect x="${tx}" y="${ty-16}" width="16" height="32" rx="4" fill="url(#${p}g)" stroke="#0369a1"/>`;
 [-10,0,10].forEach(dy=>{let d=`M${tx+16},${ty+dy}`;for(let k=1;k<=6;k++)d+=` L${tx+16+k*9},${ty+dy+(k%2?-3:3)}`;s+=`<path d="${d}" fill="none" stroke="#475569" stroke-width="1.8"/>`;});
 s+=T(12,24,'água','h halo','start')+T(12,196,'óleo','h halo','start');
 s+=T(150,32,'cabeça polar fica na água','sm b halo')+T(150,50,'caudas fogem para o óleo','sm halo');
 s+=T(330,186,'triacilglicerídeo:','sm b halo')+T(330,202,'todo apolar, some no óleo','xs halo');
 return svg('0 0 412 210',s,'Na fronteira entre água e óleo, os fosfolipídeos ficam com a cabeça polar na água e as caudas no óleo; o triacilglicerídeo, todo apolar, fica escondido dentro do óleo');};

/* ---------- t9: colesterol na bicamada ---------- */
F.colmemb=()=>{const p='cm';let s=`<defs>${rg(p+'h','#bfdbfe','#2563eb')}${lg(p+'s','#fef3c7','#f59e0b',1)}${rg(p+'o','#fecaca','#dc2626')}</defs>`;
 const yA=70,yB=176;s+=`<rect x="0" y="${yA}" width="412" height="${yB-yA}" fill="#fde68a" opacity=".22"/>`;
 const chol=[72,170,268,366];
 for(let x=12;x<412;x+=14){if(chol.some(c=>Math.abs(c-x)<8))continue;s+=pl(x,yA,1,`url(#${p}h)`,false,44)+pl(x,yB,-1,`url(#${p}h)`,false,44);}
 chol.forEach((x,i)=>{const top=i%2===0;const y0=top?yA+4:yB-4,dir=top?1:-1;
  s+=`<circle cx="${x}" cy="${y0}" r="4.5" fill="url(#${p}o)"/>`;
  const ry=top?y0+6:y0-34;s+=`<rect x="${x-5}" y="${ry}" width="10" height="28" rx="3" fill="url(#${p}s)" stroke="#b45309" stroke-width="1.2"/>`;
  const ty=top?ry+28:ry;s+=`<line x1="${x}" y1="${ty}" x2="${x+2}" y2="${ty+dir*12}" stroke="#b45309" stroke-width="2"/>`;});
 s+=lead(72,yA-2,72,38)+T(72,30,'OH junto às cabeças','sm b halo');
 s+=lead(268,yA+24,330,38)+T(406,30,'anéis rígidos seguram','sm b halo','end');
 s+=T(406,46,'as caudas vizinhas','xs halo','end');
 s+=T(206,210,'em laranja: colesterol entre os fosfolipídeos','sm halo');
 return svg('0 0 412 220',s,'Colesterol na bicamada: o OH fica junto às cabeças dos fosfolipídeos e os anéis planos e rígidos ficam entre as caudas, segurando o balanço delas; a membrana fica mais rígida e menos permeável');};

/* ---------- t9: o que se fabrica a partir do colesterol ---------- */
F.derivados=()=>{const p='dv';let s=`<defs>${lg(p+'c','#fef3c7','#fbbf24')}${lg(p+'h','#fce7f3','#f9a8d4')}${lg(p+'b','#dcfce7','#86efac')}${lg(p+'d','#e0f2fe','#7dd3fc')}${seta(p+'a','#64748b')}${sombra(p+'sh')}</defs>`;
 const cx=206,cy=112;s+=`<rect x="${cx-62}" y="${cy-26}" width="124" height="52" rx="14" fill="url(#${p}c)" stroke="#b45309" stroke-width="1.6" filter="url(#${p}sh)"/>`;
 [[-34,4],[-18,-6],[-2,4]].forEach(([dx,dy])=>{s+=hex(cx+dx,cy+dy,9,'none','#92400e',1.6);});
 s+=pent(cx+16,cy-4,8,'none','#92400e',1.6);
 s+=TD(cx,cy+20,'colesterol',12,'middle',800,'#78350f');
 const box=(x,y,w,f,st,a,b,cor)=>`<rect x="${x-w/2}" y="${y-17}" width="${w}" height="34" rx="12" fill="url(#${p}${f})" stroke="${st}" stroke-width="1.4" filter="url(#${p}sh)"/>`+TD(x,y+5,a,14,'middle',800,cor)+(b?T(x,y+34,b,'xs halo'):'');
 s+=box(100,24,180,'h','#9d174d','hormônios esteroides','testosterona, estradiol, cortisol','#831843');
 s+=box(318,24,150,'b','#166534','sais biliares','colato: emulsifica a gordura','#14532d');
 s+=box(206,204,150,'d','#0369a1','vitamina D','','#0c4a6e');
 s+=flecha(160,96,130,68,p+'a')+flecha(252,96,290,68,p+'a')+flecha(206,140,206,180,p+'a');
 return svg('0 0 420 228',s,'A partir do colesterol o corpo fabrica hormônios esteroides, como testosterona, estradiol e cortisol; sais biliares, como o colato, que emulsificam a gordura; e vitamina D');};

/* ---------- t10: assimetria da membrana ---------- */
F.assimetria=()=>{const p='as';let s=`<defs>${rg(p+'pc','#bfdbfe','#2563eb')}${rg(p+'sm','#99f6e4','#0d9488')}${rg(p+'gl','#fbcfe8','#db2777')}${rg(p+'ps','#fecaca','#dc2626')}${rg(p+'pe','#fed7aa','#ea580c')}${rg(p+'s','#fef08a','#ca8a04')}</defs>`;
 const yA=72,yB=168;s+=`<rect x="0" y="${yA}" width="412" height="${yB-yA}" fill="#fde68a" opacity=".22"/>`;
 const fora=['pc','sm','pc','gl','pc','sm','pc','pc','sm','gl','pc','sm','pc','pc','sm','gl','pc','sm','pc','pc','sm','pc','gl','pc','sm','pc','pc','sm','pc'];
 const dentro=['ps','pe','pe','ps','pc','pe','ps','pe','pe','ps','pe','pc','ps','pe','pe','ps','pe','ps','pe','pc','pe','ps','pe','pe','ps','pe','pe','ps','pe'];
 fora.forEach((k,i)=>{const x=10+i*14;s+=pl(x,yA,1,`url(#${p}${k})`,false,40);
  if(k==='gl'){s+=`<line x1="${x}" y1="${yA-5}" x2="${x}" y2="${yA-30}" stroke="#a16207" stroke-width="1.2"/>`+hex(x,yA-14,5,`url(#${p}s)`,'#a16207',1)+hex(x,yA-26,5,`url(#${p}s)`,'#a16207',1);}});
 dentro.forEach((k,i)=>{const x=10+i*14;s+=pl(x,yB,-1,`url(#${p}${k})`,false,40);if(k==='ps')s+=TD(x,yB+4,'−',10,'middle',800,'#fff');});
 s+=T(406,22,'fora','sm b halo','end')+T(406,196,'citosol','sm b halo','end');
 const leg=(x,y,k,t)=>`<circle cx="${x}" cy="${y-4}" r="6" fill="url(#${p}${k})"/>`+T(x+10,y,t,'xs halo','start');
 s+=leg(14,22,'pc','fosfatidilcolina')+leg(140,22,'sm','esfingomielina')+leg(260,22,'gl','glicolipídeo');
 s+=leg(14,200,'ps','fosfatidilserina (−)')+leg(170,200,'pe','fosfatidiletanolamina');
 return svg('0 0 412 210',s,'Assimetria da membrana plasmática: na camada de fora predominam fosfatidilcolina, esfingomielina e glicolipídeos com açúcares; na camada de dentro, voltada ao citosol, ficam a fosfatidilserina, com carga negativa, e a fosfatidiletanolamina');};

/* ---------- t10: frio, calor e fluidez ---------- */
F.fluidez=()=>{const p='fz';let s=`<defs>${rg(p+'h','#bfdbfe','#2563eb')}${rg(p+'q','#fecaca','#dc2626')}</defs>`;
 const painel=(x0,kink,cor)=>{let o=`<rect x="${x0}" y="50" width="188" height="96" fill="#fde68a" opacity=".22"/>`;
  for(let i=0;i<13;i++){const x=x0+8+i*14.5;o+=pl(x,50,1,`url(#${p}${cor})`,kink&&i%3!==2,42)+pl(x,146,-1,`url(#${p}${cor})`,kink&&i%3!==0,42);}return o;};
 s+=painel(8,true,'h')+painel(216,false,'h');
 s+=T(102,28,'Frio (3 °C)','h halo')+T(310,28,'Calor (32 °C)','h halo');
 s+=T(102,172,'mais insaturados:','sm b halo')+T(102,188,'dobras mantêm fluida','sm halo');
 s+=T(310,172,'mais saturados:','sm b halo')+T(310,188,'caudas retas dão firmeza','sm halo');
 return svg('0 0 412 196',s,'Peixe no frio põe mais ácidos graxos insaturados na membrana, com dobras que mantêm a fluidez; no calor, mais saturados, com caudas retas que deixam a membrana firme');};

/* ---------- t10: balsa lipídica ---------- */
F.balsa=()=>{const p='bl';let s=`<defs>${rg(p+'h','#bfdbfe','#2563eb')}${rg(p+'e','#99f6e4','#0d9488')}${lg(p+'s','#fef3c7','#f59e0b',1)}${rg(p+'g','#fed7aa','#ea580c')}${rg(p+'a','#fef08a','#ca8a04')}${sombra(p+'sh')}</defs>`;
 s+=`<rect x="0" y="92" width="412" height="88" fill="#fde68a" opacity=".22"/><rect x="146" y="82" width="124" height="108" rx="10" fill="#0d9488" opacity=".12"/>`;
 for(let x=10;x<412;x+=14){const r=x>146&&x<270;const yA=r?82:92,yB=r?190:180,L=r?50:40;
  s+=pl(x,yA,1,`url(#${p}${r?'e':'h'})`,!r&&x%42===10,L)+pl(x,yB,-1,`url(#${p}${r?'e':'h'})`,!r&&x%42===24,L);}
 [160,188,216,244].forEach((x,i)=>{const y=i%2?132:96;s+=`<rect x="${x+2}" y="${y}" width="8" height="26" rx="3" fill="url(#${p}s)" stroke="#b45309"/>`;});
 s+=`<ellipse cx="208" cy="40" rx="30" ry="18" fill="url(#${p}g)" filter="url(#${p}sh)"/><line x1="208" y1="58" x2="208" y2="80" stroke="#a16207" stroke-width="1.4"/>`+hex(208,66,5,`url(#${p}a)`,'#a16207',1);
 s+=lead(240,40,290,30)+T(294,26,'proteína com','xs halo','start')+T(294,40,'âncora de GPI','xs halo','start');
 s+=T(208,214,'balsa: esfingolipídeos (verde) e colesterol (laranja)','sm b halo')+T(208,230,'numa região mais grossa e firme, que flutua no resto','sm halo');
 return svg('0 0 412 238',s,'Balsa lipídica: uma região da membrana mais grossa e firme, rica em esfingolipídeos e colesterol, que flutua no resto da bicamada; proteínas com âncora de GPI gostam de ficar nela');};

/* ---------- t11: âncoras de lipídeo ---------- */
F.ancoras=()=>{const p='an';let s=`<defs>${rg(p+'h','#bfdbfe','#2563eb')}${rg(p+'g','#fed7aa','#ea580c')}${rg(p+'a','#bbf7d0','#16a34a')}${rg(p+'f','#e9d5ff','#9333ea')}${rg(p+'s','#fef08a','#ca8a04')}${sombra(p+'sh')}</defs>`;
 const yA=96,yB=176;s+=`<rect x="0" y="${yA}" width="412" height="${yB-yA}" fill="#fde68a" opacity=".22"/>`;
 for(let x=10;x<412;x+=14){s+=pl(x,yA,1,`url(#${p}h)`,false,34)+pl(x,yB,-1,`url(#${p}h)`,false,34);}
 // GPI fora
 s+=`<ellipse cx="80" cy="34" rx="32" ry="20" fill="url(#${p}g)" filter="url(#${p}sh)"/><line x1="80" y1="54" x2="80" y2="${yA+28}" stroke="#a16207" stroke-width="1.6"/>`+hex(80,64,5,`url(#${p}s)`,'#a16207',1)+hex(80,76,5,`url(#${p}s)`,'#a16207',1)+`<circle cx="80" cy="88" r="4" fill="#ea580c"/>`;
 // acil dentro
 s+=`<ellipse cx="220" cy="218" rx="32" ry="18" fill="url(#${p}a)" filter="url(#${p}sh)"/><polyline points="220,200 220,190 224,182 218,172 224,162 218,152" fill="none" stroke="#7c2d12" stroke-width="2.6"/>`;
 // farnesil dentro
 s+=`<ellipse cx="340" cy="218" rx="32" ry="18" fill="url(#${p}f)" filter="url(#${p}sh)"/><polyline points="340,200 340,190 346,184 340,176 346,168 340,158" fill="none" stroke="#7c2d12" stroke-width="2.6"/>`;
 s+=T(122,30,'âncora de GPI','sm b halo','start')+T(122,46,'(lado de fora)','xs halo','start');
 s+=T(220,250,'ácido graxo','sm b halo')+T(220,264,'(palmitoil, miristoil)','xs halo');
 s+=T(340,250,'isoprenoide','sm b halo')+T(340,264,'(farnesil)','xs halo');
 s+=T(406,22,'fora','sm b halo','end')+T(12,222,'citosol','sm b halo','start');
 return svg('0 0 412 272',s,'Proteínas penduradas por âncoras de lipídeo: do lado de fora, a âncora de GPI, com açúcares e cauda dentro da bicamada; do lado do citosol, proteínas presas por um ácido graxo, como palmitoil ou miristoil, ou por um isoprenoide, como o farnesil');};

/* ---------- t11: a âncora de GPI por dentro ---------- */
F.gpi=()=>{const p='gp';let s=`<defs>${rg(p+'h','#bfdbfe','#2563eb')}${rg(p+'g','#fed7aa','#ea580c')}${rg(p+'m','#bbf7d0','#16a34a')}${rg(p+'n','#bfdbfe','#2563eb')}${rg(p+'i','#e9d5ff','#9333ea')}${rg(p+'p','#fdba74','#c2410c')}${lg(p+'gl','#e0f2fe','#7dd3fc')}${sombra(p+'sh')}</defs>`;
 const x=150;const yM=262;
 s+=`<rect x="0" y="${yM}" width="412" height="64" fill="#fde68a" opacity=".22"/>`;
 for(let xx=10;xx<412;xx+=14){if(Math.abs(xx-x)>=16)s+=pl(xx,yM,1,`url(#${p}h)`,false,30);s+=pl(xx,yM+64,-1,`url(#${p}h)`,false,30);}
 s+=`<line x1="${x}" y1="40" x2="${x}" y2="254" stroke="#64748b" stroke-width="1.6"/>`;
 s+=`<ellipse cx="${x}" cy="28" rx="34" ry="20" fill="url(#${p}g)" filter="url(#${p}sh)"/>`+TD(x,33,'proteína',11,'middle',800,'#7c2d12');
 s+=`<rect x="${x-12}" y="58" width="24" height="14" rx="4" fill="#e5e7eb" stroke="#64748b"/>`;
 s+=`<circle cx="${x}" cy="88" r="7" fill="url(#${p}p)"/>`+TD(x,92,'P',10,'middle',800,'#fff');
 [110,130,150].forEach(y=>{s+=hex(x,y,9,`url(#${p}m)`,'#166534',1.2);});
 s+=hex(x,172,9,`url(#${p}n)`,'#1e3a8a',1.2)+hex(x,196,11,`url(#${p}i)`,'#6b21a8',1.4);
 s+=`<circle cx="${x}" cy="220" r="7" fill="url(#${p}p)"/>`+TD(x,224,'P',10,'middle',800,'#fff');
 s+=`<rect x="${x-14}" y="238" width="28" height="18" rx="5" fill="url(#${p}gl)" stroke="#0369a1"/>`;
 s+=`<line x1="${x-6}" y1="256" x2="${x-6}" y2="292" stroke="#475569" stroke-width="2.6"/><line x1="${x+6}" y1="256" x2="${x+6}" y2="292" stroke="#475569" stroke-width="2.6"/>`;
 const lab=(y,t)=>T(x-24,y+5,t,'xs halo','end');
 s+=lab(65,'etanolamina')+lab(88,'fosfato')+lab(130,'3 manoses')+lab(172,'glicosamina')+lab(196,'inositol')+lab(220,'fosfato')+lab(247,'glicerol')+T(x,352,'as 2 caudas acil ficam dentro da bicamada','sm halo');
 const corte=(y,a,b)=>`<line x1="${x-18}" y1="${y}" x2="${x+18}" y2="${y}" stroke="#dc2626" stroke-width="2.6" stroke-dasharray="4 3"/>`+lead(x+22,y,x+40,y-12)+T(x+44,y-12,a,'sm b halo','start')+T(x+44,y+2,b,'xs halo','start');
 s+=corte(210,'fosfolipase D','fica o ácido fosfatídico')+`<line x1="${x-18}" y1="231" x2="${x+18}" y2="231" stroke="#dc2626" stroke-width="2.6" stroke-dasharray="4 3"/>`+lead(x+22,231,x+40,232)+T(x+44,234,'fosfolipase C','sm b halo','start')+T(x+44,248,'fica o diacilglicerídeo','xs halo','start');
 return svg('0 0 412 360',s,'Âncora de GPI de cima para baixo: proteína, etanolamina, fosfato, três manoses, glicosamina, inositol, fosfato e glicerol com duas caudas acil dentro da bicamada. A fosfolipase D corta entre o inositol e o fosfato e deixa o ácido fosfatídico na membrana; a fosfolipase C corta entre o fosfato e o glicerol e deixa o diacilglicerídeo');};

/* ---------- t11: fusão de células ---------- */
F.fusao=()=>{const p='fu';let s=`<defs>${lg(p+'c','#f8fafc','#e2e8f0')}${seta(p+'a','#64748b')}</defs>`;
 const cel=(cx,cy,rx,ry)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#${p}c)" stroke="#475569" stroke-width="2.4"/>`;
 const pts=(cx,cy,rx,ry,n,cor,a0=0,a1=360)=>{let o='';for(let i=0;i<n;i++){const a=(a0+(a1-a0)*(i+.5)/n)*Math.PI/180;o+=`<circle cx="${f1(cx+rx*Math.cos(a))}" cy="${f1(cy+ry*Math.sin(a))}" r="4.2" fill="${cor}"/>`;}return o;};
 s+=cel(44,76,34,34)+pts(44,76,34,34,12,'#16a34a')+cel(116,76,34,34)+pts(116,76,34,34,12,'#dc2626');
 s+=T(84,136,'camundongo + humano','sm b halo')+T(84,152,'(cada uma com uma cor)','xs halo');
 s+=flecha(160,76,188,76,p+'a');
 s+=cel(250,76,54,38)+pts(250,76,54,38,13,'#16a34a',90,270)+pts(250,76,54,38,13,'#dc2626',-90,90);
 s+=T(250,136,'logo após a fusão','sm b halo')+T(250,152,'cada cor de um lado','xs halo');
 s+=flecha(312,76,356,76,p+'a');
 s+=cel(410,76,40,38);for(let i=0;i<26;i++){const a=(i+.5)/26*Math.PI*2;s+=`<circle cx="${f1(410+40*Math.cos(a))}" cy="${f1(76+38*Math.sin(a))}" r="4.2" fill="${i%2?'#16a34a':'#dc2626'}"/>`;}
 s+=T(405,136,'40 minutos depois','sm b halo')+T(405,152,'cores misturadas','xs halo');
 return svg('0 0 480 160',s,'Uma célula de camundongo com proteínas de membrana verdes é fundida com uma célula humana de proteínas vermelhas; logo após a fusão, cada cor está de um lado; cerca de 40 minutos depois, as cores estão misturadas pela membrana inteira, porque as proteínas se movem lateralmente');};
})();
