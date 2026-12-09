/* Figuras em SVG. Cores vêm das variáveis CSS, então funcionam no tema claro e escuro. */
(function(){
const T=(x,y,s,c='',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" class="${c}">${s}</text>`;
const L=(x1,y1,x2,y2,c='ln',m='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${c}" ${m?`marker-end="url(#${m})"`:''}/>`;
const R=(x,y,w,h,c,rx=8)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" class="${c}"/>`;
const svg=(vb,body,label)=>`<svg viewBox="${vb}" role="img" aria-label="${label||''}" class="fg">${body}</svg>`;
const BC={A:'bA',T:'bT',G:'bG',C:'bC',U:'bU'};

/* ---------- Construtor de moléculas ---------- */
function mol(o){
  o=Object.assign({base:null,acucar:null,fosf:0,num:false,rot:false},o);
  let b='', lb=''; // b = ligações, lb = rótulos
  const at=(x,y,s,c='at')=>{lb+=`<text x="${x}" y="${y+5}" text-anchor="middle" class="${c}" paint-order="stroke">${s}</text>`};
  const bond=(x1,y1,x2,y2)=>{b+=`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="bd"/>`};
  const dbl=(x1,y1,x2,y2,cx,cy)=>{ // dupla para dentro do anel (cx,cy = centro)
    bond(x1,y1,x2,y2);const k=.18;
    const a1=x1+(cx-x1)*k,b1=y1+(cy-y1)*k,a2=x2+(cx-x2)*k,b2=y2+(cy-y2)*k;
    b+=`<line x1="${a1+(a2-a1)*.15}" y1="${b1+(b2-b1)*.15}" x2="${a1+(a2-a1)*.85}" y2="${b1+(b2-b1)*.85}" class="bd"/>`};
  const dblOut=(x1,y1,x2,y2)=>{const dx=y2-y1,dy=x1-x2,n=Math.hypot(dx,dy)||1,ox=dx/n*3,oy=dy/n*3;
    b+=`<line x1="${x1+ox}" y1="${y1+oy}" x2="${x2+ox}" y2="${y2+oy}" class="bd"/><line x1="${x1-ox}" y1="${y1-oy}" x2="${x2-ox}" y2="${y2-oy}" class="bd"/>`};
  let minX=150,maxX=330,minY=40,maxY=225;
  const hasSug=!!o.acucar;
  const C1=[224,159];
  // BASE
  if(o.base){
    const B=o.base, pur=(B==='A'||B==='G');
    if(!pur){
      const cx=244,cy=109,v=[[cx,cy-28],[cx+24.2,cy-14],[cx+24.2,cy+14],[cx,cy+28],[cx-24.2,cy+14],[cx-24.2,cy-14]];
      b+=`<polygon points="${v.map(p=>p.join(',')).join(' ')}" class="ring ${BC[B]}"/>`;
      for(let i=0;i<6;i++){const p=v[i],q=v[(i+1)%6];
        if(B==='C'&&(i===0)) dbl(p[0],p[1],q[0],q[1],cx,cy); // C4=N3
        else if(i===4) dbl(p[0],p[1],q[0],q[1],cx,cy); // C6=C5
        else bond(p[0],p[1],q[0],q[1]);}
      dblOut(v[2][0],v[2][1],v[2][0]+20,v[2][1]+11); at(v[2][0]+26,v[2][1]+14,'O','at ox');
      if(B==='C'){bond(v[0][0],v[0][1],v[0][0],v[0][1]-22);at(v[0][0],v[0][1]-28,'NH₂','at nt');at(v[1][0],v[1][1],'N','at nt');}
      else{dblOut(v[0][0],v[0][1],v[0][0],v[0][1]-20);at(v[0][0],v[0][1]-27,'O','at ox');at(v[1][0]+6,v[1][1],'NH','at nt');}
      if(B==='T'){bond(v[5][0],v[5][1],v[5][0]-20,v[5][1]-12);at(v[5][0]-34,v[5][1]-14,'H₃C','at');}
      at(v[3][0],v[3][1],hasSug?'N':'NH','at nt');
      if(o.f5){bond(v[5][0],v[5][1],v[5][0]-20,v[5][1]-12);at(v[5][0]-28,v[5][1]-16,'F','at fl');}
      minY=Math.min(minY,40);
    } else {
      const cx=294.4,cy=116.6,v=[[cx,cy-28],[cx+24.2,cy-14],[cx+24.2,cy+14],[cx,cy+28],[cx-24.2,cy+14],[cx-24.2,cy-14]];
      const N7=[cx-50.4,cy-22.4],C8=[cx-66.3,cy],N9=[cx-50.4,cy+22.4];
      b+=`<polygon points="${v.map(p=>p.join(',')).join(' ')}" class="ring ${BC[B]}"/><polygon points="${[v[5],N7,C8,N9,v[4]].map(p=>p.join(',')).join(' ')}" class="ring ${BC[B]}"/>`;
      for(let i=0;i<6;i++){const p=v[i],q=v[(i+1)%6];
        const dA=(B==='A'&&(i===0||i===2)), dG=(B==='G'&&i===2), d45=(i===4);
        if(dA||dG||d45) dbl(p[0],p[1],q[0],q[1],cx,cy); else bond(p[0],p[1],q[0],q[1]);}
      bond(v[5][0],v[5][1],N7[0],N7[1]); dbl(N7[0],N7[1],C8[0],C8[1],cx-44,cy); bond(C8[0],C8[1],N9[0],N9[1]); bond(N9[0],N9[1],v[4][0],v[4][1]);
      if(B==='A'){bond(v[0][0],v[0][1],v[0][0],v[0][1]-22);at(v[0][0],v[0][1]-28,'NH₂','at nt');at(v[1][0],v[1][1],'N','at nt');}
      else{dblOut(v[0][0],v[0][1],v[0][0],v[0][1]-20);at(v[0][0],v[0][1]-27,'O','at ox');at(v[1][0]+6,v[1][1],'NH','at nt');
        bond(v[2][0],v[2][1],v[2][0]+22,v[2][1]+12);at(v[2][0]+36,v[2][1]+16,'NH₂','at nt');maxX=Math.max(maxX,380);}
      at(v[3][0],v[3][1],'N','at nt');at(N7[0],N7[1],'N','at nt');at(N9[0],N9[1],hasSug?'N':'NH','at nt');
      maxX=Math.max(maxX,345);
    }
    if(!hasSug){ if(pur){minX=215;maxY=160;} else {minX=180;maxY=160;maxX=Math.max(maxX,305);} }
  }
  // AÇÚCAR
  if(o.acucar==='aciclo'){
    bond(244,139,224,160);at(220,170,'CH₂','at');bond(206,170,192,182);at(186,188,'O','at ox');bond(180,188,164,178);at(152,172,'CH₂','at');bond(140,178,126,188);at(112,192,'CH₂','at');bond(98,192,84,180);at(70,176,'OH','at ox');
    minX=50;maxY=210;
  } else if(hasSug){
    const O4=[200,143],C2=[215,185],C3=[185,185],C4=[176,159];
    b+=`<polygon points="${[O4,C1,C2,C3,C4].map(p=>p.join(',')).join(' ')}" class="ring sug"/>`;
    bond(...O4,...C1);bond(...C1,...C2);b+=`<line x1="${C2[0]}" y1="${C2[1]}" x2="${C3[0]}" y2="${C3[1]}" class="bd hw"/>`;bond(...C3,...C4);bond(...C4,...O4);
    at(O4[0],O4[1],'O','at ox');
    if(o.base) bond(C1[0],C1[1],244,139);
    else {bond(C1[0],C1[1],C1[0]+14,C1[1]-12);at(C1[0]+24,C1[1]-16,'OH','at ox');}
    const s2=o.acucar==='ribose'?'OH':(o.c2||'H'), s3=o.acucar==='didesoxi'?'H':(o.c3||'OH');
    bond(C2[0],C2[1],C2[0],C2[1]+20);at(C2[0]+(s2.length>2?6:0),C2[1]+30,s2,s2==='H'?'at':'at '+(s2.includes('F')?'fl':'ox')+(o.hl2?' hl':''));
    bond(C3[0],C3[1],C3[0],C3[1]+20);at(C3[0],C3[1]+30,s3,s3==='H'?'at'+(o.hl3?' hl':''):'at '+(s3.includes('N')?'nt':'ox')+(o.hl3?' hl':''));
    bond(C4[0],C4[1],160,141);at(150,141,'CH₂','at');
    if(o.num){[['1′',C1[0]+14,C1[1]+12],['2′',C2[0]+13,C2[1]+4],['3′',C3[0]-13,C3[1]+4],['4′',C4[0]-12,C4[1]+12],['5′',150,124]].forEach(n=>{lb+=`<text x="${n[1]}" y="${n[2]}" text-anchor="middle" class="cn">${n[0]}</text>`});}
    // fosfatos
    let x=138;
    if(o.fosf===0){bond(140,141,124,141);at(112,141,'HO','at ox');minX=95;}
    else{
      for(let i=0;i<o.fosf;i++){
        bond(x,141,x-12,141);at(x-20,141,'O','at ox');bond(x-28,141,x-38,141);
        const px=x-48;b+=`<circle cx="${px}" cy="141" r="11" class="pp"/>`;at(px,141,'P','at pt');
        dblOut(px,130,px,116);at(px,108,'O','at ox');bond(px,152,px,164);at(px,176,'O⁻','at ox');
        x=px-10;
      }
      bond(x,141,x-10,141);at(x-20,141,'O⁻','at ox');minX=x-38;
    }
    maxY=Math.max(maxY,228);if(!o.base)minY=108;
  }
  if(o.rot&&hasSug&&o.base){ // caixas didáticas
    lb+=`<text x="245" y="${o.base==='A'||o.base==='G'?46:34}" text-anchor="middle" class="tag tg1">base nitrogenada</text><text x="196" y="246" text-anchor="middle" class="tag tg2">pentose</text>${o.fosf?`<text x="${minX+40}" y="214" text-anchor="middle" class="tag tg3">fosfato</text>`:''}`;
    minY=Math.min(minY,18);maxY=252;
  }
  const vb=`${minX-6} ${minY-8} ${maxX-minX+18} ${maxY-minY+16}`;
  return `<svg viewBox="${vb}" class="mol" role="img" aria-label="estrutura química">${b}${lb}</svg>`;
}
window.mol=mol;

/* ---------- Catálogo de moléculas para os exercícios ---------- */
window.MOLS=[
 {n:"Adenina",c:"R",o:{base:"A"}},{n:"Guanina",c:"R",o:{base:"G"}},{n:"Citosina",c:"M",o:{base:"C"}},{n:"Timina",c:"M",o:{base:"T"}},{n:"Uracila",c:"M",o:{base:"U"}},
 {n:"Adenosina",c:"S",o:{base:"A",acucar:"ribose"}},{n:"Guanosina",c:"S",o:{base:"G",acucar:"ribose"}},{n:"Citidina",c:"S",o:{base:"C",acucar:"ribose"}},{n:"Uridina",c:"S",o:{base:"U",acucar:"ribose"}},
 {n:"Desoxitimidina",c:"S",o:{base:"T",acucar:"desoxi"}},{n:"Desoxiadenosina",c:"S",o:{base:"A",acucar:"desoxi"}},{n:"Desoxicitidina",c:"S",o:{base:"C",acucar:"desoxi"}},
 {n:"AMP (adenilato)",c:"T",o:{base:"A",acucar:"ribose",fosf:1}},{n:"GMP (guanilato)",c:"T",o:{base:"G",acucar:"ribose",fosf:1}},{n:"UMP (uridilato)",c:"T",o:{base:"U",acucar:"ribose",fosf:1}},
 {n:"dGMP",c:"T",o:{base:"G",acucar:"desoxi",fosf:1}},{n:"dTMP",c:"T",o:{base:"T",acucar:"desoxi",fosf:1}},{n:"dCMP",c:"T",o:{base:"C",acucar:"desoxi",fosf:1}},
 {n:"ATP",c:"T",o:{base:"A",acucar:"ribose",fosf:3}},{n:"dATP",c:"T",o:{base:"A",acucar:"desoxi",fosf:3}},{n:"CTP",c:"T",o:{base:"C",acucar:"ribose",fosf:3}},{n:"dTTP",c:"T",o:{base:"T",acucar:"desoxi",fosf:3}},{n:"GDP",c:"T",o:{base:"G",acucar:"ribose",fosf:2}}
];
window.MOLCLS={R:"Base púrica (R)",M:"Base pirimídica (M)",S:"Nucleosídeo (S)",T:"Nucleotídeo (T)"};

/* ---------- Figuras das lições ---------- */
const F={};
F.dogma=()=>{let s=`<defs><linearGradient id="dgA" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#9cc0ff"/><stop offset="1" stop-color="#2556b8"/></linearGradient><linearGradient id="dgB" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#ff9fc0"/><stop offset="1" stop-color="#c0185c"/></linearGradient></defs>`;
 /* DNA: duas fitas torcidas com degraus */
 let d1='',d2='';for(let i=0;i<=40;i++){const x=20+i*2.4,y1=96+16*Math.sin(i*0.32),y2=96-16*Math.sin(i*0.32);d1+=(i?'L':'M')+x.toFixed(1)+' '+y1.toFixed(1);d2+=(i?'L':'M')+x.toFixed(1)+' '+y2.toFixed(1);
  if(i%3===0&&i<40)s+=`<line x1="${x.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${['#2e9e5b','#d9534f','#3b6fd8','#8e5bd8'][(i/3)%4]}" stroke-width="3" opacity=".85"/>`;}
 s+=`<path d="${d1}" fill="none" stroke="url(#dgA)" stroke-width="6" stroke-linecap="round"/><path d="${d2}" fill="none" stroke="url(#dgB)" stroke-width="6" stroke-linecap="round"/>`;
 /* RNA: uma fita só */
 let r='';for(let i=0;i<=34;i++){const x=168+i*2.4,y=96+12*Math.sin(i*0.4);r+=(i?'L':'M')+x.toFixed(1)+' '+y.toFixed(1);if(i%3===0)s+=`<line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${x.toFixed(1)}" y2="${(y-14).toFixed(1)}" stroke="${['#2e9e5b','#d9534f','#3b6fd8','#e0a020'][(i/3)%4]}" stroke-width="3"/>`;}
 s+=`<path d="${r}" fill="none" stroke="#e8618c" stroke-width="6" stroke-linecap="round"/>`;
 /* proteína: contas */
 const cor=['#ffb25b','#7fb8ff','#c79bf2','#7fe0a5','#ff8f8f'];for(let i=0;i<6;i++){const x=318+i*16,y=96+(i%2?6:-6);s+=`<circle cx="${x}" cy="${y}" r="9" fill="${cor[i%5]}" stroke="#555" stroke-opacity=".35"/><ellipse cx="${x-3}" cy="${y-3.5}" rx="3" ry="1.8" fill="#fff" opacity=".7"/>`;}
 const seta=(x1,x2,t,y=96)=>`<path d="M${x1} ${y} H${x2}" stroke="var(--ink)" stroke-width="2.5"/><path d="M${x2} ${y} l-8 -5 v10z" fill="var(--ink)"/>`+T((x1+x2)/2,y-12,t,'sm b');
 s+=seta(124,160,'')+seta(256,300,'');
 s+=T(142,64,'transcrição','sm b')+T(278,64,'tradução','sm b');
 s+=`<path d="M38 66 C38 30 92 30 92 66" fill="none" stroke="var(--ink)" stroke-width="2.5"/><path d="M92 68 l-6 -9 h10z" fill="var(--ink)"/>`+T(66,26,'replicação','sm b');
 s+=`<path d="M208 186 C200 200 76 200 68 186" fill="none" stroke="var(--mut)" stroke-width="2" stroke-dasharray="5 4"/><path d="M68 184 l-3 10 l9 -4z" fill="var(--mut)"/>`+T(138,214,'transcrição reversa (HIV): RNA vira DNA','sm');
 s+=T(68,150,'DNA','h')+T(68,168,'o livro (no núcleo)','sm')+T(208,150,'RNA','h')+T(208,168,'a xerox','sm')+T(358,150,'PROTEÍNA','h')+T(358,168,'o bolo pronto','sm');
 return svg('0 0 420 222',s,'Dogma central: o DNA é copiado em RNA (transcrição) e o RNA é lido para fazer proteína (tradução); o DNA também se copia (replicação)');};

F.nucleotideo=()=>mol({base:'A',acucar:'ribose',fosf:1,num:true,rot:true});
F.bases=()=>`<div class="molrow">${['A','G','C','T','U'].map(b=>`<figure>${mol({base:b})}<figcaption>${{A:'Adenina · purina',G:'Guanina · purina',C:'Citosina · pirimidina',T:'Timina · pirimidina (DNA)',U:'Uracila · pirimidina (RNA)'}[b]}</figcaption></figure>`).join('')}</div>`;
F.acucares=()=>`<div class="molrow two"><figure>${mol({acucar:'ribose',num:true,hl2:true})}<figcaption>Ribose (RNA): OH no C2′</figcaption></figure><figure>${mol({acucar:'desoxi',num:true,hl2:true})}<figcaption>2′-desoxirribose (DNA): H no C2′</figcaption></figure></div>`;

F.fita=()=>{let s='';const L3=['A','T','G'];
 for(let i=0;i<3;i++){const o=i*80;
  s+=`<polygon points="120,${o+26} 139,${o+40} 132,${o+62} 108,${o+62} 101,${o+40}" fill="var(--p3s)" stroke="var(--p3)" stroke-width="1.5"/>`+T(120,o+50,'d','xs');
  s+=L(70,o+26,101,o+40)+L(139,o+40,172,o+40)+R(172,o+26,40,28,'bx '+BC[L3[i]],6)+T(192,o+46,L3[i],'h');
  s+=`<circle cx="60" cy="${o+20}" r="13" class="pp"/>`+T(60,o+25,'P','b');
  s+=T(94,o+30,'5′','xs')+T(100,o+76,'3′','xs');
  if(i<2)s+=L(108,o+62,70,o+94);}
 s+=T(30,24,'5′','h b3t')+T(84,254,'3′-OH livre','sm b3t');s+=L(108,222,108,238);
 s+=`<rect x="42" y="66" width="72" height="50" rx="8" class="hl0"/>`+L(116,86,250,96,'ln lead')+T(256,92,'ligação','sm b','start')+T(256,108,'3′,5′-fosfodiéster','sm b','start');
 s+=T(8,62,'fosfato livre','xs','start');
 s+=R(250,150,170,64,'bx b0')+T(335,176,'5′-ATG-3′','h b1t')+T(335,198,'escreve-se de 5′ para 3′','xs');
 return svg('0 0 430 262',s,'Fita de DNA');};

F.helice=()=>{const P=[['G','C',3],['A','T',2],['T','A',2],['C','G',3],['A','T',2],['G','C',3]];let s='';
 s+=R(70,24,16,214,'bb',8)+R(334,24,16,214,'bb',8);
 P.forEach((p,i)=>{const y=34+i*34;s+=R(92,y,64,24,'bx '+BC[p[0]],6)+T(124,y+17,p[0],'h')+R(264,y,64,24,'bx '+BC[p[1]],6)+T(296,y+17,p[1],'h');
  for(let k=0;k<p[2];k++){const yy=y+6+k*(p[2]===3?6:10)+(p[2]===2?2:0);s+=L(160,yy,260,yy,'hb');}
  s+=T(210,y+30,p[2]+' lig. H','xs');});
 s+=T(78,18,'5′','h b3t')+T(78,256,'3′','h b3t')+T(342,18,'3′','h b3t')+T(342,256,'5′','h b3t');
 s+=L(56,40,56,110,'ln','')+L(56,160,56,226,'ln','ak')+L(368,226,368,40,'ln','ak');
 s+=T(22,130,'esqueleto','xs','start')+T(22,144,'por fora','xs','start');
 return svg('0 0 420 266',s,'Dupla hélice antiparalela');};

F.compact=()=>svg('0 0 420 130',
 `<path d="M10 60 q12 -14 24 0 t24 0 t24 0 t24 0" class="ln b1s" fill="none"/><path d="M10 60 q12 14 24 0 t24 0 t24 0 t24 0" class="ln b2s" fill="none"/>${T(58,98,'DNA (2 nm)','sm')}
 ${L(110,60,128,60,'ln','ak')}
 <path d="M134 66 h150" class="ln"/>${[150,180,210,240,270].map(x=>`<circle cx="${x}" cy="60" r="11" class="nuc"/>`).join('')}${T(210,98,'nucleossomos (histonas)','sm')}
 ${L(292,60,310,60,'ln','ak')}
 <path d="M338 22 q24 38 0 76 M372 22 q-24 38 0 76" class="chrom" fill="none"/>${T(355,118,'cromossomo','sm')}`,'Compactação do DNA');

/* Forquilha: com nomes (lição) ou só números (exercício) */
const FQ=[ // [número, nome, alvo x, alvo y, círculo x, círculo y]
 [1,'DNA topoisomerase',420,128,420,82],[2,'DNA helicase',332,131,334,82],[3,'SSB',300,150,322,190],[4,'DNA primase',276,158,276,210],
 [5,'DNA polimerase III',236,104,222,58],[6,'DNA polimerase I',200,165,186,214],[7,'DNA ligase',117,188,100,236]];
window.FQ=FQ;
F.forquilha=(lab=true)=>{let s='';
 s+=`<path d="M330 122 C350 112 370 132 390 122 S430 112 455 122" class="ln b1s" fill="none"/><path d="M330 140 C350 150 370 130 390 140 S430 150 455 140" class="ln b2s" fill="none"/>`;
 s+=L(330,122,40,40,'ln b1s')+L(330,140,40,222,'ln b2s');
 s+=L(52,56,300,124,'ln nw','ar');
 const pt=t=>[330-290*t,140+82*t-12];
 const seg=(a,b,c,m)=>{const p=pt(a),q=pt(b);return `<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" class="${c}" ${m?'marker-end="url(#ar)"':''}/>`};
 s+=seg(.2,.25,'ln pr')+seg(.25,.43,'ln nw','a')+seg(.45,.5,'ln pr')+seg(.5,.72,'ln nw','a')+seg(.745,.98,'ln nw');
 s+=T(470,118,'5′','xs')+T(470,148,'3′','xs')+T(30,38,'3′','xs')+T(30,230,'5′','xs');
 s+=T(56,22,'fita líder: contínua','sm b','start')+T(130,262,'fita atrasada: fragmentos de Okazaki','sm b','start');
 FQ.forEach(f=>{s+=L(f[2],f[3],f[4],f[5]+(f[5]<f[3]?12:-12),'ln lead')+`<circle cx="${f[4]}" cy="${f[5]}" r="12" class="num"/>`+T(f[4],f[5]+5,f[0],'numt');});
 s+=`<rect x="372" y="196" width="16" height="6" class="prr"/>`+T(394,203,'primer de RNA','xs','start')+L(372,222,388,222,'ln nw')+T(394,226,'DNA novo','xs','start');
 const out=svg('0 0 490 272',s,'Forquilha de replicação');
 return lab?out+`<div class="lab" style="margin-top:8px">${FQ.map(f=>`<label><b>${f[0]}</b>${f[1]}</label>`).join('')}</div>`:out;};

F.transcricao=()=>svg('0 0 440 190',
 `<path d="M10 70 H140 C170 70 180 40 220 40 S270 70 300 70 H430" class="ln b1s" fill="none"/>
  <path d="M10 92 H140 C170 92 180 122 220 122 S270 92 300 92 H430" class="ln b2s" fill="none"/>
  <ellipse cx="220" cy="82" rx="74" ry="58" class="pol"/>${T(220,16,'RNA polimerase','sm b')}
  <path d="M206 112 C190 140 150 150 110 160" class="ln rn" fill="none"/>${T(100,166,'5′','h b3t')}
  ${T(110,184,'RNA nascente: cresce 5′→3′','xs','start')}
  ${T(300,114,'fita lida 3′→5′','xs','start')}${T(300,128,'(“codificante” na prova)','xs','start')}
  ${T(22,62,'5′','xs')}${T(22,110,'3′','xs')}${T(420,62,'3′','xs')}${T(420,110,'5′','xs')}${L(340,30,400,30,'ln','ak')}${T(370,22,'avança','xs')}`,'Transcrição');

F.processamento=()=>{let s='';
 const ex=(x,w,n,y,cl)=>R(x,y,w,26,'bx '+cl,4)+T(x+w/2,y+18,n,'sm b');
 s+=T(10,22,'pré-mRNA (transcrito primário), no núcleo','sm b','start');
 s+=L(10,45,430,45)+ex(14,56,'Éxon 1',32,'e1')+ex(118,56,'Éxon 2',32,'e2')+ex(222,56,'Éxon 3',32,'e3')+ex(326,56,'Éxon 4',32,'e4');
 s+=T(95,76,'íntron','xs')+T(199,76,'íntron','xs')+T(303,76,'íntron','xs');
 s+=L(220,84,220,104,'ln','ak');
 s+=T(10,124,'mRNA maduro','sm b','start')+`<circle cx="26" cy="146" r="14" class="cap"/>`+T(26,150,'m⁷G','xs b');
 s+=ex(42,56,'Éxon 1',133,'e1')+ex(98,56,'Éxon 2',133,'e2')+ex(154,56,'Éxon 3',133,'e3')+ex(210,56,'Éxon 4',133,'e4')+T(300,151,'AAAAAA…','sm b')+T(26,180,'quepe 5′','xs')+T(300,180,'cauda poli-A 3′','xs');
 s+=T(10,208,'Splicing alternativo:','sm b','start')+ex(150,40,'E1',194,'e1')+ex(190,40,'E2',194,'e2')+ex(230,40,'E4',194,'e4')+ex(300,40,'E1',194,'e1')+ex(340,40,'E3',194,'e3')+ex(380,40,'E4',194,'e4');
 return svg('0 0 440 228',s,'Processamento do RNA');};

F.ribossomo=()=>{let s='';
 s+=`<path d="M60 40 Q60 14 100 14 H330 Q370 14 370 40 V108 H60 Z" class="rib"/>${T(215,32,'subunidade maior','xs')}`;
 s+=`<path d="M70 128 H360 Q360 170 320 170 H110 Q70 170 70 128 Z" class="rib"/>${T(215,162,'subunidade menor','xs')}`;
 s+=L(14,124,420,124,'ln rn');s+=T(8,128,'5′','xs')+T(428,128,'3′','xs');
 const xs=[130,215,300],sit=['E','P','A'];
 xs.forEach((x,i)=>{s+=T(x,142,['AUG','UUC','GGA'][i],'sm b')+T(x-26,98,sit[i],'h b1t');});
 s+=`<path d="M200 108 V72 H230 V108" class="trna"/>${T(215,118,'AAG','xs b')}<path d="M115 108 V72 H145 V108" class="trna fade"/>${T(130,118,'UAC','xs')}`;
 s+=`<circle cx="215" cy="62" r="9" class="aa"/><circle cx="197" cy="50" r="9" class="aa"/>${T(197,54,'M','xs')}${T(215,66,'F','xs')}`;
 s+=`<path d="M285 108 V72 H315 V108" class="trna"/>${T(300,118,'CCU','xs b')}<circle cx="300" cy="62" r="9" class="aa a2"/>${T(300,66,'G','xs')}`;
 s+=L(300,190,380,190,'ln','ak')+T(300,208,'o ribossomo anda 5′→3′','xs','start');
 return svg('0 0 440 216',s,'Ribossomo');};

F.rotas=()=>{let s='';
 const B=(x,y,w,t,c)=>R(x,y,w,30,'bx '+c,8)+T(x+w/2,y+20,t,'xs b');
 s+=B(150,10,140,'CITOSOL (ribossomo)','b0');
 s+=B(6,86,96,'NÚCLEO','b1')+B(112,86,108,'MITOCÔNDRIA','b2')+B(230,86,108,'PEROXISSOMO','b2')+B(348,86,90,'RE','b2');
 s+=L(185,42,60,82,'ln c1','ab')+L(205,42,166,82,'ln c2','ag')+L(240,42,284,82,'ln c2','ag')+L(268,42,390,82,'ln c2','ag');
 s+=B(348,150,90,'GOLGI','b3')+L(393,118,393,146,'ln c3','ar');
 s+=B(150,224,100,'ENDOSSOMO','b3')+B(20,224,100,'LISOSSOMO','b3')+B(262,224,90,'MEMBRANA','b3')+B(362,224,76,'FORA','b3');
 s+=L(360,182,230,220,'ln c3','ar')+L(380,182,310,220,'ln c3','ar')+L(400,182,400,220,'ln c3','ar')+L(148,239,124,239,'ln c3','ar');
 s+=T(400,270,'secreção','xs');
 s+=T(10,150,'azul: pelo poro','xs b1t','start')+T(10,166,'verde: translocador','xs b2t','start')+T(10,182,'rosa: em vesículas','xs b3t','start');
 return svg('0 0 444 280',s,'Rotas das proteínas');};

F.srp=()=>svg('0 0 440 214',
 `<rect x="0" y="140" width="440" height="22" class="mem"/>${T(8,132,'citosol','xs','start')}${T(8,155,'membrana do RER','xs','start')}${T(8,182,'lúmen do RER','xs','start')}
  <path d="M10 60 H130" class="ln rn"/><ellipse cx="60" cy="48" rx="26" ry="16" class="rib"/><path d="M60 32 q8 -14 18 -10" class="ln pr" fill="none"/>${T(70,96,'1. sai o sinal','xs')}
  <path d="M150 60 H280" class="ln rn"/><ellipse cx="210" cy="48" rx="26" ry="16" class="rib"/><path d="M210 32 q8 -14 18 -10" class="ln pr" fill="none"/><circle cx="232" cy="20" r="10" class="srp"/>${T(250,24,'SRP','xs b','start')}${T(215,96,'2. a SRP pausa e leva','xs')}
  <rect x="340" y="134" width="24" height="34" class="trl"/><path d="M300 110 H420" class="ln rn"/><ellipse cx="352" cy="118" rx="26" ry="16" class="rib"/><path d="M352 134 V188 q0 10 -14 10" class="ln nw" fill="none"/>${T(352,90,'3. entra no lúmen','xs')}${T(372,194,'translocador','xs','start')}`,'Entrada cotraducional');

F.golgi=()=>{let s='';const lab=['rede cis: recebe do RE','cis: remove manoses','medial: põe GlcNAc','trans: galactose, ácido siálico','rede trans: sulfatação, despacha'];
 for(let i=0;i<5;i++){const y=200-i*36;s+=`<path d="M30 ${y} Q120 ${y-26} 210 ${y} Q120 ${y-8} 30 ${y} Z" class="cis c${i}"/>`+T(222,y-6,lab[i],'xs','start');}
 s+=T(120,228,'face cis (entrada, vem do RE)','xs b')+T(120,22,'face trans (saída)','xs b');
 s+=`<circle cx="18" cy="214" r="7" class="ves"/><circle cx="214" cy="30" r="7" class="ves"/>`;
 return svg('0 0 420 236',s,'Complexo de Golgi');};

F.endossomo=()=>svg('0 0 440 230',
 `<rect x="0" y="10" width="440" height="16" class="mem"/>${T(436,44,'membrana plasmática','xs','end')}
  <circle cx="60" cy="62" r="10" class="ves"/>${L(60,28,60,50,'ln','ak')}${T(60,88,'endocitose','xs')}
  <ellipse cx="180" cy="118" rx="64" ry="28" class="endo"/>${T(180,122,'endossomo inicial','xs b')}${L(72,68,124,98,'ln','ak')}
  <ellipse cx="320" cy="176" rx="62" ry="24" class="endo d"/>${T(320,180,'endossomo tardio','xs b')}${L(236,132,262,156,'ln','ak')}
  <circle cx="384" cy="92" r="32" class="lis"/>${T(384,96,'lisossomo','xs b')}${L(350,154,370,128,'ln','ak')}
  ${L(196,88,196,30,'ln c3','ar')}${T(204,62,'reciclagem','xs','start')}
  <rect x="24" y="180" width="90" height="28" rx="8" class="bx b3"/>${T(69,199,'Golgi','sm b')}${L(100,178,130,140,'ln c3','ar')}${T(69,224,'vem do Golgi e volta a ele','xs')}`,'Sistema endossomal');

F.nucleo=()=>{const cx=130,cy=130;const P=(r,a)=>[cx+r*Math.cos(a*Math.PI/180),cy+r*Math.sin(a*Math.PI/180)];
 const rer=P(96,-40);const por=P(90,28);
 let s=`<circle cx="${cx}" cy="${cy}" r="96" class="env"/><circle cx="${cx}" cy="${cy}" r="84" class="env2"/><circle cx="${cx}" cy="${cy}" r="78" class="lam"/>
  <g transform="rotate(28 ${por[0]} ${por[1]})"><rect x="${por[0]-12}" y="${por[1]-9}" width="24" height="18" class="poregap"/></g>
  <path d="M${rer[0]} ${rer[1]} C230 50 250 70 280 58 S330 44 360 56" class="rer" fill="none"/><path d="M${rer[0]-6} ${rer[1]-8} C228 34 252 52 282 40 S332 28 360 38" class="rer" fill="none"/>
  ${[240,270,300,330].map((x,i)=>`<circle cx="${x}" cy="${i%2?40:34}" r="3" class="dotk"/>`).join('')}
  ${T(cx,cy-4,'DNA + proteínas','sm')}${T(cx,cy+14,'(cromatina)','xs')}`;
 const lab=(y,t,tx,ty)=>L(tx,ty,244,y-4,'ln lead')+T(250,y,t,'xs','start');
 s+=T(372,30,'RE rugoso','xs','start');
 s+=lab(110,'membrana externa: contínua ao RER',...P(96,-12))+lab(134,'membrana interna',...P(84,4))+lab(156,'lâmina nuclear (laminas)',...P(78,14))+lab(196,'poro nuclear',...P(96,30));
 return svg('0 0 460 240',s,'Núcleo');};

F.mito=()=>{const cx=190,cy=105,rx=150,ry=62;let s=`<ellipse cx="${cx}" cy="${cy}" rx="168" ry="80" class="mo"/><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="var(--bg)" stroke="var(--p2)" stroke-width="2.5"/>`;
 const yt=x=>cy-ry*Math.sqrt(Math.max(0,1-((x-cx)/rx)**2)),yb=x=>2*cy-yt(x);
 [80,140,200,260].forEach(x=>{const a=yt(x);s+=`<path d="M${x-7} ${a+1} V${a+44} q7 10 14 0 V${a+1}" fill="var(--p2s)" stroke="var(--p2)" stroke-width="2"/>`;});
 [110,170,230,290].forEach(x=>{const a=yb(x);s+=`<path d="M${x-7} ${a-1} V${a-44} q7 -10 14 0 V${a-1}" fill="var(--p2s)" stroke="var(--p2)" stroke-width="2"/>`;});
 s+=`<text x="${cx}" y="${cy+4}" text-anchor="middle" class="xs b halo">matriz: ciclo do ácido cítrico, DNA próprio</text>`;
 s+=L(320,52,350,24,'ln lead')+T(354,22,'membrana externa','xs','start');
 s+=L(312,92,372,92,'ln lead')+T(376,88,'espaço','xs','start')+T(376,100,'intermembranar','xs','start');
 s+=L(250,152,290,190,'ln lead')+T(294,200,'membrana interna (cristas):','xs','start')+T(294,214,'cadeia transportadora e ATP sintase','xs','start');
 return svg('0 0 470 222',s,'Mitocôndria');};

F.citoesq=()=>{let s='';
 s+=T(10,22,'Filamento de actina · 7 nm · ATP','sm b','start');for(let i=0;i<22;i++){s+=`<circle cx="${20+i*16}" cy="${44+(i%2?6:-6)}" r="7" class="act"/>`}
 s+=T(10,86,'Filamento intermediário · 10 nm · sem nucleotídeo','sm b','start');for(let k=0;k<4;k++){s+=`<path d="M14 ${104+k*3} q22 ${k%2?-8:8} 44 0 t44 0 t44 0 t44 0 t44 0 t44 0 t44 0 t44 0" class="fi" fill="none"/>`}
 s+=T(10,146,'Microtúbulo · 25 nm · GTP · tubo oco','sm b','start');
 for(let r=0;r<3;r++)for(let i=0;i<20;i++){s+=`<rect x="${14+i*16}" y="${156+r*13}" width="15" height="12" rx="3" class="${(i+r)%2?'tb ta':'tb tb2'}"/>`}
 s+=`<circle cx="380" cy="175" r="24" class="mtc"/>`;for(let i=0;i<13;i++){const a=i/13*6.283;s+=`<circle cx="${380+20*Math.cos(a)}" cy="${175+20*Math.sin(a)}" r="4.5" class="tb ${i%2?'ta':'tb2'}"/>`}
 s+=T(380,214,'corte: 13','xs');
 return svg('0 0 420 222',s,'As três famílias do citoesqueleto');};

F.juncoes=()=>{let s='';
 s+=R(20,20,120,220,'cell',10)+R(152,20,120,220,'cell',10);
 s+=`<rect x="10" y="242" width="274" height="10" class="lb"/>`;
 const lab=(y,t,c)=>L(146,y,290,y,'ln lead')+T(296,y+4,t,'xs '+c,'start');
 s+=`${[30,36,42].map(y=>L(132,y,160,y,'ln tj')).join('')}`+lab(36,'ocludente: veda','b1t');
 s+=`<rect x="128" y="62" width="6" height="16" class="plq"/><rect x="158" y="62" width="6" height="16" class="plq"/>${L(134,70,158,70,'ln cad')}${L(60,70,128,70,'ln actl')}${L(164,70,234,70,'ln actl')}`+lab(70,'aderente: caderina + actina','b3t');
 s+=`<rect x="126" y="104" width="8" height="22" class="plq"/><rect x="158" y="104" width="8" height="22" class="plq"/>${L(134,108,158,108,'ln cad')}${L(134,122,158,122,'ln cad')}<path d="M126 110 q-30 -20 -60 10 M126 120 q-30 20 -60 30 M166 110 q30 -20 60 10 M166 120 q30 20 60 30" class="fil" fill="none"/>`+lab(115,'desmossomo: caderina + intermediários','b2t');
 s+=`${[156,164,172].map(y=>`<rect x="136" y="${y}" width="20" height="5" rx="2" class="cx"/>`).join('')}`+lab(166,'comunicante: canais (conexinas)','b0t');
 s+=`<rect x="60" y="232" width="24" height="7" class="plq"/><path d="M72 232 q-10 -30 -30 -40 M72 232 q10 -30 30 -40" class="fil" fill="none"/>${L(72,239,72,244,'ln itg')}`;
 s+=L(84,236,290,214,'ln lead')+T(296,214,'hemidesmossomo:','xs b2t','start')+T(296,228,'integrina + intermediários','xs b2t','start');
 s+=T(80,14,'apical (luz)','xs')+T(150,266,'lâmina basal (matriz)','xs');
 return svg('0 0 560 272',s,'Junções celulares');};

F.mec=()=>{let s='';
 s+=L(14,110,410,110,'ln ha')+T(212,212,'eixo: ácido hialurônico (GAG não sulfatado)','xs');
 [60,140,220,300,380].forEach((x,i)=>{s+=L(x,110,x,i%2?30:190,'ln core');for(let k=0;k<6;k++){const y=i%2?100-k*12:120+k*12;s+=L(x,y,x-16,y-6,'ln gag')+L(x,y,x+16,y-6,'ln gag');}});
 s+=T(140,18,'proteína central','xs b')+T(300,18,'cadeias de GAG (negativas)','xs');
 return svg('0 0 424 222',s,'Agregado de proteoglicanos');};

window.FIG=F;
})();
