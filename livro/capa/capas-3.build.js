const ot=require('opentype.js'),fs=require('fs');const L=ot.loadSync('/tmp/w/f/LondrinaSolid-Black.ttf'),A=ot.loadSync('/tmp/w/f/Anton-Regular.ttf');
// contorno do texto em pontos, normalizado a [0,1]x[0,1]
const flat=(font,t,gap=0)=>{let x=0;const cs=[];for(const g of font.stringToGlyphs(t)){const p=g.getPath(x,0,1000);let c=[],o=null;for(const k of p.commands){if(k.type==='M'){c=[[k.x,k.y]];cs.push(c);o=k}else if(k.type==='Z'){const a=c[0];for(let i=1;i<=8;i++)c.push([o.x+(a[0]-o.x)*i/8,o.y+(a[1]-o.y)*i/8]);o={x:a[0],y:a[1]}}else{const n=12;for(let i=1;i<=n;i++){const u=i/n,v=1-u;c.push(k.type==='L'?[o.x+(k.x-o.x)*u,o.y+(k.y-o.y)*u]:k.type==='Q'?[v*v*o.x+2*u*v*k.x1+u*u*k.x,v*v*o.y+2*u*v*k.y1+u*u*k.y]:[v**3*o.x+3*v*v*u*k.x1+3*v*u*u*k.x2+u**3*k.x,v**3*o.y+3*v*v*u*k.y1+3*v*u*u*k.y2+u**3*k.y])}o=k}}x+=g.advanceWidth*1000/font.unitsPerEm+gap}
 const P=cs.flat(),X=P.map(p=>p[0]),Y=P.map(p=>p[1]),a=Math.min(...X),b=Math.max(...X),c=Math.min(...Y),d=Math.max(...Y);return cs.map(q=>q.map(([x,y])=>[(x-a)/(b-a),(y-c)/(d-c)]))};
// q(u,v) => ponto na página
const warp=(font,t,q,gap)=>flat(font,t,gap).map(c=>'M'+c.map(([u,v])=>q(u,v).map(n=>n.toFixed(2)).join(' ')).join('L')+'Z').join('');
const lerp=(a,b,t)=>a+(b-a)*t,box=(x,y,w,h)=>(u,v)=>[x+w*u,y+h*v];
// envelope: larguras em cima/baixo e curvas (flecha) em cima/baixo
const env=(cx,y0,y1,w0,w1,b0=0,b1=0)=>(u,v)=>{const s=2*u-1,k=1-s*s;return[cx+s*lerp(w0,w1,v)/2,lerp(y0-b0*k,y1+b1*k,v)]};
const BONE='#f1ebe0',K='#12100f';
const c1=()=>{const O='#ee5a1f',ix=109,iw=24,g=5;let s=`<rect width="210" height="297" fill="${K}"/>`;const r1=[27,106],r2=[143,106];
 s+=`<g fill="${BONE}"><path d="${warp(A,'TEOR',box(10,r1[0],ix-g-10,r1[1]),18)}"/><path d="${warp(A,'A',box(ix+iw+g-3,r1[0],36,r1[1]))}"/><path d="${warp(A,'MUS',box(10,r2[0],ix-g-10,r2[1]),18)}"/><path d="${warp(A,'CAL',box(ix+iw+g,r2[0],200-ix-iw-g,r2[1]),14)}"/></g>`;
 // o I das duas palavras é o mesmo braço
 s+=`<path d="M${ix} 303V24H${ix+iw}V303Z" fill="${O}"/><path d="M${ix} 25L${ix-3} -6H${ix+iw+3}L${ix+iw} 25Z" fill="${O}"/><path d="M${ix} 25H${ix+iw}" stroke="${K}" stroke-width="2.6"/>`;
 const P=n=>25+560*(1-2**(-n/12));for(let n=1;n<13;n++)s+=`<path d="M${ix} ${P(n)}H${ix+iw}" stroke="${K}" stroke-width="1.3"/>`;
 for(const n of[3,5,7,9])s+=`<circle cx="${ix+iw/2}" cy="${(P(n)+P(n-1))/2}" r="2.9" fill="${K}"/>`;
 for(const y of[6,16])for(const x of[ix-6,ix+iw+6])s+=`<rect x="${x-3}" y="${y-2.6}" width="6" height="5.2" rx="1.6" fill="${O}"/>`;
 return s+`<g fill="${BONE}"><path d="${warp(A,'PARA GUITARRISTAS',box(10,264,ix-g-10,15),28)}"/></g>`};
const BD='M0 -98C34 -98 58 -84 58 -56C58 -34 49 -26 49 -8C49 14 82 22 82 58C82 92 48 106 0 106C-48 106 -82 92 -82 58C-82 22 -49 14 -49 -8C-49 -26 -58 -34 -58 -56C-58 -84 -34 -98 0 -98Z';
const c2=()=>{const Y='#f2b705';let s=`<rect width="210" height="297" fill="${Y}"/><g transform="translate(105,180) rotate(-5) scale(.97)"><g fill="${K}"><path d="${BD}" transform="scale(1.06)"/><path d="M-10 -96L-8.500 -142L-14 -148L-12 -172Q0 -180 12 -172L14 -148L8.500 -142L10 -96Z"/>`;
 for(const y of[-153,-161,-169])for(const q of[-1,1])s+=`<ellipse cx="${q*18}" cy="${y}" rx="4.2" ry="2.7"/><rect x="${q*13-3}" y="${y-.8}" width="6" height="1.6"/>`;
 s+=`</g><g stroke="${Y}" stroke-width=".9">`;for(let i=0;i<7;i++)s+=`<path d="M-8.300 ${-137+i*5.6}H8.300"/>`;s+=`</g><g fill="${BONE}">`;
 s+=`<path d="${warp(L,'TEORIA',env(0,-76,-30,76,98,13,-3),12)}"/><path d="${warp(L,'MUSICAL',env(0,-25,32,86,134,3,2),12)}"/></g><g fill="${Y}"><path d="${warp(L,'PARA',env(0,39,57,46,48,0,2),14)}"/><path d="${warp(L,'GUITARRISTAS',env(0,62,85,146,118,-2,11),14)}"/></g>`;
 return s+`<g stroke="${Y}" stroke-width="1.6" stroke-linecap="round"><path d="M-62 48H-32M32 48H62"/></g></g>`};
const c3=()=>{const B='#1f5fd0',Y='#f7c21a';let s=`<rect width="210" height="297" fill="${B}"/><path d="M160 238C186 246 196 262 170 268C130 276 60 256 44 270C34 280 60 290 74 303" fill="none" stroke="${K}" stroke-width="4"/><g transform="translate(105,146) rotate(2.5)">`;
 s+=`<path d="M-34 -103C-34 -121 34 -121 34 -103" fill="none" stroke="${K}" stroke-width="7"/><path d="M-80 -104Q0 -108 80 -104Q87 -104 87 -96Q90 0 87 88Q87 97 79 97Q0 100 -79 97Q-87 97 -87 88Q-90 0 -87 -96Q-87 -104 -80 -104Z" fill="${K}"/><path d="M-70 95V106H-52V95M52 95V106H70V95" fill="${K}"/>`;
 for(const x of[-66,-44,-22,0,22])s+=`<circle cx="${x}" cy="-88" r="7" fill="${BONE}"/><path d="M${x} -88L${x+4.8*Math.sin(x)} ${-88-4.8*Math.cos(x)}" stroke="${K}" stroke-width="2" stroke-linecap="round"/>`;
 s+=`<circle cx="66" cy="-88" r="5" fill="${Y}"/><path d="M-76 -73Q0 -76 76 -73Q78 8 76 85Q0 88 -76 85Q-78 8 -76 -73Z" fill="none" stroke="${BONE}" stroke-width="1.6"/>`;
 s+=`<g fill="${BONE}"><path d="${warp(L,'TEORIA',env(0,-66,-12,140,138,1,7),14)}"/><path d="${warp(L,'MUSICAL',env(0,-6,41,138,140,-7,-3),14)}"/></g><g fill="${Y}"><path d="${warp(L,'PARA GUITARRISTAS',env(0,48,78,140,138,3,2),14)}"/></g>`;
 return s+'</g>'};
const C=[['7. O braço','Só letra, enorme. O I de TEORIA e o de MUSICAL são o mesmo braço de guitarra.',c1()],['8. A guitarra','Silhueta preta com o título desenhado lá dentro, à medida do corpo.',c2()],['9. O amplificador','A mesma ideia, mais rock: o título ocupa a grelha.',c3()]];
const w=s=>`<svg viewBox="0 0 210 297">${s}</svg>`;
fs.writeFileSync('/mnt/project-files/livro/capa/capas-3.html',`<!DOCTYPE html><html lang="pt-PT"><head><meta charset="utf-8"><title>Capas, terceira ronda</title><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Londrina+Solid:wght@400;900&family=Libre+Franklin:wght@400;600&display=block"><style>@page{size:210mm 297mm;margin:0}@page all{size:420mm 297mm;margin:0}*{box-sizing:border-box}body{margin:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.all{page:all;width:420mm;height:297mm;background:#d9d4d0;padding:40mm 20mm 0;display:grid;grid-template-columns:repeat(3,116mm);justify-content:space-between;align-content:start;font:12pt/1.4 'Libre Franklin',sans-serif;color:#12100f}.all svg{width:116mm;height:164mm;display:block;box-shadow:0 2mm 5mm #0005}.all h2{font:900 24pt/1 'Londrina Solid',sans-serif;margin:8mm 0 2mm}.all p{margin:0}.one{width:210mm;height:297mm;break-before:page;overflow:hidden}.one svg{width:210mm;height:297mm;display:block}</style></head><body><div class="all">${C.map(c=>`<div>${w(c[2])}<h2>${c[0]}</h2><p>${c[1]}</p></div>`).join('')}</div>${C.map(c=>`<div class="one">${w(c[2])}</div>`).join('')}</body></html>`);
