// Desenho comum a todo o livro. Os dados de cada lição vêm de LICAO, definida na página antes deste ficheiro.
// A cor e a forma dizem a função da nota; o anel preto marca o baixo.
const L=window.LICAO||{},NS=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'],NB=['C','Db','D','Eb','E','F','Gb','G','Ab','A','Bb','B'],N=L.bemois?NB:NS,OPEN=[40,45,50,55,59,64];
// outras afinações: 'DADGAD' na 4ª parte de um acorde ou em af de uma tablatura
const AF={DADGBE:[38,45,50,55,59,64],DADGAD:[38,45,50,55,57,62],DGDGBD:[38,43,50,55,59,62],DADF:[38,45,50,54,57,62]},afi=a=>AF[a]||OPEN;
// r fundamental, t 3ª, q 5ª, s 7ª, n 9ª
const COL={r:'#ee5a1f',t:'#f6c21c',q:'#1f5d8f',s:'#12100f',n:'#f8e7d6',x:'#fff'},TXT={r:'#12100f',t:'#12100f',q:'#fff',s:'#fff',n:'#12100f',x:'#12100f'};
// 'casas da 6ª à 1ª corda|dedos|barre opcional: da corda, à corda, casa' (cordas 0 a 5, 0 = 6ª; x = não tocar)
const SH=L.acordes||{};
const afK=k=>afi(SH[k]&&SH[k].split('|')[3]);
const frets=k=>SH[k].split('|')[0].split(' ').map(f=>f==='x'?null:+f),bassI=k=>frets(k).findIndex(v=>v!==null);
const raiz=k=>{const q=k.match(/^[A-G][#b]?/)[0];return NS.includes(q)?NS.indexOf(q):NB.indexOf(q)};
// função num acorde e função numa escala ou intervalo (x = nota sem cor)
const ESC='rxxttxxqxxss',FN='rnnttxqqqsss',fnE=(k,m)=>ESC[(m-raiz(k)+120)%12],fn=(k,m)=>k.includes('~')?fnE(k,m):k.includes('#9')&&(m-raiz(k)+120)%12===3?'n':FN[(m-raiz(k)+120)%12];
// nome da nota escrito pela letra do seu grau: a 3ª de Cm é Eb, a de E é G#
let QT=0;const LET='CDEFGAB',PCL=[0,2,4,5,7,9,11],spell=(k,m)=>{const d=(m-raiz(k)+120)%12,g=[0,1,1,2,2,3,L.quarta||QT||/~trit|#4/.test(k)?3:4,4,/aug/.test(k)?4:5,/dim7/.test(k)?6:5,6,6][d],l=(LET.indexOf(k[0])+g)%7,a=((m%12)-PCL[l]+18)%12-6;if(Math.abs(a)>1)return N[m%12];return LET[l]+(a>0?'#'.repeat(a):'b'.repeat(-a))};
// marca: quadrado = fundamental, círculo = 3ª e 5ª
const mark=(x,y,f,s,txt,o={})=>{const sq=f==='r',w=s*.92;const sh=(R,a)=>sq?`<rect x="${-R}" y="${-R}" width="${2*R}" height="${2*R}" rx="${R*.28}" ${a}/>`:`<circle r="${R}" ${a}/>`;
 return`<g class="m" data-fn="${f}" transform="translate(${x},${y})" opacity="${o.op||1}">${o.bass?sh((sq?w:s)*1.27,`fill="${o.bg||'#fff'}" stroke="${o.ring||'#12100f'}" stroke-width="${s*.2}"`):''}${sh(sq?w:s,o.open?`fill="${f==='n'?COL.n:o.bg||'#fff'}" stroke="${f==='x'||f==='n'?'#12100f':COL[f]}" stroke-width="${s*(f==='x'||f==='n'?.2:.42)}"`:`fill="${COL[f]}"${f==='n'||f==='x'?` stroke="#12100f" stroke-width="${s*.1}"`:''}`)}${txt?`<text y="${s*(o.num?.56:.46)}" text-anchor="middle" font-size="${s*(o.num?txt.length>1?1.45:1.7:1.36)}" font-weight="700" fill="${o.open?'#12100f':TXT[f]}">${txt}</text>`:''}</g>`};
// diagrama: 3 casas ou mais; acima da casa 3 desenha a partir da casa mais baixa e escreve o número dela
const dia=k=>{const f=frets(k),[,ds,br]=SH[k].split('|'),g=ds.split(' '),b=bassI(k),X=i=>30+i*28,Y=n=>40+n*36,on=f.filter(v=>v),mx=Math.max(3,...on),st=mx>4?Math.min(...on):1,R=Math.max(3,mx-st+1),dy=36*(R-3);let s='';
 for(let n=1;n<=R;n++)s+=`<path d="M30 ${Y(n)}H170" stroke="#b9aaa6" stroke-width="2"/>`;
 for(let i=0;i<6;i++)s+=`<path d="M${X(i)} 40V${156+dy}" stroke="#5f5250" stroke-width="${3-i*.36}"/>`;
 s+=st>1?`<path d="M30 40H170" stroke="#b9aaa6" stroke-width="2"/><text x="14" y="64" text-anchor="end" font-size="17" font-weight="700" fill="#12100f">${st}</text>`:'<rect x="27" y="34" width="146" height="7" rx="1.5" fill="#12100f"/>';
 if(br){const[a,c,q]=br.split(' ').map(Number);s+=`<path d="M${X(a)} ${Y(q-st+1)-18}H${X(c)}" stroke="#12100f" stroke-width="10" stroke-linecap="round"/>`}
 f.forEach((v,i)=>{const x=X(i),m=afK(k)[i]+(v||0);
  if(v===null){s+=`<path d="M${x-5} 13l10 10m0-10l-10 10" stroke="#8b7d7a" stroke-width="2.4"/>`;return}
  s+=v?mark(x,Y(v-st+1)-18,fn(k,m),11.4,g[i],{bass:i===b}):mark(x,18,fn(k,m),7,'',{bass:i===b,open:i!==b});
  s+=`<text class="nn" x="${x}" y="${177+dy}" text-anchor="middle" font-size="17" font-weight="${i===b?800:500}" fill="#12100f">${sh(spell(k,m))}</text>`});
 return`<svg class="dia" data-k="${k}" data-af="${SH[k].split('|')[3]||''}" data-st="${st}" viewBox="27 0 146 ${182+dy}">${s}</svg>`};
const sh=t=>t.replace(/#([^#<|])?/g,(_,c)=>`<tspan class="sh" dy="-.08em">♯</tspan>${c?`<tspan dy=".1em">${c}</tspan>`:''}`).replace(/(?<=[A-G]|m7)b([^<|])?/g,(_,c)=>`<tspan class="sh" dy="-.08em">♭</tspan>${c?`<tspan dy=".1em">${c}</tspan>`:''}`);
const nm=k=>k.replace('/','<i class="sl">/</i>').replace(/#/g,'<i class="sh">♯</i>').replace(/(?<=[A-G]|m7)b/g,'<i class="sh">♭</i>');
const card=(k,cap)=>`<div class="dg"><b>${nm(k.split('~').pop())}</b><span>${/^[A-G][#b]?( [A-G][#b]?)+$/.test(cap)?nm(cap).replace(/ (?=[A-G])/g,'&ensp;'):cap}</span>${dia(k)}</div>`;
const bn=k=>OPEN[bassI(k)]+frets(k)[bassI(k)];
// tablatura: distância entre cordas, em unidades do desenho (o confirmar.js lê este valor)
const CORDA=23;window.CORDA=CORDA;
// número de casa sem cor, com fundo branco a cortar a linha
const casa=(x,y,v)=>`<rect x="${x-(v>9?13:9.5)}" y="${y-10}" width="${v>9?26:19}" height="20" fill="#fff"/><text class="t" x="${x}" y="${y+7.6}" text-anchor="middle" font-size="21" font-weight="600">${v}</text>`;
// sistema: a escada do baixo assenta na tablatura, cada degrau por cima dos seus dois tempos.
// Quatro acordes por linha, dois tempos cada, no padrão baixo e cordas 4, 3, 2
const system=seq=>{let s='';const hi=Math.max(...seq.map(bn));const W=640,T=43+7*(hi-Math.min(...seq.map(bn))),Y=i=>T+(5-i)*CORDA,q=W/4;
 seq.forEach((k,h)=>{const m=bn(k),f=fn(k,m),x=h*q,y=24+(hi-m)*7;if(h&&k===seq[h-1])return;const w=seq[h+1]===k?2*q:q;
  s+=`<rect x="${x}" y="${y}" width="${w}" height="${T-y}" fill="${COL[f]}" opacity=".14"/><rect x="${x}" y="${y}" width="${w}" height="17" fill="${COL[f]}"/><text x="${x+26}" y="${y+13.4}" text-anchor="middle" font-size="14" font-weight="700" fill="${TXT[f]}">${N[m%12]}</text><text class="k" data-k="${k}" x="${x+17}" y="${y-6}" font-size="20">${k.replace('/','<tspan class="sl">/</tspan>')}</text>`});
 for(let i=0;i<6;i++)s+=`<path d="M0 ${Y(i)}H${W}" stroke="#a89b97" stroke-width="1.1"/>`;
 for(const x of[.8,320,639.2])s+=`<path d="M${x} ${T}V${T+5*CORDA}" stroke="#12100f" stroke-width="1.6"/>`;
 seq.forEach((k,h)=>[bassI(k),2,3,4].forEach((i,j)=>{const x=26+h*q+j*38,v=frets(k)[i],f=fn(k,OPEN[i]+v);
  s+=j?casa(x,Y(i),v):mark(x,Y(i),f,11,String(v),{num:1})}));
 for(let j=0;j<16;j++)s+=`<text x="${26+Math.floor(j/4)*q+(j%4)*38}" y="${T+143}" text-anchor="middle" font-size="16.5" font-weight="${j%2?500:700}" fill="#6b5d5a">${j%2?'e':j%8/2+1}</text>`;
 return`<svg class="tab" data-t="${T}" viewBox="0 0 ${W} ${T+147}">${s}</svg>`};
const key=()=>[['r','fundamental'],['t','3ª'],['q','5ª'],['s','7ª'],['n','9ª']].filter(([f],i)=>typeof L.legenda==='string'?L.legenda.includes(f):i<(L.legenda||3)).concat(L.outras?[['x',L.outras]]:[]).map(([f,n])=>`<span><svg viewBox="-10 -10 20 20">${mark(0,0,f,9)}</svg>${n}</span>`).join('')+`<span><svg viewBox="-13 -13 26 26"><circle r="10.5" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>anel: baixo</span>`.slice(0,L.semAnel?0:undefined);
const side=()=>[1,2,3,4,5,6,7,8].map(n=>`<i class="${n===(L.modulo||5)?'on':''}">${n}</i>`).join('');
// braço a atravessar as duas páginas. formas: [nome, [[corda, casa], ...]], a primeira nota de cada forma leva o anel do baixo
const neck=(e,o)=>{const OPEN=afi(o.af);const nut=22,LEN=350,P=n=>nut+LEN*(1-2**(-n/12)),mid=n=>n%1?mid(Math.floor(n))+(n%1)*(mid(Math.floor(n)+1)-mid(Math.floor(n))):n?(P(n)+P(n-1))/2:nut-7.3,top=67,bot=124,Y=i=>bot-4.5-(i*(bot-top-9)/5);let s='';
s+=`<defs><linearGradient id="lz" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".1"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient><linearGradient id="w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b3b28"/><stop offset=".5" stop-color="#5a2f20"/><stop offset="1" stop-color="#452218"/></linearGradient><linearGradient id="f" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#8d8782"/><stop offset=".4" stop-color="#f7f3ee"/><stop offset="1" stop-color="#77706b"/></linearGradient><linearGradient id="p" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffdf6"/><stop offset=".5" stop-color="#d9dcd6"/><stop offset="1" stop-color="#f6ead9"/></linearGradient><clipPath id="c"><rect x="${nut}" y="${top}" width="${210-nut}" height="${bot-top}"/></clipPath></defs>`;
s+=`<rect x="${nut}" y="${bot}" width="${210-nut}" height="3.5" fill="#0d0605"/><rect x="${nut}" y="${top}" width="${210-nut}" height="${bot-top}" fill="url(#w)"/><g clip-path="url(#c)" fill="none">`;
for(let i=0;i<46;i++){const y=top+i*1.37+Math.sin(i*7)*.8,a=Math.sin(i*3.1)*1.8;s+=`<path d="M${nut} ${y}C65 ${y+a} 105 ${y-a} 150 ${y+a*.6}S200 ${y-a} 212 ${y}" stroke="${i%3?'#2b130c':'#8a5238'}" stroke-width="${.15+(i%4)*.1}" opacity=".38"/>`}
s+='</g>';for(const n of[3,5,7,9])s+=`<circle cx="${mid(n)}" cy="${(top+bot)/2}" r="2.6" fill="url(#p)" opacity=".55"/>`;for(const i of[1.5,3.5])s+=`<circle cx="${mid(12)}" cy="${Y(i)}" r="2.4" fill="url(#p)" opacity=".55"/>`;
for(let n=1;n<13;n++)s+=`<rect x="${P(n)-.2}" y="${top}" width="1.1" height="${bot-top}" fill="#000" opacity=".35"/><rect x="${P(n)-.45}" y="${top}" width=".9" height="${bot-top}" fill="url(#f)"/>`;
s+=`<rect x="${nut-2.2}" y="${top-1}" width="2.4" height="${bot-top+2}" rx=".6" fill="#f3ead8"/>`;
for(let i=0;i<6;i++){const w=1.05-i*.14;s+=`<path d="M0 ${Y(i)+w/2+.7}H210" stroke="#000" opacity=".4" stroke-width="${w}"/><path d="M0 ${Y(i)}H210" stroke="${i<3?'#c9a878':'#dcd8d2'}" stroke-width="${w}"/>`;if(i<3)s+=`<path d="M0 ${Y(i)}H210" stroke="#7a5c38" stroke-width="${w}" stroke-dasharray=".3 .5"/>`}
s+=`<rect x="0" y="${top}" width="210" height="57" fill="url(#lz)"/>`;
const T=o.formas||[],big=new Set(T.flatMap(t=>t[1].map(q=>q[0]+','+q[1])));
for(const[n,d,q={}]of T){if(!q.semLinha)s+=`<path d="M${d.map(([i,f])=>mid(f)+' '+Y(i)).join('L')}" fill="none" stroke="#fff3e4" stroke-opacity=".3" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`}
for(const l of o.linhas||[])s+=`<path d="M${l.map(([i,f])=>mid(f)+' '+Y(i)).join('L')}" fill="none" stroke="#fff3e4" stroke-opacity=".3" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`;
if(o.notas)for(let i=0;i<6;i++)for(let f=0;f<13;f++){const m=OPEN[i]+f;if(!o.notas.includes((m-raiz(o.acorde)+120)%12)||big.has(i+','+f))continue;const g=o.grandes&&o.grandes.includes(i);s+=mark(mid(f),Y(i),o.neutro?'x':(o.escala?fnE:fn)(o.acorde,m),g?3.6:o.medio?3.3:3.15,sh(o.neutro?NS[m%12]:spell(o.acorde,m)),{op:g||o.medio||!(o.grandes||T.length)?1:.8})}
const rot=(t,x,anchor='middle')=>`<text x="${x}" y="${top-4.5}" text-anchor="${anchor}" class="gl" font-size="5.6" fill="#f8efe9">${sh(t)}</text>`;
for(const[n,d,q={}]of T){const ac=q.ac||o.acorde;s+=`<g data-ac="${ac}">`;d.forEach(([i,f,t],j)=>s+=mark(mid(f),Y(i),(o.escala?fnE:fn)(ac,OPEN[i]+f),3.6,sh(t||spell(ac,OPEN[i]+f)),{bass:!j&&!o.semAnel,bg:'#12100f',ring:'#fff'}));s+='</g>';if(!n)continue;const xs=d.map(q=>mid(q[1])),z=d.some(q=>!q[1])&&!q.x;s+=rot(n,q.x?mid(q.x):z?10:(Math.min(...xs)+Math.max(...xs))/2,z?'start':'middle')}
// pontos soltos: [corda, casa, acorde a que a nota pertence, texto opcional]
for(const[i,f,k,t]of o.pontos||[])s+=`<g data-ac="${k}">${mark(mid(f),Y(i),fn(k,OPEN[i]+f),3.6,sh(t||spell(k,OPEN[i]+f)))}</g>`;
for(const[i,f,g]of o.setas||[]){const a=mid(f),b=mid(g),d=Math.sign(b-a);s+=`<path d="M${a+d*4.4} ${Y(i)}H${b-d*6}" stroke="#fff" stroke-width="1"/><path d="M${b-d*4.1} ${Y(i)}l${-d*2.8} -1.8v3.6Z" fill="#fff"/>`}
// textos no braço: [texto, casa a, casa b, corda], centrados entre as duas casas
for(const[t,a,b,i]of o.textos||[]){const x=(mid(a)+mid(b))/2;s+=`<rect x="${x-t.length*.95-1.6}" y="${Y(i)-2.7}" width="${t.length*1.9+3.2}" height="5.4" rx="2.7" fill="#12100f"/><text x="${x}" y="${Y(i)+1.25}" text-anchor="middle" font-size="3.6" font-weight="600" fill="#fff">${t}</text>`}
for(const[t,f]of o.rotulos||[])s+=rot(t,mid(f));
// chavetas por cima do braço: [texto, casa inicial, casa final, linha]
for(const[t,a,b,l=0]of o.chaves||[]){const x=mid(a)-4,z=Math.min(mid(b)+4,200),y=top-5-l*8;s+=`<path d="M${x} ${y+2}V${y}H${z}V${y+2}" fill="none" stroke="#f8efe9" stroke-width=".5"/><rect x="${(x+z)/2-t.length*1.2-1.2}" y="${y-3}" width="${t.length*2.4+2.4}" height="6" fill="#12100f"/><text x="${(x+z)/2}" y="${y+1.6}" text-anchor="middle" class="gl" font-size="4.6" fill="#f8efe9">${t}</text>`}
for(const n of[3,5,7,9,12])s+=`<text x="${mid(n)}" y="${bot+7}" text-anchor="middle" font-size="4.4" fill="#d9c5bb">${n}</text>`;
s+=`<text x="20" y="${bot+14.5}" font-size="4.3" fill="#d9c5bb">${sh(o.legenda)}</text>`;
e.innerHTML=s;Object.assign(window,{G:{mid:[...Array(13).keys()].map(mid),y:[0,1,2,3,4,5].map(Y)}});};
// régua de 12 meios-tons. {raiz, graus, saltos:[[de, até, texto]], nomes:[13 textos], todas}
const regua=o=>{QT=o.quarta||0;const C=48,X=i=>C/2+i*C,top=o.saltos?34:4;let s='';
 for(const[a,b,t]of o.saltos||[])s+=`${b-a>1||t.length<3?`<path d="M${X(a)+3} ${top-3}V${top-13}H${X(b)-3}V${top-3}" fill="none" stroke="#12100f" stroke-width="1.6"/>`:''}<rect x="${(X(a)+X(b))/2-t.length*4.6-3}" y="${top-22}" width="${t.length*9.2+6}" height="18" fill="#fff"/><text x="${(X(a)+X(b))/2}" y="${top-8}" text-anchor="middle" font-size="15.5" font-weight="700">${t}</text>`;
 for(let i=0;i<13;i++){const m=raiz(o.raiz)+i,on=o.graus.includes(i);s+=`<rect x="${i*C}" y="${top}" width="${C}" height="44" fill="${on?'#fff':'#f1ece9'}" stroke="#b9aaa6" stroke-width="1.2"/>`;
  s+=on&&!o.todas?mark(X(i),top+22,fnE(o.raiz,m),16,sh(spell(o.raiz,m))).replace('class="m"','class="m rg" data-i="'+i+'"'):`<text class="rn" data-i="${i}" x="${X(i)}" y="${top+28}" text-anchor="middle" font-size="${o.todas&&on?21:16}" font-weight="${o.todas&&on?700:500}" fill="${o.todas&&on?'#12100f':'#7b6d6a'}">${sh(NS[m%12])}</text>`;
  if(o.nomes)String(o.nomes[i]).split('|').forEach((t,j)=>s+=`<text x="${X(i)}" y="${top+61+j*15}" text-anchor="middle" font-size="13.5" font-weight="${j?500:700}">${sh(t)}</text>`)}
 return`<svg class="regua" data-raiz="${o.raiz}" viewBox="0 0 624 ${top+46+(o.nomes?34:0)}">${s}</svg>`};
// caixa de escala: pedaço do braço, 1ª corda em cima. {raiz ou cor, f0, f1, n:['5 8',...] da 6ª à 1ª, formas:[[[corda, casa]...]]}
// cordas:3 mostra só as três graves; nova: distância à fundamental (em casas) da nota que leva sombra; quarta:1 escreve a 4ª aumentada
const caixa=(o,big)=>{QT=o.quarta||0;const NC=o.cordas||6,y0=(6-NC)*22,W=o.f1-o.f0+1,cw=40,Y=i=>14+(5-i)*22,X=f=>f?24+(f-o.f0+.5)*cw:12;let s='';
 if(o.f0<=1)s+=`<rect x="21" y="13" width="5" height="112" fill="#12100f"/>`;
 for(let i=0;i<NC;i++)s+=`<path d="M24 ${Y(i)}H${24+W*cw}" stroke="#5f5250" stroke-width="${2-i*.24}"/>`;
 for(let n=0;n<=W;n++)s+=`<path d="M${24+n*cw} ${14+y0}V124" stroke="#b9aaa6" stroke-width="1.6"/>`;
 for(const l of o.formas||[])s+=`<path d="M${l.map(([i,f])=>X(f)+' '+Y(i)).join('L')}" fill="none" stroke="#12100f" stroke-opacity=".13" stroke-width="${o.cor==='x'?11:21}" stroke-linecap="round"/>`;
 if(o.nova)o.n.forEach((t,i)=>t&&t.split(' ').forEach(f=>{const m=OPEN[i]+ +f;if(o.nova&&(m-raiz(o.raiz)+120)%12===o.nova)s+=`<circle cx="${X(+f)}" cy="${Y(i)}" r="12.4" fill="#cdbdb6"/>`;}));
 (o.n||[]).forEach((t,i)=>t&&String(t).split(' ').forEach(f=>{const m=OPEN[i]+ +f;s+=mark(X(+f),Y(i),o.cor||fnE(o.raiz,m),8.6,sh(o.cor?NS[m%12]:spell(o.raiz,m)))}));
 for(let f=o.f0;f<=o.f1;f++)s+=`<text x="${X(f)}" y="146" text-anchor="middle" font-size="13" fill="#5f5250">${f}</text>`;
 return`<svg class="caixa" data-raiz="${o.raiz||''}" data-cor="${o.cor||''}" data-f0="${o.f0}" viewBox="${(o.n||[]).some(t=>/(^| )0( |$)/.test(t))?0:22} ${y0} ${(o.n||[]).some(t=>/(^| )0( |$)/.test(t))?28+W*cw:4+Math.max(W,o.celulas||0)*cw} ${149-y0}">${s}</svg>`};
// tablatura livre. linha = {raiz, cor, comp:[{ac:[[coluna, acorde]], n:['6/3','4/0+3/0','-']}]}, com cordas de 1 a 6 como se dizem
const tabl=o=>{const O=afi(o.af),W=640,T=(o.comp.some(c=>c.ac&&c.ac.length)?38:14)+(/\d[bv]\b/.test(o.comp.map(c=>c.n.join(' ')).join(' '))?20:0),Y=i=>T+(5-i)*CORDA,cor=o.cor||'r',bw=W/o.comp.length;let s='';
 for(let i=0;i<6;i++)s+=`<path d="M0 ${Y(i)}H${W}" stroke="#a89b97" stroke-width="1.1"/>`;
 for(let i=0;i<=o.comp.length;i++)s+=`<path d="M${Math.min(Math.max(i*bw,.8),W-.8)} ${T}V${T+5*CORDA}" stroke="#12100f" stroke-width="1.6"/>`;
 const arts=[],XJ=(b,j)=>{const q=(bw-14)/o.comp[b].n.length;return b*bw+14+q*(j+.36)};
 o.comp.forEach((c,b)=>{const q=(bw-14)/c.n.length,X=j=>b*bw+14+q*(j+.36);let k=null;
  c.n.forEach((t,j)=>{const a=(c.ac||[]).find(a=>a[0]===j);if(a){k=a[1];s+=`<text class="k" data-k="${k}" x="${X(j)-8}" y="18" font-size="22">${sh(k.replace('/','<tspan class="sl">|</tspan>')).replace('|','/')}</text>`}
   if(t!=='-')t.split('+').forEach(p=>{const[,c6,fs,art]=p.match(/^(\d)\/(\d+|x)([hpsbv]?)$/),f=+fs,i=6-c6,m=O[i]+f,ch=k&&/^[A-G][#b]?(m|maj|dim|aug|sus|add|\d|\/|$)/.test(k),fx=ch?fn(k,m):fnE(o.raiz,m);
    if(fs==='x'){s+=`<rect x="${X(j)-7}" y="${Y(i)-8}" width="14" height="16" fill="#fff"/><path d="M${X(j)-4.5} ${Y(i)-4.5}l9 9m0-9l-9 9" stroke="#12100f" stroke-width="2.2"/>`;return}
    if(art)arts.push([art,b,j,i,X(j),Y(i)]);
    s+=cor.includes(fx)?mark(X(j),Y(i),fx,11,String(f),{num:1}):casa(X(j),Y(i),f)})})});
 // ligados (h, p), slides (s), bends (b) e vibrato (v)
 for(const[a,b,j,i,x,y]of arts){if(a==='b')s+=`<path d="M${x+10} ${y-2}q9 -2 9 -${y-T+9}" fill="none" stroke="#12100f" stroke-width="1.8"/><path d="M${x+15} ${T-9}l4 -7l4 7Z" fill="#12100f"/><text x="${x+27}" y="${T-6}" font-size="13" font-weight="600">1 tom</text>`;
  else if(a==='v')s+=`<path d="M${x-6} ${T-9}q3 -6 6 0t6 0t6 0t6 0" fill="none" stroke="#12100f" stroke-width="2"/>`;
  else{const n=o.comp[b].n.length,[b2,j2]=j+1<n?[b,j+1]:[b+1,0],x2=XJ(b2,j2);if(a==='s')s+=`<path d="M${x+13} ${y+4}L${x2-13} ${y-4}" stroke="#12100f" stroke-width="2"/>`;
   else s+=`<path d="M${x+3} ${y-13}Q${(x+x2)/2} ${y-22} ${x2-3} ${y-13}" fill="none" stroke="#12100f" stroke-width="1.7"/>`}}
 return`<svg class="tab" data-t="${T}" data-af="${o.af||''}" data-livre="1" data-pass="${o.passagem||''}" data-raiz="${o.raiz||''}" viewBox="0 0 ${W} ${T+(o.semConta?126:147)}">${s}${o.semConta?'':conta(o,XJ,T+143)}</svg>`};
// contagem por baixo da tablatura: 4 colunas = tempos, 8 = colcheias, 16 = semicolcheias; conta:['1','2',...] manda sobre isto
const CT={2:['1','3'],3:['1','2','3'],4:['1','2','3','4'],6:['1','2','3','4','5','6'],8:['1','e','2','e','3','e','4','e'],12:['1','','','2','','','3','','','4','','']};
const conta=(o,XJ,y)=>o.comp.map((c,b)=>{const t=o.conta||CT[c.n.length]||[];return c.n.map((_,j)=>t[j]?`<text x="${XJ(b,j)}" y="${y}" text-anchor="middle" font-size="16.5" font-weight="${/\d/.test(t[j])?700:500}" fill="#6b5d5a">${t[j]}</text>`:'').join('')}).join('');
// batida: {p:'b.bc.cbc', conta, ac:['G',...]} b = para baixo, c = para cima, x = abafado, . = não tocar, B = acento para baixo
const ritmo=o=>{const n=o.p.length,W=640,q=W/n,t=o.conta||CT[n];let s='';[...o.p].forEach((c,i)=>{const x=(i+.5)*q,f=/\d/.test(t[i]);s+=`<rect x="${i*q+1.5}" y="1" width="${q-3}" height="44" fill="${f?'#ece5e3':'#f8f4f1'}"/>`;
 const g=c.toLowerCase(),k=c==='B'||c==='C'?'#ee5a1f':'#12100f';if(g==='b')s+=`<path d="M${x} 6V28" stroke="${k}" stroke-width="5"/><path d="M${x-10} 25h20l-10 15Z" fill="${k}"/>`;if(g==='c')s+=`<path d="M${x} 40V19" stroke="${k}" stroke-width="5"/><path d="M${x-10} 21h20l-10 -15Z" fill="${k}"/>`;if(g==='x')s+=`<path d="M${x-7} 16l14 14m0-14l-14 14" stroke="#12100f" stroke-width="4"/>`;
 if(t[i])s+=`<text x="${x}" y="61" text-anchor="middle" font-size="15" font-weight="${f?700:500}">${t[i]}</text>`});return`<svg class="ritmo" viewBox="0 0 640 65" style="display:block;width:100%">${s}</svg>`};
// círculo das quintas: {destaque:['C','G',...]}
const circulo=o=>{const M=['C','G','D','A','E','B','F#','Db','Ab','Eb','Bb','F'],m=['Am','Em','Bm','F#m','C#m','G#m','D#m','Bbm','Fm','Cm','Gm','Dm'],a=['','1#','2#','3#','4#','5#','6#','5b','4b','3b','2b','1b'],P=(r,g)=>[r*Math.sin(g*Math.PI/6),-r*Math.cos(g*Math.PI/6)],arc=(r1,r2,i)=>{const A=P(r1,i-.5),B=P(r1,i+.5),C=P(r2,i+.5),D=P(r2,i-.5);return`M${A}A${r1} ${r1} 0 0 1 ${B}L${C}A${r2} ${r2} 0 0 0 ${D}Z`};let s='';
 M.forEach((k,i)=>{const on=(o.destaque||[]).includes(k),c=i===(o.centro??-1)?'#ee5a1f':on?'#12100f':'#f5eee8',cm=on||i===o.centro?'#e6d9cd':'#fff',[x,y]=P(152,i),[u,v]=P(103,i),[w,z]=P(206,i);s+=`<path d="${arc(187,122,i)}" fill="${c}" stroke="#fff" stroke-width="3"/><path d="${arc(122,82,i)}" fill="${cm}" stroke="#c9bdb9" stroke-width="1.5"/><text x="${x}" y="${y+11}" text-anchor="middle" class="gl" font-size="30" fill="${on||i===o.centro?'#fff':'#12100f'}">${sh(k)}</text><text x="${u}" y="${v+6}" text-anchor="middle" font-size="17" font-weight="600">${sh(m[i])}</text><text x="${w}" y="${z+6}" text-anchor="middle" font-size="17" font-weight="600" fill="#5f5250">${a[i].replace('#','♯').replace('b','♭').replace(/[♯♭]/,q=>`<tspan class="sh">${q}</tspan>`)}</text>`});
 return`<svg class="circulo" viewBox="-222 -222 444 444" style="display:block;width:100%">${s}</svg>`};
for(const[a,f]of[['regua',regua],['caixa',caixa],['tab',tabl],['ritmo',ritmo],['circulo',circulo]])document.querySelectorAll(`[data-${a}]`).forEach(e=>e.innerHTML=f(L[a][e.dataset[a]]));
// páginas: ?p=N diz em que página do livro a lição começa. Ímpar é a página da direita, com os separadores à direita
const MOD=['','Fundamentos','Primeiros acordes','Escalas e tonalidade','Harmonia','Acordes mais ricos','Melodias e solos','Passo seguinte','Composição'],ini=+new URLSearchParams(location.search).get('p')||1,pags=[...document.querySelectorAll('.pag')],semLic=!document.querySelector('h1');
pags.forEach((e,i)=>{const n=ini+i,h=(c,t)=>e.insertAdjacentHTML('beforeend',`<div class="${c}">${t}</div>`);e.classList.add(n%2?'impar':'par');if(e.matches('.rosto'))return;
 if(i||semLic)h('corrido',`<span>${semLic?L.titulos[i]:document.querySelector('h1').innerHTML}</span><span>${semLic?'':document.querySelector('.no').textContent}</span>`);
 h('pe',`<span>${semLic?'Teoria Musical para Guitarristas':i===pags.length-1&&L.ver?'Ver também: '+L.ver:`Módulo ${L.modulo}, ${MOD[L.modulo]}`}</span><b>${n}</b>`);if(!semLic)h('side',side())});
document.querySelectorAll('.bloco>h2').forEach(h=>{const t=h.textContent.trim().toLowerCase();if(t==='treina'||t==='ouve')h.parentElement.classList.add('faz',t)});
document.querySelectorAll('.key:not([data-fixa])').forEach(e=>e.innerHTML=key());
document.querySelectorAll('[data-dia]').forEach(e=>{const cap=(e.dataset.cap||'').split(',');e.innerHTML=e.dataset.dia.split(',').map((k,i)=>card(k,cap[i%cap.length])).join('')});
document.querySelectorAll('[data-escada]').forEach(e=>e.innerHTML=system(e.dataset.escada.split(',')));
if(L.braco)neck(document.getElementById('neck'),L.braco);

// fim da lição: quadrado "já sei" e linhas para notas, tantas quantas couberem
if(!semLic&&!L.semSei){const c=[...document.querySelectorAll('.col')].pop();c.insertAdjacentHTML('beforeend','<div class="sei"><span><i></i>Já sei esta lição</span>'+(L.resp?`<p class="resp"><b>Resposta:</b> ${L.resp.replace(/[♯♭]/g,'<i class="sh">$&</i>')}</p>`:'')+'</div>')}
document.fonts.ready.then(()=>{const e=document.querySelector('.sei');if(!e)return;const c=e.parentElement,mm=c.getBoundingClientRect().width/173,r=(c.getBoundingClientRect().bottom-e.previousElementSibling.getBoundingClientRect().bottom)/mm-9-e.getBoundingClientRect().height/mm,n=Math.min(8,Math.floor((r-22)/9));if(n>0)e.insertAdjacentHTML('beforeend','<b>As minhas notas</b>'+'<u></u>'.repeat(n))});
// folga: reparte o espaço que sobra pelos intervalos entre blocos. A legenda de cores fica sempre à mesma distância do primeiro título
document.fonts.ready.then(()=>document.querySelectorAll('.col').forEach(e=>{const k=[...e.children],mm=e.getBoundingClientRect().width/173,sei=e.querySelector('.sei'),leg=k[0].matches('.key');if(sei)sei.style.marginTop=0;
 const r=(e.getBoundingClientRect().bottom-Math.max(...k.map(c=>c.getBoundingClientRect().bottom)))/mm,g=parseFloat(getComputedStyle(e).rowGap)/mm,n=k.length-1-leg;e.dataset.folga=Math.round(r);if(sei)sei.style.marginTop='';if(r<=0)return;
 if(n>0){const a=Math.min(17,r/n);e.style.rowGap=g+a+'mm';if(leg)k[0].style.marginBottom=-a+'mm';
  // se ainda sobrar, abre as linhas das tabelas e os subtítulos em vez de deixar branco no fim
  const x=r-a*n;if(x>8){const c=[...e.querySelectorAll('.bloco td,.bloco th')],h=[...e.querySelectorAll('.pr+h3,.bloco>div+h3')],l=e.querySelectorAll('.bloco tr').length*2+h.length*4,d=Math.min(2.2,x/(l||1));c.forEach(z=>{z.style.paddingTop=z.style.paddingBottom=parseFloat(getComputedStyle(z).paddingTop)/mm+d+'mm'});h.forEach(z=>z.style.marginTop=7+d*4+'mm')}}else{const d=e.querySelector('.g3');if(d&&d.children.length>3-(d.children.length===4)){const m=Math.ceil(d.children.length/(d.children.length===4?2:3))-1;d.style.rowGap=parseFloat(getComputedStyle(d).rowGap)/mm+Math.min(22,r*.7/m)+'mm'}}}));
