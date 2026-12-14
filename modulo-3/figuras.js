/* Ilustrações próprias do Módulo 3 (carboidratos, lipídeos e membranas). Desenhos originais do site.
   As formas têm cor própria; o texto fora delas usa var(--ink) para funcionar no tema claro e no escuro. */
(function(){
const F={};
const T=(x,y,s,c='sm halo',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" class="${c}">${s}</text>`;
const TD=(x,y,s,sz=13,a='middle',w=800,cor='#1f2937')=>`<text x="${x}" y="${y}" text-anchor="${a}" style="fill:${cor};font-size:${sz}px;font-weight:${w}">${s}</text>`;
const svg=(vb,body,label)=>`<svg viewBox="${vb}" role="img" aria-label="${label}" class="fg g3">${body}</svg>`;
const rg=(id,c1,c2)=>`<radialGradient id="${id}" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset=".3" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></radialGradient>`;
const lg=(id,c1,c2,h=0)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${h?1:0}" y2="${h?0:1}"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>`;
const sombra=id=>`<filter id="${id}" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="#000" flood-opacity=".28"/></filter>`;
const seta=(id,c)=>`<marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:${c}"/></marker>`;
const lead=(x1,y1,x2,y2)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" style="stroke:var(--ink);stroke-width:1.2;opacity:.65" stroke-dasharray="3 2"/>`;
const flecha=(x1,y1,x2,y2,id,c='#64748b',w=2.4)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" marker-end="url(#${id})"/>`;
const cur=(d,id,c='#64748b',w=2.2,dash='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" ${dash?`stroke-dasharray="${dash}"`:''} marker-end="url(#${id})"/>`;

/* ---------- Anel de Haworth (piranose) ----------
   s = {1:[cima,baixo],2:[...],3:[...],4:[...],5:[cima,baixo]}; dest = carbono destacado */
const HV={5:[-34,-16],O:[26,-16],1:[54,6],2:[28,26],3:[-30,26],4:[-58,6]};
function haworth(cx,cy,s,p,dest,num=true){
 const P=k=>[cx+HV[k][0],cy+HV[k][1]];
 const pts=['5','O','1','2','3','4'].map(k=>P(k).join(',')).join(' ');
 let o=`<polygon points="${pts}" fill="url(#${p}an)" stroke="#9d174d" stroke-width="2.2" stroke-linejoin="round"/>`;
 o+=`<path d="M${P('1')} L${P('2')} L${P('3')} L${P('4')}" fill="none" stroke="#9d174d" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>`;
 const [ox,oy]=P('O');o+=`<circle cx="${ox}" cy="${oy}" r="9" fill="#dc2626" stroke="#fff" stroke-width="1.5"/>`+TD(ox,oy+4.5,'O',12,'middle',800,'#fff');
 ['1','2','3','4','5'].forEach(k=>{const [x,y]=P(k);const sub=s[k];if(!sub)return;
  if(dest==k)o+=`<circle cx="${x}" cy="${y}" r="9" fill="#facc15" opacity=".9"/>`;
  if(num){const NP={1:[10,4],2:[9,14],3:[-9,14],4:[-10,4],5:[-10,2]}[k];o+=T(x+NP[0],y+NP[1],k,'xs b halo');}
  const up=sub[0],dn=sub[1],L=20;
  if(up){const dentro=(k=='2'||k=='3');o+=`<line x1="${x}" y1="${y}" x2="${x}" y2="${y-L+(dentro?6:0)}" style="stroke:${dentro?'#7f1d1d':'var(--ink)'};stroke-width:1.6"/>`+(dentro?TD(x,y-L+2,up,up==='H'?10:12,'middle',800,'#4a044e'):T(x,y-L-4,up,up==='H'?'xs halo':'sm b halo'));}
  if(dn){o+=`<line x1="${x}" y1="${y}" x2="${x}" y2="${y+L}" style="stroke:var(--ink);stroke-width:1.6"/>`+T(x,y+L+13,dn,dn==='H'?'xs halo':'sm b halo');}
 });
 return o;}
const anDef=p=>lg(p+'an','#fce7f3','#f9a8d4');
const GLC_A={1:['H','OH'],2:['H','OH'],3:['OH','H'],4:['H','OH'],5:['CH₂OH','']};
const GLC_B={1:['OH','H'],2:['H','OH'],3:['OH','H'],4:['H','OH'],5:['CH₂OH','']};

/* Projeção de Fischer simples. g = lista [esq,dir] de cima para baixo; topo e base em texto */
function fischer(x,y,topo,g,base,dest,dy=26){let o=T(x,y,topo,'sm b halo');let yy=y+6;
 g.forEach(([e,d],i)=>{const cy=yy+dy*(i+1)-6;o+=`<line x1="${x}" y1="${cy-dy+10}" x2="${x}" y2="${cy-6}" style="stroke:var(--ink);stroke-width:1.6"/>`;
  if(dest&&dest.includes(i))o+=`<rect x="${x-44}" y="${cy-13}" width="88" height="20" rx="6" fill="none" stroke="#eab308" stroke-width="2.4"/>`;
  o+=T(x,cy+2,'C','sm b')+`<line x1="${x-24}" y1="${cy-3}" x2="${x-8}" y2="${cy-3}" style="stroke:var(--ink);stroke-width:1.6"/><line x1="${x+8}" y1="${cy-3}" x2="${x+24}" y2="${cy-3}" style="stroke:var(--ink);stroke-width:1.6"/>`+T(x-27,cy+2,e,'sm b','end')+T(x+27,cy+2,d,'sm b','start');});
 const yb=yy+dy*(g.length+1)-6;o+=`<line x1="${x}" y1="${yb-dy+10}" x2="${x}" y2="${yb-6}" style="stroke:var(--ink);stroke-width:1.6"/>`+T(x,yb+8,base,'sm b halo');return o;}

/* ---------- 1. Da glicose aberta ao anel ---------- */
F.ciclo=()=>{const p='cy';let s=`<defs>${anDef(p)}${seta(p+'a','#64748b')}${seta(p+'r','#dc2626')}</defs>`;
 s+=fischer(64,26,'H–C=O',[['H','OH'],['HO','H'],['H','OH'],['H','OH']],'CH₂OH',[3]);
 s+=`<rect x="40" y="13" width="48" height="18" rx="5" fill="none" stroke="#2563eb" stroke-width="2"/>`;
 s+=T(64,186,'glicose aberta','sm b halo')+T(64,202,'(rara na água)','xs halo');
 s+=cur('M110,120 C124,80 124,40 94,24',p+'r','#dc2626',2);
 s+=T(124,176,'OH do C5','xs b halo','start')+T(124,190,'ataca o C1','xs halo','start');
 s+=flecha(140,112,178,112,p+'a');
 s+=haworth(258,104,GLC_B,p,1);
 s+=T(262,208,'β-D-glicopiranose','sm b halo')+T(262,224,'C1 (amarelo): anomérico','xs halo');
 return svg('0 0 340 232',s,'A D-glicose aberta, em projeção de Fischer, fecha um anel quando o OH do carbono 5 ataca o carbono 1 da carbonila; o carbono 1 vira o carbono anomérico do anel de seis átomos');};

/* ---------- 2. Alfa e beta ---------- */
F.alfabeta=()=>{const p='ab';let s=`<defs>${anDef(p)}${seta(p+'a','#64748b')}</defs>`;
 s+=haworth(76,70,GLC_A,p,1);s+=haworth(266,70,GLC_B,p,1);
 s+=T(76,150,'α-D-glicopiranose','sm b halo')+T(76,166,'OH do C1 para baixo','xs halo');
 s+=T(266,150,'β-D-glicopiranose','sm b halo')+T(266,166,'OH do C1 para cima','xs halo');
 s+=flecha(150,190,200,190,p+'a')+flecha(200,200,150,200,p+'a');
 s+=T(140,198,'α','h halo','end')+T(210,198,'β','h halo','start')+T(171,222,'mutarrotação (o anel abre e fecha)','xs halo');
 return svg('0 0 340 228',s,'Os dois anômeros da glicose: no alfa o OH do carbono 1 fica para baixo, no beta fica para cima; na água um vira o outro pela forma aberta, a mutarrotação');};

/* ---------- 3. Pirano e furano ---------- */
F.piranfuran=()=>{const p='pf';let s=`<defs>${lg(p+'g','#fce7f3','#f9a8d4')}${lg(p+'f','#e0e7ff','#a5b4fc')}</defs>`;
 const poly=(pts,f,st)=>`<polygon points="${pts.map(q=>q.join(',')).join(' ')}" fill="url(#${f})" stroke="${st}" stroke-width="2.4" stroke-linejoin="round"/>`;
 const hx=[[70,40],[130,40],[155,78],[130,116],[70,116],[45,78]];s+=poly(hx,p+'g','#9d174d');
 s+=`<circle cx="130" cy="40" r="10" fill="#dc2626"/>`+TD(130,45,'O',12,'middle',800,'#fff');
 const pe=[[300,36],[345,66],[328,116],[272,116],[255,66]];s+=poly(pe,p+'f','#3730a3');
 s+=`<circle cx="300" cy="36" r="10" fill="#dc2626"/>`+TD(300,41,'O',12,'middle',800,'#fff');
 s+=T(100,148,'piranose: anel de 6','sm b halo')+T(100,164,'(5 carbonos + 1 O)','xs halo');
 s+=T(300,148,'furanose: anel de 5','sm b halo')+T(300,164,'(4 carbonos + 1 O)','xs halo');
 s+=TD(100,84,'glicose',14,'middle',800,'#831843')+TD(300,90,'frutose',14,'middle',800,'#312e81');
 return svg('0 0 400 176',s,'Anel de seis átomos, a piranose, comum na glicose; anel de cinco átomos, a furanose, comum na frutose; os dois têm um oxigênio no anel');};

/* ---------- 4. Maltose ---------- */
F.maltose=()=>{const p='mt';let s=`<defs>${anDef(p)}</defs>`;
 const L={1:['H',''],2:['H','OH'],3:['OH','H'],4:['H','OH'],5:['CH₂OH','']};
 const R={1:['H','OH'],2:['H','OH'],3:['OH','H'],4:['H',''],5:['CH₂OH','']};
 s+=haworth(72,62,L,p);s+=haworth(300,62,R,p,1);
 s+=`<path d="M126,68 L150,100 L218,100 L242,68" fill="none" style="stroke:var(--ink);stroke-width:1.8"/>`;
 s+=`<circle cx="184" cy="100" r="10" fill="#dc2626"/>`+TD(184,104.5,'O',12,'middle',800,'#fff');
 s+=T(184,128,'ligação α1→4','h halo')+T(184,144,'C1 de uma, C4 da outra','xs halo');
 s+=T(6,170,'C1 preso:','sm b halo','start')+T(6,186,'não redutora','sm halo','start');
 s+=T(376,170,'C1 livre (amarelo):','sm b halo','end')+T(376,186,'extremidade redutora','sm halo','end');
 return svg('0 0 380 194',s,'Maltose: duas glicoses unidas por uma ponte de oxigênio entre o carbono 1 da primeira, em alfa, e o carbono 4 da segunda; o carbono 1 da segunda fica livre e é a extremidade redutora');};

/* ---------- 5. Polissacarídeos como colares ---------- */
F.colar=()=>{const p='co';let s=`<defs>${rg(p+'g','#fde68a','#d97706')}${rg(p+'c','#bbf7d0','#16a34a')}${rg(p+'r','#fecaca','#dc2626')}</defs>`;
 const hexa=(x,y,f=p+'g',r=7)=>{const pts=[0,1,2,3,4,5].map(i=>{const a=Math.PI/3*i+Math.PI/6;return (x+r*Math.cos(a)).toFixed(1)+','+(y+r*Math.sin(a)).toFixed(1);}).join(' ');return `<polygon points="${pts}" fill="url(#${f})" stroke="#92400e" stroke-width="1"/>`;};
 // amilose
 s+=T(10,22,'Amilose: fio único α1→4','sm b halo','start');
 for(let i=0;i<14;i++)s+=hexa(24+i*16,44+Math.sin(i*0.9)*5,i===13?p+'r':p+'g');
 s+=T(250,48,'← redutora','xs halo','start');
 // amilopectina e glicogênio
 const ramo=(x0,y0,dir,n,cada)=>{let o='';for(let i=0;i<n;i++){const x=x0+i*16;o+=hexa(x,y0,(dir===0&&i===n-1)?p+'r':p+'g');
   if(cada&&i%cada===2&&i<n-2){for(let j=1;j<=4;j++)o+=hexa(x+j*12,y0+dir*0+ (j*14),p+'g');}}return o;};
 s+=T(10,84,'Amilopectina: ramos (24 a 30)','sm b halo','start');
 s+=ramo(24,104,0,14,9);
 s+=T(10,182,'Glicogênio: mais ramos (8 a 12)','sm b halo','start');
 s+=ramo(24,202,0,14,4);
 s+=T(262,132,'ramo:','xs b halo','start')+T(262,146,'α1→6','xs b halo','start');
 // celulose
 s+=T(10,290,'Celulose: fios retos β1→4','sm b halo','start');
 for(let r=0;r<3;r++)for(let i=0;i<14;i++)s+=hexa(24+i*16,306+r*16,p+'c');
 for(let i=0;i<14;i+=2)s+=`<line x1="${24+i*16}" y1="${312}" x2="${24+i*16}" y2="${316}" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="1.5 1.5"/><line x1="${24+i*16}" y1="${328}" x2="${24+i*16}" y2="${332}" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="1.5 1.5"/>`;
 s+=T(262,322,'ligações','xs halo','start')+T(262,335,'de H','xs halo','start');
 return svg('0 0 330 352',s,'Polissacarídeos como colares de contas de glicose: a amilose é um fio único com ligações alfa 1-4; a amilopectina tem ramos alfa 1-6 de tempos em tempos; o glicogênio tem ramos com mais frequência; a celulose tem fios retos beta 1-4 presos lado a lado por ligações de hidrogênio. A conta vermelha marca a extremidade redutora');};

/* ---------- 6. Ácido graxo: delta e ômega ---------- */
F.agraxo=()=>{const p='ag';let s=`<defs>${seta(p+'a','#64748b')}</defs>`;
 const zig=(x0,y0,n,dx=20,dy=12,kink=-1)=>{let pts=[[x0,y0]];let x=x0,y=y0,up=1;for(let i=1;i<n;i++){x+=dx;y+=up?-dy:dy;up=!up;pts.push([x,y]);}return pts;};
 // saturado 18:0
 const a=zig(60,62,18);
 s+=`<polyline points="${a.map(q=>q.join(',')).join(' ')}" fill="none" stroke="#475569" stroke-width="3" stroke-linejoin="round"/>`;
 s+=T(50,58,'HOOC','sm b halo','end');
 a.forEach((q,i)=>{if(i===0||i===8||i===17)s+=T(q[0],q[1]+(i%2?-8:20),String(i+1),'xs halo');});
 s+=T(a[17][0]+6,a[17][1]+4,'CH₃','sm b halo','start');
 s+=T(10,20,'Ácido esteárico 18:0 (saturado: nenhuma dupla)','sm b halo','start');
 // oleico 18:1 Δ9
 const b=zig(60,160,9);const k=b[8];let rest=[];let x=k[0],y=k[1];
 [[14,18],[20,-12],[14,18],[20,-12],[14,18],[20,-12],[14,18],[20,-12],[14,18]].forEach(([dx,dy])=>{x+=dx;y+=dy;rest.push([x,y]);});
 const all=b.concat(rest);
 s+=`<polyline points="${all.map(q=>q.join(',')).join(' ')}" fill="none" stroke="#475569" stroke-width="3" stroke-linejoin="round"/>`;
 // dupla entre C9 e C10
 const c9=all[8],c10=all[9];s+=`<line x1="${c9[0]+4}" y1="${c9[1]+8}" x2="${c10[0]-3}" y2="${c10[1]-1}" stroke="#dc2626" stroke-width="3"/><line x1="${c9[0]}" y1="${c9[1]}" x2="${c10[0]}" y2="${c10[1]}" stroke="#dc2626" stroke-width="3"/>`;
 s+=T(50,156,'HOOC','sm b halo','end')+T(all[17][0]+6,all[17][1]+4,'CH₃','sm b halo','start');
 s+=T(c9[0]-4,c9[1]-10,'9','xs b halo')+T(c10[0]+2,c10[1]+24,'10','xs b halo');
 s+=T(10,118,'Ácido oleico 18:1(Δ⁹), ômega-9 (dupla cis: dobra)','sm b halo','start');
 s+=flecha(60,214,180,214,p+'a','#2563eb')+T(64,232,'Δ: conta a partir do COOH','xs halo','start');
 s+=flecha(420,214,300,214,p+'a','#dc2626')+T(416,232,'ω: conta a partir do CH₃','xs halo','end');
 return svg('0 0 470 240',s,'Ácido esteárico, 18 carbonos sem dupla ligação, em zigue-zague reto; ácido oleico, 18 carbonos com uma dupla cis entre os carbonos 9 e 10, que dobra a cadeia. Delta conta a partir da carboxila; ômega conta a partir do metil');};

/* ---------- 7. Empacotamento: manteiga e óleo ---------- */
F.empacota=()=>{const p='em';let s=`<defs>${rg(p+'h','#bfdbfe','#2563eb')}</defs>`;
 const reta=(x,y)=>{let d=`M${x},${y}`;for(let i=1;i<=9;i++)d+=` L${x+(i%2?5:0)},${y+i*11}`;return `<circle cx="${x+2}" cy="${y-7}" r="7" fill="url(#${p}h)"/><path d="${d}" fill="none" stroke="#475569" stroke-width="2.6" stroke-linejoin="round"/>`;};
 const torta=(x,y,rot)=>{let d=`M${x},${y}`;let xx=x,yy=y;for(let i=1;i<=9;i++){if(i===5){xx+=rot*12;}xx+=(i%2?5:-5)*.6;yy+=11;d+=` L${xx.toFixed(1)},${yy}`;}return `<circle cx="${x+2}" cy="${y-7}" r="7" fill="url(#${p}h)"/><path d="${d}" fill="none" stroke="#475569" stroke-width="2.6" stroke-linejoin="round"/>`;};
 for(let i=0;i<9;i++)s+=reta(30+i*17,40);
 [[250,1],[282,-1],[318,1],[352,-1],[388,1],[420,-1]].forEach(([x,r])=>{s+=torta(x,40,r);});
 s+=T(100,170,'Saturados: retos, encaixam','sm b halo')+T(100,186,'sólido (manteiga, sebo)','xs halo');
 s+=T(340,170,'Insaturados cis: dobrados','sm b halo')+T(340,186,'encaixam mal: líquido (óleo)','xs halo');
 return svg('0 0 460 196',s,'Ácidos graxos saturados são retos e se encaixam bem, como lápis numa caixa, formando gordura sólida; os insaturados cis têm dobras, encaixam mal e formam óleo líquido');};

/* ---------- 8. Triacilglicerídeo ---------- */
F.tag=()=>{const p='tg';let s=`<defs>${lg(p+'g','#e0f2fe','#7dd3fc')}${seta(p+'a','#64748b')}</defs>`;
 s+=`<rect x="20" y="40" width="66" height="132" rx="12" fill="url(#${p}g)" stroke="#0369a1" stroke-width="2"/>`;
 [70,106,142].forEach((y,i)=>{s+=TD(44,y+5,['CH₂','CH','CH₂'][i],13,'middle',800,'#0c4a6e')+TD(74,y+5,'O',13,'middle',800,'#dc2626');
  s+=`<line x1="82" y1="${y}" x2="118" y2="${y}" style="stroke:var(--ink);stroke-width:1.8"/>`;
  s+=`<rect x="114" y="${y-14}" width="40" height="28" rx="7" fill="#fde68a" stroke="#d97706" stroke-width="1.6"/>`+TD(134,y+5,'C=O',12,'middle',800,'#78350f');
  let d=`M154,${y}`;for(let k=1;k<=13;k++)d+=` L${154+k*20},${y+(k%2?-7:7)}`;
  if(i===1){d=`M154,${y}`;let x=154,yy=y;for(let k=1;k<=13;k++){x+=20;yy=y+(k%2?-7:7)+(k>6?12:0);d+=` L${x},${yy}`;}}
  s+=`<path d="${d}" fill="none" stroke="#475569" stroke-width="2.6" stroke-linejoin="round"/>`;});
 s+=T(53,30,'glicerol','sm b halo');
 s+=`<rect x="64" y="48" width="96" height="116" rx="10" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 3"/>`;
 s+=T(112,192,'3 ligações éster','sm b halo');
 s+=T(320,30,'3 cadeias de ácido graxo (radicais acil)','sm b halo');
 s+=T(320,192,'nenhuma carga, quase nenhum O: apolar','xs halo');
 return svg('0 0 460 204',s,'Triacilglicerídeo: um glicerol com três ácidos graxos presos por três ligações éster, marcadas; as três caudas de carbono e hidrogênio deixam a molécula apolar');};

/* ---------- 9. Lipídeos de membrana lado a lado ---------- */
F.lipmem=()=>{const p='lm';let s=`<defs>${rg(p+'f','#fed7aa','#ea580c')}${rg(p+'c','#bfdbfe','#2563eb')}${rg(p+'a','#bbf7d0','#16a34a')}${rg(p+'s','#fbcfe8','#db2777')}${lg(p+'g','#e0f2fe','#7dd3fc')}${lg(p+'e','#fce7f3','#f9a8d4')}${lg(p+'st','#fef3c7','#f59e0b',1)}</defs>`;
 const cauda=(x,y,kink)=>{let d=`M${x},${y}`;let xx=x;for(let i=1;i<=10;i++){if(kink&&i===5)xx+=10;xx+=(i%2?5:-5);d+=` L${xx},${y+i*12}`;}return `<path d="${d}" fill="none" stroke="#475569" stroke-width="3" stroke-linejoin="round"/>`;};
 // glicerofosfolipídeo
 s+=`<circle cx="80" cy="40" r="16" fill="url(#${p}c)"/>`+TD(80,45,'colina',10,'middle',800,'#fff');
 s+=`<circle cx="80" cy="72" r="11" fill="url(#${p}f)"/>`+TD(80,76,'P',12,'middle',800,'#fff');
 s+=`<rect x="56" y="88" width="48" height="22" rx="6" fill="url(#${p}g)" stroke="#0369a1"/>`+TD(80,104,'glicerol',10,'middle',800,'#0c4a6e');
 s+=cauda(66,112,false)+cauda(94,112,true);
 s+=T(80,256,'Glicerofosfolipídeo','sm b halo')+T(80,272,'(fosfatidilcolina)','xs halo');
 // esfingolipídeo
 s+=`<circle cx="230" cy="40" r="16" fill="url(#${p}c)"/>`+TD(230,45,'colina',10,'middle',800,'#fff');
 s+=`<circle cx="230" cy="72" r="11" fill="url(#${p}f)"/>`+TD(230,76,'P',12,'middle',800,'#fff');
 s+=`<rect x="200" y="88" width="60" height="22" rx="6" fill="url(#${p}e)" stroke="#9d174d"/>`+TD(230,104,'esfingosina',10,'middle',800,'#831843');
 s+=cauda(216,112,false)+cauda(244,112,false);
 s+=T(230,256,'Esfingolipídeo','sm b halo')+T(230,272,'(esfingomielina)','xs halo');
 s+=lead(262,160,296,186)+T(300,198,'uma cauda é','xs halo','start')+T(300,211,'da própria','xs halo','start')+T(300,224,'esfingosina','xs halo','start');
 // colesterol
 s+=`<circle cx="390" cy="76" r="9" fill="url(#${p}s)"/>`+TD(390,80,'OH',9,'middle',800,'#fff');
 s+=`<rect x="370" y="88" width="40" height="78" rx="10" fill="url(#${p}st)" stroke="#b45309" stroke-width="1.6"/>`;
 [[390,104],[390,124],[390,144]].forEach(([x,y])=>{s+=`<polygon points="${x-10},${y} ${x-5},${y-8} ${x+5},${y-8} ${x+10},${y} ${x+5},${y+8} ${x-5},${y+8}" fill="none" stroke="#92400e" stroke-width="1.4"/>`;});
 s+=`<path d="M390,166 L395,178 L388,190 L394,202" fill="none" stroke="#475569" stroke-width="3"/>`;
 s+=T(390,256,'Colesterol','sm b halo')+T(390,272,'(esteroide)','xs halo');
 // faixa
 s+=`<rect x="10" y="20" width="440" height="96" rx="8" fill="#2563eb" opacity=".06"/><rect x="10" y="116" width="440" height="112" rx="8" fill="#f59e0b" opacity=".07"/>`;
 s+=T(446,34,'parte polar','xs b halo','end')+T(446,224,'parte apolar','xs b halo','end');
 return svg('0 0 460 282',s,'Os três tipos de lipídeo de membrana como bonecos de cabeça e cauda: glicerofosfolipídeo com colina, fosfato, glicerol e duas caudas; esfingolipídeo com colina, fosfato e esfingosina, em que uma das caudas é a própria esfingosina; e colesterol, com um OH pequeno na cabeça, núcleo de anéis rígido e uma cauda curta. Todos têm parte polar em cima e apolar em baixo');};

/* ---------- 10. Colesterol ---------- */
F.colesterol=()=>{const p='cl';let s='';
 const hx=(cx,cy,r=22)=>[0,1,2,3,4,5].map(i=>{const a=Math.PI/3*i;return [cx+r*Math.cos(a),cy+r*Math.sin(a)];});
 const A=hx(90,110),B=hx(123,91),C=hx(156,110);
 const D=[[178,98],[178,72],[203,62],[219,82],[202,102]].map(q=>[q[0]+0,q[1]+10]);
 const pg=(pts,f)=>`<polygon points="${pts.map(q=>q.map(v=>v.toFixed(1)).join(',')).join(' ')}" fill="${f}" stroke="#92400e" stroke-width="2.2" stroke-linejoin="round"/>`;
 s+=pg(A,'#fde68a')+pg(B,'#fcd34d')+pg(C,'#fde68a')+pg(D,'#fcd34d');
 s+=TD(90,115,'A',13,'middle',800,'#78350f')+TD(123,96,'B',13,'middle',800,'#78350f')+TD(156,115,'C',13,'middle',800,'#78350f')+TD(196,100,'D',13,'middle',800,'#78350f');
 s+=`<line x1="68" y1="110" x2="44" y2="122" style="stroke:var(--ink);stroke-width:2"/>`;
 s+=`<rect x="10" y="112" width="34" height="22" rx="6" fill="#dc2626"/>`+TD(27,128,'HO',12,'middle',800,'#fff');
 s+=`<path d="M219,92 L240,80 L262,92 L284,80 L306,92 L328,80 M306,92 L312,114" fill="none" stroke="#475569" stroke-width="3" stroke-linejoin="round"/>`;
 s+=T(8,160,'cabeça polar','sm b halo','start')+T(8,175,'(só um OH)','xs halo','start');
 s+=T(150,40,'núcleo esteroide: 4 anéis','sm b halo')+T(150,55,'plano e rígido','xs halo');
 s+=T(352,140,'cauda de','sm b halo','end')+T(352,155,'hidrocarboneto','sm b halo','end');
 return svg('0 0 360 184',s,'Colesterol: um OH pequeno como cabeça polar, quatro anéis fundidos, chamados A, B, C e D, formando um núcleo esteroide plano e rígido, e uma cauda curta de carbono e hidrogênio');};

/* ---------- 11. Micela, bicamada e vesícula ---------- */
F.formas=()=>{const p='fo';let s=`<defs>${rg(p+'h','#bfdbfe','#2563eb')}</defs>`;
 const lip=(x,y,ang,len=14)=>{const r=ang*Math.PI/180,ex=x+len*Math.cos(r),ey=y+len*Math.sin(r);return `<line x1="${x}" y1="${y}" x2="${ex.toFixed(1)}" y2="${ey.toFixed(1)}" stroke="#475569" stroke-width="2"/><circle cx="${x}" cy="${y}" r="4.6" fill="url(#${p}h)"/>`;};
 for(let i=0;i<16;i++){const a=i*22.5;const r=a*Math.PI/180;s+=lip(70+30*Math.cos(r),78+30*Math.sin(r),a+180,22);}
 s+=T(70,148,'micela','sm b halo')+T(70,163,'(1 cauda: cone)','xs halo');
 for(let i=0;i<9;i++){const x=150+i*14;s+=lip(x,52,90,22)+lip(x,104,-90,22);}
 s+=T(206,148,'bicamada','sm b halo')+T(206,163,'(2 caudas: cilindro)','xs halo');
 for(let i=0;i<20;i++){const a=i*18;const r=a*Math.PI/180;s+=lip(360+56*Math.cos(r),80+56*Math.sin(r),a+180,18);}
 for(let i=0;i<12;i++){const a=i*30+15;const r=a*Math.PI/180;s+=lip(360+20*Math.cos(r),80+20*Math.sin(r),a,15);}
 s+=`<circle cx="360" cy="80" r="14" fill="#38bdf8" opacity=".35"/>`;
 s+=T(360,156,'vesícula (lipossomo)','sm b halo')+T(360,171,'água dentro e fora','xs halo');
 return svg('0 0 440 178',s,'Na água, lipídeos de uma cauda formam micelas, bolinhas com as caudas para dentro; fosfolipídeos de duas caudas formam bicamadas, que se fecham em vesículas com água dentro, sem bordas expostas');};

/* ---------- 12. Mosaico fluido ---------- */
F.mosaico=()=>{const p='mo';let s=`<defs>${rg(p+'h','#bfdbfe','#2563eb')}${lg(p+'pi','#bbf7d0','#16a34a',1)}${rg(p+'pp','#e9d5ff','#9333ea')}${rg(p+'gp','#fed7aa','#ea580c')}${rg(p+'s','#fef08a','#ca8a04')}${rg(p+'ch','#fecaca','#dc2626')}${sombra(p+'sh')}</defs>`;
 const y1=110,y2=170;
 s+=`<rect x="0" y="${y1}" width="480" height="${y2-y1}" fill="#fde68a" opacity=".55"/>`;
 for(let x=8;x<480;x+=13){if(x>150&&x<210)continue;s+=`<line x1="${x}" y1="${y1+4}" x2="${x}" y2="${y1+26}" stroke="#a16207" stroke-width="1.4"/><line x1="${x}" y1="${y2-26}" x2="${x}" y2="${y2-4}" stroke="#a16207" stroke-width="1.4"/><circle cx="${x}" cy="${y1}" r="5.4" fill="url(#${p}h)"/><circle cx="${x}" cy="${y2}" r="5.4" fill="url(#${p}h)"/>`;}
 // proteína integral transmembranar
 s+=`<rect x="152" y="86" width="56" height="110" rx="20" fill="url(#${p}pi)" stroke="#166534" stroke-width="1.6" filter="url(#${p}sh)"/>`;
 // açúcares da glicoproteína
 const ac=(x,y)=>`<polygon points="${x},${y-6} ${x+6},${y-2} ${x+6},${y+4} ${x},${y+8} ${x-6},${y+4} ${x-6},${y-2}" fill="url(#${p}s)" stroke="#a16207" stroke-width="1"/>`;
 s+=`<line x1="180" y1="86" x2="180" y2="40" stroke="#a16207" stroke-width="1.4"/>`+ac(180,74)+ac(180,58)+ac(180,42)+ac(166,46)+ac(194,46);
 // glicolipídeo
 s+=`<line x1="294" y1="105" x2="294" y2="70" stroke="#a16207" stroke-width="1.4"/>`+ac(294,94)+ac(294,78)+ac(282,70);
 // proteína GPI
 s+=`<ellipse cx="400" cy="64" rx="30" ry="20" fill="url(#${p}gp)" filter="url(#${p}sh)"/><path d="M400,84 L400,96 L404,108" fill="none" stroke="#7c2d12" stroke-width="2.2"/>`;
 // periférica na face citosólica
 s+=`<ellipse cx="236" cy="200" rx="26" ry="15" fill="url(#${p}pp)" filter="url(#${p}sh)"/>`;
 // colesterol
 s+=`<rect x="92" y="${y1+8}" width="7" height="22" rx="3" fill="#f59e0b"/><circle cx="95.5" cy="${y1+7}" r="3" fill="url(#${p}ch)"/>`;
 s+=`<rect x="342" y="${y2-30}" width="7" height="22" rx="3" fill="#f59e0b"/><circle cx="345.5" cy="${y2-7}" r="3" fill="url(#${p}ch)"/>`;
 s+=T(10,22,'lado de fora (face não citosólica)','sm b halo','start')+T(10,250,'citosol (face citosólica)','sm b halo','start');
 s+=lead(170,40,140,30)+T(136,34,'glicoproteína','xs halo','end');
 s+=lead(288,72,256,52)+T(252,50,'glicolipídeo','xs halo','end');
 s+=lead(420,52,440,46)+T(474,30,'proteína presa por','xs halo','end')+T(474,42,'âncora de GPI','xs halo','end');
 s+=lead(152,150,110,212)+T(100,226,'integral transmembranar','xs halo','start');
 s+=lead(256,206,300,226)+T(302,230,'periférica','xs halo','start');
 s+=lead(95,118,40,76)+T(4,70,'colesterol','xs halo','start');
 return svg('0 0 480 258',s,'Modelo do mosaico fluido: bicamada de fosfolipídeos com colesterol entre eles; uma proteína integral atravessa a membrana e leva açúcares voltados para fora; um glicolipídeo também tem açúcares do lado de fora; uma proteína presa por âncora de GPI fica na face externa; uma proteína periférica encosta na face do citosol');};

/* ---------- 13. FRAP ---------- */
F.frap=()=>{const p='fr';let s=`<defs>${lg(p+'c','#bbf7d0','#22c55e')}${seta(p+'a','#64748b')}</defs>`;
 const cel=(x,q)=>{let o=`<path d="M${x+10},30 Q${x+60},10 ${x+110},34 Q${x+124},80 ${x+100},120 Q${x+50},136 ${x+14},116 Q${x-6},70 ${x+10},30Z" fill="url(#${p}c)" stroke="#15803d" stroke-width="2"/><circle cx="${x+48}" cy="56" r="17" fill="#a16207" opacity=".75"/>`;
  if(q===1)o+=`<rect x="${x+60}" y="74" width="28" height="28" fill="#fff" stroke="#64748b" stroke-dasharray="3 2"/>`;
  if(q===2)o+=`<rect x="${x+60}" y="74" width="28" height="28" fill="#4ade80" opacity=".7" stroke="#64748b" stroke-dasharray="3 2"/>`;return o;};
 s+=cel(10,0)+cel(160,1)+cel(310,2);
 s+=flecha(132,80,160,80,p+'a')+flecha(282,80,310,80,p+'a');
 s+=T(70,154,'marcados','sm b halo')+T(220,154,'laser apaga','sm b halo')+T(370,154,'a cor volta','sm b halo');
 s+=T(436,170,'(lipídeos vizinhos entram)','xs halo','end');
 return svg('0 0 440 178',s,'Experimento de recuperação de fluorescência: a membrana marcada tem um quadrado apagado por laser; com o tempo a cor volta, porque lipídeos marcados de fora se movem para dentro do quadrado, mostrando difusão lateral');};

/* ---------- 14. Quem atravessa a bicamada ---------- */
F.permeab=()=>{const p='pb';let s=`<defs>${seta(p+'g','#16a34a')}${seta(p+'y','#ca8a04')}${seta(p+'r','#dc2626')}</defs>`;
 s+=`<rect x="250" y="16" width="34" height="210" fill="#fde68a"/><line x1="250" y1="16" x2="250" y2="226" stroke="#d97706" stroke-width="6" stroke-dasharray="0 7" stroke-linecap="round"/><line x1="284" y1="16" x2="284" y2="226" stroke="#d97706" stroke-width="6" stroke-dasharray="0 7" stroke-linecap="round"/>`;
 const lin=(y,t1,t2,tipo)=>{let o=T(10,y-4,t1,'sm b halo','start')+T(10,y+12,t2,'xs halo','start');
  if(tipo==='g')o+=flecha(200,y,360,y,p+'g','#16a34a',3.4)+T(368,y+4,'passam','sm b halo','start');
  if(tipo==='y')o+=flecha(200,y,320,y,p+'y','#ca8a04',2.2)+T(328,y+4,'passam devagar','sm b halo','start');
  if(tipo==='r')o+=`<path d="M200,${y} L240,${y} Q248,${y} 244,${y+10} Q238,${y+18} 222,${y+18}" fill="none" stroke="#dc2626" stroke-width="2.6" marker-end="url(#${p}r)"/>`+T(300,y+4,'não passam','sm b halo','start');
  return o;};
 s+=lin(40,'Hidrofóbicas','O₂, CO₂, N₂, esteroides','g');
 s+=lin(92,'Polares pequenas','H₂O, ureia, glicerol','y');
 s+=lin(144,'Polares grandes','glicose, sacarose','r');
 s+=lin(196,'Íons','Na⁺, K⁺, Ca²⁺, Cl⁻, H⁺','r');
 return svg('0 0 460 232',s,'A bicamada sem proteínas deixa passar moléculas hidrofóbicas como oxigênio e gás carbônico; polares pequenas como água, ureia e glicerol passam devagar; polares grandes como glicose e íons como sódio e potássio não passam');};

/* ---------- 15. Canal e transportador ---------- */
F.canal=()=>{const p='cn';let s=`<defs>${lg(p+'p','#bbf7d0','#16a34a',1)}${rg(p+'i','#fef08a','#ca8a04')}${seta(p+'a','#64748b')}</defs>`;
 const mem=(x1,x2)=>`<rect x="${x1}" y="70" width="${x2-x1}" height="44" fill="#fde68a"/><line x1="${x1}" y1="70" x2="${x2}" y2="70" stroke="#d97706" stroke-width="6" stroke-dasharray="0 7" stroke-linecap="round"/><line x1="${x1}" y1="114" x2="${x2}" y2="114" stroke="#d97706" stroke-width="6" stroke-dasharray="0 7" stroke-linecap="round"/>`;
 s+=mem(0,80)+mem(140,250)+mem(320,440);
 // canal: dois blocos com poro
 s+=`<rect x="80" y="56" width="22" height="72" rx="8" fill="url(#${p}p)"/><rect x="118" y="56" width="22" height="72" rx="8" fill="url(#${p}p)"/>`;
 [[110,30],[104,44],[116,20]].forEach(([x,y])=>{s+=`<circle cx="${x}" cy="${y}" r="5" fill="url(#${p}i)"/>`;});
 s+=`<circle cx="110" cy="92" r="5" fill="url(#${p}i)"/><circle cx="110" cy="150" r="5" fill="url(#${p}i)"/>`+flecha(110,40,110,140,p+'a');
 s+=T(110,180,'Canal','sm b halo')+T(110,196,'poro aberto, muito rápido','xs halo')+T(110,210,'(quase sempre íons)','xs halo');
 // transportador: forma de "ferradura" mudando
 const tr=(x,abre)=>abre>0?`<path d="M${x-26},56 L${x-6},56 L${x-6},96 Q${x},104 ${x+6},96 L${x+6},56 L${x+26},56 L${x+26},128 L${x-26},128Z" fill="url(#${p}p)"/>`:`<path d="M${x-26},56 L${x+26},56 L${x+26},128 L${x+6},128 L${x+6},88 Q${x},80 ${x-6},88 L${x-6},128 L${x-26},128Z" fill="url(#${p}p)"/>`;
 s+=tr(276,1)+`<circle cx="276" cy="90" r="5" fill="url(#${p}i)"/>`;
 s+=flecha(306,92,338,92,p+'a');
 s+=tr(366,-1)+`<circle cx="366" cy="96" r="5" fill="url(#${p}i)"/>`;
 s+=T(320,180,'Transportador','sm b halo')+T(320,196,'prende o soluto e muda de forma','xs halo')+T(320,210,'(mais lento)','xs halo');
 return svg('0 0 440 216',s,'Canal: um poro aberto na membrana, por onde íons passam muito rápido; transportador: uma proteína que prende o soluto de um lado, muda de forma e o solta do outro lado');};

/* ---------- 16. Passivo e ativo ---------- */
F.ladeira=()=>{const p='ld';let s=`<defs>${rg(p+'b','#fecaca','#dc2626')}${seta(p+'a','#16a34a')}${seta(p+'r','#dc2626')}${lg(p+'m','#e5e7eb','#9ca3af')}</defs>`;
 s+=`<path d="M10,60 L200,150 L10,150Z" fill="url(#${p}m)"/><circle cx="40" cy="62" r="12" fill="url(#${p}b)"/>`+cur('M58,72 Q110,96 160,126',p+'a','#16a34a',3);
 s+=T(105,176,'Passivo: desce a ladeira','sm b halo')+T(105,192,'do mais concentrado para o menos','xs halo')+T(105,206,'sem gastar energia','xs halo');
 s+=`<path d="M240,150 L430,60 L430,150Z" fill="url(#${p}m)"/><circle cx="268" cy="126" r="12" fill="url(#${p}b)"/>`+cur('M286,116 Q340,94 400,70',p+'r','#dc2626',3);
 s+=`<rect x="300" y="44" width="40" height="22" rx="6" fill="#f59e0b"/>`+TD(320,60,'ATP',12,'middle',800,'#fff');
 s+=T(335,176,'Ativo: sobe a ladeira','sm b halo')+T(335,192,'do menos concentrado para o mais','xs halo')+T(335,206,'precisa de energia','xs halo');
 return svg('0 0 440 214',s,'Transporte passivo é como uma bola descendo a ladeira: vai de onde há mais soluto para onde há menos, sem gastar energia. Transporte ativo é empurrar a bola ladeira acima: vai de onde há menos para onde há mais e precisa de energia, como ATP');};

/* ---------- 17. Uniporte, simporte, antiporte ---------- */
F.acoplado=()=>{const p='ac';let s=`<defs>${lg(p+'p','#bbf7d0','#16a34a',1)}${rg(p+'y','#fef08a','#ca8a04')}${rg(p+'b','#bfdbfe','#2563eb')}${seta(p+'a','#64748b')}</defs>`;
 s+=`<rect x="0" y="70" width="460" height="44" fill="#fde68a"/>`;
 [76,230,384].forEach(x=>{s+=`<rect x="${x-28}" y="54" width="56" height="76" rx="18" fill="url(#${p}p)"/>`;});
 s+=`<circle cx="76" cy="40" r="7" fill="url(#${p}y)"/>`+flecha(76,50,76,146,p+'a');
 s+=`<circle cx="220" cy="40" r="7" fill="url(#${p}y)"/><rect x="234" y="33" width="14" height="14" rx="2" fill="url(#${p}b)"/>`+flecha(220,50,220,146,p+'a')+flecha(241,50,241,146,p+'a');
 s+=`<circle cx="374" cy="40" r="7" fill="url(#${p}y)"/><rect x="388" y="140" width="14" height="14" rx="2" fill="url(#${p}b)"/>`+flecha(374,50,374,146,p+'a')+flecha(395,134,395,40,p+'a');
 s+=T(76,176,'Uniporte','sm b halo')+T(76,192,'um soluto','xs halo');
 s+=T(230,176,'Simporte','sm b halo')+T(230,192,'dois, mesmo sentido','xs halo');
 s+=T(384,176,'Antiporte','sm b halo')+T(384,192,'dois, sentidos opostos','xs halo');
 return svg('0 0 460 200',s,'Uniporte: o transportador leva um soluto só; simporte: leva dois solutos no mesmo sentido; antiporte: leva dois solutos em sentidos opostos');};

/* ---------- 18. Bomba de sódio e potássio ---------- */
F.nak=()=>{const p='nk';let s=`<defs>${lg(p+'p','#bbf7d0','#16a34a',1)}${rg(p+'n','#e9d5ff','#7c3aed')}${rg(p+'k','#bfdbfe','#2563eb')}${seta(p+'a','#7c3aed')}${seta(p+'b','#2563eb')}</defs>`;
 s+=`<rect x="0" y="80" width="380" height="50" fill="#fde68a"/><line x1="0" y1="80" x2="380" y2="80" stroke="#d97706" stroke-width="6" stroke-dasharray="0 7" stroke-linecap="round"/><line x1="0" y1="130" x2="380" y2="130" stroke="#d97706" stroke-width="6" stroke-dasharray="0 7" stroke-linecap="round"/>`;
 s+=`<rect x="150" y="62" width="80" height="88" rx="22" fill="url(#${p}p)" stroke="#166534"/>`;
 const io=(x,y,t,f)=>`<circle cx="${x}" cy="${y}" r="11" fill="url(#${p}${f})"/>`+TD(x,y+4,t,10,'middle',800,'#fff');
 s+=io(165,170,'Na⁺','n')+io(190,186,'Na⁺','n')+io(215,170,'Na⁺','n')+cur('M175,158 Q170,110 172,52',p+'a','#7c3aed',2.4);
 s+=io(204,32,'K⁺','k')+io(228,44,'K⁺','k')+cur('M214,52 Q214,110 212,152',p+'b','#2563eb',2.4);
 s+=`<rect x="240" y="160" width="40" height="22" rx="6" fill="#f59e0b"/>`+TD(260,176,'ATP',12,'middle',800,'#fff')+T(300,176,'→ ADP + Pi','sm b halo','start');
 s+=T(10,28,'fora: muito Na⁺, pouco K⁺','sm b halo','start')+T(10,60,'+ + + + +','h halo','start');
 s+=T(10,210,'dentro: pouco Na⁺, muito K⁺','sm b halo','start')+T(10,160,'− − − − −','h halo','start');
 s+=T(370,28,'3 Na⁺ saem','sm b halo','end')+T(370,46,'2 K⁺ entram','sm b halo','end');
 return svg('0 0 380 220',s,'Bomba de sódio e potássio: usando um ATP, joga três íons sódio para fora e traz dois íons potássio para dentro, os dois contra o gradiente; fora fica mais sódio e carga positiva, dentro mais potássio e carga negativa');};

/* ---------- 19. Enterócito: SGLT1, GLUT5, GLUT2 e bomba ---------- */
F.enterocito=()=>{const p='en';let s=`<defs>${lg(p+'c','#fff7ed','#fed7aa')}${lg(p+'p','#bbf7d0','#16a34a',1)}${rg(p+'g','#fef08a','#ca8a04')}${rg(p+'f','#fbcfe8','#db2777')}${rg(p+'n','#e9d5ff','#7c3aed')}${seta(p+'a','#64748b')}</defs>`;
 s+=`<rect x="120" y="30" width="230" height="190" rx="16" fill="url(#${p}c)" stroke="#d97706" stroke-width="3"/>`;
 const pr=(x,y,t)=>`<rect x="${x-22}" y="${y-15}" width="44" height="30" rx="10" fill="url(#${p}p)" stroke="#166534"/>`+TD(x,y+4,t,10,'middle',800,'#14532d');
 s+=pr(122,80,'SGLT1')+pr(122,170,'GLUT5')+pr(348,90,'Na/K')+pr(348,170,'GLUT2');
 const b=(x,y,f,t)=>`<circle cx="${x}" cy="${y}" r="7" fill="url(#${p}${f})"/>`+(t?T(x,y-11,t,'xs halo'):'');
 s+=b(40,66,'g','glicose')+b(40,104,'n','')+T(40,124,'Na⁺','xs b halo')+flecha(54,80,96,80,p+'a')+flecha(146,80,200,80,p+'a');
 s+=b(40,170,'f','frutose')+flecha(54,170,96,170,p+'a')+flecha(146,170,200,170,p+'a');
 s+=flecha(280,150,322,165,p+'a')+flecha(372,170,420,170,p+'a')+T(440,160,'glicose','xs halo','end')+T(440,190,'frutose','xs halo','end');
 s+=flecha(372,84,420,74,p+'a')+T(440,66,'3 Na⁺','xs b halo','end')+flecha(420,110,372,98,p+'a')+T(440,124,'2 K⁺','xs b halo','end');
 s+=T(60,22,'luz do intestino','sm b halo')+T(235,22,'enterócito','sm b halo')+T(420,22,'sangue','sm b halo');
 s+=T(235,236,'a bomba mantém o Na⁺ baixo dentro da célula','xs halo');
 return svg('0 0 460 244',s,'Absorção no intestino: na face voltada para a luz, o SGLT1 traz glicose junto com sódio, a favor do gradiente do sódio; o GLUT5 traz frutose por difusão facilitada; na face voltada ao sangue, o GLUT2 deixa sair glicose e frutose, e a bomba de sódio e potássio joga o sódio para fora');};

/* ---------- 20. Gradiente eletroquímico ---------- */
F.eletroq=()=>{const p='eq';let s=`<defs>${rg(p+'c','#fecaca','#dc2626')}${seta(p+'a','#16a34a')}${seta(p+'b','#2563eb')}</defs>`;
 s+=`<rect x="0" y="86" width="420" height="34" fill="#fde68a"/>`;
 [[40,30],[70,50],[100,24],[130,56],[160,34],[60,70],[190,58],[220,28]].forEach(([x,y])=>{s+=`<circle cx="${x}" cy="${y}" r="9" fill="url(#${p}c)"/>`+TD(x,y+4,'+',13,'middle',800,'#fff');});
 [[110,158],[200,164]].forEach(([x,y])=>{s+=`<circle cx="${x}" cy="${y}" r="9" fill="url(#${p}c)"/>`+TD(x,y+4,'+',13,'middle',800,'#fff');});
 s+=T(200,80,'+ + + + +','h halo','start')+T(200,140,'− − − − −','h halo','start');
 s+=flecha(340,30,340,170,p+'a','#16a34a',3)+T(334,44,'concentração','xs b halo','end')+T(334,57,'empurra para dentro','xs halo','end');
 s+=flecha(380,40,380,170,p+'b','#2563eb',3)+T(414,190,'voltagem puxa','xs b halo','end')+T(414,203,'o + para dentro','xs halo','end');
 s+=T(10,200,'dentro (citosol, negativo)','sm b halo','start')+T(10,14,'fora (positivo)','sm b halo','start');
 return svg('0 0 420 210',s,'Gradiente eletroquímico de um cátion: ele está mais concentrado fora e o lado de dentro da membrana é negativo; a diferença de concentração e a voltagem empurram o cátion para dentro');};

window.FIG=F;
})();
