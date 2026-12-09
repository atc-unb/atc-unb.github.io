/* Figuras em SVG do Módulo 2. Cores vêm das variáveis CSS, então funcionam no tema claro e no escuro. */
(function(){
const T=(x,y,s,c='',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" class="${c}">${s}</text>`;
const L=(x1,y1,x2,y2,c='ln',m='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${c}" ${m?`marker-end="url(#${m})"`:''}/>`;
const R=(x,y,w,h,c,rx=8)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" class="${c}"/>`;
const C=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" class="${c}"/>`;
const P=(d,c,m='')=>`<path d="${d}" class="${c}" ${m?`marker-end="url(#${m})"`:''}/>`;
const svg=(vb,body,label)=>`<svg viewBox="${vb}" role="img" aria-label="${label||''}" class="fg">${body}</svg>`;

/* Gráfico: f(x) devolve y entre 0 e 1 (x no domínio [x0,x1]). */
function curva(f,x0,x1,ox,oy,w,h,cls,n=80){let d='';for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=f(x);d+=(i?'L':'M')+(ox+w*i/n).toFixed(1)+' '+(oy-h*Math.min(Math.max(y,0),1.05)).toFixed(1);}return P(d,'cv '+cls);}
function eixos(ox,oy,w,h,xl,yl){return L(ox,oy,ox+w+8,oy,'ax','ak')+L(ox,oy,ox,oy-h-10,'ax','ak')+T(ox+w/2,oy+34,xl,'sm')+`<text x="16" y="${oy-h/2}" text-anchor="middle" class="sm" transform="rotate(-90 16 ${oy-h/2})">${yl}</text>`;}

const F={};
/* ---------- Ilustrações (trilha 1) ---------- */
const FAM={ap:['#ffb25b','#e07b12'],ar:['#c79bf2','#7b3fc4'],po:['#7fe0a5','#1f9d55'],pos:['#7fb8ff','#2563c9'],neg:['#ff8f8f','#c93030']};
const grad=(id,c)=>`<radialGradient id="${id}" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".18" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></radialGradient>`;
const defsFam=pfx=>Object.keys(FAM).map(k=>grad(pfx+k,FAM[k])).join('');
const conta=(x,y,r,fam,txt,pfx)=>`<ellipse cx="${x+2}" cy="${y+r*0.95}" rx="${r*0.9}" ry="${r*0.28}" fill="#000" opacity=".13"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#${pfx}${fam})" stroke="${FAM[fam][1]}" stroke-width="1"/><ellipse cx="${x-r*0.35}" cy="${y-r*0.42}" rx="${r*0.32}" ry="${r*0.18}" fill="#fff" opacity=".7" transform="rotate(-30 ${x-r*0.35} ${y-r*0.42})"/>${txt?`<text x="${x}" y="${y+r*0.36}" text-anchor="middle" style="font:800 ${Math.round(r*1.05)}px system-ui,sans-serif;fill:#fff;paint-order:stroke;stroke:${FAM[fam][1]};stroke-width:2px">${txt}</text>`:''}`;



/* ---------- Aminoácidos ---------- */
F.aa=()=>svg('0 0 420 250',
 `${R(192,100,36,36,'hlz',8)}
  ${T(210,125,'C','h')}${T(210,166,'H','h')}${L(210,131,210,150,'bd')}
  ${L(196,120,142,120,'bd')}${T(108,125,'H₃N⁺','h b1t')}
  ${L(224,120,278,120,'bd')}${T(310,125,'COO⁻','h b3t')}
  ${L(210,108,210,70,'bd')}${C(210,52,20,'blob2')}${T(210,58,'R','h b2t')}
  ${T(100,148,'grupo α-amino','xs')}${T(316,148,'grupo α-carboxil','xs')}${T(270,48,'cadeia lateral','sm b','start')}${T(270,64,'muda em cada um','xs','start')}
  ${T(214,216,'carbono α (quiral, exceto na glicina)','sm b')}${T(214,236,'em pH 7,4 o aminoácido livre é um zwitterion (+ e − ao mesmo tempo)','xs')}`,
 'Estrutura geral de um aminoácido');

F.grupos=()=>{const pf='gr';const G=[['ap','Alifáticos apolares','Gly · Ala · Val* · Pro · Leu* · Ile* · Met*'],['ar','Aromáticos','Phe* · Tyr · Trp*'],['po','Polares não carregados','Ser · Thr* · Cys · Asn · Gln'],['pos','Carregados positivamente','Lys* · Arg · His*'],['neg','Carregados negativamente','Asp · Glu']];
 let s=`<defs>${defsFam(pf)}</defs>`;G.forEach((g,i)=>{const y=8+i*56;s+=`<rect x="8" y="${y}" width="404" height="48" rx="12" fill="${FAM[g[0]][0]}" fill-opacity=".18" stroke="${FAM[g[0]][1]}" stroke-width="1.5"/>`+conta(34,y+24,13,g[0],'',pf)+T(58,y+21,g[1],'sm b','start')+T(58,y+39,g[2],'sm','start');});
 s+=T(210,300,'* essenciais: precisam vir da alimentação (9 ao todo)','sm');
 return svg('0 0 420 310',s,'As cinco famílias de aminoácidos');};

F.peptidica=()=>svg('0 0 440 250',
 `${R(150,80,84,56,'hlz',10)}
  ${T(30,124,'H₃N⁺','sm b b1t')}${L(56,114,82,96,'bd')}
  ${T(96,96,'C','b')}${L(96,82,96,56,'bd')}${T(96,48,'R₁','b b2t')}${T(118,100,'H','xs')}
  ${L(106,96,150,114,'bd')}${T(162,124,'C','b')}${L(160,130,160,162,'bd')}${L(166,130,166,162,'bd')}${T(163,180,'O','b')}
  ${L(172,118,212,96,'bd')}${T(222,96,'N','b')}${L(222,82,222,62,'bd')}${T(222,56,'H','b')}
  ${L(232,96,272,114,'bd')}${T(284,124,'C','b')}${L(284,130,284,160,'bd')}${T(284,178,'R₂','b b2t')}${T(304,128,'H','xs')}
  ${L(294,114,330,96,'bd')}${T(356,100,'COO⁻','sm b b3t')}
  ${T(194,24,'ligação peptídica','sm b','middle')}${T(194,40,'(amida)','xs')}
  ${T(40,206,'N-terminal','sm b b1t')}${T(356,206,'C-terminal','sm b b3t')}
  ${T(220,238,'condensação: α-carboxil de um + α-amino do outro, sai uma H₂O','xs')}`,
 'Ligação peptídica num dipeptídeo');

/* ---------- Estrutura ---------- */
F.desnat=()=>{let s='';
 s+=P('M30 120 C10 70 60 40 100 60 C140 80 150 40 170 80 C190 130 140 170 100 160 C70 152 46 162 30 120Z','blob1');
 let d='M54 100';for(let i=0;i<3;i++)d+=' q6 -12 12 0 q6 12 12 0';s+=P(d,'cv cv1');s+=L(70,134,130,134,'cv cv3','ak');
 s+=T(100,196,'forma nativa','sm b')+T(100,212,'funciona','xs');
 s+=L(186,110,244,110,'ln','ak')+T(215,92,'calor, pH,','xs')+T(215,128,'etanol, ureia','xs');
 s+=P('M258 110 q10 -30 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0','cv cvm');
 s+=T(330,196,'desnaturada','sm b')+T(330,212,'perde a forma e a função','xs');
 s+=T(210,246,'a sequência (estrutura primária) continua igual','xs');
 return svg('0 0 420 256',s,'Desnaturação');};

/* ---------- Ligantes ---------- */
F.ajuste=()=>{let s='';
 s+=P('M20 70 h25 l10 20 l10 -20 h25 v44 h-70z','blob1')+T(55,140,'sítio livre','xs');
 s+=`<polygon points="120,44 140,44 130,64" class="blob3"/>`+T(130,34,'ligante','xs');
 s+=L(160,80,196,80,'ln','ak');
 s+=P('M210 70 h24 l1 0 l10 20 l10 -20 h1 h24 v44 h-70z','blob1')+`<polygon points="235,62 255,62 245,82" class="blob3"/>`+P('M226 68 q8 2 10 10 M264 68 q-8 2 -10 10','ln');
 s+=T(245,140,'a proteína muda de forma','xs')+T(245,154,'e abraça o ligante','xs');
 s+=T(210,190,'ajuste induzido (Koshland, 1958): o sítio se molda ao ligante','xs');
 s+=T(210,206,'muitas interações fracas e não covalentes dão a especificidade','xs');
 return svg('0 0 420 216',s,'Ajuste induzido');};

/* ---------- Hemoglobina ---------- */
const hill=(p,p50,n)=>Math.pow(p,n)/(Math.pow(p50,n)+Math.pow(p,n));
F.hbcurva=()=>{const ox=84,oy=210,w=314,h=170;let s=eixos(ox,oy,w,h,'pO₂ (mmHg)','saturação (%)');
 s+=L(ox,oy-h,ox+w,oy-h,'gd')+T(ox-6,oy-h+4,'100','xs','end')+T(ox-6,oy-h/2+4,'50','xs','end');
 s+=curva(p=>hill(p,2.8,1),0,100,ox,oy,w,h,'cv2');s+=curva(p=>hill(p,26,2.8),0,100,ox,oy,w,h,'cv3');
 const xt=ox+w*0.35,xp=ox+w;s+=L(xt,oy,xt,oy-h,'gd')+T(xt,oy+16,'tecidos','xs')+T(xp,oy+16,'pulmões','xs','end');
 s+=T(ox+60,oy-h-4,'mioglobina (hipérbole)','sm b b2t','start')+T(ox+w*0.52,oy-h*0.52,'hemoglobina','sm b b3t','start')+T(ox+w*0.52,oy-h*0.52+16,'(sigmoide)','xs','start');
 return svg('0 0 420 260',s,'Curva de saturação da mioglobina e da hemoglobina');};

F.bohr=()=>{const ox=84,oy=210,w=314,h=170;let s=eixos(ox,oy,w,h,'pO₂ (mmHg)','saturação (%)');
 s+=L(ox,oy-h,ox+w,oy-h,'gd');
 s+=curva(p=>hill(p,20,2.8),0,100,ox,oy,w,h,'cv1');s+=curva(p=>hill(p,34,2.8),0,100,ox,oy,w,h,'cv3');
 s+=T(ox+6,oy-h-8,'pH 7,6 (pulmão): mais afinidade, pega O₂','xs b b1t','start');
 s+=T(ox+w*0.5,oy-h*0.36,'pH 7,2 (tecido)','sm b b3t','start')+T(ox+w*0.5,oy-h*0.36+16,'H⁺, CO₂ e 2,3-BPG','xs','start')+T(ox+w*0.5,oy-h*0.36+30,'menos afinidade, solta O₂','xs','start');
 s+=L(ox+w*0.26,oy-h*0.5,ox+w*0.4,oy-h*0.5,'ln','ak');
 return svg('0 0 420 260',s,'Efeito Bohr');};

F.tr=()=>{let s='';
 [[40,50],[90,50],[40,100],[90,100]].forEach(p=>{s+=R(p[0],p[1],42,42,'blob3',4);});
 s+=T(86,170,'estado T (tenso)','sm b')+T(86,186,'desoxi · baixa afinidade','xs');
 s+=L(162,96,250,96,'ln','ak')+L(250,112,162,112,'ln','ak')+T(206,86,'+ O₂','xs')+T(206,134,'− O₂','xs');
 [[290,70],[340,70],[290,120],[340,120]].forEach(p=>{s+=C(p[0],p[1],22,'blob1')+T(p[0],p[1]+4,'O₂','xs b');});
 s+=T(316,170,'estado R (relaxado)','sm b')+T(316,186,'oxi · alta afinidade','xs');
 s+=T(210,222,'cada O₂ que entra facilita o próximo: ligação cooperativa','xs');
 return svg('0 0 420 232',s,'Estados T e R da hemoglobina');};

/* ---------- Enzimas ---------- */
F.energia=()=>{let s='';const ox=50,oy=230;
 s+=L(ox,oy,ox+350,oy,'ax','ak')+L(ox,oy,ox,20,'ax','ak')+T(ox+175,oy+22,'andamento da reação','sm')+`<text x="20" y="130" text-anchor="middle" class="sm" transform="rotate(-90 20 130)">energia livre</text>`;
 s+=P('M60 150 C120 150 140 40 200 40 C260 40 280 196 390 196','cv cvm');
 s+=P('M60 150 C120 150 150 106 200 106 C250 106 280 196 390 196','cv cv2');
 s+=T(74,142,'S','sm b','start')+T(380,188,'P','sm b','end');
 s+=L(206,150,206,44,'ln dsh','ak')+T(212,80,'Ea','sm b','start');
 s+=L(188,150,188,110,'cv cv2','ak')+T(182,140,'Ea','sm b b2t','end')+L(66,36,86,36,'cv cvm')+T(92,40,'sem enzima','xs','start')+L(66,56,86,56,'cv cv2')+T(92,60,'com enzima','xs','start');
 s+=L(340,150,340,192,'ln dsh','ak')+T(346,176,'ΔG','xs b','start');
 s+=L(60,150,350,150,'gd');
 return svg('0 0 420 260',s,'Diagrama de energia com e sem enzima');};

F.es=()=>{let s='';const enz=(x,c='blob1')=>P(`M${x} 70 h60 v40 h-60 v-12 h14 v-16 h-14z`,c);
 s+=enz(10)+T(40,130,'E','sm b');s+=C(100,82,11,'blob3')+T(100,130,'S','sm b');
 s+=L(118,90,140,90,'ln','ak');
 s+=enz(150)+C(162,90,9,'blob3')+T(180,130,'ES','sm b');
 s+=L(220,90,242,90,'ln','ak');
 s+=enz(252)+`<polygon points="256,82 270,82 263,98" class="blob4"/>`+T(282,130,'EP','sm b');
 s+=L(322,90,344,90,'ln','ak');
 s+=enz(350)+T(380,130,'E + P','sm b');
 s+=T(210,24,'E + S ⇌ ES → EP → E + P','h');
 s+=T(210,170,'a enzima sai igual: não é consumida','xs')+T(210,186,'o sítio ativo é onde o substrato se liga e reage','xs');
 return svg('0 0 420 196',s,'Complexos ES e EP');};

const mmf=(km,vm)=>x=>vm*x/(km+x);
F.mm=()=>{const ox=84,oy=210,w=314,h=170;let s=eixos(ox,oy,w,h,'[S]','velocidade (v₀)');
 s+=L(ox,oy-h*0.9,ox+w,oy-h*0.9,'gd')+T(ox-6,oy-h*0.9+4,'Vmax','xs b','end');
 s+=L(ox,oy-h*0.45,ox+w*0.15,oy-h*0.45,'gd')+T(ox-6,oy-h*0.45+4,'Vmax/2','xs b','end');
 s+=L(ox+w*0.15,oy-h*0.45,ox+w*0.15,oy,'gd')+T(ox+w*0.15,oy+16,'KM','xs b');
 s+=curva(mmf(1.5,0.9),0,10,ox,oy,w,h,'cv1');
 s+=T(ox+w*0.45,oy-h*0.32,'KM baixo = alta afinidade','xs','start');
 return svg('0 0 420 260',s,'Curva de Michaelis-Menten');};

const reta=(xi,ox,oy,yi,c,xm=400,ymin=24)=>{const m=(oy-yi)/(ox-xi);let x2=xm,y2=oy-m*(xm-xi);if(y2<ymin){y2=ymin;x2=xi+(oy-ymin)/m;}return L(xi,oy,x2.toFixed(1),y2.toFixed(1),'cv '+c);};
F.lb=()=>{const ox=150,oy=190;let s='';
 s+=L(20,oy,400,oy,'ax','ak')+L(ox,236,ox,20,'ax','ak')+T(392,oy+18,'1/[S]','sm','end')+T(ox+8,30,'1/v₀','sm','start');
 s+=reta(70,ox,oy,140,'cv1');
 s+=C(70,oy,5,'blob3')+T(70,oy+22,'−1/KM','xs b b3t');
 s+=C(ox,140,5,'blob2')+T(ox-10,136,'1/Vmax','xs b b2t','end');
 s+=T(300,232,'Lineweaver-Burk: a reta dupla-recíproca','xs');
 return svg('0 0 420 244',s,'Gráfico de Lineweaver-Burk');};

F.iniblb=()=>{const ox=170,oy=190;let s='';
 s+=L(20,oy,410,oy,'ax','ak')+L(ox,236,ox,14,'ax','ak')+T(404,oy+18,'1/[S]','xs','end')+T(ox+6,22,'1/v₀','xs','start');
 s+=reta(100,ox,oy,150,'cv1');s+=reta(130,ox,oy,150,'cv2');s+=reta(100,ox,oy,110,'cv3');s+=reta(47.5,ox,oy,120,'cvm');
 const lg=(y,c,t)=>L(20,y-4,38,y-4,'cv '+c)+T(44,y,t,'xs','start');
 s+=lg(34,'cv1','sem inibidor')+lg(50,'cv2','competitiva')+lg(66,'cv3','não competitiva')+lg(82,'cvm','incompetitiva');
 s+=T(214,234,'competitiva cruza no eixo y; não competitiva, no eixo x','xs');
 return svg('0 0 420 244',s,'Inibidores no gráfico de Lineweaver-Burk');};

F.inibcurvas=()=>{const ox=84,oy=210,w=314,h=170;let s=eixos(ox,oy,w,h,'[S]','velocidade (v₀)');
 s+=curva(mmf(1,0.92),0,10,ox,oy,w,h,'cv1');s+=curva(mmf(4,0.92),0,10,ox,oy,w,h,'cv2');s+=curva(mmf(1,0.5),0,10,ox,oy,w,h,'cv3');
 const lg=(y,c,t,u)=>L(ox+w*0.5,y-4,ox+w*0.5+18,y-4,'cv '+c)+T(ox+w*0.5+24,y,t,'xs b','start')+T(ox+w*0.5+24,y+13,u,'xs','start');
 s+=lg(oy-46,'cv1','sem inibidor','')+lg(oy-31,'cv2','competitiva','')+lg(oy-16,'cv3','não competitiva','');
 return svg('0 0 420 260',s,'Curvas com inibidores');};

F.inibsitio=()=>{let s='';const enz=(x,y)=>P(`M${x} ${y} h64 v44 h-64 v-14 h16 v-16 h-16z`,'blob1');
 const pan=(x,y,t,a,b)=>R(x,y,202,138,'b0 bx',12)+T(x+101,y+22,t,'sm b')+T(x+101,y+110,a,'xs')+T(x+101,y+126,b,'xs');
 const tri=(x,y)=>`<polygon points="${x},${y} ${x+14},${y} ${x+7},${y+14}" class="blob3"/>`;
 s+=pan(4,4,'Competitiva','ocupa o sítio ativo','S fica de fora')+enz(60,40)+tri(61,55)+T(52,66,'I','xs b b3t','end')+C(156,62,9,'blob4')+T(156,84,'S','xs b');
 s+=pan(214,4,'Não competitiva','liga em outro sítio','S até entra, mas não reage')+enz(280,40)+C(326,38,9,'blob3')+T(326,42,'I','xs b')+C(290,62,7,'blob4');
 s+=pan(4,150,'Incompetitiva','só liga no complexo ES','ES + I → ESI travado')+enz(60,186)+C(70,208,7,'blob4')+C(106,184,9,'blob3')+T(106,188,'I','xs b');
 s+=pan(214,150,'Irreversível','ligação covalente','a enzima fica perdida')+enz(280,186)+tri(281,201)+L(296,208,312,208,'cv cv4')+T(352,212,'covalente','xs','start');
 return svg('0 0 420 296',s,'Onde cada inibidor se liga');};

F.alost=()=>{const ox=84,oy=210,w=314,h=170;let s=eixos(ox,oy,w,h,'[S]','velocidade (v₀)');
 s+=curva(mmf(1.2,0.92),0,10,ox,oy,w,h,'cv1');s+=curva(x=>0.92*hill(x,3.2,3),0,10,ox,oy,w,h,'cv3');
 s+=T(ox+w*0.03,oy-h*0.98,'enzima comum (hipérbole)','xs b b1t','start')+T(ox+w*0.5,oy-h*0.44,'enzima alostérica','xs b b3t','start')+T(ox+w*0.5,oy-h*0.44+14,'(sigmoide)','xs','start');
 s+=T(ox+w*0.45,oy-h*0.44+36,'ativador: curva vai à esquerda','xs','start')+T(ox+w*0.45,oy-h*0.44+50,'inibidor: curva vai à direita','xs','start');
 return svg('0 0 420 260',s,'Hipérbole e sigmoide');};


F.colar=()=>{const pf='cl';let s=`<defs>${defsFam(pf)}<linearGradient id="${pf}fio" x1="0" x2="1"><stop offset="0" stop-color="#b98b4e"/><stop offset=".5" stop-color="#f1d39b"/><stop offset="1" stop-color="#b98b4e"/></linearGradient><radialGradient id="${pf}tig" cx="50%" cy="35%" r="70%"><stop offset="0" stop-color="#fff8ec"/><stop offset="1" stop-color="#e3cfae"/></radialGradient></defs>`;
 const P0=[34,46],P1=[210,300],P2=[386,46];const B=(t)=>[(1-t)*(1-t)*P0[0]+2*(1-t)*t*P1[0]+t*t*P2[0],(1-t)*(1-t)*P0[1]+2*(1-t)*t*P1[1]+t*t*P2[1]];
 s+=`<path d="M${P0} Q${P1} ${P2}" fill="none" stroke="url(#${pf}fio)" stroke-width="3.5" stroke-linecap="round"/>`;
 s+=`<circle cx="${P0[0]}" cy="${P0[1]}" r="6" fill="none" stroke="#c9a15e" stroke-width="3"/><path d="M${P2[0]-4} ${P2[1]-8} q10 0 10 8 q0 8 -10 8" fill="none" stroke="#c9a15e" stroke-width="3"/>`;
 const seq=[['M','ap'],['K','pos'],['F','ar'],['G','ap'],['S','po'],['E','neg'],['L','ap'],['W','ar'],['N','po'],['R','pos'],['V','ap'],['D','neg'],['Y','ar'],['T','po'],['A','ap']];
 const N=400,pts=[],cum=[0];for(let i=0;i<=N;i++){pts.push(B(i/N));if(i)cum.push(cum[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));}
 const L=cum[N];seq.forEach((b,i)=>{const d=L*(0.09+0.82*i/(seq.length-1));let j=cum.findIndex(c=>c>=d);const [x,y]=pts[j];s+=conta(x,y,14,b[1],b[0],pf);});
 s+=`<ellipse cx="210" cy="92" rx="78" ry="22" fill="url(#${pf}tig)" stroke="#bfa47a" stroke-width="1.5"/><ellipse cx="210" cy="86" rx="66" ry="14" fill="#000" opacity=".06"/>`;
 [[166,84,'ap'],[186,90,'po'],[206,82,'pos'],[226,90,'neg'],[246,84,'ar'],[196,74,'ap'],[236,74,'po'],[216,95,'ar']].forEach(b=>{s+=conta(b[0],b[1],8,b[2],'',pf);});
 s+=T(210,38,'20 tipos de conta','h')+T(210,58,'(os aminoácidos)','sm');
 
 return svg('0 0 420 200',s,'Colar de contas: a proteína como uma fila de aminoácidos');};

F.carbono4=()=>{const pf='c4';let s=`<defs>${grad(pf+'c',['#c9ced6','#5b6472'])}${grad(pf+'n',['#8fc1ff','#2556b8'])}${grad(pf+'o',['#ff9a9a','#c42e2e'])}${grad(pf+'h',['#ffffff','#b9c0cc'])}${grad(pf+'r',['#ffd27a','#d98a00'])}</defs>`;
 const arm=(x1,y1,x2,y2,cx,cy)=>`<path d="M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}" fill="none" stroke="#5b6472" stroke-width="9" stroke-linecap="round"/><path d="M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}" fill="none" stroke="#9aa3b1" stroke-width="4" stroke-linecap="round"/><circle cx="${x2}" cy="${y2}" r="8" fill="#9aa3b1" stroke="#5b6472" stroke-width="2"/>`;
 const bola=(x,y,r,id,t,tc)=>`<ellipse cx="${x+3}" cy="${y+r}" rx="${r*0.85}" ry="${r*0.25}" fill="#000" opacity=".12"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#${pf}${id})"/><ellipse cx="${x-r*0.35}" cy="${y-r*0.4}" rx="${r*0.3}" ry="${r*0.17}" fill="#fff" opacity=".65" transform="rotate(-30 ${x-r*0.35} ${y-r*0.4})"/><text x="${x}" y="${y+6}" text-anchor="middle" style="font:800 17px system-ui,sans-serif;fill:${tc||'#fff'}">${t}</text>`;
 s+=arm(186,150,108,150,150,128)+arm(234,150,312,150,270,128)+arm(210,126,210,70,196,98)+arm(210,176,210,222,224,200);
 s+=bola(78,150,30,'n','NH₃⁺')+bola(344,150,30,'o','COO⁻')+bola(210,236,15,'h','H','#4a5260');
 s+=`<path d="M184 52 q26 -46 52 0 q4 22 -26 26 q-30 -4 -26 -26z" fill="url(#${pf}r)" stroke="#b77400" stroke-width="1.5"/><text x="210" y="56" text-anchor="middle" style="font:800 20px system-ui,sans-serif;fill:#fff;paint-order:stroke;stroke:#b77400;stroke-width:2px">R</text>`;
 s+=`<ellipse cx="213" cy="182" rx="30" ry="7" fill="#000" opacity=".12"/><circle cx="210" cy="152" r="30" fill="url(#${pf}c)" stroke="#4a5260" stroke-width="1.5"/><ellipse cx="200" cy="140" rx="9" ry="5" fill="#fff" opacity=".55" transform="rotate(-30 200 140)"/>`;
 s+=`<ellipse cx="200" cy="150" rx="3.6" ry="5" fill="#222"/><ellipse cx="220" cy="150" rx="3.6" ry="5" fill="#222"/><circle cx="201" cy="148" r="1.2" fill="#fff"/><circle cx="221" cy="148" r="1.2" fill="#fff"/><path d="M201 161 q9 8 18 0" fill="none" stroke="#222" stroke-width="2.4" stroke-linecap="round"/>`;
 s+=T(172,110,'carbono α','sm b','end');
 s+=T(78,202,'grupo amino','h b1t')+T(78,222,'(tem nitrogênio)','sm');
 s+=T(344,202,'grupo carboxil','h b3t')+T(344,222,'(é a parte ácida)','sm');
 s+=T(258,38,'cadeia lateral (R)','h','start')+T(258,58,'a parte que muda','sm','start')+T(236,242,'um hidrogênio','sm','start');
 s+=T(210,284,'amino + ácido = aminoácido','h');
 return svg('0 0 420 292',s,'O carbono alfa segurando quatro grupos');};

F.maos=()=>{const pf='mh';let s=`<defs><linearGradient id="${pf}pele" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6cfa8"/><stop offset="1" stop-color="#d8976a"/></linearGradient><linearGradient id="${pf}vid" x1="0" x2="1"><stop offset="0" stop-color="#bfe3ff" stop-opacity=".1"/><stop offset=".5" stop-color="#bfe3ff" stop-opacity=".45"/><stop offset="1" stop-color="#bfe3ff" stop-opacity=".1"/></linearGradient></defs>`;
 const mao=(ox,flip)=>{let g=`<g transform="translate(${ox} 30) scale(${flip?-1:1} 1)">`;
  g+=`<ellipse cx="0" cy="190" rx="48" ry="8" fill="#000" opacity=".12"/>`;
  g+=`<path d="M-34 96 C-38 140 -30 172 0 178 C30 172 38 140 34 96 Z" fill="url(#${pf}pele)" stroke="#b5764b" stroke-width="2"/>`;
  [[-28,40,44],[-10,22,62],[8,26,58],[24,46,40]].forEach(f=>{g+=`<rect x="${f[0]-8}" y="${f[1]}" width="16" height="${f[2]+44}" rx="8" fill="url(#${pf}pele)" stroke="#b5764b" stroke-width="2"/><path d="M${f[0]-4} ${f[1]+10} h8" stroke="#fff" stroke-opacity=".35" stroke-width="3" stroke-linecap="round"/>`;});
  g+=`<path d="M-30 100 C-33 128 -30 160 0 166 C30 160 33 128 30 100 Z" fill="url(#${pf}pele)"/>`;
  g+=`<g transform="translate(-27 150) rotate(-38)"><rect x="-8" y="-58" width="16" height="64" rx="8" fill="url(#${pf}pele)" stroke="#b5764b" stroke-width="2"/></g>`;
  g+=`<path d="M-30 104 C-33 128 -30 160 0 166 C30 160 33 128 30 104 Z" fill="url(#${pf}pele)"/>`;
  g+=`<path d="M-20 120 q16 -6 34 4 M-16 138 q12 4 22 -4" fill="none" stroke="#b5764b" stroke-width="1.4" opacity=".55" stroke-linecap="round"/>`;
  return g+'</g>';};
 s+=`<rect x="200" y="22" width="20" height="200" rx="4" fill="url(#${pf}vid)" stroke="#8fb9d9" stroke-width="1.2"/><line x1="210" y1="16" x2="210" y2="228" class="gd"/>`;
 s+=mao(110,false)+mao(310,true);
 s+=T(110,252,'mão esquerda','h')+T(310,252,'mão direita','h')+T(210,14,'espelho','sm');
 return svg('0 0 420 264',s,'Mão esquerda e mão direita, uma reflexo da outra');};

/* ---------- Ilustrações (trilhas 4 a 11) ---------- */
F.fibrila=()=>{let s='';
 s+=mola(70,34,170,20,4,'#8fb4ff','#2556b8',11);
 s+=T(70,198,'α-sinucleína normal','sm b')+T(70,216,'trechos em α-hélice','sm');
 s+=`<path d="M128 102 H176" stroke="#9aa3b1" stroke-width="5" stroke-linecap="round"/><path d="M176 102 l-12 -8 v16z" fill="#9aa3b1"/>`+T(152,88,'dobra errada','xs');
 for(let k=0;k<5;k++){const y=40+k*30;s+=fitaHoriz(196,y,206,k%2?'#ffd27a':'#ffb25b','#b77400');}
 s+=`<rect x="186" y="28" width="230" height="150" rx="10" fill="none" stroke="#e07b12" stroke-dasharray="5 4"/>`;
 s+=T(300,198,'fibra (corpo de Lewy)','sm b')+T(300,216,'fitas β empilhadas','sm');
 return svg('0 0 420 226',s,'À esquerda, a α-sinucleína normal em forma de mola; à direita, várias cópias em fitas beta empilhadas formando uma fibra');};

F.receptor=()=>{const pf='rc';let s=`<defs>${defsAtom(pf)}<linearGradient id="${pf}mb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd9a8"/><stop offset=".5" stop-color="#fff1dc"/><stop offset="1" stop-color="#ffd9a8"/></linearGradient></defs>`;
 s+=`<rect x="0" y="96" width="420" height="58" fill="url(#${pf}mb)" opacity=".85"/>`;for(let x=6;x<420;x+=14){s+=`<circle cx="${x}" cy="99" r="5" fill="#e0a85e"/><circle cx="${x}" cy="151" r="5" fill="#e0a85e"/>`;}
 for(let i=0;i<7;i++){const x=128+i*24;s+=mola(x,78,172,7,3,i%2?'#8fb4ff':'#7fb8ff','#2556b8',7);}
 s+=tubo('M128 78 C134 60 146 60 152 78 M176 78 C182 58 194 58 200 78 M224 78 C230 62 242 62 248 78','#8fb4ff','#2556b8',6);
 s+=`<g transform="translate(212 44)">${atomo(0,0,13,'R',pf,'L')}</g>`+L(212,58,212,70,'ln','ak');
 s+=T(236,38,'ligante','h','start')+T(236,56,'(DMT, melatonina)','sm','start');
 const g=(x,y,r,c1,c2,t)=>`<ellipse cx="${x+2}" cy="${y+r*0.9}" rx="${r*0.85}" ry="${r*0.25}" fill="#000" opacity=".12"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c1}" stroke="${c2}" stroke-width="1.5"/><ellipse cx="${x-r*0.35}" cy="${y-r*0.4}" rx="${r*0.3}" ry="${r*0.17}" fill="#fff" opacity=".6"/><text x="${x}" y="${y+5}" text-anchor="middle" style="font:800 14px system-ui,sans-serif;fill:#fff">${t}</text>`;
 s+=g(190,198,19,'#e8618c','#a3125a','α')+g(220,204,14,'#5bbf8a','#1f7a4d','β')+g(242,198,11,'#8e7bd6','#4b3a9e','γ');
 s+=T(262,202,'proteína G','h','start');
 s+=T(410,92,'fora da célula','sm b','end')+T(410,172,'dentro (citosol)','sm b','end');
 s+=`<text x="10" y="130" style="font:700 13px Lexend,system-ui,sans-serif;fill:#6b3d0b">membrana</text>`;
 return svg('0 0 420 226',s,'Receptor com sete hélices atravessando a membrana; o ligante se prende do lado de fora e a proteína G, com as cadeias alfa, beta e gama, fica do lado de dentro');};

F.triade=()=>{const pf='tri';let s=`<defs>${defsFam(pf)}</defs>`;
 const res=(x,y,fam,l,nome)=>conta(x,y,24,fam,l,pf)+T(x,y+46,nome,'h');
 s+=res(80,104,'neg','D','Asp')+res(210,104,'pos','H','His')+res(340,104,'po','S','Ser');
 s+=`<line x1="106" y1="104" x2="184" y2="104" stroke="#3aa0ff" stroke-width="3" stroke-dasharray="5 4"/><line x1="236" y1="104" x2="314" y2="104" stroke="#3aa0ff" stroke-width="3" stroke-dasharray="5 4"/>`;
 s+=`<path d="M318 82 C296 60 250 60 228 80" fill="none" stroke="#e8618c" stroke-width="3"/><path d="M228 80 l12 -2 l-6 10z" fill="#e8618c"/>`+T(273,56,'H⁺','h');
 s+=T(80,176,'segura a His','sm')+T(210,176,'tira o H da Ser','sm')+T(340,176,'ataca a ligação','sm')+T(340,194,'peptídica','sm');
 s+=T(210,24,'tríade catalítica das serinaproteases','h');
 return svg('0 0 420 226',s,'Três resíduos lado a lado: aspartato segura a histidina, a histidina tira o H da serina, e a serina ataca a ligação peptídica');};

F.feedback=()=>{const pf='fb';let s=`<defs>${defsFam(pf)}</defs>`;const X=[42,124,206,288,370],N=['A','B','C','D','E'];
 N.forEach((n,i)=>{if(i<4){s+=`<path d="M${X[i]+24} 120 H${X[i+1]-28}" stroke="#9aa3b1" stroke-width="5"/><path d="M${X[i+1]-28} 120 l-10 -7 v14z" fill="#9aa3b1"/>`;
   s+=`<rect x="${(X[i]+X[i+1])/2-18}" y="138" width="36" height="24" rx="12" fill="#5b4bd6"/>`+`<text x="${(X[i]+X[i+1])/2}" y="155" text-anchor="middle" style="font:800 13px system-ui,sans-serif;fill:#fff">E${i+1}</text>`;}
  s+=conta(X[i],120,22,i===4?'neg':'ap',n,pf);});
 s+=`<path d="M370 94 C370 30 83 30 83 88" fill="none" stroke="#e03131" stroke-width="3.5" stroke-dasharray="7 5"/>`;
 s+=`<circle cx="83" cy="116" r="0" />`+`<g transform="translate(83 100)"><circle r="11" fill="#e03131"/><rect x="-6" y="-2" width="12" height="4" fill="#fff"/></g>`;
 s+=T(226,26,'o produto final volta e freia a primeira enzima','sm b');
 s+=T(210,190,'cada E é uma enzima; E é o produto final da via','sm');
 return svg('0 0 420 200',s,'Via de A até E com quatro enzimas; uma seta vermelha tracejada sai do produto final E e volta para frear a primeira enzima');};

F.fosfo=()=>{const pf='fs';let s=`<defs>${defsAtom(pf)}</defs>`;
 const enz=(x,c1,c2,lbl)=>tubo(`M${x-40} 112 C${x-50} 70 ${x-10} 58 ${x+14} 74 C${x+40} 92 ${x+44} 130 ${x+16} 142 C${x-10} 152 ${x-44} 140 ${x-40} 112`,c1,c2,12)+T(x,182,lbl,'h');
 s+=enz(80,'#7fe0a5','#1f9d55','enzima')+enz(340,'#7fe0a5','#1f9d55','enzima com fosfato');
 s+=`<g transform="translate(372 70)">${atomo(0,0,15,'R',pf,'P')}</g>`;
 s+=`<path d="M140 76 C190 30 240 30 286 70" fill="none" stroke="#2563c9" stroke-width="4"/><path d="M288 72 l-14 -2 l8 -11z" fill="#2563c9"/>`+T(212,30,'cinase (ATP vira ADP)','sm b b1t');
 s+=`<path d="M286 140 C240 186 190 186 142 146" fill="none" stroke="#c93030" stroke-width="4"/><path d="M140 144 l14 1 l-7 11z" fill="#c93030"/>`+T(212,206,'fosfatase (sai o fosfato)','sm b b3t');
 return svg('0 0 420 216',s,'Uma enzima recebe um fosfato pela cinase e o perde pela fosfatase');};

/* ---------- Ilustrações (trilha 3) ---------- */
/* Tubo com volume: traço grosso escuro, traço claro por cima e um brilho fino. */
const tubo=(d,c1,c2,w=10)=>`<path d="${d}" fill="none" stroke="${c2}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c1}" stroke-width="${w*0.62}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="${w*0.18}" stroke-linecap="round" stroke-linejoin="round" transform="translate(-${w*0.12} -${w*0.14})"/>`;
/* Mola (α-hélice) vertical: parte de trás mais escura, parte da frente clara. */
function mola(cx,y0,y1,raio,voltas,c1,c2,w=11){const n=voltas*40;let tras='',frente='';
 for(let i=0;i<n;i++){const t0=i/n,t1=(i+1)/n,a0=t0*voltas*2*Math.PI,a1=t1*voltas*2*Math.PI;
  const x0=cx+raio*Math.cos(a0),x1=cx+raio*Math.cos(a1),ya=y0+(y1-y0)*t0,yb=y0+(y1-y0)*t1;
  const seg=`M${x0.toFixed(1)} ${ya.toFixed(1)}L${x1.toFixed(1)} ${yb.toFixed(1)}`;
  if(Math.sin(a0)<0)tras+=seg;else frente+=seg;}
 return `<path d="${tras}" fill="none" stroke="${c2}" stroke-width="${w*0.8}" stroke-linecap="round" opacity=".75"/><path d="${frente}" fill="none" stroke="${c2}" stroke-width="${w}" stroke-linecap="round"/><path d="${frente}" fill="none" stroke="${c1}" stroke-width="${w*0.6}" stroke-linecap="round"/><path d="${frente}" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="${w*0.16}" stroke-linecap="round" transform="translate(-1.5 -1.5)"/>`;}
/* Fita β em sanfona, apontando para cima. */
function fitaB(x,y0,y1,w,c1,c2){const n=6,h=(y1-y0-16)/n;let g='';
 for(let i=0;i<n;i++){const ya=y1-i*h,yb=ya-h,dx=i%2?4:-4;g+=`<path d="M${x-w/2} ${ya} L${x+w/2} ${ya} L${x+w/2+dx} ${yb} L${x-w/2+dx} ${yb}Z" fill="${i%2?c2:c1}" stroke="${c2}" stroke-width=".8"/>`;}
 const yt=y1-n*h;g+=`<path d="M${x-w/2-6} ${yt} L${x+w/2+6} ${yt} L${x} ${yt-16}Z" fill="${c1}" stroke="${c2}" stroke-width=".8"/>`;return g;}
function fitaHoriz(x0,y,w,c1,c2){const n=7,d=(w-18)/n;let g='';for(let i=0;i<n;i++){const xa=x0+i*d,dy=i%2?3:-3;g+=`<path d="M${xa} ${y-7} L${xa+d} ${y-7+dy} L${xa+d} ${y+7+dy} L${xa} ${y+7}Z" fill="${i%2?c2:c1}" stroke="${c2}" stroke-width=".8"/>`;}
 const xe=x0+n*d;g+=`<path d="M${xe} ${y-12} L${xe+18} ${y} L${xe} ${y+12}Z" fill="${c1}" stroke="${c2}" stroke-width=".8"/>`;return g;}
const painel=(x,y,w,h,n,t,sub)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" style="fill:var(--bg2);stroke:var(--line)"/><circle cx="${x+20}" cy="${y+21}" r="12" fill="#5b4bd6"/><text x="${x+20}" y="${y+26}" text-anchor="middle" style="font:800 14px system-ui,sans-serif;fill:#fff">${n}</text>`+T(x+38,y+26,t,'h','start')+T(x+w/2,y+h-12,sub,'sm b');

F.niveis=()=>{const pf='nv';let s=`<defs>${defsFam(pf)}</defs>`;
 s+=painel(4,4,204,170,1,'Primária','a ordem das contas');
 const seq=[['M','ap'],['K','pos'],['F','ar'],['G','ap'],['S','po'],['E','neg']];
 s+=`<path d="M26 96 H186" stroke="#9aa3b1" stroke-width="4"/>`;seq.forEach((b,i)=>{s+=conta(30+i*30,96,13,b[1],b[0],pf);});
 s+=painel(212,4,204,170,2,'Secundária','trechos em mola ou sanfona');
 s+=mola(262,52,140,18,3.5,'#8fb4ff','#2556b8',10)+fitaB(334,48,142,18,'#ffcf6b','#b77400')+fitaB(366,48,142,18,'#ffdc8f','#b77400');
 s+=painel(4,178,204,170,3,'Terciária','a cadeia inteira dobrada');
 s+=tubo('M40 300 C20 250 60 220 90 236 C120 252 70 280 100 296 C140 316 170 280 150 250 C130 222 180 210 176 248 C172 290 120 322 80 312 C60 306 52 330 36 318','#7fe0a5','#1f9d55',10);
 s+=mola(122,232,268,8,2.5,'#8fb4ff','#2556b8',7);
 s+=painel(212,178,204,170,4,'Quaternária','mais de uma cadeia');
 const nov=(cx,cy,c1,c2,l)=>tubo(`M${cx-22} ${cy+6} C${cx-30} ${cy-20} ${cx} ${cy-30} ${cx+16} ${cy-14} C${cx+30} ${cy} ${cx+6} ${cy+10} ${cx+18} ${cy+22} C${cx+4} ${cy+34} ${cx-20} ${cy+28} ${cx-10} ${cy+8}`,c1,c2,9)+`<text x="${cx}" y="${cy+8}" text-anchor="middle" style="font:800 16px system-ui,sans-serif;fill:#fff;paint-order:stroke;stroke:${c2};stroke-width:3px">${l}</text>`;
 s+=nov(284,242,'#ff8f8f','#c93030','α')+nov(350,242,'#7fb8ff','#2563c9','β')+nov(284,290,'#7fb8ff','#2563c9','β')+nov(350,290,'#ff8f8f','#c93030','α');
 return svg('0 0 420 352',s,'Os quatro níveis de estrutura: primária, uma fila de contas; secundária, trechos em mola e em sanfona; terciária, a cadeia inteira dobrada; quaternária, quatro cadeias juntas');};

F.mola=()=>{const pf='ml';let s=`<defs>${defsAtom(pf)}</defs>`;
 s+=mola(120,30,290,34,4,'#8fb4ff','#2556b8',13);
 /* ligações de H entre uma volta e a seguinte, do lado da frente */
 for(let k=0;k<3;k++){const y=30+(k+0.25)*65;s+=`<line x1="${120}" y1="${y+8}" x2="${120}" y2="${y+57}" stroke="#ffcf3f" stroke-width="3" stroke-dasharray="4 4"/>`;}
 /* cadeias laterais para fora */
 [[78,70],[164,104],[78,136],[164,168],[78,200],[164,234],[78,266]].forEach(([x,y],i)=>{const d=x<120?-26:26;s+=`<line x1="${x+(x<120?0:0)}" y1="${y}" x2="${x+d}" y2="${y}" stroke="#9aa3b1" stroke-width="4"/>`+atomo(x+d+(d<0?-6:6),y,10,'R',pf,'R');});
 s+=T(214,96,'a cadeia enrola','h','start')+T(214,116,'como uma mola','h','start');
 s+=T(214,164,'linhas amarelas:','sm b','start')+T(214,182,'ligações de H entre','sm','start')+T(214,198,'uma volta e a seguinte','sm','start');
 s+=T(214,236,'as cadeias laterais (R)','sm b','start')+T(214,254,'ficam para fora','sm','start');
 return svg('0 0 420 300',s,'α-hélice desenhada como uma mola azul, com linhas amarelas tracejadas ligando uma volta à seguinte e bolinhas R apontando para fora');};

F.forcas=()=>{const pf='fo';let s=`<defs>${defsFam(pf)}${defsAtom(pf)}<radialGradient id="${pf}agua" cx="50%" cy="50%" r="60%"><stop offset=".55" stop-color="#3aa0ff" stop-opacity="0"/><stop offset="1" stop-color="#3aa0ff" stop-opacity=".16"/></radialGradient></defs>`;
 s+=`<ellipse cx="200" cy="160" rx="196" ry="148" fill="url(#${pf}agua)"/>`;
 s+=tubo('M70 160 C60 90 130 52 190 64 C250 76 320 70 336 130 C352 190 300 250 230 252 C160 254 92 236 80 196 C70 166 110 150 130 170','#c9ced6','#7a8494',12);
 /* núcleo apolar */
 s+=`<ellipse cx="196" cy="158" rx="62" ry="44" fill="#ffb25b" fill-opacity=".14" stroke="#e07b12" stroke-dasharray="5 4"/>`;
 [[170,146,'L'],[200,136,'F'],[226,158,'V'],[184,176,'I'],[214,180,'A']].forEach(([x,y,l])=>{s+=conta(x,y,11,'ap',l,pf);});
 /* ponte salina */
 s+=conta(318,98,12,'pos','K',pf)+conta(344,124,12,'neg','D',pf)+`<line x1="326" y1="107" x2="336" y2="116" stroke="#ffcf3f" stroke-width="3" stroke-dasharray="3 3"/>`;
 /* ligação de hidrogênio */
 s+=conta(108,90,12,'po','S',pf)+conta(86,120,12,'po','N',pf)+`<line x1="101" y1="100" x2="93" y2="110" stroke="#3aa0ff" stroke-width="3" stroke-dasharray="3 3"/>`;
 /* ponte dissulfeto */
 s+=`<line x1="292" y1="230" x2="312" y2="220" stroke="#c9a400" stroke-width="5"/>`+atomo(292,230,10,'S',pf,'S')+atomo(312,220,10,'S',pf,'S');
 /* rótulos */
 s+=T(196,118,'núcleo apolar','sm b')+T(196,212,'longe da água','sm');
 s+=T(410,74,'ponte salina','sm b','end')+T(410,90,'(+ com −)','sm','end');
 s+=T(14,36,'ligação de H','sm b','start')+T(14,52,'(polar com polar)','sm','start');
 s+=T(410,262,'ponte dissulfeto','sm b','end')+T(410,278,'(S–S, covalente)','sm','end');
 s+=T(16,300,'água em volta','sm b b1t','start');
 return svg('0 0 420 306',s,'Cadeia dobrada com núcleo de aminoácidos apolares no meio, uma ponte salina entre lisina e aspartato, uma ligação de hidrogênio entre serina e asparagina e uma ponte dissulfeto entre dois enxofres');};

F.dissulf=()=>{const pf='ds';let s=`<defs>${defsAtom(pf)}</defs>`;
 const cys=(x,y,lado,comH)=>{let g='';g+=bast(x,y,x,y+38)+bast(x,y+38,x+lado*26,y+38);if(comH)g+=bast(x+lado*26,y+38,x+lado*46,y+38);
  g+=atomo(x,y,13,'C',pf,'Cα').replace(/font:800 \d+px/,'font:800 10px')+atomo(x,y+38,12,'C',pf)+atomo(x+lado*26,y+38,12,'S',pf);
  if(comH)g+=atomo(x+lado*46,y+38,8,'H',pf);return g;};
 s+=tubo('M24 40 H136','#c9ced6','#7a8494',10)+tubo('M284 40 H396','#c9ced6','#7a8494',10);
 s+=cys(80,40,1,true)+cys(340,40,-1,true);
 s+=T(80,22,'cisteína 1','sm b')+T(340,22,'cisteína 2','sm b')+T(118,104,'grupo SH','sm','middle')+T(302,104,'grupo SH','sm','middle');
 s+=L(210,112,210,146,'ln','ak')+T(222,134,'saem os 2 H','sm b','start');
 s+=tubo('M100 172 H196','#c9ced6','#7a8494',10)+tubo('M224 172 H320','#c9ced6','#7a8494',10);
 s+=`<line x1="186" y1="210" x2="234" y2="210" stroke="#ffcf3f" stroke-width="22" stroke-linecap="round" opacity=".8"/>`+bast(186,210,234,210);
 s+=cys(160,172,1,false)+cys(260,172,-1,false);
 s+=T(210,250,'ponte dissulfeto (S–S)','h')+T(210,270,'ligação covalente e forte; o par se chama cistina','sm');
 return svg('0 0 420 280',s,'Duas cisteínas com o grupo SH; saem dois hidrogênios e os dois enxofres ficam ligados, formando a ponte dissulfeto');};

/* ---------- Ilustrações (trilha 2) ---------- */
/* Átomos em bolinha com volume. pf = prefixo dos gradientes, para não repetir ids entre figuras. */
const ATOM={C:['#c9ced6','#5b6472','#fff'],N:['#8fc1ff','#2556b8','#fff'],O:['#ff9a9a','#c42e2e','#fff'],H:['#ffffff','#b9c0cc','#4a5260'],R:['#ffd27a','#d98a00','#fff'],S:['#fff27a','#c9a400','#5a4700']};
const defsAtom=pf=>Object.keys(ATOM).map(k=>grad(pf+k,ATOM[k])).join('');
const atomo=(x,y,r,el,pf,txt)=>{const c=ATOM[el];const t=txt===undefined?el:txt;
 return `<ellipse cx="${x+2}" cy="${y+r*0.92}" rx="${r*0.85}" ry="${r*0.26}" fill="#000" opacity=".13"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#${pf}${el})" stroke="${c[1]}" stroke-width="1"/><ellipse cx="${x-r*0.35}" cy="${y-r*0.4}" rx="${r*0.3}" ry="${r*0.17}" fill="#fff" opacity=".65" transform="rotate(-30 ${x-r*0.35} ${y-r*0.4})"/>${t?`<text x="${x}" y="${y+r*0.36}" text-anchor="middle" style="font:800 ${Math.round(Math.max(r*0.95,10))}px system-ui,sans-serif;fill:${c[2]}">${t}</text>`:''}`;};
const bast=(x1,y1,x2,y2,dupla)=>{const g=(a,b,c,d)=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="#5b6472" stroke-width="6" stroke-linecap="round"/><line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="#aab2be" stroke-width="2.4" stroke-linecap="round"/>`;
 if(!dupla)return g(x1,y1,x2,y2);const dx=y2-y1,dy=x1-x2,n=Math.hypot(dx,dy)||1,o=4.5;return g(x1+dx/n*o,y1+dy/n*o,x2+dx/n*o,y2+dy/n*o)+g(x1-dx/n*o,y1-dy/n*o,x2-dx/n*o,y2-dy/n*o);};
const brilhoLig=(x1,y1,x2,y2)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#ffcf3f" stroke-width="20" stroke-linecap="round" opacity=".8"/>`;

F.trem=()=>{const pf='tr';let s=`<defs>${defsFam(pf)}<linearGradient id="${pf}tri" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#9aa3b1"/><stop offset="1" stop-color="#5b6472"/></linearGradient></defs>`;
 s+=`<rect x="6" y="148" width="408" height="6" rx="3" fill="url(#${pf}tri)"/>`;for(let x=14;x<414;x+=22)s+=`<rect x="${x}" y="154" width="12" height="5" rx="1.5" fill="#8a6a45" opacity=".8"/>`;
 const vag=[['Y','ar'],['G','ap'],['K','pos'],['E','neg']];
 vag.forEach((v,i)=>{const x=22+i*98,c=FAM[v[1]];
  s+=`<ellipse cx="${x+38}" cy="${146}" rx="40" ry="5" fill="#000" opacity=".14"/>`;
  s+=`<rect x="${x}" y="76" width="76" height="58" rx="12" fill="url(#${pf}${v[1]})" stroke="${c[1]}" stroke-width="1.5"/>`;
  s+=`<rect x="${x+8}" y="84" width="60" height="10" rx="5" fill="#fff" opacity=".35"/>`;
  s+=`<text x="${x+38}" y="122" text-anchor="middle" style="font:800 24px system-ui,sans-serif;fill:#fff;paint-order:stroke;stroke:${c[1]};stroke-width:2.5px">${v[0]}</text>`;
  [x+18,x+58].forEach(w=>{s+=`<circle cx="${w}" cy="${138}" r="9" fill="#3b4250"/><circle cx="${w}" cy="${138}" r="3.5" fill="#c9ced6"/>`;});
  s+=atomo(x-6,112,8.5,'N',pf,'')+atomo(x+82,112,8.5,'O',pf,'');});
 [1,2,3].forEach(i=>{const x=22+i*98-11;s+=`<circle cx="${x}" cy="112" r="15" fill="none" stroke="#ffcf3f" stroke-width="3"/>`;});
 s+=T(8,46,'engate da frente','h','start')+T(8,66,'(grupo amino)','h b1t','start');
 s+=T(412,46,'engate de trás','h','end')+T(412,66,'(grupo carboxil)','h b3t','end');
 s+=L(15,78,15,100,'ln')+L(405,78,405,100,'ln');
 return svg('0 30 420 140',s,'Trem de quatro vagões: o engate de trás de cada vagão se prende ao engate da frente do vagão seguinte');};

F.condensa=()=>{const pf='cd';let s=`<defs>${defsAtom(pf)}</defs>`;
 /* linha de cima: dois aminoácidos separados */
 const aa=(ox,y,rn,ladoH)=>{let g='';
  g+=bast(ox,y,ox+46,y)+bast(ox+46,y,ox+92,y)+bast(ox+46,y,ox+46,y+40)+bast(ox+92,y,ox+92,y-40,true)+bast(ox+92,y,ox+132,y);
  g+=bast(ox,y,ox-18,y-26)+(ladoH?'':bast(ox,y,ox-18,y+26))+bast(ox+132,y,ox+150,y+22);
  g+=atomo(ox-18,y-26,8,'H',pf)+(ladoH?'':atomo(ox-18,y+26,8,'H',pf));
  g+=atomo(ox,y,14,'N',pf)+atomo(ox+46,y,14,'C',pf)+atomo(ox+46,y+44,13,'R',pf,rn)+atomo(ox+92,y,14,'C',pf)+atomo(ox+92,y-42,13,'O',pf)+atomo(ox+132,y,13,'O',pf)+atomo(ox+150,y+22,8,'H',pf);
  return g;};
 s+=aa(34,62,'R₁',false);
 /* segundo aminoácido: H do amino virado para o primeiro */
 s+=`<g>${bast(262,62,242,82)}${atomo(242,82,8,'H',pf)}</g>`;
 s+=aa(262,62,'R₂',true);
 s+=`<ellipse cx="205" cy="74" rx="56" ry="27" fill="none" stroke="#3aa0ff" stroke-width="2.2" stroke-dasharray="5 4"/>`;
 s+=T(205,122,'OH + H','h');
 /* seta */
 s+=L(205,150,205,200,'ln','ak');
 s+=`<g transform="translate(300 184)">${atomo(0,0,12,'O',pf)}${bast(-10,6,-20,18)}${bast(10,6,20,18)}${atomo(-20,18,7,'H',pf)}${atomo(20,18,7,'H',pf)}</g>`;
 s+=T(334,180,'sai água','h','start')+T(334,198,'(H₂O)','h','start');
 /* linha de baixo: dipeptídeo */
 const y=266,ox=40;
 s+=brilhoLig(ox+80,y,ox+120,y);
 s+=bast(ox,y,ox+40,y)+bast(ox+40,y,ox+80,y)+bast(ox+40,y,ox+40,y+34)+bast(ox+80,y,ox+80,y-34,true)+bast(ox+80,y,ox+120,y);
 s+=bast(ox+120,y,ox+120,y-34)+bast(ox+120,y,ox+160,y)+bast(ox+160,y,ox+160,y+34)+bast(ox+160,y,ox+200,y)+bast(ox+200,y,ox+200,y-34,true)+bast(ox+200,y,ox+236,y);
 s+=bast(ox,y,ox-16,y-22)+bast(ox,y,ox-16,y+22)+bast(ox+236,y,ox+252,y+20);
 s+=atomo(ox-16,y-22,7,'H',pf)+atomo(ox-16,y+22,7,'H',pf);
 s+=atomo(ox,y,13,'N',pf)+atomo(ox+40,y,13,'C',pf)+atomo(ox+40,y+38,12,'R',pf,'R₁')+atomo(ox+80,y,13,'C',pf)+atomo(ox+80,y-36,12,'O',pf);
 s+=atomo(ox+120,y,13,'N',pf)+atomo(ox+120,y-36,7,'H',pf)+atomo(ox+160,y,13,'C',pf)+atomo(ox+160,y+38,12,'R',pf,'R₂')+atomo(ox+200,y,13,'C',pf)+atomo(ox+200,y-36,12,'O',pf)+atomo(ox+236,y,12,'O',pf)+atomo(ox+252,y+20,7,'H',pf);
 s+=T(ox+100,y+64,'nova ligação C–N','h')+L(ox+100,y+48,ox+100,y+12,'ln dsh');
 s+=T(318,y-6,'dipeptídeo','h','start')+T(318,y+14,'2 aminoácidos','sm','start')+T(318,y+30,'ligados','sm','start');
 s+=T(80,142,'aminoácido 1','h')+T(308,142,'aminoácido 2','h');
 return svg('0 0 420 346',s,'Dois aminoácidos se ligam: o OH do carboxil do primeiro e um H do amino do segundo saem como água, e fica a ligação entre C e N');};

F.contagem=()=>{const pf='ct';let s=`<defs>${defsFam(pf)}</defs>`;const seq=[['Y','ar'],['G','ap'],['G','ap'],['F','ar'],['M','ap']];
 const X=i=>46+i*82,y=76;
 seq.forEach((b,i)=>{if(i<4)s+=`<line x1="${X(i)+22}" y1="${y}" x2="${X(i+1)-22}" y2="${y}" stroke="#ffcf3f" stroke-width="7" stroke-linecap="round"/>`;});
 seq.forEach((b,i)=>{s+=conta(X(i),y,24,b[1],b[0],pf);});
 [0,1,2,3].forEach(i=>{const x=(X(i)+X(i+1))/2;s+=`<circle cx="${x}" cy="${y+42}" r="13" fill="#ffcf3f" stroke="#c99a00" stroke-width="1.5"/><text x="${x}" y="${y+47}" text-anchor="middle" style="font:800 14px system-ui,sans-serif;fill:#5a4700">${i+1}</text>`+L(x,y+29,x,y+8,'ln dsh');});
 s+=T(X(0),y-36,'ponta N','h b1t')+T(X(4),y-36,'ponta C','h b3t');
 s+=T(210,162,'5 resíduos, 4 ligações','h');
 return svg('0 22 420 152',s,'Cinco contas em fila (Y G G F M) ligadas por quatro ligações numeradas de 1 a 4');};

F.encef=()=>{const pf='en';let s=`<defs>${defsFam(pf)}</defs>`;
 const fila=(y,seq,nome,ult)=>{let g='';const X=i=>60+i*75;
  seq.forEach((b,i)=>{if(i<4)g+=`<line x1="${X(i)+18}" y1="${y}" x2="${X(i+1)-18}" y2="${y}" stroke="#9aa3b1" stroke-width="5" stroke-linecap="round"/>`;});
  g+=`<circle cx="${X(4)}" cy="${y}" r="27" fill="none" stroke="#ffcf3f" stroke-width="3.5"/>`;
  seq.forEach((b,i)=>{g+=conta(X(i),y,19,b[1],b[0],pf);});
  g+=T(38,y-31,nome,'h','start')+T(404,y-31,ult,'sm b','end');return g;};
 s+=fila(72,[['Y','ar'],['G','ap'],['G','ap'],['F','ar'],['M','ap']],'Met-encefalina','termina em Met');
 s+=fila(162,[['Y','ar'],['G','ap'],['G','ap'],['F','ar'],['L','ap']],'Leu-encefalina','termina em Leu');
 s+=T(60,208,'N-terminal','h b1t')+T(360,208,'C-terminal','h b3t');
 s+=T(210,232,'só o último resíduo muda','h');
 return svg('0 0 420 242',s,'As duas encefalinas, YGGFM e YGGFL, iguais até o quarto resíduo e diferentes no último');};

F.insulina=()=>{const pf='in';let s=`<defs>${defsFam(pf)}</defs>`;
 const fam={G:'ap',A:'ap',V:'ap',P:'ap',L:'ap',I:'ap',M:'ap',F:'ar',Y:'ar',W:'ar',S:'po',T:'po',C:'po',N:'po',Q:'po',K:'pos',R:'pos',H:'pos',D:'neg',E:'neg'};
 const A='GIVEQCCTSICSLYQLENYCN'.split(''),B='FVNQHLCGSHLVEALYLVCGERGFFYTPKT'.split('');
 const xa=i=>30+i*11.8,xb=i=>24+i*12.8,ya=66,yb=146;
 const ss=(x1,y1,x2,y2)=>`<path d="M${x1} ${y1} L${x2} ${y2}" stroke="#c9a400" stroke-width="5" stroke-linecap="round"/><path d="M${x1} ${y1} L${x2} ${y2}" stroke="#fff27a" stroke-width="2" stroke-linecap="round"/>`;
 s+=`<path d="M${xa(0)} ${ya} H${xa(20)}" stroke="#9aa3b1" stroke-width="3"/><path d="M${xb(0)} ${yb} H${xb(29)}" stroke="#9aa3b1" stroke-width="3"/>`;
 s+=ss(xa(6),ya+7,xb(6),yb-7)+ss(xa(19),ya+7,xb(18),yb-7);
 s+=`<path d="M${xa(5)} ${ya-7} Q${(xa(5)+xa(10))/2} ${ya-38} ${xa(10)} ${ya-7}" fill="none" stroke="#c9a400" stroke-width="5" stroke-linecap="round"/><path d="M${xa(5)} ${ya-7} Q${(xa(5)+xa(10))/2} ${ya-38} ${xa(10)} ${ya-7}" fill="none" stroke="#fff27a" stroke-width="2" stroke-linecap="round"/>`;
 A.forEach((a,i)=>{s+=conta(xa(i),ya,6,fam[a],'',pf);if(a==='C')s+=`<circle cx="${xa(i)}" cy="${ya}" r="8.5" fill="none" stroke="#c9a400" stroke-width="2"/>`;});
 B.forEach((a,i)=>{s+=conta(xb(i),yb,6,fam[a],'',pf);if(a==='C')s+=`<circle cx="${xb(i)}" cy="${yb}" r="8.5" fill="none" stroke="#c9a400" stroke-width="2"/>`;});
 s+=T(xa(0)+4,ya+28,'Gly','h')+T(xb(0)+4,yb+28,'Phe','h');
 s+=T(300,ya+5,'cadeia A','h','start')+T(300,ya+24,'21 resíduos','sm b','start');
 s+=T(300,yb-36,'cadeia B','h','start')+T(300,yb-17,'30 resíduos','sm b','start');
 s+=T(xa(7)+22,ya-26,'S–S dentro da cadeia A','h','start');
 s+=T((xa(6)+xa(19))/2,(ya+yb)/2-4,'2 pontes S–S','h')+T((xa(6)+xa(19))/2,(ya+yb)/2+15,'unem A e B','h');
 return svg('0 20 420 170',s,'Insulina: cadeia A com 21 resíduos e cadeia B com 30, presas por duas pontes dissulfeto; a cadeia A tem mais uma ponte dentro dela');};

F.transam=()=>{const pf='ta';let s=`<defs>${defsAtom(pf)}</defs>`;
 const mol=(ox,y,topo,nome)=>{let g='';
  g+=bast(ox,y,ox+48,y)+bast(ox+48,y,ox+96,y)+bast(ox+48,y,ox+48,y-44,topo==='O');
  g+=atomo(ox,y,15,'C',pf,'CH₃').replace('font:800 14px','font:800 10px');
  g+=atomo(ox+48,y,15,'C',pf);g+=atomo(ox+96,y,17,'O',pf,'COO⁻').replace(/font:800 \d+px/,'font:800 10px');
  g+=topo==='O'?atomo(ox+48,y-46,14,'O',pf):atomo(ox+48,y-48,17,'N',pf,'NH₃⁺').replace(/font:800 \d+px/,'font:800 10px');
  g+=T(ox+48,y+42,nome,'h');return g;};
 s+=mol(24,110,'O','piruvato')+mol(272,110,'N','alanina');
 s+=`<circle cx="320" cy="62" r="25" fill="none" stroke="#3aa0ff" stroke-width="2.5" stroke-dasharray="5 4"/>`;
 s+=L(168,110,250,110,'ln','ak')+T(209,98,'ALT','h')+T(209,130,'(TGP)','sm');
 s+=P('M150 196 C186 234 234 234 270 196','cv cv1','ak');
 s+=T(148,190,'glutamato','h','end')+T(272,190,'α-cetoglutarato','h','start');
 s+=T(210,254,'o glutamato entrega o grupo amino','h b1t');
 s+=T(210,24,'o O sai e o grupo amino entra','h');
 return svg('0 0 420 262',s,'A enzima ALT troca o oxigênio do piruvato pelo grupo amino que vem do glutamato, formando alanina');};

window.FIG=F;
})();
