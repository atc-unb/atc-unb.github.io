/* Ilustrações próprias de organelas, citoesqueleto e junções (Módulo 4, trilhas 7 a 11).
   Desenhos originais do site. As formas têm cor própria; o texto fora delas usa var(--ink). */
(function(){
const F=window.FIG;
const T=(x,y,s,c='sm halo',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" class="${c}">${s}</text>`;
const TD=(x,y,s,sz=13,a='middle',w=800,cor='#1f2937')=>`<text x="${x}" y="${y}" text-anchor="${a}" style="fill:${cor};font-size:${sz}px;font-weight:${w}">${s}</text>`;
const svg=(vb,body,label)=>`<svg viewBox="${vb}" role="img" aria-label="${label}" class="fg">${body}</svg>`;
const rg=(id,c1,c2)=>`<radialGradient id="${id}" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset=".3" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></radialGradient>`;
const lg=(id,c1,c2,h=0)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${h?1:0}" y2="${h?0:1}"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>`;
const sombra=id=>`<filter id="${id}" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="#000" flood-opacity=".28"/></filter>`;
const seta=(id,c)=>`<marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:${c}"/></marker>`;
const setaInk=id=>`<marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:var(--ink)"/></marker>`;
const num=(x,y,n)=>`<circle cx="${x}" cy="${y}" r="9" fill="#1f2937" stroke="#fff" stroke-width="1.6"/><text x="${x}" y="${y+4}" text-anchor="middle" style="fill:#fff;font-size:11px;font-weight:800">${n}</text>`;
const lead=(x1,y1,x2,y2)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" style="stroke:var(--ink);stroke-width:1.2;opacity:.65" stroke-dasharray="3 2"/>`;
/* bicamada: faixa amarela com as cabeças dos lipídios em pontinhos */
const memH=(x1,x2,y,h=14)=>`<rect x="${x1}" y="${y}" width="${x2-x1}" height="${h}" fill="#fde68a"/><line x1="${x1+2}" y1="${y}" x2="${x2}" y2="${y}" stroke="#d97706" stroke-width="5" stroke-linecap="round" stroke-dasharray="0 6"/><line x1="${x1+2}" y1="${y+h}" x2="${x2}" y2="${y+h}" stroke="#d97706" stroke-width="5" stroke-linecap="round" stroke-dasharray="0 6"/>`;
const memV=(x,y1,y2,w=14)=>`<rect x="${x}" y="${y1}" width="${w}" height="${y2-y1}" fill="#fde68a"/><line x1="${x}" y1="${y1+2}" x2="${x}" y2="${y2}" stroke="#d97706" stroke-width="5" stroke-linecap="round" stroke-dasharray="0 6"/><line x1="${x+w}" y1="${y1+2}" x2="${x+w}" y2="${y2}" stroke="#d97706" stroke-width="5" stroke-linecap="round" stroke-dasharray="0 6"/>`;
const ves=(x,y,r,fill='#ccfbf1')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="#fde68a" stroke-width="6"/><circle cx="${x}" cy="${y}" r="${r+3}" fill="none" stroke="#d97706" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="0 5"/><circle cx="${x}" cy="${y}" r="${r-3}" fill="none" stroke="#d97706" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="0 5"/>`;
const carga=(pts,c='#7c3aed')=>pts.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3" fill="${c}"/>`).join('');

/* ---------- 1. A célula e suas organelas ---------- */
F.celula=()=>{const p='ce';let d=`<defs>${rg(p+'cit','#fff7e6','#fbd9a8')}${rg(p+'nu','#ddd6fe','#8b5cf6')}${rg(p+'no','#8b5cf6','#3b0764')}${rg(p+'mi','#bbf7d0','#16a34a')}${rg(p+'li','#fecaca','#dc2626')}${rg(p+'pe','#ecfccb','#65a30d')}${rg(p+'en','#ccfbf1','#14b8a6')}${sombra(p+'sh')}</defs>`;
 let s='';
 const cel='M120,165 C118,88 182,40 262,40 C342,40 402,92 400,165 C398,240 338,290 258,290 C178,290 122,238 120,165Z';
 s+=`<path d="${cel}" fill="url(#${p}cit)" stroke="#b45309" stroke-width="6"/><path d="${cel}" fill="none" stroke="#fde68a" stroke-width="2"/>`;
 // microtúbulos saindo do centrossomo
 [[160,70],[210,52],[345,58],[392,150],[380,230],[140,230],[150,120]].forEach(([x,y])=>{s+=`<line x1="276" y1="88" x2="${x}" y2="${y}" stroke="#64748b" stroke-width="1.3" opacity=".55"/>`;});
 s+=`<rect x="270" y="85" width="12" height="5" rx="2" fill="#475569"/><rect x="274" y="81" width="5" height="12" rx="2" fill="#334155"/>`;
 // RE rugoso: cisternas em volta do núcleo
 const cx=215,cy=145,arc=(r,a1,a2)=>{const P=a=>[cx+r*Math.cos(a*Math.PI/180),cy+r*Math.sin(a*Math.PI/180)];const A=P(a1),B=P(a2);return `M${A[0].toFixed(1)},${A[1].toFixed(1)} A${r},${r} 0 0 1 ${B[0].toFixed(1)},${B[1].toFixed(1)}`;};
 let rer='';[60,70,80].forEach(r=>{rer+=`<path d="${arc(r,-58,58)}" fill="none" stroke="#0ea5e9" stroke-width="7" stroke-linecap="round"/><path d="${arc(r,-58,58)}" fill="none" stroke="#e0f2fe" stroke-width="2.6" stroke-linecap="round"/>`;
  for(let a=-54;a<=54;a+=8){const rr=r+5.5;rer+=`<circle cx="${(cx+rr*Math.cos(a*Math.PI/180)).toFixed(1)}" cy="${(cy+rr*Math.sin(a*Math.PI/180)).toFixed(1)}" r="1.9" fill="#1e3a8a"/>`;}});
 // RE liso: tubos ligados ao rugoso
 const rel='M257,212 q-6,10 -6,22 M234,234 q12,10 24,2 t22,8 M246,238 q-6,14 4,24 M264,242 q8,12 0,22 M238,262 q16,6 32,-2';
 s+=`<g filter="url(#${p}sh)">${rer}<path d="${rel}" fill="none" stroke="#0ea5e9" stroke-width="6" stroke-linecap="round"/><path d="${rel}" fill="none" stroke="#e0f2fe" stroke-width="2.2" stroke-linecap="round"/></g>`;
 // núcleo
 s+=`<g filter="url(#${p}sh)"><ellipse cx="${cx}" cy="${cy}" rx="50" ry="45" fill="url(#${p}nu)" stroke="#6d28d9" stroke-width="3"/></g><ellipse cx="${cx}" cy="${cy}" rx="45" ry="40" fill="none" stroke="#7c3aed" stroke-width="1.4"/>`;
 [200,250,300,120,160,30].forEach(a=>{const x=cx+47.5*Math.cos(a*Math.PI/180),y=cy+42.5*Math.sin(a*Math.PI/180);s+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.6" fill="#fef3c7" stroke="#4c1d95" stroke-width="1"/>`;});
 [[190,128],[232,130],[240,160],[198,172],[226,176],[185,150],[245,140],[212,120]].forEach(([x,y])=>{s+=`<circle cx="${x}" cy="${y}" r="1.6" fill="#5b21b6" opacity=".6"/>`;});
 s+=`<ellipse cx="205" cy="150" rx="15" ry="12" fill="url(#${p}no)"/>`;
 // Golgi
 let go='';[312,322,332,342].forEach((x,i)=>{const h=24-i*1.5;go+=`<path d="M${x},${140-h} Q${x-11},140 ${x},${140+h}" fill="none" stroke="#db2777" stroke-width="6.5" stroke-linecap="round"/><path d="M${x},${140-h} Q${x-11},140 ${x},${140+h}" fill="none" stroke="#fce7f3" stroke-width="2.2" stroke-linecap="round"/>`;});
 s+=`<g filter="url(#${p}sh)">${go}</g>`;
 // vesículas
 s+=`<circle cx="297" cy="112" r="4" fill="#bae6fd" stroke="#0284c7" stroke-width="1.5"/><circle cx="300" cy="170" r="4" fill="#bae6fd" stroke="#0284c7" stroke-width="1.5"/>`;
 [[357,118,5],[361,162,5],[374,104,6]].forEach(([x,y,r])=>{s+=`<circle cx="${x}" cy="${y}" r="${r}" fill="#fbcfe8" stroke="#be185d" stroke-width="1.6"/>`;});
 s+=`<circle cx="297" cy="58" r="5" fill="#ccfbf1" stroke="#0f766e" stroke-width="1.6"/>`;
 // endossomo, lisossomo, peroxissomo
 s+=`<g filter="url(#${p}sh)"><path d="M306,70 q2,-12 14,-10 q12,0 11,11 q0,12 -12,12 q-14,1 -13,-13z" fill="url(#${p}en)" stroke="#0f766e" stroke-width="1.8"/>
  <circle cx="361" cy="194" r="13" fill="url(#${p}li)" stroke="#991b1b" stroke-width="1.8"/>
  <circle cx="295" cy="266" r="9" fill="url(#${p}pe)" stroke="#3f6212" stroke-width="1.6"/></g>
  <circle cx="314" cy="70" r="2.2" fill="#0f766e"/><circle cx="322" cy="66" r="2.2" fill="#0f766e"/><circle cx="321" cy="76" r="2.2" fill="#0f766e"/>
  ${[[355,190],[364,187],[367,198],[357,200],[361,193]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.5" fill="#7f1d1d"/>`).join('')}
  <rect x="292" y="263" width="6" height="6" fill="#365314" transform="rotate(45 295 266)"/>`;
 // mitocôndrias
 const mito=(x,y,w,h,rot)=>{let m=`<g transform="rotate(${rot} ${x} ${y})" filter="url(#${p}sh)"><rect x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}" rx="${h/2}" fill="url(#${p}mi)" stroke="#166534" stroke-width="2"/><rect x="${x-w/2+3.5}" y="${y-h/2+3.5}" width="${w-7}" height="${h-7}" rx="${h/2-3.5}" fill="#dcfce7" stroke="#15803d" stroke-width="1.3"/>`;
  for(let k=0,xx=x-w/2+11;xx<x+w/2-9;xx+=8,k++){const top=k%2===0;m+=`<line x1="${xx}" y1="${top?y-h/2+4:y+h/2-4}" x2="${xx}" y2="${top?y+2:y-2}" stroke="#15803d" stroke-width="2.2" stroke-linecap="round"/>`;}
  return m+'</g>';};
 s+=mito(195,226,60,26,-12)+mito(326,234,54,24,25);
 // números
 s+=num(129,120,1)+num(152,196,2)+num(240,118,3)+lead(205,150,182,138)+num(180,137,4)+lead(170,131,151,147)+num(148,150,5)+num(287,186,6)+num(252,250,7)+num(328,102,8)+lead(374,104,382,82)+num(382,78,9)+lead(331,72,348,84)+num(350,88,10)+num(382,200,11)+lead(295,266,276,272)+num(272,274,12)+num(176,252,13)+lead(276,88,252,70)+num(248,66,14);
 const g=`<g transform="translate(-92,-38) scale(1.2)">${s}</g>`;
 const nomes=['Membrana plasmática','Citosol','Núcleo','Nucléolo','Poro nuclear','RE rugoso','RE liso','Complexo de Golgi','Vesículas','Endossomo','Lisossomo','Peroxissomo','Mitocôndria','Centrossomo'];
 let leg='';nomes.forEach((n,i)=>{const col=i<7?0:1,row=i%7;const x=col?236:14,y=332+row*24;leg+=num(x+9,y,i+1)+`<text x="${x+24}" y="${y+5.5}" style="font-size:15.5px">${n}</text>`;});
 return svg('0 0 440 496',d+g+leg,'Desenho de uma célula animal com as organelas numeradas: membrana plasmática, citosol, núcleo, nucléolo, poro nuclear, RE rugoso, RE liso, Golgi, vesículas, endossomo, lisossomo, peroxissomo, mitocôndria e centrossomo');};

/* ---------- 2. RE rugoso e RE liso ---------- */
F.rerel=()=>{const p='rr';let s=`<defs>${sombra(p+'sh')}</defs>`;
 const bz=(t,a,b,c,e)=>(1-t)**3*a+3*(1-t)**2*t*b+3*(1-t)*t*t*c+t**3*e;
 let L='';[46,82,118].forEach((y,i)=>{const d=`M28,${y} C80,${y-12} 140,${y+12} 192,${y}`;L+=`<path d="${d}" fill="none" stroke="#0ea5e9" stroke-width="17" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#e0f2fe" stroke-width="9" stroke-linecap="round"/>`;
  for(let t=0.04;t<=0.97;t+=0.075){const x=bz(t,28,80,140,192),yy=bz(t,y,y-12,y+12,y);[-1,1].forEach(sg=>{L+=`<circle cx="${x.toFixed(1)}" cy="${(yy+sg*11.5).toFixed(1)}" r="3.6" fill="#1e3a8a"/><circle cx="${(x+3).toFixed(1)}" cy="${(yy+sg*14.5).toFixed(1)}" r="2.4" fill="#3b82f6"/>`;});}});
 L+=`<path d="M28,46 C14,58 14,70 28,82" fill="none" stroke="#0ea5e9" stroke-width="12" stroke-linecap="round"/><path d="M192,82 C206,94 206,106 192,118" fill="none" stroke="#0ea5e9" stroke-width="12" stroke-linecap="round"/>`;
 s+=`<g filter="url(#${p}sh)">${L}</g>`;
 const tub=['M236,58 C262,38 292,80 322,58 S388,36 424,66','M240,128 C270,106 300,146 340,124 S398,104 426,132','M290,64 C284,88 300,100 294,124','M366,52 C378,76 362,98 374,122','M244,92 C266,84 278,104 300,96 C320,90 334,106 352,100'];
 s+=`<g filter="url(#${p}sh)">${tub.map(d=>`<path d="${d}" fill="none" stroke="#0ea5e9" stroke-width="13" stroke-linecap="round"/>`).join('')}${tub.map(d=>`<path d="${d}" fill="none" stroke="#e0f2fe" stroke-width="6" stroke-linecap="round"/>`).join('')}</g>`;
 s+=T(110,168,'RE rugoso','h halo')+T(110,188,'sacos achatados com ribossomos')+T(110,206,'proteínas de membrana e de secreção','xs');
 s+=T(330,168,'RE liso','h halo')+T(330,188,'tubos, sem ribossomos')+T(330,206,'lipídios, desintoxicação e Ca²⁺','xs');
 return svg('0 0 440 216',s,'RE rugoso como sacos achatados cobertos de ribossomos e RE liso como rede de tubos sem ribossomos');};

/* ---------- 3. Proteassomo ---------- */
F.proteas=()=>{const p='pq';let s=`<defs>${rg(p+'ub','#fef08a','#ca8a04')}${lg(p+'cil','#c4b5fd','#6d28d9')}${rg(p+'cap','#e9d5ff','#7e22ce')}${seta(p+'a','#94a3b8')}${sombra(p+'sh')}</defs>`;
 const nove=(x,y)=>`<path d="M${x-22},${y+6} c6,-18 18,6 12,-12 c-8,-14 16,-14 12,2 c-4,14 16,10 10,-6 c-4,-10 12,-12 10,4 c-2,12 -16,18 -10,22" fill="none" stroke="#ef4444" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
 s+=nove(70,95);
 s+=`<line x1="112" y1="95" x2="150" y2="95" stroke="#94a3b8" stroke-width="3" marker-end="url(#${p}a)"/>`;
 s+=nove(200,105);[[214,84],[226,72],[240,64],[254,58]].forEach(([x,y])=>{s+=`<circle cx="${x}" cy="${y}" r="7" fill="url(#${p}ub)" stroke="#a16207" stroke-width="1.2"/>`;});
 s+=`<line x1="262" y1="100" x2="296" y2="100" stroke="#94a3b8" stroke-width="3" marker-end="url(#${p}a)"/>`;
 // barril
 const bx=318,by=74,bw=72,bh=52;
 s+=`<g filter="url(#${p}sh)"><rect x="${bx}" y="${by}" width="${bw}" height="${bh}" fill="url(#${p}cil)"/>${[1,2,3].map(k=>`<line x1="${bx+k*bw/4}" y1="${by}" x2="${bx+k*bw/4}" y2="${by+bh}" stroke="#4c1d95" stroke-width="1.5" opacity=".7"/>`).join('')}
  <ellipse cx="${bx}" cy="${by+bh/2}" rx="9" ry="${bh/2}" fill="url(#${p}cap)" stroke="#581c87" stroke-width="1.5"/><ellipse cx="${bx+bw}" cy="${by+bh/2}" rx="9" ry="${bh/2}" fill="#a78bfa" stroke="#581c87" stroke-width="1.5"/></g>`;
 s+=`<path d="M302,100 q6,-4 12,0" fill="none" stroke="#ef4444" stroke-width="4" stroke-linecap="round"/>`;
 [[404,84],[416,98],[404,112],[420,118],[410,128]].forEach(([x,y],i)=>{s+=`<line x1="${x}" y1="${y}" x2="${x+9}" y2="${y+(i%2?4:-3)}" stroke="#ef4444" stroke-width="4" stroke-linecap="round"/>`;});
 s+=T(70,150,'1. proteína')+T(70,168,'mal dobrada')+T(205,150,'2. ganha uma')+T(205,168,'corrente de ubiquitina')+T(366,150,'3. o proteassomo')+T(366,168,'corta em pedacinhos');
 s+=T(266,54,'ubiquitina','xs halo','start');
 return svg('0 34 440 146',s,'Proteína mal dobrada recebe uma corrente de ubiquitinas e é cortada em pedaços dentro do proteassomo, um barril de proteínas');};

/* ---------- 4. Vesícula: brota, perde a capa, viaja e se funde ---------- */
F.vesic=()=>{const p='vs';let s=`<defs>${lg(p+'mt','#86efac','#15803d')}${seta(p+'a','#94a3b8')}${sombra(p+'sh')}</defs>`;
 // membrana de origem com brotamento
 s+=memH(8,40,194)+memH(80,200,194);
 s+=`<path d="M40,194 C46,186 48,182 46,178" fill="none" stroke="#d97706" stroke-width="3"/><path d="M80,194 C74,186 72,182 74,178" fill="none" stroke="#d97706" stroke-width="3"/>`;
 s+=ves(60,162,16)+carga([[55,158],[64,166],[60,156]]);
 for(let a=150;a<=390;a+=20){const r=(a*Math.PI)/180;s+=`<circle cx="${(60+24*Math.cos(r)).toFixed(1)}" cy="${(162+24*Math.sin(r)).toFixed(1)}" r="3.6" fill="#94a3b8" stroke="#475569" stroke-width="1"/>`;}
 // perdendo a capa
 s+=ves(140,138,16)+carga([[136,134],[145,141],[139,143]]);
 [[118,112],[132,106],[160,112],[168,128]].forEach(([x,y])=>{s+=`<circle cx="${x}" cy="${y}" r="3.6" fill="#94a3b8" stroke="#475569" stroke-width="1" opacity=".75"/>`;});
 // microtúbulo e cinesina
 s+=`<g filter="url(#${p}sh)"><rect x="196" y="166" width="236" height="16" rx="8" fill="url(#${p}mt)"/></g>`;
 for(let x=204;x<430;x+=10)s+=`<line x1="${x}" y1="167" x2="${x}" y2="181" stroke="#14532d" stroke-width="1" opacity=".35"/>`;
 s+=ves(290,116,16)+carga([[286,112],[295,119],[289,121]]);
 s+=`<path d="M290,135 C290,145 292,150 290,156" fill="none" stroke="#7c2d12" stroke-width="3"/><path d="M290,156 L283,162 M290,156 L298,161" stroke="#7c2d12" stroke-width="3" stroke-linecap="round"/><ellipse cx="283" cy="163" rx="5" ry="3.5" fill="#ea580c"/><ellipse cx="299" cy="162" rx="5" ry="3.5" fill="#ea580c"/>`;
 s+=`<line x1="312" y1="150" x2="350" y2="150" stroke="#94a3b8" stroke-width="2.5" marker-end="url(#${p}a)"/>`;
 // membrana de destino com fusão
 s+=memH(240,364,20)+memH(398,436,20);
 s+=`<path d="M364,34 C368,40 368,42 366,46" fill="none" stroke="#d97706" stroke-width="3"/><path d="M398,34 C394,40 394,42 396,46" fill="none" stroke="#d97706" stroke-width="3"/>`;
 s+=ves(381,58,15)+carga([[376,10],[386,6],[381,16]]);
 // setas do caminho
 s+=`<path d="M82,150 Q105,140 118,140" fill="none" stroke="#94a3b8" stroke-width="2.5" marker-end="url(#${p}a)"/><path d="M160,132 Q220,112 268,114" fill="none" stroke="#94a3b8" stroke-width="2.5" marker-end="url(#${p}a)"/><path d="M308,104 Q350,84 366,72" fill="none" stroke="#94a3b8" stroke-width="2.5" marker-end="url(#${p}a)"/>`;
 s+=num(26,150,1)+T(10,132,'brota com capa','sm halo','start');
 s+=num(140,92,2)+T(140,78,'perde a capa');
 s+=num(250,138,3)+T(314,204,'viaja no microtúbulo');
 s+=T(268,160,'cinesina','xs halo','end');
 s+=num(420,84,4)+T(434,108,'funde com','sm halo','end')+T(434,124,'o destino','sm halo','end');
 s+=T(104,226,'membrana de origem (RE ou Golgi)','xs halo')+T(234,16,'membrana de destino','xs halo','end');
 return svg('0 0 440 236',s,'Vesícula brota com capa da membrana de origem, perde a capa, viaja sobre um microtúbulo puxada pela cinesina e se funde com a membrana de destino');};

/* ---------- 5. Exocitose e endocitose ---------- */
F.exoendo=()=>{const p='ee';let s=`<defs>${seta(p+'a','#94a3b8')}</defs>`;
 const y=96;
 s+=memH(0,150,y)+memH(186,262,y)+memH(298,336,y)+memH(364,440,y);
 // exocitose: vesícula aberta soltando a carga
 s+=`<path d="M150,${y} C156,${y+16} 152,${y+34} 168,${y+36} C184,${y+34} 180,${y+16} 186,${y}" fill="#ede9fe" stroke="#fde68a" stroke-width="6"/>`;
 s+=`<path d="M150,${y+1} C156,${y+16} 152,${y+34} 168,${y+38} C184,${y+34} 180,${y+16} 186,${y+1}" fill="none" stroke="#d97706" stroke-width="3" stroke-dasharray="0 5" stroke-linecap="round"/>`;
 s+=carga([[162,y-14],[174,y-24],[168,y-38],[156,y-30],[180,y-8]]);
 s+=ves(56,170,16,'#ede9fe')+carga([[51,166],[60,174],[56,163]])+ves(110,144,16,'#ede9fe')+carga([[105,140],[114,148],[110,137]]);
 s+=`<path d="M74,160 Q86,154 92,152" stroke="#94a3b8" stroke-width="2.5" fill="none" marker-end="url(#${p}a)"/><path d="M128,134 Q142,124 150,118" stroke="#94a3b8" stroke-width="2.5" fill="none" marker-end="url(#${p}a)"/>`;
 // endocitose: poço com capa, pescoço e vesícula solta
 s+=`<path d="M262,${y} C268,${y+14} 264,${y+30} 280,${y+32} C296,${y+30} 292,${y+14} 298,${y}" fill="#ccfbf1" stroke="#fde68a" stroke-width="6"/><path d="M262,${y+1} C268,${y+14} 264,${y+30} 280,${y+34} C296,${y+30} 292,${y+14} 298,${y+1}" fill="none" stroke="#d97706" stroke-width="3" stroke-dasharray="0 5" stroke-linecap="round"/>`;
 for(let a=20;a<=160;a+=20){const r=a*Math.PI/180;s+=`<circle cx="${(280+24*Math.cos(r)).toFixed(1)}" cy="${(y+14+24*Math.sin(r)).toFixed(1)}" r="3.4" fill="#94a3b8" stroke="#475569" stroke-width="1"/>`;}
 s+=carga([[274,y+16],[285,y+22],[280,y+8]],'#0f766e');
 s+=`<path d="M336,${y+14} C342,${y+20} 344,${y+24} 342,${y+30} M364,${y+14} C358,${y+20} 356,${y+24} 358,${y+30}" fill="none" stroke="#d97706" stroke-width="3"/>`;
 s+=ves(350,y+48,15)+carga([[345,y+44],[354,y+51],[350,y+42]],'#0f766e');
 for(let a=0;a<=360;a+=30){const r=a*Math.PI/180;s+=`<circle cx="${(350+22*Math.cos(r)).toFixed(1)}" cy="${(y+48+22*Math.sin(r)).toFixed(1)}" r="3.2" fill="#94a3b8" stroke="#475569" stroke-width="1"/>`;}
 s+=ves(408,182,15)+carga([[403,178],[412,185],[408,176]],'#0f766e');
 s+=`<path d="M370,156 Q384,166 390,170" stroke="#94a3b8" stroke-width="2.5" fill="none" marker-end="url(#${p}a)"/>`;
 s+=carga([[250,60],[300,52],[340,66],[392,58],[420,72]],'#0f766e');
 s+=T(8,24,'fora da célula','sm halo','start')+T(8,140,'citosol','sm halo','start');
 s+=T(96,224,'Exocitose','h halo')+T(330,224,'Endocitose','h halo');
 s+=T(280,y+58,'capa','xs halo');
 return svg('0 0 440 236',s,'Exocitose: vesícula se funde à membrana e solta a carga para fora. Endocitose: a membrana afunda com uma capa, forma um pescoço e solta uma vesícula para dentro');};

/* ---------- 6. Lisossomo ---------- */
F.lisos=()=>{const p='ls';let s=`<defs>${rg(p+'l','#fee2e2','#f87171')}${rg(p+'h','#fdba74','#c2410c')}${rg(p+'b','#bfdbfe','#2563eb')}${rg(p+'e','#ccfbf1','#14b8a6')}${seta(p+'a','#2563eb')}${seta(p+'g','#94a3b8')}${sombra(p+'sh')}</defs>`;
 const cx=196,cy=120,r=82;
 s+=`<g filter="url(#${p}sh)"><circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${p}l)" stroke="#fde68a" stroke-width="7"/></g><circle cx="${cx}" cy="${cy}" r="${r+3.5}" fill="none" stroke="#b91c1c" stroke-width="3" stroke-dasharray="0 6" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="${r-3.5}" fill="none" stroke="#b91c1c" stroke-width="3" stroke-dasharray="0 6" stroke-linecap="round"/>`;
 // hidrolases (bocas) e restos sendo cortados
 const boca=(x,y,rot)=>`<g transform="rotate(${rot} ${x} ${y})"><path d="M${x},${y} L${x+11},${y-6} A12.5,12.5 0 1 0 ${x+11},${y+6} Z" fill="url(#${p}h)" stroke="#9a3412" stroke-width="1"/></g>`;
 s+=boca(160,90,10)+boca(230,150,200)+boca(150,160,-30)+boca(238,86,160);
 [[186,60,'M0,0 l8,4 l-3,7'],[128,118,'M0,0 l10,-2 l2,8'],[214,98,'M0,0 l6,6 l8,-3'],[184,168,'M0,0 l9,1'],[220,180,'M0,0 l4,8']].forEach(([x,y,d])=>{s+=`<path d="${d}" transform="translate(${x} ${y})" fill="none" stroke="#475569" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;});
 s+=TD(cx,cy+8,'pH ≈ 5',16);
 // bomba de H+
 s+=`<g filter="url(#${p}sh)"><rect x="${cx+r-12}" y="${cy-16}" width="24" height="32" rx="8" fill="url(#${p}b)" stroke="#1e40af" stroke-width="1.5"/></g>`;
 s+=`<line x1="${cx+r+42}" y1="${cy}" x2="${cx+r-30}" y2="${cy}" stroke="#2563eb" stroke-width="3" marker-end="url(#${p}a)"/>`;
 s+=T(cx+r+48,cy+5,'H⁺','h halo','start')+T(cx+r+20,cy-26,'bomba de H⁺','sm halo','start')+T(cx+r+20,cy+36,'gasta ATP','xs halo','start');
 // endossomo tardio chegando
 s+=`<g filter="url(#${p}sh)"><circle cx="56" cy="46" r="18" fill="url(#${p}e)" stroke="#0f766e" stroke-width="2"/></g><path d="M78,56 Q100,66 116,74" fill="none" stroke="#94a3b8" stroke-width="2.5" marker-end="url(#${p}g)"/>`;
 s+=T(56,84,'endossomo','xs halo')+T(56,98,'tardio','xs halo');
 s+=lead(170,96,96,150)+T(92,154,'hidrolases','sm halo','end')+T(92,170,'ácidas','sm halo','end');
 s+=T(430,24,'citosol: pH ≈ 7,2','sm halo','end');
 return svg('0 0 440 214',s,'Lisossomo com pH perto de 5, mantido por uma bomba de prótons que gasta ATP; dentro, hidrolases ácidas cortam o material que chega do endossomo tardio');};

/* ---------- 7. Cadeia transportadora e ATP sintase ---------- */
F.cadeia=()=>{const p='cd';let s=`<defs>${lg(p+'1','#c4b5fd','#6d28d9')}${lg(p+'3','#93c5fd','#1d4ed8')}${lg(p+'4','#5eead4','#0f766e')}${lg(p+'f0','#cbd5e1','#475569')}${rg(p+'f1','#fed7aa','#ea580c')}${rg(p+'q','#fef08a','#ca8a04')}${rg(p+'c','#fecaca','#dc2626')}${seta(p+'h','#2563eb')}${seta(p+'e','#ca8a04')}${sombra(p+'sh')}</defs>`;
 s+=memH(0,460,112,34);
 s+=`<g filter="url(#${p}sh)">
  <rect x="44" y="96" width="50" height="66" rx="12" fill="url(#${p}1)" stroke="#4c1d95" stroke-width="1.5"/><rect x="56" y="150" width="26" height="40" rx="8" fill="url(#${p}1)" stroke="#4c1d95" stroke-width="1.5"/>
  <rect x="160" y="94" width="50" height="70" rx="12" fill="url(#${p}3)" stroke="#1e3a8a" stroke-width="1.5"/>
  <rect x="262" y="94" width="50" height="70" rx="12" fill="url(#${p}4)" stroke="#134e4a" stroke-width="1.5"/>
  <rect x="378" y="104" width="38" height="50" rx="8" fill="url(#${p}f0)" stroke="#334155" stroke-width="1.5"/>
  <rect x="393" y="154" width="8" height="20" fill="#64748b"/><ellipse cx="397" cy="194" rx="32" ry="22" fill="url(#${p}f1)" stroke="#9a3412" stroke-width="1.5"/>
  <circle cx="128" cy="129" r="9" fill="url(#${p}q)" stroke="#a16207"/><circle cx="236" cy="86" r="9" fill="url(#${p}c)" stroke="#991b1b"/></g>`;
 s+=TD(69,134,'I',16)+TD(185,134,'III',16)+TD(287,134,'IV',16)+TD(128,133,'Q',10)+TD(236,90,'c',10,'middle',800,'#fff');
 // elétrons
 s+=`<path d="M69,212 L69,176 M80,124 L118,128 M138,128 L160,128 M206,110 L226,92 M246,92 L266,110 M287,164 L287,198" fill="none" stroke="#ca8a04" stroke-width="2.6" stroke-dasharray="5 3" marker-end="url(#${p}e)"/>`;
 s+=T(69,230,'NADH → NAD⁺','sm halo')+T(287,214,'½ O₂ → H₂O','sm halo')+T(108,104,'e⁻','sm b halo');
 // prótons
 [[100,1],[216,1],[318,1]].forEach(([x])=>{s+=`<line x1="${x}" y1="196" x2="${x}" y2="58" stroke="#2563eb" stroke-width="3" marker-end="url(#${p}h)"/>`+T(x,48,'H⁺','b halo');});
 s+=`<line x1="430" y1="56" x2="430" y2="182" stroke="#2563eb" stroke-width="3" marker-end="url(#${p}h)"/>`+T(430,48,'H⁺','b halo');
 s+=T(397,236,'ADP + Pi → ATP','sm b halo')+T(397,252,'ATP sintase','xs halo');
 [[140,72],[176,64],[262,70],[350,66],[372,84]].forEach(([x,y])=>{s+=T(x,y,'H⁺','xs halo');});
 s+=T(6,22,'espaço intermembranar: muito H⁺','sm halo','start')+T(150,250,'matriz','sm halo');
 return svg('0 0 460 262',s,'Cadeia transportadora na membrana interna da mitocôndria: complexos I, III e IV passam elétrons do NADH até o oxigênio e bombeiam H⁺ para o espaço intermembranar; o H⁺ volta pela ATP sintase, que faz ATP');};

/* ---------- 8. Microtúbulo e proteínas motoras ---------- */
F.microtub=()=>{const p='mt';let s=`<defs>${rg(p+'a','#dcfce7','#4ade80')}${rg(p+'b','#86efac','#15803d')}${rg(p+'g','#fef9c3','#eab308')}${rg(p+'v','#ede9fe','#8b5cf6')}${seta(p+'s','var(--ink)')}${sombra(p+'sh')}</defs>`;
 const cy=118,R=27,x0=70,x1=360;
 const linhas=[-78,-52,-26,0,26,52,78].sort((a,b)=>Math.abs(b)-Math.abs(a));
 let tubo=`<rect x="${x0-6}" y="${cy-R-6}" width="${x1-x0+12}" height="${2*R+12}" rx="10" fill="#14532d" opacity=".18"/>`;
 linhas.forEach((th,ri)=>{const y=cy+R*Math.sin(th*Math.PI/180),k=Math.cos(th*Math.PI/180);const off=((th+78)/26)*2.2;
  for(let x=x0+off,i=0;x<=x1;x+=13,i++){const ponta=x>x1-34;const id=ponta?'g':(i%2?'b':'a');tubo+=`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="6.4" ry="${(4.2*k+1.6).toFixed(1)}" fill="url(#${p+id})" stroke="#14532d" stroke-width=".6" opacity="${(0.55+0.45*k).toFixed(2)}"/>`;}});
 s+=`<g filter="url(#${p}sh)">${tubo}</g>`;
 s+=`<rect x="28" y="${cy-9}" width="22" height="9" rx="3" fill="#475569"/><rect x="34" y="${cy-3}" width="9" height="22" rx="3" fill="#334155"/>`;
 s+=T(40,cy+44,'centrossomo','xs halo')+T(x0+52,cy+48,'ponta −','b halo','start')+T(x1+6,cy+5,'+','h halo','start')+T(x1-10,cy+48,'ponta + (com GTP)','sm halo','middle');
 // motores
 const motor=(x,cor)=>`<path d="M${x},62 C${x},72 ${x+2},80 ${x},86" fill="none" stroke="${cor}" stroke-width="3"/><path d="M${x},86 L${x-6},${cy-R-2} M${x},86 L${x+7},${cy-R-3}" stroke="${cor}" stroke-width="3" stroke-linecap="round"/><ellipse cx="${x-7}" cy="${cy-R-1}" rx="5" ry="3.5" fill="${cor}"/><ellipse cx="${x+8}" cy="${cy-R-2}" rx="5" ry="3.5" fill="${cor}"/>`;
 s+=ves(150,44,15,'url(#'+p+'v)')+motor(150,'#be185d')+ves(282,44,15,'url(#'+p+'v)')+motor(282,'#ea580c');
 s+=`<g style="stroke:var(--ink);fill:var(--ink)"><line x1="128" y1="20" x2="100" y2="20" stroke-width="2"/><path d="M92,20 l9,-5 v10z" stroke="none"/><line x1="304" y1="20" x2="332" y2="20" stroke-width="2"/><path d="M340,20 l-9,-5 v10z" stroke="none"/></g>`;
 s+=T(176,76,'dineína','sm halo','start')+T(104,40,'leva para −','xs halo','end')+T(308,76,'cinesina','sm halo','start')+T(332,40,'leva para +','xs halo','start');
 // dímero e corte
 s+=`<ellipse cx="72" cy="204" rx="11" ry="9" fill="url(#${p}a)" stroke="#14532d"/><ellipse cx="94" cy="204" rx="11" ry="9" fill="url(#${p}b)" stroke="#14532d"/>`+TD(72,208,'α',11)+TD(94,208,'β',11,'middle',800,'#fff');
 s+=T(112,200,'dímero de tubulina α + β','sm halo','start')+T(112,216,'(liga GTP)','xs halo','start');
 let corte='';for(let i=0;i<13;i++){const a=i/13*2*Math.PI;corte+=`<circle cx="${(390+17*Math.cos(a)).toFixed(1)}" cy="${(198+17*Math.sin(a)).toFixed(1)}" r="4.6" fill="url(#${p+(i%2?'b':'a')})" stroke="#14532d" stroke-width=".6"/>`;}
 s+=corte+T(390,234,'corte: 13 fileiras','xs halo');
 return svg('0 0 440 242',s,'Microtúbulo como tubo oco de dímeros de tubulina alfa e beta, com ponta menos no centrossomo e ponta mais com GTP; a dineína leva carga para a ponta menos e a cinesina para a ponta mais');};

/* ---------- 9. Filamento de actina: formas T e D ---------- */
F.actinaTD=()=>{const p='ac';let s=`<defs>${rg(p+'t','#fed7aa','#f97316')}${rg(p+'d','#fca5a5','#991b1b')}${seta(p+'s','#94a3b8')}${sombra(p+'sh')}</defs>`;
 const y=96;let f='';
 for(let i=0;i<22;i++){const x=70+i*14.2,top=i%2===0,yy=y+(top?-8:8);const T_=i>=16;f+=`<circle cx="${x.toFixed(1)}" cy="${yy.toFixed(1)}" r="9.5" fill="url(#${p+(T_?'t':'d')})" stroke="${T_?'#9a3412':'#7f1d1d'}" stroke-width="1"/>`+TD(x,yy+3.8,T_?'T':'D',10,'middle',800,T_?'#1f2937':'#fff');}
 s+=`<g filter="url(#${p}sh)">${f}</g>`;
 s+=`<circle cx="404" cy="52" r="9.5" fill="url(#${p}t)" stroke="#9a3412"/>`+TD(404,56,'T',10)+`<path d="M398,62 Q392,74 388,82" fill="none" stroke="#94a3b8" stroke-width="2.5" marker-end="url(#${p}s)"/>`;
 s+=`<circle cx="36" cy="52" r="9.5" fill="url(#${p}d)" stroke="#7f1d1d"/>`+TD(36,56,'D',10,'middle',800,'#fff')+`<path d="M60,84 Q50,72 44,64" fill="none" stroke="#94a3b8" stroke-width="2.5" marker-end="url(#${p}s)"/>`;
 s+=T(430,24,'ponta +: entra actina com ATP','sm halo','end')+T(10,24,'ponta −: sai actina com ADP','sm halo','start');
 s+=T(220,140,'Dentro do filamento o ATP vira ADP (forma D).','sm halo')+T(220,158,'A tubulina faz o mesmo com GTP e GDP.','sm halo');
 return svg('0 0 440 168',s,'Filamento de actina: na ponta mais entram subunidades com ATP, a forma T; ao longo do filamento o ATP vira ADP, a forma D, que sai pela ponta menos');};

/* ---------- 10. Filamento intermediário: da corda fina à corda grossa ---------- */
F.interm=()=>{const p='fi';let s=`<defs>${rg(p+'g','#bbf7d0','#16a34a')}</defs>`;
 const onda=(x1,x2,y,amp,fase,cor,w=3.2)=>{let d=`M${x1},${y+amp*Math.sin(fase)}`;for(let x=x1+4;x<=x2;x+=4)d+=` L${x},${(y+amp*Math.sin(fase+(x-x1)/7)).toFixed(1)}`;return `<path d="${d}" fill="none" stroke="${cor}" stroke-width="${w}" stroke-linecap="round"/>`;};
 const cab=(x,y)=>`<circle cx="${x}" cy="${y}" r="6.5" fill="url(#${p}g)" stroke="#14532d"/>`;
 const lin=[40,98,160,220];
 s+=T(10,lin[0]+5,'monômero','sm b halo','start')+T(10,lin[1]+5,'dímero','sm b halo','start')+T(10,lin[2]+5,'tetrâmero','sm b halo','start')+T(10,lin[3]-2,'filamento','sm b halo','start')+T(10,lin[3]+14,'(cerca de 10 nm)','xs halo','start');
 s+=onda(170,360,lin[0],3,0,'#16a34a')+cab(164,lin[0])+cab(366,lin[0]);
 s+=onda(170,360,lin[1],5,0,'#16a34a')+onda(170,360,lin[1],5,Math.PI,'#065f46')+cab(164,lin[1]-4)+cab(164,lin[1]+5)+cab(366,lin[1]-4)+cab(366,lin[1]+5);
 s+=onda(150,330,lin[2]-8,4,0,'#16a34a')+onda(150,330,lin[2]-8,4,Math.PI,'#065f46')+cab(144,lin[2]-8)+onda(200,380,lin[2]+8,4,1,'#16a34a')+onda(200,380,lin[2]+8,4,1+Math.PI,'#065f46')+cab(386,lin[2]+8);
 let corda='';const cores=['#16a34a','#065f46','#22c55e','#047857','#15803d','#4ade80','#166534','#10b981'];for(let k=0;k<8;k++)corda+=onda(140,428,lin[3],10,k*Math.PI/4,cores[k],3);
 s+=corda+T(300,lin[2]+32,'dois dímeros lado a lado, em sentidos opostos','xs halo');
 return svg('0 0 440 246',s,'Filamento intermediário: monômeros em forma de bastão se enrolam em dímeros, dois dímeros formam um tetrâmero em sentidos opostos, e muitos tetrâmeros trançados formam uma corda de cerca de 10 nanômetros');};

/* ---------- 11. Desmossomo de perto ---------- */
F.desmos=()=>{const p='dm';let s=`<defs>${lg(p+'pl','#64748b','#1e293b',1)}${sombra(p+'sh')}</defs>`;
 const fil=(lado)=>{let f='';const x0=lado<0?168:272;for(let k=0;k<4;k++){const y1=50+k*12,y2=170-k*12,ext=lado<0?20+k*6:420-k*6;f+=`<path d="M${ext},${y1-10} C${(ext+x0)/2},${y1} ${x0-lado*20},${(y1+y2)/2-20} ${x0},${(y1+y2)/2} C${x0-lado*20},${(y1+y2)/2+20} ${(ext+x0)/2},${y2} ${ext},${y2+10}" fill="none" stroke="${k%2?'#15803d':'#22c55e'}" stroke-width="3" stroke-linecap="round"/>`;}return f;};
 s+=fil(-1)+fil(1);
 s+=memV(182,26,196)+memV(244,26,196);
 s+=`<g filter="url(#${p}sh)"><rect x="160" y="60" width="18" height="110" rx="7" fill="url(#${p}pl)"/><rect x="262" y="60" width="18" height="110" rx="7" fill="url(#${p}pl)"/></g>`;
 for(let y=70;y<=160;y+=13){s+=`<path d="M196,${y} L226,${y+3}" stroke="#db2777" stroke-width="3" stroke-linecap="round"/><circle cx="226" cy="${y+3}" r="3.2" fill="#db2777"/><path d="M244,${y+6} L214,${y+3}" stroke="#9d174d" stroke-width="3" stroke-linecap="round"/><circle cx="214" cy="${y+3}" r="3.2" fill="#9d174d"/>`;}
 s+=T(10,18,'célula 1','sm b halo','start')+T(430,18,'célula 2','sm b halo','end');
 s+=lead(220,64,220,30)+T(220,22,'caderinas','sm halo');
 s+=lead(169,172,150,200)+T(150,214,'placa','sm halo')+lead(271,172,290,200)+T(290,214,'placa','sm halo');
 s+=lead(52,138,40,212)+T(10,230,'filamentos intermediários (queratina)','xs halo','start');
 s+=T(214,214,'membranas','xs halo');
 return svg('0 0 440 238',s,'Desmossomo: duas membranas vizinhas presas por caderinas no espaço entre as células; do lado de dentro, placas de proteína seguram filamentos intermediários de queratina');};
})();
