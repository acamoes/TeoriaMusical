// Desenhos do curso: braço interativo, diagramas, réguas, tablaturas, batidas e círculo das quintas.
// A cor e a forma dizem a função da nota: r fundamental (quadrado), t 3ª, q 5ª, s 7ª, n 9ª, x outras. Cordas de 0 (6ª) a 5 (1ª).
const NS=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'],NB=['C','Db','D','Eb','E','F','Gb','G','Ab','A','Bb','B'];
const raiz=k=>{const q=k.match(/^[A-G][#b]?/)[0];return NS.includes(q)?NS.indexOf(q):NB.indexOf(q)};
const ESC='rxxttxxqxxss',FN='rnnttxqqqsss',mod=(a,n=12)=>(a%n+n)%n;
const fnE=(k,m)=>ESC[mod(m-raiz(k))],fn=(k,m)=>k.includes('~')?fnE(k,m):k.includes('#9')&&mod(m-raiz(k))===3?'n':FN[mod(m-raiz(k))];
let QT=0;const LET='CDEFGAB',PCL=[0,2,4,5,7,9,11];
const spell=(k,m)=>{const d=mod(m-raiz(k)),g=[0,1,1,2,2,3,QT||/~trit|#4/.test(k)?3:4,4,/aug/.test(k)?4:5,/dim7/.test(k)?6:5,6,6][d],l=(LET.indexOf(k[0])+g)%7,a=mod((m%12)-PCL[l]+6)-6;if(Math.abs(a)>1)return NS[mod(m)];return LET[l]+(a>0?'#'.repeat(a):'b'.repeat(-a))};
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
// # e b escritos como sinais, em texto simples (SVG) e em HTML
const ST=t=>String(t).replace(/#/g,'♯').replace(/(?<=[A-G]|m7)b/g,'♭');
const SH=t=>ST(t).replace(/[♯♭]/g,'<i class="sh">$&</i>');
const casas=c=>c.split('|')[0].trim().split(/\s+/).map(f=>f==='x'?null:+f);
// ---------- formas de acordes ----------
const ABERTOS={C:'x 3 2 0 1 0|. 3 2 . 1 .',D:'x x 0 2 3 2|. . . 1 3 2',E:'0 2 2 1 0 0|. 2 3 1 . .',G:'3 2 0 0 0 3|2 1 . . . 3',A:'x 0 2 2 2 0|. . 1 2 3 .',F:'1 3 3 2 1 1|1 3 4 2 1 1|0 5 1',Am:'x 0 2 2 1 0|. . 2 3 1 .',Dm:'x x 0 2 3 1|. . . 2 3 1',Em:'0 2 2 0 0 0|. 2 3 . . .',
 C7:'x 3 2 3 1 0|. 3 2 4 1 .',D7:'x x 0 2 1 2|. . . 2 1 3',E7:'0 2 0 1 0 0|. 2 . 1 . .',G7:'3 2 0 0 0 1|3 2 . . . 1',A7:'x 0 2 0 2 0|. . 2 . 3 .',B7:'x 2 1 2 0 2|. 2 1 3 . 4',Cmaj7:'x 3 2 0 0 0|. 3 2 . . .',Amaj7:'x 0 2 1 2 0|. . 2 1 3 .',Am7:'x 0 2 0 1 0|. . 2 . 1 .',Dmaj7:'x x 0 2 2 2|. . . 1 1 1|3 5 2',Dm7:'x x 0 2 1 1|. . . 2 1 1|4 5 1',Em7:'0 2 2 0 3 3|. 1 2 . 3 4',Fmaj7:'x x 3 2 1 0|. . 3 2 1 .',Gmaj7:'3 2 0 0 0 2|3 2 . . . 1',
 Dsus2:'x x 0 2 3 0|. . . 1 3 .',Dsus4:'x x 0 2 3 3|. . . 1 3 4',Asus2:'x 0 2 2 0 0|. . 1 2 . .',Asus4:'x 0 2 2 3 0|. . 1 2 3 .',Cadd9:'x 3 2 0 3 3|. 2 1 . 3 4',E5:'0 2 2 x x x|. 1 1 . . .',A5:'x 0 2 2 x x|. . 1 1 . .',D5:'x x 0 2 3 x|. . . 1 2 .',
 'C/E':'0 3 2 0 1 0|. 3 2 . 1 .','C/G':'3 x 2 0 1 0|3 . 2 . 1 .','C/B':'x 2 2 0 1 0|. 2 3 . 1 .','G/B':'x 2 0 0 0 3|. 2 . . . 3','G/D':'x x 0 0 0 3|. . . . . 3','D/F#':'2 x 0 2 3 2|1 . . 2 4 3','D/A':'x 0 0 2 3 2|. . . 1 3 2',G6:'3 2 0 0 0 0|2 1 . . . .',Bdim:'x 2 3 4 3 x|. 1 2 4 3 .',Caug:'x 3 2 1 1 0|. 4 3 1 2 .',E9:'0 2 0 1 0 2|. 2 . 1 . 3',Am9:'x 0 5 5 0 0|. . 2 3 . .','E7#9':'x 7 6 7 8 x|. 2 1 3 4 .','Am/G':'3 x 2 2 1 0|3 . 2 4 1 .','Am/F#':'2 x 2 2 1 0|2 . 3 4 1 .'};
// formas que se movem: [corda da fundamental, desvios da 6ª à 1ª, dedos, barre]
const MOVEL={'':[[0,[0,2,2,1,0,0],'1 3 4 2 1 1','0 5'],[1,[null,0,2,2,2,0],'. 1 2 3 4 1','1 5']],m:[[0,[0,2,2,0,0,0],'1 3 4 1 1 1','0 5'],[1,[null,0,2,2,1,0],'. 1 3 4 2 1','1 5']],'7':[[0,[0,2,0,1,0,0],'1 3 1 2 1 1','0 5'],[1,[null,0,2,0,2,0],'. 1 3 1 4 1','1 5']],m7:[[0,[0,2,0,0,0,0],'1 3 1 1 1 1','0 5'],[1,[null,0,2,0,1,0],'. 1 3 1 2 1','1 5']],maj7:[[0,[0,2,1,1,0,0],'1 4 2 3 1 1','0 5'],[1,[null,0,2,1,2,0],'. 1 3 2 4 1','1 5']],
 '5':[[0,[0,2,2,null,null,null],'1 3 4 . . .'],[1,[null,0,2,2,null,null],'. 1 3 4 . .']],sus2:[[1,[null,0,2,2,0,0],'. 1 3 4 1 1','1 5']],sus4:[[0,[0,2,2,2,0,0],'1 2 3 4 1 1','0 5'],[1,[null,0,2,2,3,0],'. 1 2 3 4 1','1 5']],dim:[[1,[null,0,1,2,1,null],'. 1 2 4 3 .']],m7b5:[[1,[null,0,1,0,1,null],'. 1 3 2 4 .']],dim7:[[1,[null,0,1,-1,1,null],'. 2 3 1 4 .']],'9':[[1,[null,0,-1,0,0,0],'. 2 1 3 3 3','3 5']],maj9:[[1,[null,0,-1,1,0,null],'. 2 1 4 3 .']],m9:[[1,[null,0,-2,0,0,null],'. 2 1 3 4 .']],aug:[[1,[null,0,-1,-2,-2,null],'. 4 3 1 2 .']],'6':[[1,[null,0,2,2,2,2],'. 1 3 3 3 3','2 5']],add9:[[1,[null,0,-1,-3,0,0],'. 3 2 . 4 4']]};
const QUAL={'':[0,4,7],m:[0,3,7],'7':[0,4,7,10],m7:[0,3,7,10],maj7:[0,4,7,11],'5':[0,7],sus2:[0,2,7],sus4:[0,5,7],dim:[0,3,6],m7b5:[0,3,6,10],dim7:[0,3,6,9],'9':[0,4,7,10,2],maj9:[0,4,7,11,2],m9:[0,3,7,10,2],aug:[0,4,8],'6':[0,4,7,9],add9:[0,4,7,2],'7#9':[0,4,7,10,3]};
const qual=n=>n.split('/')[0].replace(/^[A-G][#b]?/,'');
// todas as formas conhecidas de um acorde, da mais baixa para a mais alta
const formasDe=n=>{const r=[],q=qual(n);if(ABERTOS[n])r.push(ABERTOS[n]);if(!n.includes('/'))for(const[c,d,g,br]of MOVEL[q]||[]){let b=mod(raiz(n)-OPEN[c]);const mn=Math.min(...d.filter(v=>v!==null));while(b+mn<(br?1:0))b+=12;const f=d.map(v=>v===null?'x':v+b).join(' '),x=f+'|'+(b===0?g.replace(/1/g,'.'):g)+(br?'|'+br+' '+(b+(br==='2 5'?2:0)):'');if(!r.some(y=>y.split('|')[0]===f))r.push(x)}
 return r.sort((a,b)=>Math.max(...casas(a))-Math.max(...casas(b)))};
const forma=n=>casas(formasDe(n)[0]||ABERTOS.C);
const notasDe=n=>{const q=QUAL[qual(n)]||[0,4,7];QT=0;return q.map(d=>spell(n,raiz(n)+d+12))};
// ---------- marcas ----------
const mark=(x,y,f,s,txt,o={})=>{const sq=f==='r',w=s*.92,fo=(R,a)=>sq?`<rect x="${-R}" y="${-R}" width="${2*R}" height="${2*R}" rx="${R*.28}" ${a}/>`:`<circle r="${R}" ${a}/>`,v=`var(--f${f})`;
 return`<g class="m ${o.cls||''}" ${o.at||''} transform="translate(${x},${y})" opacity="${o.op||1}"><g class="mi">${o.bass?fo((sq?w:s)*1.27,`fill="var(--anelbg,var(--bg))" stroke="var(--ink)" stroke-width="${s*.2}"`):''}${fo(sq?w:s,o.open?`fill="var(--bg)" stroke="${f==='x'||f==='n'?'var(--ink)':v}" stroke-width="${s*(f==='x'||f==='n'?.2:.42)}"`:`fill="${v}"${'nxs'.includes(f)?` stroke="var(--marca)" stroke-width="${s*.1}"`:''}`)}${txt!=null&&txt!==''?`<text y="${s*(o.num?.58:.4)}" text-anchor="middle" font-size="${s*(o.num?String(txt).length>1?1.45:1.7:String(txt).length>1?1.05:1.2)}" font-weight="700" fill="${o.open?'var(--ink)':`var(--t${f})`}">${txt}</text>`:''}</g></g>`};
// ---------- diagrama de acorde ----------
const dia=(k,s0,o={})=>{const f=casas(s0),[,ds,br,af]=s0.split('|'),A=afi(af),g=(ds||'').split(' '),b=f.findIndex(v=>v!==null),X=i=>30+i*28,Y=n=>40+n*36,on=f.filter(v=>v),mx=Math.max(3,...on),st=mx>4?Math.min(...on):1,R=Math.max(3,mx-st+1),dy=36*(R-3);let s='';
 for(let n=1;n<=R;n++)s+=`<path d="M30 ${Y(n)}H170" stroke="var(--line2)" stroke-width="2"/>`;
 for(let i=0;i<6;i++)s+=`<path d="M${X(i)} 40V${148+dy}" stroke="var(--soft)" stroke-width="${3-i*.36}"/>`;
 s+=st>1?`<path d="M30 40H170" stroke="var(--line2)" stroke-width="2"/><text x="12" y="64" text-anchor="end" font-size="17" font-weight="700" fill="var(--ink)">${st}</text>`:'<rect x="27" y="34" width="146" height="7" rx="1.5" fill="var(--ink)"/>';
 if(br&&br.trim()){const[a,c,q]=br.split(' ').map(Number);s+=`<path d="M${X(a)} ${Y(q-st+1)-18}H${X(c)}" stroke="var(--ink)" stroke-width="10" stroke-linecap="round"/>`}
 f.forEach((v,i)=>{const x=X(i),m=A[i]+(v||0);if(v===null){s+=`<path d="M${x-5} 13l10 10m0-10l-10 10" stroke="var(--soft)" stroke-width="2.4"/>`;return}
  s+=v?mark(x,Y(v-st+1)-18,fn(k,m),12,g[i]==='.'?'':g[i],{bass:i===b,num:1,at:`data-i="${i}"`}):mark(x,18,fn(k,m),7,'',{bass:i===b,open:i!==b,at:`data-i="${i}"`});
  if(!o.semNotas)s+=`<text x="${x}" y="${172+dy}" text-anchor="middle" font-size="16" font-weight="${i===b?800:500}" fill="var(--ink)">${ST(spell(k,m))}</text>`});
 return`<svg class="dia" viewBox="-8 0 190 ${(o.semNotas?152:178)+dy}" aria-hidden="true">${s}</svg>`};
const cartao=(k,cap,s0)=>`<button class="dg" type="button" data-toca="${esc(k)}" data-forma="${esc(s0)}" aria-label="Ouvir ${esc(k.split('~').pop())}"><b>${SH(k.split('~').pop()).replace('/','<i class="sl">/</i>')}</b><span>${/^[A-G][#b]?( [A-G][#b]?)+$/.test(cap||'')?SH(cap).replace(/ (?=[A-G])/g,'&ensp;'):cap||''}</span>${dia(k,s0)}</button>`;
// ---------- braço ----------
// o: de, ate, af, cordas (n), marcas [{i,f,k,txt,op,anel,g,ac}], linhas, setas, rotulos, textos, chaves, clique(i,f)
let NID=0;
const braco=(el,o)=>{const a=o.de??0,b=o.ate??12,A=afi(o.af),NC=o.cordas||6,abre=a===0,x0=abre?64:14,casW=o.casW||(b-a>9?86:96),nc=b-(abre?0:a-1),W=Math.round(x0+nc*casW+10),base=abre?0:a-1,K=1-2**(-(b-base)/12),r12=(b-base)>7?1:.0,
 P=n=>{const lin=(n-base)/(b-base),re=(1-2**(-(n-base)/12))/K;return x0+(W-10-x0)*(lin*(1-.8*r12)+re*.8*r12)},mid=n=>n%1?mid(Math.floor(n))+(n%1)*(mid(Math.floor(n)+1)-mid(Math.floor(n))):n>base||!abre?(P(n)+P(n-1))/2:x0-34;
 const L=Math.max(0,...(o.chaves||[]).map(c=>c[3]||0)),temR=(o.rotulos||[]).length,top=(o.chaves||[]).length?44+L*38:temR?46:12,H=(NC-1)*42+40,bot=top+H,Y=i=>bot-20-i*42,uid='b'+(++NID);let s='';
 s+=`<rect x="${abre?x0:0}" y="${top}" width="${W-(abre?x0:0)}" height="${H}" fill="var(--pau)"/>`;
 for(const n of[3,5,7,9,15,17])if(n>=Math.max(a,1)&&n<=b)s+=`<circle cx="${mid(n)}" cy="${(top+bot)/2}" r="9" fill="var(--bola)"/>`;
 if(b>=12&&a<=12&&NC===6)for(const i of[1,4])s+=`<circle cx="${mid(12)}" cy="${(Y(i)+Y(i+(i<3?1:-1)))/2}" r="9" fill="var(--bola)"/>`;
 for(let n=abre?1:base;n<=b;n++)s+=`<rect x="${P(n)-2}" y="${top}" width="4" height="${H}" fill="var(--trasto)"/>`;
 if(abre)s+=`<rect x="${x0-9}" y="${top-2}" width="10" height="${H+4}" rx="2" fill="var(--pestana)"/>`;
 for(let i=0;i<NC;i++)s+=`<path class="cd" data-cd="${i}" d="M0 ${Y(i)}H${W}" stroke="${i<3?'var(--corda1)':'var(--corda2)'}" stroke-width="${4.6-i*.6}"/>`;
 for(const l of o.linhas||[])s+=`<path d="M${l.map(([i,f])=>mid(f)+' '+Y(i)).join('L')}" fill="none" stroke="#fff3e4" stroke-opacity=".34" stroke-width="42" stroke-linecap="round" stroke-linejoin="round"/>`;
 for(let i=0;i<NC;i++)for(let f=a;f<=b;f++){const x=f?P(f-1):0,w=f?P(f)-P(f-1):x0-9;s+=`<rect class="cz" data-i="${i}" data-f="${f}" x="${x}" y="${Y(i)-21}" width="${w}" height="42"/>`}
 s+='<g class="marcas">';
 const MK=m=>mark(mid(m.f),Y(m.i),m.k,m.g===2?18.5:m.g?17.5:16,ST(m.txt??''),{op:m.op,bass:m.anel,cls:m.cls,at:`data-i="${m.i}" data-f="${m.f}"`});
 for(const m of o.marcas||[])s+=MK(m);s+='</g>';
 for(const[i,f,g]of o.setas||[]){const p=mid(f),q=mid(g),d=Math.sign(q-p);s+=`<path d="M${p+d*20} ${Y(i)}H${q-d*30}" stroke="#fff" stroke-width="5"/><path d="M${q-d*19} ${Y(i)}l${-d*13} -9v18Z" fill="#fff"/>`}
 for(const[t,p,q,i]of o.textos||[]){const x=(mid(p)+mid(q))/2,w=t.length*8.6+18;s+=`<rect x="${x-w/2}" y="${Y(i)-13}" width="${w}" height="26" rx="13" fill="#12100f"/><text x="${x}" y="${Y(i)+5.5}" text-anchor="middle" font-size="16" font-weight="600" fill="#fff">${t}</text>`}
 for(const[t,f]of o.rotulos||[]){const w=t.length*5,x=Math.max(w+4,Math.min(W-w-4,mid(f)));s+=`<text x="${x}" y="${top-14}" text-anchor="middle" class="gl" font-size="24" fill="#f8efe9">${ST(t)}</text>`}
 for(const[t,p,q,l=0]of o.chaves||[]){const x=Math.max(4,mid(p)-18),z=Math.min(mid(q)+18,W-4),y=top-14-l*36,w=t.length*9.4+14;s+=`<path d="M${x} ${y+9}V${y}H${z}V${y+9}" fill="none" stroke="#f8efe9" stroke-width="2.4"/><rect x="${(x+z)/2-w/2}" y="${y-14}" width="${w}" height="28" fill="#12100f"/><text x="${(x+z)/2}" y="${y+7}" text-anchor="middle" class="gl" font-size="19" fill="#f8efe9">${t}</text>`}
 for(let n=Math.max(1,a);n<=b;n++)if(b-a<9||[1,3,5,7,9,12,15].includes(n))s+=`<text x="${mid(n)}" y="${bot+25}" text-anchor="middle" font-size="17" fill="var(--numcasa)">${n}</text>`;
 const min=Math.round(W*(b-a>9?.72:.56));
 el.innerHTML=`<div class="scroll"><svg class="braco" id="${uid}" viewBox="0 0 ${W} ${bot+34}" style="min-width:${min}px;max-width:${W}px" role="img" aria-label="${esc(o.nome||'Braço da guitarra, da casa '+a+' à '+b)}">${s}</svg></div>`;
 const svg=el.querySelector('svg'),api={el,svg,W,A,mid,Y,marcas:svg.querySelector('.marcas'),
  poe(m){this.tira(m.i,m.f);this.marcas.insertAdjacentHTML('beforeend',MK(m))},tira(i,f){this.marcas.querySelectorAll(`[data-i="${i}"][data-f="${f}"]`).forEach(e=>e.remove())},limpa(){this.marcas.innerHTML=''},
  pisca(i,f,ms=420){const g=this.marcas.querySelector(`[data-i="${i}"][data-f="${f}"]`),c=svg.querySelector(`[data-cd="${i}"]`);if(g){g.classList.remove('on');void g.getBoundingClientRect();g.classList.add('on');clearTimeout(g._h);g._h=setTimeout(()=>g.classList.remove('on'),ms)}c.classList.remove('vib');void c.getBoundingClientRect();c.classList.add('vib')},
  mostra(f){const sc=el.querySelector('.scroll');if(sc.scrollWidth>sc.clientWidth+4)sc.scrollTo({left:mid(f)/W*sc.scrollWidth-sc.clientWidth/2,behavior:'smooth'})}};
 svg.addEventListener('pointerdown',e=>{if(e.button)return;api._p=[e.clientX,e.clientY]});
 svg.addEventListener('click',async e=>{const z=e.target.closest('[data-f]');if(!z)return;const i=+z.dataset.i,f=+z.dataset.f;if(o.clique&&o.clique(i,f,api)===false)return;if(!o.mudo){await Som.pronta();Som.nota(A[i]+f,{corda:i,vel:.8});api.pisca(i,f)}});
 return api};
// marcas de uma escala ou acorde em todo o braço
const marcasDe=(k,notas,o={})=>{const r=[],A=afi(o.af);for(let i=0;i<(o.cordas||6);i++)for(let f=o.de??0;f<=(o.ate??12);f++){const m=A[i]+f,d=mod(m-raiz(k));if(notas.includes(d))r.push({i,f,k:o.neutro?'x':(o.escala?fnE:fn)(k,m),txt:o.graus?o.graus[notas.indexOf(d)]:o.neutro?NS[m%12]:spell(k,m),op:o.op,g:o.g})}return r};
// ---------- régua de 12 meios-tons ----------
const regua=o=>{QT=o.quarta||0;const C=48,X=i=>C/2+i*C,top=o.saltos?34:4;let s='';
 for(const[a,b,t]of o.saltos||[])s+=`${b-a>1||t.length<3?`<path d="M${X(a)+3} ${top-3}V${top-13}H${X(b)-3}V${top-3}" fill="none" stroke="var(--ink)" stroke-width="1.6"/>`:''}<rect x="${(X(a)+X(b))/2-t.length*4.6-3}" y="${top-22}" width="${t.length*9.2+6}" height="18" fill="var(--bg)"/><text x="${(X(a)+X(b))/2}" y="${top-8}" text-anchor="middle" font-size="15.5" font-weight="700" fill="var(--ink)">${t}</text>`;
 for(let i=0;i<13;i++){const m=raiz(o.raiz)+i,on=o.graus.includes(i);s+=`<g class="rt" data-r="${i}"><rect x="${i*C}" y="${top}" width="${C}" height="44" fill="${on?'var(--bg)':'var(--faixa)'}" stroke="var(--line2)" stroke-width="1.2"/>`;
  s+=(on&&!o.todas?mark(X(i),top+22,fnE(o.raiz,m),16,ST(spell(o.raiz,m))):`<text x="${X(i)}" y="${top+28}" text-anchor="middle" font-size="${o.todas&&on?21:16}" font-weight="${o.todas&&on?700:500}" fill="${o.todas&&on?'var(--ink)':'var(--soft)'}">${ST(NS[m%12])}</text>`)+'</g>';
  if(o.nomes)String(o.nomes[i]).split('|').forEach((t,j)=>s+=`<text x="${X(i)}" y="${top+61+j*15}" text-anchor="middle" font-size="13.5" font-weight="${j?500:700}" fill="var(--ink)">${ST(t)}</text>`)}
 return`<div class="scroll"><svg class="regua" viewBox="-1 0 626 ${top+48+(o.nomes?34:0)}">${s}</svg></div>`};
// ---------- tablatura ----------
const CORDA=23,CT={2:['1','3'],3:['1','2','3'],4:['1','2','3','4'],6:['1','2','3','4','5','6'],8:['1','e','2','e','3','e','4','e'],12:['1','','','2','','','3','','','4','',''],16:['1','','e','','2','','e','','3','','e','','4','','e','']};
const casaT=(x,y,v)=>`<rect x="${x-(v>9?13:9.5)}" y="${y-10}" width="${v>9?26:19}" height="20" fill="var(--bg)"/><text x="${x}" y="${y+7.6}" text-anchor="middle" font-size="21" font-weight="600" fill="var(--ink)">${v}</text>`;
const PN=/^(\d)\/(\d+|x)([hpsbv]?)$/;
const tabl=(o,larg=900)=>{const O=afi(o.af),n0=Math.max(...o.comp.map(c=>c.n.length)),porL=larg<560?(n0>6?1:2):larg<720&&n0>8?1:o.comp.length>2&&n0>6&&larg<800?2:o.comp.length,rows=[];for(let i=0;i<o.comp.length;i+=porL)rows.push(i);
 const W=larg<560?380:640,temB=/\d[bv]\b/.test(o.comp.map(c=>c.n.join(' ')).join(' ')),temA=o.comp.some(c=>c.ac&&c.ac.length),T=(temA?38:14)+(temB?20:0),RH=T+152,cor=o.cor??'r';let s='',k=null;
 rows.forEach((r0,ri)=>{const cs=o.comp.slice(r0,r0+porL),bw=W/Math.min(porL,o.comp.length),oy=ri*RH,Y=i=>oy+T+(5-i)*CORDA,XJ=(b,j)=>{const q=(bw-14)/o.comp[b].n.length;return(b-r0)*bw+14+q*(j+.36)};
  for(let i=0;i<6;i++)s+=`<path d="M0 ${Y(i)}H${bw*cs.length}" stroke="var(--line2)" stroke-width="1.1"/>`;
  for(let i=0;i<=cs.length;i++)s+=`<path d="M${Math.min(Math.max(i*bw,.8),W-.8)} ${Y(5)}V${Y(0)}" stroke="var(--ink)" stroke-width="1.6"/>`;
  const arts=[];cs.forEach((c,bi)=>{const b=r0+bi,q=(bw-14)/c.n.length;const ct=o.conta||CT[c.n.length]||[];
   c.n.forEach((t,j)=>{const x=XJ(b,j),a=(c.ac||[]).find(a=>a[0]===j);if(a){k=a[1];s+=`<text class="k" x="${x-8}" y="${oy+18}" font-size="22" fill="var(--ink)">${ST(k)}</text>`}
    s+=`<g class="col" data-b="${b}" data-j="${j}"><rect class="cur" x="${x-q*.36-2}" y="${Y(5)-13}" width="${q}" height="${5*CORDA+26}" rx="5"/>`;
    if(t!=='-')t.split('+').forEach((p,pi)=>{const[,c6,fs,art]=p.match(PN),f=+fs,i=6-c6;if(fs==='x'){s+=`<rect x="${x-7}" y="${Y(i)-8}" width="14" height="16" fill="var(--bg)"/><path d="M${x-4.5} ${Y(i)-4.5}l9 9m0-9l-9 9" stroke="var(--ink)" stroke-width="2.2"/>`;return}
     const m=O[i]+f,ch=k&&/^[A-G][#b]?(m|maj|dim|aug|sus|add|\d|\/|$)/.test(k),fx=ch?fn(k,m):fnE(o.raiz,m);if(art)arts.push([art,b,j,i,x,Y(i)]);
     s+=cor.includes(fx)||(o.baixo&&pi===0&&(c.ac||[]).some(a=>a[0]===j))||(o.baixo&&j===4)?mark(x,Y(i),fx,11,f,{num:1}):casaT(x,Y(i),f)});s+='</g>';
    if(ct[j])s+=`<text x="${x}" y="${oy+T+143}" text-anchor="middle" font-size="16.5" font-weight="${/\d/.test(ct[j])?700:500}" fill="var(--soft)">${ct[j]}</text>`})});
  for(const[a,b,j,i,x,y]of arts){const TT=Y(5);if(a==='b')s+=`<path d="M${x+10} ${y-2}q9 -2 9 -${y-TT+9}" fill="none" stroke="var(--ink)" stroke-width="1.8"/><path d="M${x+15} ${TT-9}l4 -7l4 7Z" fill="var(--ink)"/><text x="${x+27}" y="${TT-6}" font-size="13" font-weight="600" fill="var(--ink)">1 tom</text>`;
   else if(a==='v')s+=`<path d="M${x-6} ${TT-9}q3 -6 6 0t6 0t6 0t6 0" fill="none" stroke="var(--ink)" stroke-width="2"/>`;
   else{const n=o.comp[b].n.length,[b2,j2]=j+1<n?[b,j+1]:[b+1,0],x2=b2<r0+cs.length?XJ(b2,j2):x+30;if(a==='s')s+=`<path d="M${x+13} ${y+4}L${x2-13} ${y-4}" stroke="var(--ink)" stroke-width="2"/>`;else s+=`<path d="M${x+3} ${y-13}Q${(x+x2)/2} ${y-22} ${x2-3} ${y-13}" fill="none" stroke="var(--ink)" stroke-width="1.7"/>`}}});
 return`<svg class="tab" viewBox="0 0 ${W} ${rows.length*RH}">${s}</svg>`};
// passos sonoros de uma tablatura
const duraDe=n=>({2:2,3:1,4:1,6:.5,8:.5,12:1/3,16:.25})[n]||4/n;
const tabPassos=(o,so={})=>{const O=afi(o.af),ev=[];let b=0,k=null;o.comp.forEach((c,ci)=>{const d=so.dur||duraDe(c.n.length);c.n.forEach((t,j)=>{const a=(c.ac||[]).find(a=>a[0]===j);if(a)k=a[1]+':'+ci+':'+j;const sw=so.shuffle&&j%2&&c.n.length===8?d*.33:0;ev.push({b:b+sw,d,ci,j,k,ns:t==='-'?[]:t.split('+').map(p=>{const[,c6,f,art]=p.match(PN);return{i:6-c6,f:f==='x'?0:+f,art:f==='x'?'x':art}})});b+=d})});
 const cheias=ev.filter(e=>e.ns.length);ev.forEach((e,x)=>e.ns.forEach(n=>{const sg=cheias.find(q=>q.b>e.b+1e-6&&q.ns.some(z=>z.i===n.i)),pr=cheias.find(q=>q.b>e.b+1e-6),mu=k&&ev.find(q=>q.b>e.b&&q.k!==e.k);let f=b+1.5;if(sg)f=Math.min(f,sg.b);if(mu)f=Math.min(f,mu.b);if(!e.k&&pr)f=Math.min(f,pr.b);if(so.corte){f=Math.min(f,e.b+e.d*(e.ns.length>1&&so.corte>1?.55:1))}n.dur=Math.max(.1,f-e.b);
   if(n.art==='s'&&sg){const z=sg.ns.find(z=>z.i===n.i);n.para=O[z.i]+z.f;n.em=sg.b-e.b;n.dur=n.em+Math.max(sg.d,.5);z.calada=1}
   if((n.art==='h'||n.art==='p')&&sg)sg.ns.find(z=>z.i===n.i).lig=1}));
 return{total:b,ev,passos:ev.map(e=>({b:e.b,e,f:(t,s)=>{const v=.62+(e.b%1<1e-6?.1:0),ns=e.ns;if(!ns.length)return;if(ns.length>1&&ns.every(n=>n.art==='x'))return Som.golpe(ns.map(n=>[n.i,2]),{t,art:'x',vel:.7});
  ns.forEach((n,q)=>{if(n.calada)return;Som.nota(O[n.i]+n.f,{t:t+(ns.length-1-q)*0+q*.011,corda:n.i,dur:n.dur*s,vel:n.lig?.42:v*(ns.length>3?.78:.95),art:n.art==='x'?'x':n.art==='b'||n.art==='v'?n.art:n.lig?'h':'',desliza:n.para,em:n.em?n.em*s:0})})}}))}};
// ---------- batida ----------
const ritmo=o=>{const n=o.p.length,W=n>8?860:640,q=W/n,t=o.conta||CT[n];let s='';[...o.p].forEach((c,i)=>{const x=(i+.5)*q,f=/\d/.test(t[i]);s+=`<g class="bt" data-j="${i}"><rect class="q" x="${i*q+1.5}" y="1" width="${q-3}" height="48" fill="${f?'var(--faixa2)':'var(--faixa)'}"/>`;
 const g=c.toLowerCase(),k=c==='B'||c==='C'?'var(--fr)':'var(--ink)';if(g==='b')s+=`<path d="M${x} 8V30" stroke="${k}" stroke-width="5"/><path d="M${x-10} 27h20l-10 15Z" fill="${k}"/>`;if(g==='c')s+=`<path d="M${x} 42V21" stroke="${k}" stroke-width="5"/><path d="M${x-10} 23h20l-10 -15Z" fill="${k}"/>`;if(g==='x')s+=`<path d="M${x-7} 18l14 14m0-14l-14 14" stroke="var(--ink)" stroke-width="4"/>`;
 if(t[i])s+=`<text x="${x}" y="67" text-anchor="middle" font-size="16" font-weight="${f?700:500}" fill="var(--ink)">${t[i]}</text>`;s+='</g>'});return`<div class="${n>8?'scroll':''}"><svg class="ritmo" ${n>8?'style="min-width:560px"':''} viewBox="0 0 ${W} 72">${s}</svg></div>`};
const ritmoPassos=(o,ns)=>{const n=o.p.length,tp=n===6?(o.conta&&o.conta[1]==='e'?3:2):4,q=tp/n;return{total:tp,compasso:tp,passos:[...o.p].map((c,j)=>({b:j*q,j,f:t=>{const g=c.toLowerCase();if(g==='.')return;if(g==='x')Som.golpe(ns.slice(-4),{t,art:'x',vel:.6});else Som.golpe(g==='c'?ns.slice(-4):ns,{t,sentido:g,vel:c===g?.42:.72,dur:2})}}))}};
// ---------- círculo das quintas ----------
const CQ=['C','G','D','A','E','B','F#','Db','Ab','Eb','Bb','F'],CQm=['Am','Em','Bm','F#m','C#m','G#m','D#m','Bbm','Fm','Cm','Gm','Dm'];
const circulo=o=>{const a=['','1♯','2♯','3♯','4♯','5♯','6♯','5♭','4♭','3♭','2♭','1♭'],P=(r,g)=>[r*Math.sin(g*Math.PI/6),-r*Math.cos(g*Math.PI/6)],arc=(r1,r2,i)=>{const A=P(r1,i-.5),B=P(r1,i+.5),C=P(r2,i+.5),D=P(r2,i-.5);return`M${A}A${r1} ${r1} 0 0 1 ${B}L${C}A${r2} ${r2} 0 0 0 ${D}Z`};let s='';const ce=o.centro??0,viz=[mod(ce-1),mod(ce+1)];
 CQ.forEach((k,i)=>{const on=viz.includes(i),c=i===ce?'var(--fr)':on?'var(--ink)':'var(--faixa)',cm=on||i===ce?'var(--faixa2)':'var(--bg)',[x,y]=P(152,i),[u,v]=P(103,i),[w,z]=P(206,i);s+=`<g class="fatia" data-c="${i}" role="button" tabindex="0" aria-label="Tom de ${k}"><path d="${arc(187,122,i)}" fill="${c}" stroke="var(--bg)" stroke-width="3"/><path d="${arc(122,82,i)}" fill="${cm}" stroke="var(--bg)" stroke-width="3"/><text x="${x}" y="${y+11}" text-anchor="middle" class="gl" font-size="30" fill="${i===ce?'#12100f':on?'var(--bg)':'var(--ink)'}">${ST(k)}</text><text x="${u}" y="${v+6}" text-anchor="middle" font-size="17" font-weight="600" fill="var(--ink)">${ST(CQm[i])}</text></g><text x="${w}" y="${z+6}" text-anchor="middle" font-size="17" font-weight="600" fill="var(--soft)">${a[i]}</text>`});
 return`<svg class="circulo" viewBox="-222 -222 444 444">${s}<text y="-4" text-anchor="middle" class="gl" font-size="40" fill="var(--ink)">${ST(CQ[ce])}</text><text y="24" text-anchor="middle" font-size="16" fill="var(--soft)">e ${ST(CQm[ce])}</text></svg>`};
const legenda=(L)=>[['r','fundamental'],['t','3ª'],['q','5ª'],['s','7ª'],['n','9ª']].filter(([f],i)=>typeof L.legenda==='string'?L.legenda.includes(f):i<(L.legenda||3)).concat(L.outras?[['x',L.outras]]:[]).map(([f,n])=>`<span><svg viewBox="-10 -10 20 20">${mark(0,0,f,9)}</svg>${n}</span>`).join('')+(L.semAnel?'':`<span><svg viewBox="-13 -13 26 26"><circle r="10.5" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>anel: baixo</span>`);
