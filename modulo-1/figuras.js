/* Figuras em SVG do Módulo 1. Textos usam as variáveis CSS (tema claro e escuro); os objetos têm volume próprio. */
(function(){
const T=(x,y,s,c='',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" class="${c}">${s}</text>`;
const L=(x1,y1,x2,y2,c='ln',m='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${c}" ${m?`marker-end="url(#${m})"`:''}/>`;
const R=(x,y,w,h,c,rx=8)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" class="${c}"/>`;
const P=(d,c,m='')=>`<path d="${d}" class="${c}" ${m?`marker-end="url(#${m})"`:''}/>`;
const svg=(vb,body,label)=>`<svg viewBox="${vb}" role="img" aria-label="${label||''}" class="fg">${body}</svg>`;
const grad=(id,c)=>`<radialGradient id="${id}" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".18" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></radialGradient>`;
/* cores: [claro, escuro, texto] */
const ATOM={C:['#c9ced6','#5b6472','#fff'],N:['#8fc1ff','#2556b8','#fff'],O:['#ff9a9a','#c42e2e','#fff'],H:['#ffffff','#b9c0cc','#4a5260'],P:['#ffc27a','#d06a00','#fff'],S:['#fff27a','#c9a400','#5a4700'],
 Na:['#d6b8ff','#7a3fd0','#fff'],Cl:['#a8f0a0','#2f9a3a','#fff'],Cu:['#ffc79a','#b35a1f','#fff'],p:['#ff8f8f','#c93030','#fff'],n:['#b9c6d8','#5c6f8c','#fff'],e:['#c9a6ff','#6a3fc4','#fff'],
 A:['#ffd27a','#d98a00','#fff'],X:['#9be3ff','#1689b8','#fff'],G:['#e3e6ea','#8a929e','#fff']};
const defs=pf=>Object.keys(ATOM).map(k=>grad(pf+k,ATOM[k])).join('');
const bola=(x,y,r,el,pf,txt,sombra=true)=>{const c=ATOM[el];const t=txt===undefined?el:txt;
 return `${sombra?`<ellipse cx="${x+2}" cy="${y+r*0.92}" rx="${r*0.85}" ry="${r*0.26}" fill="#000" opacity=".13"/>`:''}<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${pf}${el})" stroke="${c[1]}" stroke-width="1"/><ellipse cx="${x-r*0.35}" cy="${y-r*0.4}" rx="${r*0.3}" ry="${r*0.17}" fill="#fff" opacity=".65" transform="rotate(-30 ${x-r*0.35} ${y-r*0.4})"/>${t?`<text x="${x}" y="${y+r*0.36}" text-anchor="middle" style="font:800 ${Math.round(Math.max(r*0.9,10))}px system-ui,sans-serif;fill:${c[2]}">${t}</text>`:''}`;};
const bast=(x1,y1,x2,y2,n=1)=>{const g=(a,b,c,d)=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="#5b6472" stroke-width="6" stroke-linecap="round"/><line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="#aab2be" stroke-width="2.4" stroke-linecap="round"/>`;
 if(n===1)return g(x1,y1,x2,y2);const dx=y2-y1,dy=x1-x2,m=Math.hypot(dx,dy)||1,o=n===2?4.5:7;let s='';const offs=n===2?[-o,o]:[-o,0,o];offs.forEach(k=>{s+=g(x1+dx/m*k,y1+dy/m*k,x2+dx/m*k,y2+dy/m*k);});return s;};
const chip=(x,y,w,h,txt,cor,cls='sm b')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h/2}" fill="${cor}" fill-opacity=".16" stroke="${cor}" stroke-width="1.5"/>`+T(x+w/2,y+h/2+5,txt,cls);
const seta=(x1,y1,x2,y2,cor='#6b7280',w=2.2)=>{const a=Math.atan2(y2-y1,x2-x1),h=9;return `<line x1="${x1}" y1="${y1}" x2="${x2-Math.cos(a)*4}" y2="${y2-Math.sin(a)*4}" stroke="${cor}" stroke-width="${w}" stroke-linecap="round"/><path d="M${x2} ${y2} L${x2-h*Math.cos(a-0.45)} ${y2-h*Math.sin(a-0.45)} L${x2-h*Math.cos(a+0.45)} ${y2-h*Math.sin(a+0.45)}Z" fill="${cor}"/>`;};
const eq=(x,y,w=34)=>`<path d="M${x} ${y-4} H${x+w} l-7 -5" stroke="#6b7280" stroke-width="2" fill="none"/><path d="M${x+w} ${y+4} H${x} l7 5" stroke="#6b7280" stroke-width="2" fill="none"/>`;
const nucleo=(cx,cy,np,nn,r,pf)=>{let s='';const tot=np+nn;const pts=[];for(let i=0;i<tot;i++){const a=i*2.4,d=r*0.95*Math.sqrt(i/tot);pts.push([cx+d*Math.cos(a),cy+d*Math.sin(a)]);}
 pts.sort((a,b)=>a[1]-b[1]);pts.forEach((p,i)=>{s+=bola(p[0],p[1],r*0.36,(i%tot)<np&&((i*7)%tot)<np?'p':((i*3)%2?'n':'p'),pf,'',false);});return s;};
/* núcleo com contagem exata de prótons e nêutrons */
const nucleoN=(cx,cy,np,nn,rr,pf)=>{const tot=np+nn,lst=[];let a=0,b=0;for(let i=0;i<tot;i++){if((i%2===0&&a<np)||b>=nn){lst.push('p');a++;}else{lst.push('n');b++;}}
 const pts=lst.map((t,i)=>{const ang=i*2.39996,d=rr*1.05*Math.sqrt((i+0.5)/tot)*Math.sqrt(tot)/2.2;return [cx+d*Math.cos(ang),cy+d*Math.sin(ang),t];});
 pts.sort((p,q)=>p[1]-q[1]);return pts.map(p=>bola(p[0],p[1],rr,p[2],pf,p[2]==='p'?'+':'',false)).join('');};
const nuvem=(cx,cy,r,id,cor='#8b5cf6')=>`<radialGradient id="${id}"><stop offset="0" stop-color="${cor}" stop-opacity=".55"/><stop offset=".5" stop-color="${cor}" stop-opacity=".22"/><stop offset="1" stop-color="${cor}" stop-opacity="0"/></radialGradient><circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${id})"/>`;
const agua=(x,y,ang,pf,r=13,rot=104.5)=>{/* O no centro, H em ang ± rot/2 */const a1=(ang-rot/2)*Math.PI/180,a2=(ang+rot/2)*Math.PI/180,d=r*1.25;
 const h1=[x+d*Math.cos(a1),y+d*Math.sin(a1)],h2=[x+d*Math.cos(a2),y+d*Math.sin(a2)];
 return {svg:bola(h1[0],h1[1],r*0.62,'H',pf,'',false)+bola(h2[0],h2[1],r*0.62,'H',pf,'',false)+bola(x,y,r,'O',pf,'',false),h1,h2};};
const pontinhos=(x1,y1,x2,y2)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#16a34a" stroke-width="3" stroke-dasharray="1 6" stroke-linecap="round"/>`;
const F={};

/* ================= T1 ================= */
F.zoom=()=>{const pf='zm';let s=`<defs>${defs(pf)}<linearGradient id="${pf}cub" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#c9d3e0"/></linearGradient></defs>`;
 /* grão de sal */
 s+=`<path d="M40 70 L80 52 L120 70 L80 88Z" fill="#fff" stroke="#9aa6b6"/><path d="M40 70 L80 88 L80 132 L40 114Z" fill="url(#${pf}cub)" stroke="#9aa6b6"/><path d="M80 88 L120 70 L120 114 L80 132Z" fill="#dfe6ef" stroke="#9aa6b6"/>`;
 s+=`<rect x="96" y="92" width="14" height="14" fill="none" stroke="#e11d48" stroke-width="2"/>`;
 s+=T(80,158,'grão de sal','sm b')+T(80,174,'cerca de 1 mm','xs');
 s+=`<path d="M110 92 L150 40 M110 106 L150 140" stroke="#e11d48" stroke-width="1.2" stroke-dasharray="4 3"/>`;
 /* rede de íons */
 s+=`<rect x="150" y="40" width="110" height="100" rx="10" style="fill:var(--bg2);stroke:#e11d48"/>`;
 for(let i=0;i<4;i++)for(let j=0;j<4;j++){const x=168+i*25,y=58+j*22;s+=(i+j)%2?bola(x,y,8,'Na',pf,'',false):bola(x,y,11,'Cl',pf,'',false);}
 s+=`<rect x="218" y="74" width="16" height="16" fill="none" stroke="#7c3aed" stroke-width="2"/>`;
 s+=T(205,158,'íons de sódio e cloro','sm b')+T(205,174,'milhões de vezes menor','xs');
 s+=`<path d="M234 74 L300 40 M234 90 L300 140" stroke="#7c3aed" stroke-width="1.2" stroke-dasharray="4 3"/>`;
 /* átomo */
 s+=`<rect x="300" y="40" width="110" height="100" rx="10" style="fill:var(--bg2);stroke:#7c3aed"/>`;
 s+=nuvem(355,90,46,pf+'nv')+bola(355,90,4,'p',pf,'',false);
 s+=T(355,158,'um átomo','sm b')+T(355,174,'núcleo no meio','xs');
 return svg('0 30 420 152',s,'Zoom num grão de sal: primeiro o cristal, depois a rede de íons de sódio e cloro, depois um único átomo com o núcleo no centro');};

F.modelos=()=>{const pf='md';let s=`<defs>${defs(pf)}<radialGradient id="${pf}pud" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#fff"/><stop offset=".2" stop-color="#ffc2c2"/><stop offset="1" stop-color="#e06666"/></radialGradient></defs>`;
 const W=84,cy=62;
 const nomes=[['Dalton','1808','maciço'],['Thomson','1897','pudim'],['Rutherford','1911','núcleo'],['Bohr','1913','degraus'],['Atual','hoje','nuvem']];
 nomes.forEach((n,i)=>{const cx=W*i+42;s+=`<rect x="${W*i+3}" y="6" width="${W-6}" height="146" rx="12" style="fill:var(--bg2);stroke:var(--line)"/>`;
  s+=T(cx,118,n[0],'sm b')+T(cx,133,n[1],'xs')+T(cx,147,n[2],'xs');});
 s+=bola(42,cy,26,'G',pf,'');
 s+=`<circle cx="126" cy="${cy}" r="27" fill="url(#${pf}pud)" stroke="#c94b4b"/>`;[[114,50],[134,46],[120,70],[140,66],[128,80],[110,64]].forEach(p=>{s+=`<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="#5b21b6"/><text x="${p[0]}" y="${p[1]+3}" text-anchor="middle" style="font:800 8px system-ui;fill:#fff">−</text>`;});
 s+=`<ellipse cx="210" cy="${cy}" rx="30" ry="12" fill="none" stroke="#9aa3b1" stroke-dasharray="3 3"/><ellipse cx="210" cy="${cy}" rx="30" ry="12" fill="none" stroke="#9aa3b1" stroke-dasharray="3 3" transform="rotate(60 210 ${cy})"/><ellipse cx="210" cy="${cy}" rx="30" ry="12" fill="none" stroke="#9aa3b1" stroke-dasharray="3 3" transform="rotate(-60 210 ${cy})"/>`+bola(210,cy,4.5,'p',pf,'',false)+bola(240,cy,3.5,'e',pf,'',false)+bola(195,cy-24,3.5,'e',pf,'',false);
 [12,21,30].forEach(r=>{s+=`<circle cx="294" cy="${cy}" r="${r}" fill="none" stroke="#d98a00" stroke-width="1.4" stroke-dasharray="2 3"/>`;});s+=bola(294,cy,4.5,'p',pf,'',false)+bola(306,cy,3.5,'e',pf,'',false)+bola(294,cy-21,3.5,'e',pf,'',false)+bola(270,cy+18,3.5,'e',pf,'',false);
 s+=nuvem(378,cy,36,pf+'nv')+bola(378,cy,3.5,'p',pf,'',false);
 return svg('0 0 420 156',s,'Cinco modelos do átomo: Dalton, bolinha maciça; Thomson, pudim de passas; Rutherford, núcleo pequeno e muito vazio; Bohr, níveis de energia; atual, nuvem de elétrons');};

F.estadio=()=>{const pf='es';let s=`<defs>${defs(pf)}<linearGradient id="${pf}arq" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e5e7eb"/><stop offset="1" stop-color="#9ca3af"/></linearGradient><linearGradient id="${pf}gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4ade80"/><stop offset="1" stop-color="#15803d"/></linearGradient></defs>`;
 s+=`<ellipse cx="210" cy="128" rx="190" ry="72" fill="url(#${pf}arq)" stroke="#6b7280"/><ellipse cx="210" cy="118" rx="168" ry="58" fill="#d1d5db" stroke="#9ca3af"/>`;
 for(let i=0;i<5;i++)s+=`<ellipse cx="210" cy="${118+i*1.5}" rx="${160-i*14}" ry="${54-i*5}" fill="none" stroke="#9ca3af" stroke-width=".8"/>`;
 s+=`<ellipse cx="210" cy="124" rx="92" ry="30" fill="url(#${pf}gr)" stroke="#166534"/><ellipse cx="210" cy="124" rx="16" ry="5" fill="none" stroke="#fff" stroke-width="1"/><line x1="210" y1="94" x2="210" y2="154" stroke="#fff" stroke-width="1"/>`;
 s+=`<circle cx="210" cy="124" r="3.2" fill="#2563eb" stroke="#fff" stroke-width=".8"/>`;
 s+=`<path d="M208 121 L150 30" stroke="var(--ink)" stroke-width="1.2"/>`+T(146,24,'núcleo: uma bolinha de gude','sm b','start');
 s+=T(16,214,'o estádio inteiro: a eletrosfera, onde ficam os elétrons','sm','start');
 return svg('0 8 420 214',s,'Um estádio visto de cima com uma bolinha de gude azul no centro do gramado representando o núcleo');};

F.particulas=()=>{const pf='pt';let s=`<defs>${defs(pf)}</defs>`;
 const it=[['p','+','próton','+1','núcleo','1'],['n','','nêutron','0','núcleo','1'],['e','−','elétron','−1','eletrosfera','1/1836']];
 s+=T(16,118,'carga','sm b','start')+T(16,140,'onde fica','sm b','start')+T(16,162,'massa','sm b','start');
 it.forEach((v,i)=>{const x=150+i*110;s+=bola(x,52,v[0]==='e'?11:26,v[0],pf,v[1])+T(x,98,v[2],'h')+T(x,118,v[3],'sm')+T(x,140,v[4],'sm')+T(x,162,v[5],'sm');});
 return svg('0 14 420 158',s,'Próton: carga +1, no núcleo, massa 1. Nêutron: carga 0, no núcleo, massa 1. Elétron: carga −1, na eletrosfera, massa cerca de 1/1836');};

F.isotopos=()=>{const pf='is';let s=`<defs>${defs(pf)}</defs>`;
 [[6,6,'¹²C'],[6,7,'¹³C'],[6,8,'¹⁴C']].forEach((v,i)=>{const x=70+i*140;s+=`<rect x="${x-62}" y="6" width="124" height="166" rx="14" style="fill:var(--bg2);stroke:var(--line)"/>`;
  s+=nucleoN(x,62,v[0],v[1],13,pf)+T(x,122,v[2],'h')+T(x,142,`${v[0]} prótons`,'sm')+T(x,160,`${v[1]} nêutrons`,'sm b');});
 return svg('0 0 420 178',s,'Isótopos do carbono: carbono 12 com 6 prótons e 6 nêutrons, carbono 13 com 7 nêutrons e carbono 14 com 8 nêutrons');};

F.ions=()=>{const pf='io';let s=`<defs>${defs(pf)}</defs>`;
 const at=(cx,cy,camadas,cor,el)=>{let g='';camadas.forEach((n,k)=>{const r=20+k*17;g+=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#9aa3b1" stroke-dasharray="2 3"/>`;for(let j=0;j<n;j++){const a=-Math.PI/2+j*2*Math.PI/Math.max(n,1)+k*0.3;g+=bola(cx+r*Math.cos(a),cy+r*Math.sin(a),4.2,'e',pf,'',false);}});return g+bola(cx,cy,11,el,pf,'');};
 s+=at(70,70,[2,8,1],'','Na');s+=`<circle cx="124" cy="70" r="7" fill="none" stroke="#e11d48" stroke-width="2"/>`;
 s+=seta(140,70,192,70,'#e11d48')+T(166,58,'perde 1 e⁻','xs');
 s+=at(270,70,[2,8],'','Na')+T(360,66,'Na⁺','h')+T(360,84,'cátion','sm');
 s+=at(70,200,[2,8,7],'','Cl');s+=bola(152,166,4.2,'e',pf,'',false);s+=seta(146,172,122,184,'#16a34a');
 s+=seta(140,200,192,200,'#16a34a')+T(166,188,'ganha 1 e⁻','xs');
 s+=at(270,200,[2,8,8],'','Cl')+T(360,196,'Cl⁻','h')+T(360,214,'ânion','sm');
 return svg('0 0 420 266',s,'O sódio, com 1 elétron na última camada, perde esse elétron e vira Na mais. O cloro, com 7 na última camada, ganha 1 elétron e vira Cl menos');};

/* ================= T2 ================= */
F.predio=()=>{const pf='pd';let s=`<defs>${defs(pf)}<linearGradient id="${pf}pr" x1="0" x2="1"><stop offset="0" stop-color="#f3e8ff"/><stop offset="1" stop-color="#e9d5ff"/></linearGradient></defs>`;
 const andares=[['1',['s']],['2',['s','p']],['3',['s','p','d']],['4',['s','p','d','f']]];
 const larg={s:34,p:60,d:80,f:104},cap={s:2,p:6,d:10,f:14};
 const y0=218,h=44;
 s+=`<rect x="40" y="${y0-h*4-10}" width="340" height="${h*4+10}" rx="10" fill="url(#${pf}pr)" stroke="#a855f7"/>`;
 andares.forEach((a,i)=>{const y=y0-(i+1)*h;let x=64;s+=(i?`<line x1="40" y1="${y+h}" x2="380" y2="${y+h}" stroke="#a855f7"/>`:'')+`<text x="54" y="${y+28}" text-anchor="middle" style="font:800 16px system-ui;fill:#5b21b6">${a[0]}</text>`;
  a[1].forEach(sub=>{const w=larg[sub];s+=`<rect x="${x}" y="${y+8}" width="${w}" height="${h-16}" rx="6" fill="#fff" stroke="#7c3aed"/>`+`<text x="${x+w/2}" y="${y+h/2+5}" text-anchor="middle" style="font:700 13px system-ui;fill:#5b21b6">${sub} (${cap[sub]})</text>`;x+=w+8;});});
 s+=seta(398,y0-6,398,y0-h*4,'#d97706')+`<text x="410" y="${y0-h*2}" text-anchor="middle" transform="rotate(-90 410 ${y0-h*2})" class="sm b">mais energia</text>`;
 s+=T(210,y0+20,'andar = nível · apartamento = subnível (lotação máxima)','sm');
 return svg('0 20 420 222',s,'Prédio de quatro andares. No andar 1 há o apartamento s; no 2, s e p; no 3, s, p e d; no 4, s, p, d e f. Lotação: s 2, p 6, d 10, f 14');};

F.orbitais=()=>{const pf='ob';let s=`<defs><radialGradient id="${pf}s" cx="38%" cy="32%" r="70%"><stop offset="0" stop-color="#fff"/><stop offset=".25" stop-color="#fca5a5"/><stop offset="1" stop-color="#dc2626"/></radialGradient><radialGradient id="${pf}p" cx="38%" cy="32%" r="70%"><stop offset="0" stop-color="#fff"/><stop offset=".25" stop-color="#93c5fd"/><stop offset="1" stop-color="#1d4ed8"/></radialGradient></defs>`;
 s+=`<ellipse cx="80" cy="150" rx="40" ry="8" fill="#000" opacity=".12"/><circle cx="80" cy="90" r="46" fill="url(#${pf}s)"/>`+T(80,176,'orbital s','sm b')+T(80,192,'uma esfera','xs');
 const lobo=(cx,cy,ang)=>`<g transform="rotate(${ang} ${cx} ${cy})"><ellipse cx="${cx}" cy="${cy-24}" rx="13" ry="23" fill="url(#${pf}p)"/><ellipse cx="${cx}" cy="${cy+24}" rx="13" ry="23" fill="url(#${pf}p)" opacity=".85"/></g>`;
 [['pz',0],['px',90],['py',35]].forEach((o,i)=>{const cx=200+i*80;s+=`<line x1="${cx-34}" y1="90" x2="${cx+34}" y2="90" stroke="#9aa3b1" stroke-width="1"/><line x1="${cx}" y1="44" x2="${cx}" y2="136" stroke="#9aa3b1" stroke-width="1"/>`+lobo(cx,90,o[1])+T(cx,160,o[0],'sm b');});
 s+=T(280,184,'subnível p: 3 orbitais em forma de haltere','xs');
 return svg('0 30 420 168',s,'Orbital s em forma de esfera e os três orbitais p, cada um em forma de haltere numa direção');};

F.pauling=()=>{let s='';const rows=[['1s'],['2s','2p'],['3s','3p','3d'],['4s','4p','4d','4f'],['5s','5p','5d','5f'],['6s','6p','6d'],['7s','7p']];
 const cx=(j)=>70+j*78,cy=(i)=>30+i*42;const pos={};rows.forEach((r,i)=>r.forEach((t,j)=>{pos[t]=[cx(j),cy(i)];}));
 const L_='spdf';const diags={};rows.forEach((r,i)=>r.forEach((t,j)=>{const k=(i+1)+j;(diags[k]=diags[k]||[]).push(t);}));
 Object.keys(diags).forEach(k=>{const d=diags[k].sort((a,b)=>L_.indexOf(b[1])-L_.indexOf(a[1]));const a=pos[d[0]],b=pos[d[d.length-1]];
  s+=seta(a[0]+16,a[1]-16,b[0]-22,b[1]+20,'#7c3aed',2);});
 Object.entries(pos).forEach(([t,p])=>{s+=`<rect x="${p[0]-19}" y="${p[1]-13}" width="38" height="26" rx="13" style="fill:var(--bg);stroke:#7c3aed;stroke-width:1.5"/>`+T(p[0],p[1]+5,t,'sm b');});
 s+=T(390,330,'1s → 2s → 2p → 3s → 3p → 4s → 3d → 4p → 5s…','sm b','end');
 return svg('0 0 420 342',s,'Diagrama de Linus Pauling com setas diagonais mostrando a ordem de preenchimento: 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p, 5s, 4d, 5p, 6s');};

F.valencia=()=>{let s='';const E=[['C','6','1s²','2s² 2p²','4'],['H','1','','1s¹','1'],['O','8','1s²','2s² 2p⁴','6'],['N','7','1s²','2s² 2p³','5'],['P','15','1s² 2s² 2p⁶','3s² 3p³','5'],['S','16','1s² 2s² 2p⁶','3s² 3p⁴','6']];
 const cor={C:'#5b6472',H:'#6b7280',O:'#c42e2e',N:'#2556b8',P:'#d06a00',S:'#a37f00'};
 s+=T(40,18,'átomo','xs')+T(232,18,'configuração (valência em destaque)','xs')+T(388,18,'valência','xs');
 E.forEach((e,i)=>{const y=30+i*44;s+=`<rect x="6" y="${y}" width="408" height="38" rx="10" style="fill:var(--bg2);stroke:var(--line)"/>`;
  s+=`<text x="40" y="${y+26}" text-anchor="middle" style="font:800 20px system-ui;fill:${cor[e[0]]}"><tspan font-size="11" dy="-1">${e[1]}</tspan>${e[0]}</text>`;
  s+=T(214,y+24,e[2],'sm','end');s+=`<rect x="220" y="${y+7}" width="${e[3].length*8.6+12}" height="24" rx="6" fill="#fbbf24" fill-opacity=".28" stroke="#d97706"/>`+T(226,y+24,e[3],'sm b','start');
  s+=`<circle cx="388" cy="${y+19}" r="14" fill="${cor[e[0]]}"/><text x="388" y="${y+25}" text-anchor="middle" style="font:800 15px system-ui;fill:#fff">${e[4]}</text>`;});
 return svg('0 0 420 296',s,'Configuração eletrônica de C, H, O, N, P e S com a camada de valência destacada: carbono 4, hidrogênio 1, oxigênio 6, nitrogênio 5, fósforo 5 e enxofre 6 elétrons de valência');};

/* ================= T3 ================= */
F.compartilha=()=>{const pf='cp';let s=`<defs>${defs(pf)}<radialGradient id="${pf}nv"><stop offset="0" stop-color="#a78bfa" stop-opacity=".55"/><stop offset="1" stop-color="#a78bfa" stop-opacity="0"/></radialGradient></defs>`;
 s+=`<circle cx="50" cy="70" r="36" fill="url(#${pf}nv)"/>`+bola(50,70,18,'H',pf)+bola(80,70,5,'e',pf,'',false);
 s+=`<circle cx="160" cy="70" r="36" fill="url(#${pf}nv)"/>`+bola(160,70,18,'H',pf)+bola(130,70,5,'e',pf,'',false);
 s+=T(105,128,'cada H entra com 1 elétron','sm');
 s+=seta(206,70,246,70,'#6b7280');
 s+=`<ellipse cx="330" cy="70" rx="72" ry="40" fill="url(#${pf}nv)"/>`+bola(300,70,18,'H',pf)+bola(360,70,18,'H',pf)+bola(330,62,5,'e',pf,'',false)+bola(330,78,5,'e',pf,'',false);
 s+=T(330,128,'o par fica entre os dois: H–H','sm b');
 return svg('0 20 420 120',s,'Dois átomos de hidrogênio, cada um com um elétron, se aproximam e compartilham o par de elétrons, formando a molécula H2');};

F.lewis=()=>{let s='';const dot=(x,y,c='#2563eb')=>`<circle cx="${x}" cy="${y}" r="4.2" fill="${c}"/>`;
 const at=(cx,el,cor,pos,faz)=>{let g=`<text x="${cx}" y="88" text-anchor="middle" style="font:800 40px system-ui;fill:${cor}">${el}</text>`;
  const P_={t:[[0,-30]],b:[[0,28]],l:[[-28,0]],r:[[28,0]],tt:[[-7,-30],[7,-30]],bb:[[-7,28],[7,28]]};
  pos.forEach(p=>P_[p].forEach(d=>{g+=dot(cx+d[0],74+d[1]);}));
  return g+T(cx,140,faz,'sm b');};
 s+=at(55,'C','#5b6472',['t','b','l','r'],'faz 4')+at(160,'H','#6b7280',['r'],'faz 1')+at(260,'O','#c42e2e',['tt','bb','l','r'],'faz 2')+at(360,'N','#2556b8',['tt','b','l','r'],'faz 3');
 s+=T(210,170,'cada ponto sem par é uma ligação que falta','xs');
 return svg('0 26 420 152',s,'Representação de Lewis: carbono com 4 elétrons isolados, faz 4 ligações; hidrogênio com 1, faz 1; oxigênio com 2 pares e 2 isolados, faz 2; nitrogênio com 1 par e 3 isolados, faz 3');};

F.metano3d=()=>{const pf='mt';let s=`<defs>${defs(pf)}</defs>`;const c=[160,110];
 const H=[[160,30],[90,150],[235,160],[200,128]];
 s+=bast(c[0],c[1],H[3][0],H[3][1])+bola(H[3][0],H[3][1],16,'H',pf);
 [0,1,2].forEach(i=>{s+=bast(c[0],c[1],H[i][0],H[i][1]);});
 s+=bola(c[0],c[1],26,'C',pf);[0,1,2].forEach(i=>{s+=bola(H[i][0],H[i][1],18,'H',pf);});
 s+=T(290,60,'4 ligações C–H','sm b','start')+T(290,78,'iguais','sm','start')+T(290,96,'ângulo de 109,5°','sm','start');
 return svg('0 6 420 186',s,'Metano em bolas e bastões: um carbono no centro ligado a quatro hidrogênios que apontam para os cantos de um tetraedro');};

F.ligmult=()=>{const pf='lm';let s=`<defs>${defs(pf)}</defs>`;
 const row=(y,n,a,b,nome,par)=>{let g=bast(120,y,200,y,n)+bola(120,y,20,a,pf)+bola(200,y,20,b,pf);g+=T(20,y+5,nome,'sm b','start')+T(250,y+5,par,'sm','start');return g;};
 s+=row(40,1,'C','C','simples','1 par · 2 elétrons')+row(100,2,'C','O','dupla','2 pares · 4 elétrons')+row(160,3,'C','N','tripla','3 pares · 6 elétrons');
 return svg('0 10 420 180',s,'Ligação simples C–C com um par, dupla C=O com dois pares e tripla C≡N com três pares de elétrons');};

F.representa=()=>{let s='';const bx=(x,t)=>`<rect x="${x}" y="6" width="132" height="168" rx="12" style="fill:var(--bg2);stroke:var(--line)"/>`+T(x+66,190,t,'sm b');
 s+=bx(4,'completa')+bx(144,'condensada')+bx(284,'em linhas');
 /* completa */
 const H=(x,y)=>T(x,y,'H','sm b');
 s+=T(36,96,'C','h')+T(76,96,'C','h')+T(108,96,'O','h b1t')+T(126,96,'H','sm b');
 s+=L(42,91,68,91,'bd')+L(83,91,100,91,'bd')+L(115,91,120,91,'bd');
 s+=H(36,58)+L(36,64,36,80,'bd')+H(36,132)+L(36,100,36,118,'bd')+H(12,96)+L(18,91,28,91,'bd');
 s+=H(76,58)+L(76,64,76,80,'bd')+H(76,132)+L(76,100,76,118,'bd');
 /* condensada */
 s+=T(210,96,'H₃C–CH₂–OH','h');s+=T(210,124,'(ou CH₃CH₂OH)','xs');
 /* linhas */
 s+=`<polyline points="306,110 338,88 370,110" fill="none" stroke="var(--ink)" stroke-width="2.5"/>`+L(370,110,386,100,'bd')+T(398,100,'OH','sm b b1t');
 s+=`<circle cx="306" cy="110" r="7" fill="none" stroke="#d97706" stroke-width="2"/><circle cx="338" cy="88" r="7" fill="none" stroke="#d97706" stroke-width="2"/>`;
 s+=T(350,146,'cada ponta e cotovelo','xs')+T(350,160,'é um carbono','xs');
 return svg('0 0 420 198',s,'O etanol em três formas: estrutural completa com todos os H, condensada H3C–CH2–OH e em linhas, em que cada ponta é um carbono e os H dos carbonos ficam ocultos');};

/* ================= T4 ================= */
F.cabo=()=>{const pf='cb';let s=`<defs>${defs(pf)}</defs>`;
 const linha=(y,a,b,ra,rb,px,titulo,sub)=>{let g=`<path d="M${80} ${y} C150 ${y+8} 270 ${y+8} 340 ${y}" stroke="#a16207" stroke-width="5" fill="none"/>`;
  g+=bola(60,y,ra,a,pf)+bola(360,y,rb,b,pf)+bola(px-7,y+4,5,'e',pf,'',false)+bola(px+7,y+4,5,'e',pf,'',false);
  g+=T(210,y-26,titulo,'sm b')+T(210,y+34,sub,'xs');return g;};
 s+=linha(52,'C','C',22,22,210,'C–C: forças iguais','o par fica no meio · apolar');
 s+=linha(150,'C','O',22,26,300,'C–O: o O puxa mais','o par vai para perto do O · polar');
 s+=seta(392,150,412,150,'#c42e2e');
 return svg('0 14 420 182',s,'Cabo de guerra: na ligação C–C o par de elétrons fica no meio; na ligação C–O o oxigênio puxa mais e o par fica perto dele');};

F.eletroneg=()=>{const pf='en';let s=`<defs>${defs(pf)}<linearGradient id="${pf}gr" x1="0" x2="1"><stop offset="0" stop-color="#e5e7eb"/><stop offset="1" stop-color="#ef4444"/></linearGradient></defs>`;
 s+=`<rect x="20" y="96" width="380" height="14" rx="7" fill="url(#${pf}gr)"/>`;
 const x=v=>20+(v-1.9)/(3.6-1.9)*380;
 [['H',2.1,-1],['P',2.1,1],['S',2.5,-1],['C',2.5,1],['N',3.0,0],['O',3.5,0]].forEach(e=>{const xx=x(e[1])+e[2]*16;s+=bola(xx,64,15,e[0],pf)+`<line x1="${x(e[1])}" y1="88" x2="${x(e[1])}" y2="118" stroke="var(--ink)" stroke-width="1.5"/>`;});
 [2.1,2.5,3.0,3.5].forEach(v=>{s+=T(x(v),136,String(v).replace('.',','),'sm');});
 s+=T(20,160,'puxa menos','sm b','start')+T(400,160,'puxa mais','sm b','end');
 return svg('0 30 420 140',s,'Escala de eletronegatividade: hidrogênio e fósforo 2,1; enxofre e carbono 2,5; nitrogênio 3,0; oxigênio 3,5');};

F.geometria=()=>{const pf='gm';let s=`<defs>${defs(pf)}</defs>`;
 s+=bast(70,80,130,80,2)+bast(130,80,190,80,2)+bola(70,80,20,'O',pf)+bola(130,80,18,'C',pf)+bola(190,80,20,'O',pf);
 s+=seta(110,124,52,124,'#c42e2e')+seta(150,124,208,124,'#c42e2e');
 s+=T(130,154,'CO₂: puxadas iguais e opostas','sm b')+T(130,172,'se anulam · apolar','sm');
 s+=T(70,52,'δ−','sm b')+T(130,52,'δ+','sm b')+T(190,52,'δ−','sm b');
 const w=agua(320,74,90,pf,22);s+=bast(320,74,w.h1[0],w.h1[1])+bast(320,74,w.h2[0],w.h2[1])+w.svg;
 s+=T(320,44,'δ−','sm b')+T(w.h1[0]+20,w.h1[1]+16,'δ+','sm b')+T(w.h2[0]-20,w.h2[1]+16,'δ+','sm b');
 s+=seta(320,146,320,112,'#c42e2e',3);
 s+=T(320,154,'H₂O: dobrada','sm b')+T(320,172,'sobra um polo · polar','sm');
 return svg('0 30 420 152',s,'O CO2 é reto e as duas ligações polares se anulam: molécula apolar. A água é dobrada e as forças não se anulam: molécula polar');};

/* ================= T5 ================= */
F.doador=()=>{const pf='dd';let s=`<defs>${defs(pf)}</defs>`;
 s+=`<rect x="6" y="6" width="200" height="172" rx="14" style="fill:var(--bg2);stroke:#d97706"/>`+T(106,30,'doadores','h')+T(106,48,'H preso a O ou N','xs');
 s+=`<rect x="214" y="6" width="200" height="172" rx="14" style="fill:var(--bg2);stroke:#2563eb"/>`+T(314,30,'aceptores','h')+T(314,48,'O ou N com par livre','xs');
 const halo=(x,y)=>`<circle cx="${x}" cy="${y}" r="18" fill="#fbbf24" opacity=".35"/>`;
 s+=halo(130,86)+bast(84,86,130,86)+bola(84,86,17,'O',pf)+bola(130,86,12,'H',pf)+T(170,91,'–OH','sm b','start');
 s+=halo(130,140)+bast(84,140,130,140)+bola(84,140,17,'N',pf)+bola(130,140,12,'H',pf)+T(170,145,'–NH','sm b','start');
 const par=(x,y)=>`<circle cx="${x-5}" cy="${y}" r="3.6" fill="#2563eb"/><circle cx="${x+5}" cy="${y}" r="3.6" fill="#2563eb"/>`;
 s+=bast(254,86,300,86,2)+bola(254,86,16,'C',pf)+bola(300,86,17,'O',pf)+par(300,62)+T(350,91,'C=O','sm b','start');
 s+=bast(254,140,300,140)+bola(254,140,16,'C',pf)+bola(300,140,17,'N',pf)+par(300,116)+T(350,145,'–N–','sm b','start');
 return svg('0 0 420 184',s,'Doadores de ligação de hidrogênio: grupos O–H e N–H. Aceptores: C=O e nitrogênio, com par de elétrons livre');};

F.redeagua=()=>{const pf='ra';let s=`<defs>${defs(pf)}</defs>`;
 const c=agua(210,130,90,pf,20);
 const viz=[[110,60,87],[315,70,98],[110,210,141],[320,205,34]];
 /* centro doa para as duas de baixo, recebe das duas de cima */
 let body='';const ws=viz.map(v=>agua(v[0],v[1],v[2],pf,17));
 body+=pontinhos(c.h2[0],c.h2[1],viz[2][0]+12,viz[2][1]-10)+pontinhos(c.h1[0],c.h1[1],viz[3][0]-14,viz[3][1]-10);
 body+=pontinhos(ws[0].h1[0],ws[0].h1[1],196,116)+pontinhos(ws[1].h2[0],ws[1].h2[1],224,116);
 s+=body+ws.map(w=>w.svg).join('')+c.svg;
 s+=T(210,256,'cada água: até 4 ligações de hidrogênio','sm b');
 return svg('0 20 420 246',s,'Uma molécula de água no centro fazendo quatro ligações de hidrogênio, pontilhadas, com quatro águas vizinhas');};

/* ================= T6 ================= */
F.forcas=()=>{const pf='fc';let s=`<defs>${defs(pf)}</defs>`;
 const box=(x,t,sub)=>`<rect x="${x}" y="6" width="132" height="148" rx="14" style="fill:var(--bg2);stroke:var(--line)"/>`+T(x+66,124,t,'sm b')+T(x+66,142,sub,'xs');
 s+=box(4,'íon','carga inteira')+box(144,'molécula polar','δ+ e δ− fixos')+box(284,'molécula apolar','sem polos fixos');
 s+=bola(70,62,26,'Na',pf,'+');
 const w=agua(210,64,90,pf,22);s+=bast(210,64,w.h1[0],w.h1[1])+bast(210,64,w.h2[0],w.h2[1])+w.svg+T(210,40,'δ−','sm b')+T(184,104,'δ+','sm b')+T(236,104,'δ+','sm b');
 s+=`<ellipse cx="350" cy="64" rx="44" ry="28" fill="#d1d5db" stroke="#6b7280"/><ellipse cx="336" cy="52" rx="16" ry="7" fill="#fff" opacity=".6"/>`+`<text x="350" y="70" text-anchor="middle" style="font:700 13px system-ui;fill:#374151">C e H</text>`;
 return svg('0 0 420 160',s,'Um íon tem carga inteira; uma molécula polar como a água tem cargas parciais fixas; uma molécula apolar não tem polos fixos');};

F.ionica=()=>{const pf='ic';let s=`<defs>${defs(pf)}</defs>`;
 s+=bola(60,60,24,'Na',pf,'+')+bola(160,60,30,'Cl',pf,'−')+seta(92,46,124,46,'#16a34a')+seta(126,74,92,74,'#16a34a')+T(110,116,'opostos se atraem','sm b');
 s+=bola(280,60,24,'Na',pf,'+')+bola(360,60,24,'Na',pf,'+')+seta(252,60,230,60,'#dc2626')+seta(388,60,410,60,'#dc2626')+T(320,116,'iguais se repelem','sm b');
 return svg('0 20 420 110',s,'Íons de carga oposta, Na mais e Cl menos, se atraem. Dois íons positivos se repelem');};

F.hidratacao=()=>{const pf='hd';let s=`<defs>${defs(pf)}</defs>`;
 const anel=(cx,cy,ion,txt,paraDentro)=>{let g='';for(let k=0;k<6;k++){const a=k*60;const r=62;const x=cx+r*Math.cos(a*Math.PI/180),y=cy+r*Math.sin(a*Math.PI/180);
   /* O virado para o centro (cátion): H para fora; ânion: H para dentro */
   const w=agua(x,y,paraDentro?a+180:a,pf,13);g+=w.svg;}
  return g+bola(cx,cy,ion==='Na'?20:26,ion,pf,txt);};
 s+=anel(100,96,'Na','+',false)+anel(320,96,'Cl','−',true);
 s+=T(100,186,'Na⁺: O (δ−) virado para ele','sm b')+T(320,186,'Cl⁻: H (δ+) virado para ele','sm b');
 return svg('0 20 420 176',s,'Íon sódio cercado por seis águas com o oxigênio voltado para ele; íon cloreto cercado por águas com os hidrogênios voltados para ele');};

F.induzido=()=>{const pf='id';let s=`<defs>${defs(pf)}<linearGradient id="${pf}ind" x1="0" x2="1"><stop offset="0" stop-color="#93c5fd"/><stop offset=".55" stop-color="#e5e7eb"/><stop offset="1" stop-color="#fca5a5"/></linearGradient></defs>`;
 s+=`<ellipse cx="320" cy="54" rx="56" ry="28" fill="#e5e7eb" stroke="#6b7280"/>`+`<text x="320" y="60" text-anchor="middle" style="font:700 14px system-ui;fill:#1f2937">apolar</text>`+T(320,100,'sozinha: elétrons espalhados','xs');
 s+=bola(70,170,22,'Na',pf,'+')+`<ellipse cx="200" cy="170" rx="56" ry="28" fill="url(#${pf}ind)" stroke="#6b7280"/>`;
 s+=`<g transform="rotate(180 200 170)"></g>`;
 s+=`<text x="166" y="176" text-anchor="middle" style="font:700 16px system-ui;fill:#1f2937">δ−</text>`+`<text x="236" y="176" text-anchor="middle" style="font:700 16px system-ui;fill:#1f2937">δ+</text>`;
 s+=pontinhos(94,170,140,170);
 s+=T(300,160,'perto do íon,','sm','start')+T(300,178,'os elétrons','sm','start')+T(300,196,'se deslocam:','sm','start')+T(300,214,'polo passageiro','sm','start');
 s+=T(140,226,'íon-dipolo induzido','sm b');
 return svg('0 20 420 214',s,'Uma molécula apolar sozinha tem elétrons espalhados. Perto de um íon positivo, os elétrons se deslocam para o lado do íon, criando um polo passageiro: íon-dipolo induzido');};

F.oleo=()=>{const pf='ol';let s=`<defs><radialGradient id="${pf}o" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#fff"/><stop offset=".2" stop-color="#fde68a"/><stop offset="1" stop-color="#d97706"/></radialGradient><linearGradient id="${pf}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfdbfe"/><stop offset="1" stop-color="#60a5fa"/></linearGradient></defs>`;
 s+=`<rect x="6" y="6" width="170" height="150" rx="14" fill="url(#${pf}w)" opacity=".7"/><rect x="244" y="6" width="170" height="150" rx="14" fill="url(#${pf}w)" opacity=".7"/>`;
 [[40,40],[120,50],[60,110],[140,120],[95,82]].forEach(p=>{s+=`<circle cx="${p[0]}" cy="${p[1]}" r="21" fill="none" stroke="#1e3a8a" stroke-width="1.6" stroke-dasharray="3 3"/><circle cx="${p[0]}" cy="${p[1]}" r="13" fill="url(#${pf}o)"/>`;});
 s+=`<circle cx="329" cy="81" r="44" fill="none" stroke="#1e3a8a" stroke-width="1.6" stroke-dasharray="3 3"/><circle cx="329" cy="81" r="35" fill="url(#${pf}o)"/>`;
 s+=seta(186,81,234,81,'#6b7280');
 s+=T(91,178,'gotas soltas: muita água','sm b')+T(91,194,'presa em volta','xs')+T(329,178,'gotas juntas: menos água','sm b')+T(329,194,'presa, mais estável','xs');
 return svg('0 0 420 200',s,'Gotas de óleo espalhadas na água, cada uma com uma camada de água organizada em volta; depois, as gotas juntas numa só, com menos água presa');};

/* ================= T7 ================= */
F.passe=()=>{const pf='ps';let s=`<defs>${defs(pf)}</defs>`;
 s+=`<ellipse cx="80" cy="70" rx="50" ry="34" fill="#fecaca" stroke="#dc2626"/>`+`<text x="80" y="76" text-anchor="middle" style="font:700 16px system-ui;fill:#1f2937">ácido</text>`;
 s+=`<ellipse cx="340" cy="70" rx="50" ry="34" fill="#bfdbfe" stroke="#2563eb"/>`+`<text x="340" y="76" text-anchor="middle" style="font:700 16px system-ui;fill:#1f2937">base</text>`;
 s+=`<path d="M126 52 Q210 -6 294 52" stroke="#d97706" stroke-width="2.5" fill="none" stroke-dasharray="6 5"/>`+seta(284,44,296,54,'#d97706');
 s+=bola(210,24,16,'H',pf,'H⁺');
 s+=T(80,126,'doa o H⁺','sm b')+T(340,126,'recebe o H⁺','sm b');
 return svg('0 0 420 136',s,'O ácido passa um próton H mais para a base, como quem passa uma bola');};

F.parconj=()=>{const pf='pc';let s=`<defs>${defs(pf)}</defs>`;
 const acet=(ox,comH)=>{let g=bast(ox,70,ox+44,70)+bast(ox+44,70,ox+66,38,2)+bast(ox+44,70,ox+70,98);
  g+=bola(ox,70,18,'C',pf,'CH₃')+bola(ox+44,70,16,'C',pf)+bola(ox+66,38,15,'O',pf)+bola(ox+70,98,15,'O',pf,comH?'':'−');
  if(comH)g+=bast(ox+70,98,ox+98,108)+bola(ox+98,108,10,'H',pf);return g;};
 s+=acet(30,true)+T(84,150,'ácido acético','sm b')+T(84,166,'(protonado, HA)','xs');
 s+=eq(150,74,40);
 s+=acet(222,false)+T(270,150,'acetato','sm b')+T(270,166,'(base conjugada, A⁻)','xs');
 s+=T(334,78,'+','h')+bola(370,74,14,'H',pf,'H⁺');
 return svg('0 14 420 160',s,'Ácido acético, com o H na carboxila, em equilíbrio com acetato, sem o H e com carga negativa, mais um próton');};

F.autoion=()=>{const pf='ai';let s=`<defs>${defs(pf)}</defs>`;
 const a1=agua(40,70,90,pf,18),a2=agua(120,70,90,pf,18);s+=a1.svg+T(80,76,'+','h')+a2.svg;
 s+=eq(170,74,40);
 const h3=agua(260,74,90,pf,18);s+=h3.svg+bola(260,48,11,'H',pf,'')+T(260,128,'H₃O⁺','sm b')+T(260,144,'hidrônio','xs');
 s+=T(310,80,'+','h');
 s+=bola(360,74,18,'O',pf,'−')+bola(382,60,11,'H',pf,'')+T(366,128,'OH⁻','sm b')+T(366,144,'hidróxido','xs');
 s+=T(80,128,'água + água','sm b');
 return svg('0 30 420 124',s,'Duas moléculas de água trocam um próton e formam um íon hidrônio e um íon hidróxido');};

/* ================= T8 ================= */
F.escalaph=()=>{let s=`<defs><linearGradient id="phg" x1="0" x2="1"><stop offset="0" stop-color="#dc2626"/><stop offset=".3" stop-color="#f59e0b"/><stop offset=".5" stop-color="#22c55e"/><stop offset=".75" stop-color="#2563eb"/><stop offset="1" stop-color="#7c3aed"/></linearGradient></defs>`;
 const x=v=>20+v/14*380;
 s+=`<rect x="20" y="82" width="380" height="22" rx="11" fill="url(#phg)"/>`;
 for(let v=0;v<=14;v+=2)s+=`<text x="${x(v)+(v===0?9:v===14?-11:0)}" y="98" text-anchor="middle" style="font:800 12px system-ui;fill:#fff;paint-order:stroke;stroke:rgba(0,0,0,.35);stroke-width:2px">${v}</text>`;
 const it=[[1.5,'suco gástrico',-1],[2.2,'limão',1],[5,'café',-1],[7,'água pura',1],[7.4,'sangue',-1],[10,'sabão',1],[12.5,'água sanitária',-1]];
 it.forEach(t=>{const xx=x(t[0]);if(t[2]<0){s+=`<line x1="${xx}" y1="80" x2="${xx}" y2="60" stroke="var(--ink)" stroke-width="1.4"/>`+T(xx,54,t[1],'sm','middle');}else{s+=`<line x1="${xx}" y1="106" x2="${xx}" y2="134" stroke="var(--ink)" stroke-width="1.4"/>`+T(xx,150,t[1],'sm','middle');}});
 s+=T(20,24,'ácido: muito H₃O⁺','sm b','start')+T(400,24,'básico: pouco H₃O⁺','sm b','end');
 return svg('0 4 420 156',s,'Escala de pH de 0 a 14: suco gástrico 1,5, limão 2, café 5, água pura 7, sangue 7,4, sabão 10, água sanitária 12,5');};

F.curvapka=()=>{let s='';const ox=50,oy=190,w=340,h=150;const x0=0,x1=6;/* pH de pKa−3 a pKa+3 */
 const X=v=>ox+(v-x0)/(x1-x0)*w,Y=f=>oy-h*f;
 s+=`<rect x="${X(2)}" y="${oy-h-6}" width="${X(4)-X(2)}" height="${h+6}" fill="#22c55e" opacity=".14"/>`+T((X(2)+X(4))/2,oy-h-12,'faixa do tampão (pKa ± 1)','xs');
 let d='';for(let i=0;i<=90;i++){const v=x0+(x1-x0)*i/90,f=1/(1+Math.pow(10,3-v));d+=(i?'L':'M')+X(v).toFixed(1)+' '+Y(f).toFixed(1);}s+=`<path d="${d}" fill="none" stroke="#7c3aed" stroke-width="3.5"/>`;
 s+=L(ox,oy,ox+w+8,oy,'ax','ak')+L(ox,oy,ox,oy-h-14,'ax','ak');
 s+=`<line x1="${X(3)}" y1="${oy}" x2="${X(3)}" y2="${Y(0.5)}" stroke="#d97706" stroke-dasharray="4 3" stroke-width="1.5"/><line x1="${ox}" y1="${Y(0.5)}" x2="${X(3)}" y2="${Y(0.5)}" stroke="#d97706" stroke-dasharray="4 3" stroke-width="1.5"/><circle cx="${X(3)}" cy="${Y(0.5)}" r="5" fill="#d97706"/>`;
 s+=T(X(3),oy+18,'pKa','sm b')+T(X(2),oy+18,'pKa−1','xs')+T(X(4),oy+18,'pKa+1','xs')+T(ox-6,Y(0.5)+4,'50%','xs','end')+T(ox-6,Y(1)+4,'100%','xs','end')+T(ox-6,oy+4,'0%','xs','end');
 s+=T(ox+w/2,oy+36,'pH','sm b')+T(X(0.9),Y(0.86),'predomina HA','sm b')+T(X(5.1),Y(0.14),'predomina A⁻','sm b');
 s+=`<text x="14" y="${oy-h/2}" text-anchor="middle" class="xs" transform="rotate(-90 14 ${oy-h/2})">% desprotonada (A⁻)</text>`;
 return svg('0 20 420 214',s,'Curva da porcentagem de moléculas desprotonadas em função do pH: abaixo do pKa predomina a forma protonada, no pKa são 50%, acima predomina a forma desprotonada; a faixa do tampão vai de pKa menos 1 a pKa mais 1');};

F.gangorra=()=>{const pf='gg';let s=`<defs>${defs(pf)}</defs>`;
 const g=(cx,ang,t1,t2,bigL)=>{let o=`<path d="M${cx-10} 132 L${cx+10} 132 L${cx} 112Z" fill="#9ca3af" stroke="#4b5563"/>`;
  o+=`<g transform="rotate(${ang} ${cx} 110)"><rect x="${cx-60}" y="106" width="120" height="8" rx="4" fill="#a16207"/>`+(bigL===null?bola(cx-44,92,14,'A',pf,'HA')+bola(cx+44,92,14,'X',pf,'A⁻'):bola(cx-44,bigL?88:94,bigL?17:11,'A',pf,'HA')+bola(cx+44,bigL?94:88,bigL?11:17,'X',pf,'A⁻'))+`</g>`;
  return o+T(cx,160,t1,'sm b')+T(cx,178,t2,'xs');};
 s+=g(70,-14,'pH < pKa','ganha HA',true)+g(210,0,'pH = pKa','metade e metade',null)+g(350,14,'pH > pKa','ganha A⁻',false);
 return svg('0 50 420 136',s,'Três gangorras: com pH menor que o pKa pesa o lado HA; com pH igual ao pKa fica equilibrada; com pH maior que o pKa pesa o lado A menos');};

/* ================= T9 ================= */
F.esponja=()=>{const pf='ej';let s=`<defs>${defs(pf)}</defs>`;
 s+=`<rect x="140" y="30" width="140" height="110" rx="18" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>`+T(210,24,'tampão','sm b');
 [[170,62,'A'],[205,58,'X'],[240,66,'A'],[175,104,'X'],[212,100,'A'],[248,108,'X']].forEach(b=>{s+=bola(b[0],b[1],14,b[2],pf,b[2]==='A'?'HA':'A⁻');});
 s+=bola(40,60,13,'H',pf,'H⁺')+seta(58,60,150,96,'#dc2626')+T(56,26,'entra ácido','sm b')+T(56,96,'A⁻ + H⁺ → HA','xs');
 s+=bola(382,60,15,'O',pf,'OH⁻')+seta(362,62,274,74,'#2563eb')+T(366,26,'entra base','sm b')+T(366,104,'HA + OH⁻ →','xs')+T(366,118,'A⁻ + H₂O','xs');
 s+=T(210,166,'o pH varia pouco','sm b');
 return svg('0 6 420 170',s,'O tampão tem as formas HA e A menos. Quando entra ácido, A menos segura o H mais. Quando entra base, HA libera H mais para neutralizar o OH menos. O pH varia pouco');};

F.faixas=()=>{let s='';const x=v=>110+v/14*290;
 s+=L(110,206,404,206,'ax');for(let v=0;v<=14;v+=2)s+=L(x(v),206,x(v),212,'ax')+T(x(v),228,String(v),'xs');
 const it=[['hialurônico',3.0,'#0ea5e9'],['cítrico',3.1,'#f59e0b'],['',4.7,'#f59e0b'],['',6.4,'#f59e0b'],['pantotênico',4.3,'#22c55e'],['cafeico',4.62,'#a855f7'],['carbônico',6.4,'#ef4444'],['úrico',5.8,'#64748b'],['',10.85,'#64748b']];
 let row=-1,last='';it.forEach(t=>{if(t[0]){row++;last=t[0];s+=T(102,30+row*24,t[0],'sm','end');}const y=20+row*24;
  s+=`<rect x="${x(t[1]-1)}" y="${y}" width="${x(t[1]+1)-x(t[1]-1)}" height="14" rx="7" fill="${t[2]}" opacity=".75"/><circle cx="${x(t[1])}" cy="${y+7}" r="3" fill="#fff"/>`;});
 s+=`<line x1="${x(7.4)}" y1="12" x2="${x(7.4)}" y2="206" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="4 3"/>`+T(x(7.4)+4,196,'sangue 7,4','xs','start');
 s+=T(255,246,'pH','sm b');
 return svg('0 6 420 246',s,'Faixas de tamponamento de cada ácido, de pKa menos 1 a pKa mais 1: hialurônico 2 a 4; cítrico 2,1 a 4,1, 3,7 a 5,7 e 5,4 a 7,4; pantotênico 3,3 a 5,3; cafeico 3,62 a 5,62; carbônico 5,4 a 7,4; úrico 4,8 a 6,8 e 9,85 a 11,85. Uma linha marca o pH do sangue, 7,4');};

F.bicarb=()=>{const pf='bc';let s=`<defs>${defs(pf)}</defs>`;const dk=(x,y,t,sz=12)=>`<text x="${x}" y="${y}" text-anchor="middle" style="font:800 ${sz}px system-ui;fill:#1f2937">${t}</text>`;
 s+=bast(14,96,32,96,2)+bast(32,96,50,96,2)+bola(14,96,9,'O',pf,'')+bola(32,96,8,'C',pf,'')+bola(50,96,9,'O',pf,'');s+=T(32,126,'CO₂','sm b');
 s+=T(68,101,'+','h');const w=agua(92,92,90,pf,11);s+=w.svg+T(92,126,'H₂O','sm b');
 s+=eq(114,100,32)+T(130,70,'anidrase','xs')+T(130,84,'carbônica','xs');
 s+=bola(184,96,24,'G',pf,'')+dk(184,100,'H₂CO₃')+T(184,138,'ácido','xs')+T(184,152,'carbônico','xs');
 s+=eq(216,100,32)+T(232,84,'pKa 6,4','xs');
 s+=bola(270,96,12,'H',pf,'')+dk(270,100,'H⁺',10)+T(294,101,'+','h')+bola(340,96,28,'X',pf,'')+dk(340,100,'HCO₃⁻',13)+T(340,142,'bicarbonato','xs');
 s+=seta(32,82,32,40,'#2563eb')+T(44,40,'o pulmão elimina o CO₂','sm b','start');
 s+=seta(392,96,392,150,'#7c3aed')+T(404,170,'o rim ajusta o HCO₃⁻','sm b','end');
 return svg('0 20 420 160',s,'CO2 mais água formam ácido carbônico, pela anidrase carbônica; o ácido carbônico, de pKa 6,4, solta H mais e bicarbonato. O pulmão elimina CO2 e o rim ajusta o bicarbonato');};

F.respira=()=>{let s='';const linha=(y,txt,itens,cor)=>{let g=T(10,y+5,txt,'sm b','start');itens.forEach((t,i)=>{const x=150+i*90;g+=chip(x-40,y-14,80,28,t,cor,'sm b');if(i)g+=seta(x-48,y,x-42,y,'#6b7280');});return g;};
 s+=linha(40,'respirar pouco',['CO₂ ↑','H⁺ ↑','pH ↓'],'#dc2626')+T(240,76,'acidose respiratória (afogamento, parada)','xs');
 s+=linha(120,'respirar muito',['CO₂ ↓','H⁺ ↓','pH ↑'],'#2563eb')+T(240,156,'alcalose respiratória (hiperventilação)','xs');
 return svg('0 16 420 150',s,'Respirar pouco: CO2 sobe, H mais sobe, pH cai, acidose respiratória. Respirar muito: CO2 cai, H mais cai, pH sobe, alcalose respiratória');};

/* ================= T10 ================= */
F.eletrons=()=>{const pf='el';let s=`<defs>${defs(pf)}</defs>`;
 s+=`<ellipse cx="80" cy="66" rx="58" ry="36" fill="#bfdbfe" stroke="#2563eb"/>`+`<text x="80" y="62" text-anchor="middle" style="font:700 14px system-ui;fill:#1f2937">antioxidante</text>`+`<text x="80" y="80" text-anchor="middle" style="font:400 12px system-ui;fill:#1f2937">(ácido cafeico)</text>`;
 s+=`<ellipse cx="340" cy="66" rx="58" ry="36" fill="#fecaca" stroke="#dc2626"/>`+`<text x="340" y="62" text-anchor="middle" style="font:700 14px system-ui;fill:#1f2937">oxidante</text>`+`<text x="340" y="80" text-anchor="middle" style="font:400 12px system-ui;fill:#1f2937">(radical livre)</text>`;
 s+=bola(190,52,9,'e',pf,'−')+bola(226,52,9,'e',pf,'−')+seta(146,70,272,70,'#7c3aed',2.5);
 s+=T(80,126,'perde e⁻: oxida','sm b')+T(340,126,'ganha e⁻: reduz','sm b');
 return svg('0 20 420 116',s,'O antioxidante perde elétrons e se oxida; o oxidante ganha esses elétrons e se reduz');};

F.noxconta=()=>{const pf='nx';let s=`<defs>${defs(pf)}</defs>`;
 const c=[200,100];
 s+=bast(c[0],c[1],110,100)+bast(c[0],c[1],250,46,2)+bast(c[0],c[1],262,140)+bast(262,140,302,156);
 s+=bola(110,100,20,'C',pf)+bola(c[0],c[1],22,'C',pf)+bola(250,46,18,'O',pf)+bola(262,140,18,'O',pf)+bola(302,156,11,'H',pf);
 s+=chip(130,62,44,24,'0','#6b7280')+chip(252,72,44,24,'+2','#dc2626')+chip(196,140,44,24,'+1','#dc2626');
 s+=T(330,52,'C=O: +2','sm','start')+T(330,72,'C–OH: +1','sm','start')+T(330,92,'C–C: 0','sm','start')+`<line x1="330" y1="102" x2="410" y2="102" stroke="var(--ink)"/>`+T(330,122,'nox = +3','h','start');
 return svg('0 20 420 160',s,'Carbono de uma carboxila: a dupla com O vale mais 2, a ligação com OH vale mais 1 e a ligação com o carbono vizinho vale 0. Nox igual a mais 3');};

F.noxescada=()=>{let s='';const it=[['CH₄','metano',-4],['CH₃OH','metanol',-2],['HCHO','formaldeído',0],['HCOOH','ácido fórmico',2],['CO₂','gás carbônico',4]];
 it.forEach((t,i)=>{const x=10+i*82,y=170-i*32;s+=`<rect x="${x}" y="${y}" width="78" height="${210-y}" rx="8" fill="${['#93c5fd','#a5b4fc','#d1d5db','#fca5a5','#f87171'][i]}" opacity=".85"/>`+`<text x="${x+39}" y="${y+24}" text-anchor="middle" style="font:800 17px system-ui;fill:#111827">${t[2]>0?'+':''}${t[2]}</text>`+T(x+39,y-22,t[0],'sm b')+T(x+39,y-8,t[1],'xs');});
 s+=T(14,232,'mais reduzido (muito H)','sm b','start')+T(406,232,'mais oxidado (muito O)','sm b','end');
 return svg('0 0 420 240',s,'Escada do nox do carbono: metano menos 4, metanol menos 2, formaldeído 0, ácido fórmico mais 2, gás carbônico mais 4');};

/* ================= T11 ================= */
F.lerprova=()=>{const pf='lp';let s=`<defs>${defs(pf)}</defs>`;
 s+=`<rect x="20" y="40" width="200" height="96" rx="18" fill="#9ca3af" fill-opacity=".14" stroke="#6b7280" stroke-dasharray="5 4"/>`;
 s+=`<ellipse cx="300" cy="86" rx="66" ry="44" fill="#fbbf24" fill-opacity=".18" stroke="#d97706" stroke-dasharray="5 4"/>`;
 s+=bast(70,96,170,76)+bast(170,76,268,96)+bast(268,96,322,80);
 s+=bola(70,96,22,'C',pf,'CH₃')+bola(170,76,22,'C',pf,'CH₂')+bola(268,96,20,'O',pf)+bola(322,80,12,'H',pf);
 s+=T(268,134,'δ−','sm b')+T(334,64,'δ+','sm b')+T(196,108,'δ+','sm b');
 s+=T(120,158,'apolar: dispersão','sm b')+T(120,174,'com óleos','sm')+T(300,158,'polar: doa e aceita','sm b')+T(300,174,'ligação de H','sm');
 return svg('0 30 420 152',s,'O etanol lido pelo roteiro: o grupo OH é polar, doador e aceptor de ligação de hidrogênio; a parte CH3–CH2 é apolar e interage com óleos por dispersão');};

window.FIG=F;
})();
