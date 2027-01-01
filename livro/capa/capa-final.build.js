// Capa final. Uso: NODE_PATH=<node_modules com opentype.js> node capa-final.build.js
// Cria capa-final.html (folha aberta, 3 mm de sangria) e capa-a4.html (frente e contracapa em A4)
const ot=require('opentype.js'),fs=require('fs'),path=require('path'),A=ot.loadSync(path.join(__dirname,'../fontes/Anton-Regular.ttf'));
const SPINE=+process.env.SPINE||8,B=+process.env.B||3,TW=420+SPINE+2*B,TH=297+2*B; // SPINE em mm: acertar com o número final de páginas e o papel
const K='#12100f',W='#f1ebe0',O='#ee5a1f',STRINGS=process.env.STRINGS==='1';
const CAP=859; // altura das maiúsculas da Anton em 1000 unidades
// Letras à escala: base e topo exatos nas maiúsculas, a mesma largura relativa em toda a linha.
// Devolve o contorno a partir de x (borda visível da 1ª letra) e a largura visível. trk em mm entre letras.
const word=(t,x,base,cap,sx,trk=0)=>{const sy=cap/CAP;let pen=0,d='',x0=null,x1=0;A.stringToGlyphs(t).forEach((g,i,a)=>{const b=g.getPath(0,0,1000),q=b.getBoundingBox();if(q.x2>q.x1){if(x0===null)x0=q.x1*sx;x1=pen+q.x2*sx}
  const X=v=>(x+pen-x0+v*sx).toFixed(3),Y=v=>(base+v*sy).toFixed(3);
  for(const c of b.commands)d+=c.type==='Z'?'Z':c.type==='Q'?`Q${X(c.x1)} ${Y(c.y1)} ${X(c.x)} ${Y(c.y)}`:c.type==='C'?`C${X(c.x1)} ${Y(c.y1)} ${X(c.x2)} ${Y(c.y2)} ${X(c.x)} ${Y(c.y)}`:`${c.type}${X(c.x)} ${Y(c.y)}`;
  const n=a[i+1];pen+=g.advanceWidth*1000/A.unitsPerEm*sx+(n?A.getKerningValue(g,n)*1000/A.unitsPerEm*sx+trk:0)});return{d,w:x1-x0}};
const put=(f,t,x,base,cap,sx,trk)=>`<path d="${word(t,x,base,cap,sx,trk).d}" fill="${f}"/>`;
// a mesma escala de letra, com o espaço entre letras a acertar a largura pedida
const fit=(f,t,x,base,cap,sx,w)=>put(f,t,x,base,cap,sx,(w-word(t,x,base,cap,sx).w)/(t.length-1));
// grelha comum: margem 12, topo 27, bases 137 e 254, base final 279, segunda coluna em 131
const M=12,TOP=27,B1=137,B2=254,END=279,C2=131,NX=103.5,NW=23,SX=.051,H=110,LW=NX-4.5-M,RW=198-C2;
const front=()=>{let s=`<rect x="0" y="-5" width="213" height="307" fill="${K}"/>`;
 s+=fit(W,'TEOR',M,B1,H,SX,LW)+put(W,'A',C2-1.2,B1,H,SX)+fit(W,'MUS',M,B2,H,SX,LW)+fit(W,'CAL',C2,B2,H,SX,RW);
 // braço: a pestana assenta no topo das letras, o 5º trasto cai entre as duas linhas e o 12º na base de MUSICAL
 const L=2*(B2-TOP),P=n=>TOP+L*(1-2**(-n/12)),cx=NX+NW/2,R=NX+NW;
 s+=`<path d="M${NX} 307V${TOP-2.2}C${NX} 21.5 ${NX-5} 21.5 ${NX-5} 15V-6H${R+5}V15C${R+5} 21.5 ${R} 21.5 ${R} ${TOP-2.2}V307Z" fill="${O}"/>`;
 for(const y of[5.8,15.4])for(const q of[-1,1]){const e=q<0?NX-5:R+5;s+=`<rect x="${q<0?e-2.2:e-.2}" y="${y-.9}" width="2.4" height="1.8" fill="${O}"/><rect x="${q<0?e-8:e+2}" y="${y-2.8}" width="6" height="5.6" rx="2" fill="${O}"/><circle cx="${cx+q*9.5}" cy="${y}" r="1.7" fill="${K}"/>`}
 if(STRINGS)for(let i=0;i<6;i++){const x=NX+2.9+i*(NW-5.8)/5;s+=`<path d="M${x} ${TOP}V307" stroke="${K}" stroke-width="${.75-i*.09}"/>`}
 for(const n of[3,5,7,9,15]){s+=`<circle cx="${cx}" cy="${(P(n)+P(n-1))/2}" r="3" fill="${K}"/>`}
 for(const q of[-1,1])s+=`<circle cx="${cx+q*5.16}" cy="${(P(12)+P(11))/2}" r="2.4" fill="${K}"/>`;
 for(let n=1;n<16;n++)s+=`<rect x="${NX-.1}" y="${P(n)-.7}" width="${NW+.2}" height="1.4" fill="${K}"/>`;
 s+=`<rect x="${NX-.1}" y="${TOP-2.4}" width="${NW+.2}" height="2.4" fill="${K}"/>`;
 const pg=LW/word('PARA GUITARRISTAS',0,0,1,.01).w*.01;
 return s+put(W,'PARA GUITARRISTAS',M,END,13.2,pg)+put(O,'FEITO POR',C2,END-13.2+3.7,3.7,.0045,.12)+put(W,'ANDRÉ CAMÕES',C2,END,7,.0083,.12)};
const back=()=>{const LI=['Fundamentos','Primeiros acordes','Escalas e tonalidade','Harmonia','Acordes mais ricos','Melodias e solos','Passo seguinte','Composição'],w=107;
 let s=`<rect x="-3" y="-5" width="213" height="307" fill="${K}"/>`;
 s+=put(W,'49',M,168,141,w/word('49',0,0,1,1).w)+put(O,'LIÇÕES',M,B2,60,w/word('LIÇÕES',0,0,1,1).w);
 s+=`<g font-family="Libre Franklin" fill="${W}">`+LI.map((l,i)=>`<text x="${C2}" y="${TOP+4+i*9.2}" font-size="5.5" font-weight="600"><tspan fill="${O}">${i+1}</tspan><tspan x="${C2+7}">${l}</tspan></text>`).join('');
 return s+['Das notas no braço','à composição.','Cada lição tem quatro','páginas, para teres à frente','enquanto tocas.'].map((l,i)=>`<text x="${C2}" y="${B2-(4-i)*7.4-(i<2?3.6:0)}" font-size="5.2" font-weight="500">${l}</text>`).join('')+'</g>'};
const spine=()=>{const t='TEORIA MUSICAL PARA GUITARRISTAS',a='ANDRÉ CAMÕES',c=4.4,ca=3.4,aw=word(a,0,0,ca,.0041,.08).w;
 return`<rect y="-5" width="${SPINE}" height="307" fill="${O}"/><g transform="translate(${SPINE/2},0) rotate(90)">${put(K,t,TOP,c/2,c,.0053,.1)}${put(K,a,END-aw,ca/2,ca,.0041,.08)}</g>`};
const page=(size,body)=>`<!DOCTYPE html><html lang="pt-PT"><head><meta charset="utf-8"><title>Teoria Musical para Guitarristas, capa</title><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Libre+Franklin:wght@500;600&display=block"><style>@page{size:${size};margin:0}html,body{background:${K}}body{margin:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}svg{display:block;overflow:hidden;break-after:page}svg:last-child{break-after:auto}</style></head><body>${body}</body></html>`;
const out=process.env.OUT||__dirname;
fs.writeFileSync(path.join(out,'capa-final.html'),page(`${TW}mm ${TH}mm`,`<svg style="width:${TW}mm;height:${TH}mm" viewBox="${-B} ${-B} ${TW} ${TH}">${back()}<g transform="translate(${210+SPINE},0)">${front()}</g><g transform="translate(210,0)">${spine()}</g></svg>`));
const a4=s=>`<svg style="width:210mm;height:297mm" viewBox="0 0 210 297">${s}</svg>`;
fs.writeFileSync(path.join(out,'capa-a4.html'),page('210mm 297mm',a4(front())+a4(back())));
