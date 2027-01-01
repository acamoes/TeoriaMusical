// Som do curso: guitarra gravada nota a nota, baixo, bateria, metrónomo, sequenciador e deteção de nota pelo microfone.
// As amostras vêm de audio/*.js e só se carregam quando são precisas.
const OPEN=[40,45,50,55,59,64],AF={DADGBE:[38,45,50,55,59,64],DADGAD:[38,45,50,55,57,62],DGDGBD:[38,43,50,55,59,62]},afi=a=>AF[a]||OPEN;
const TIMBRES={
 acustica:{nome:'Acústica',a:'acustica',rev:.16},
 nylon:{nome:'Clássica',a:'nylon',rev:.2},
 limpa:{nome:'Elétrica limpa',a:'eletrica',rev:.2,corpo:1},
 crunch:{nome:'Elétrica com crunch',a:'eletrica',rev:.1,drive:5,vol:.42},
 fuzz:{nome:'Elétrica com fuzz',a:'eletrica',rev:.08,drive:26,vol:.26},
 deserto:{nome:'Elétrica com eco e tremolo',a:'eletrica',rev:.38,eco:.34,trem:1,corpo:1}
};
const Som={ctx:null,buf:{},carga:{},timbre:'acustica',vol:.9,cordas:[],vozes:new Set(),
 inicia(){if(this.ctx)return;const C=window.AudioContext||window.webkitAudioContext,c=this.ctx=new C({latencyHint:'interactive'});
  this.sai=c.createGain();this.sai.gain.value=this.vol;const k=c.createDynamicsCompressor();k.threshold.value=-14;k.ratio.value=3.5;k.attack.value=.004;k.release.value=.16;this.sai.connect(k);k.connect(c.destination);
  // reverberação de sala: ruído filtrado que se apaga em 1,6 s
  const n=c.sampleRate*1.6|0,ir=c.createBuffer(2,n,c.sampleRate);for(let ch=0;ch<2;ch++){const d=ir.getChannelData(ch);let y=0;for(let i=0;i<n;i++){const e=(1-i/n)**3.2,a=.25+.55*(i/n);y+=(1-a)*((Math.random()*2-1)-y);d[i]=y*e*(i<90?i/90:1)}}
  this.rev=c.createConvolver();this.rev.buffer=ir;const rg=c.createGain();rg.gain.value=1.1;this.rev.connect(rg);rg.connect(this.sai);
  this.eco=c.createDelay(1);this.eco.delayTime.value=.38;const fb=c.createGain(),lp=c.createBiquadFilter();fb.gain.value=.36;lp.type='lowpass';lp.frequency.value=2600;this.eco.connect(lp);lp.connect(fb);fb.connect(this.eco);lp.connect(this.sai);lp.connect(this.rev);
  this.pistas={}},
 async acorda(){this.inicia();if(this.ctx.state!=='running')try{await this.ctx.resume()}catch(e){}},
 pista(id){if(this.pistas[id])return this.pistas[id];const c=this.ctx,t=TIMBRES[id]||{rev:.08},e=c.createGain();let x=e;const liga=n=>{x.connect(n);x=n;return n};
  if(t.drive){const h=liga(c.createBiquadFilter());h.type='highpass';h.frequency.value=110;const w=liga(c.createWaveShaper()),N=2048,cv=new Float32Array(N);for(let i=0;i<N;i++){const v=i/(N-1)*2-1;cv[i]=Math.tanh(v*t.drive+.12)-Math.tanh(.12)}w.curve=cv;w.oversample='4x';
   const m=liga(c.createBiquadFilter());m.type='peaking';m.frequency.value=900;m.gain.value=3;for(let i=0;i<2;i++){const l=liga(c.createBiquadFilter());l.type='lowpass';l.frequency.value=t.drive>10?3300:4200;l.Q.value=.7}}
  if(t.corpo){const l=liga(c.createBiquadFilter());l.type='highshelf';l.frequency.value=4200;l.gain.value=-5}
  if(t.trem){const g=liga(c.createGain());g.gain.value=.8;const o=c.createOscillator(),d=c.createGain();o.frequency.value=4.6;d.gain.value=.2;o.connect(d);d.connect(g.gain);o.start()}
  const g=liga(c.createGain());g.gain.value=t.vol||.8;g.connect(this.sai);const r=c.createGain();r.gain.value=t.rev;g.connect(r);r.connect(this.rev);if(t.eco){const q=c.createGain();q.gain.value=t.eco;g.connect(q);q.connect(this.eco)}
  return this.pistas[id]=e},
 // carrega um grupo de amostras (acustica, eletrica, nylon, baixo, bateria)
 carrega(nome,passo){if(this.carga[nome])return this.carga[nome];this.inicia();return this.carga[nome]=(async()=>{
   if(!(window.AMOSTRAS||{})[nome])await new Promise((ok,ko)=>{const s=document.createElement('script');s.src='audio/'+nome+'.js';s.onload=ok;s.onerror=()=>ko(Error('audio'));document.head.append(s)});
   const A=AMOSTRAS[nome],B={},ks=Object.keys(A);let f=0;
   await Promise.all(ks.map(async k=>{const b=atob(A[k]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);const ab=await new Promise((ok,ko)=>this.ctx.decodeAudioData(u.buffer,ok,ko));
    // o MP3 junta um silêncio no início: procura o ataque
    const d=ab.getChannelData(0);let i=0;while(i<8000&&Math.abs(d[i])<.012)i++;B[k]={ab,ini:Math.max(0,i-40)/ab.sampleRate};f++;passo&&passo(f/ks.length)}));
   delete AMOSTRAS[nome];this.buf[nome]=B;return B})().catch(e=>{delete this.carga[nome];throw e})},
 async pronta(t=this.timbre){await this.acorda();if(!this.buf[TIMBRES[t].a]){document.body.classList.add('carrega-som');try{await this.carrega(TIMBRES[t].a)}finally{document.body.classList.remove('carrega-som')}}},
 perto(B,m){let k=null,d=99;for(const q in B){const e=Math.abs(q-m);if(e<d){d=e;k=q}}return k},
 // uma nota. o: t, dur, vel, corda, timbre, art (b v x h), desliza (nota final), em (segundos até lá chegar)
 nota(m,o={}){const c=this.ctx,tb=o.timbre||this.timbre,B=o.B||this.buf[TIMBRES[tb].a];if(!B)return;const t=Math.max(o.t||0,c.currentTime+.004),k=this.perto(B,m),s=c.createBufferSource(),r=2**((m-k)/12),v=(o.vel??.8)*(.96+Math.random()*.08);
  s.buffer=B[k].ab;s.playbackRate.setValueAtTime(r,t);const g=c.createGain(),f=c.createBiquadFilter();f.type='lowpass';f.frequency.setValueAtTime(o.art==='x'?850:1500+v*v*13000,t);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+(o.art==='h'?.012:.002));
  let dur=o.art==='x'?.045:o.dur||4;
  if(o.art==='b'){s.playbackRate.setValueAtTime(r,t+.07);s.playbackRate.linearRampToValueAtTime(r*2**(2/12),t+.07+Math.min(.22,dur*.5))}
  if(o.art==='v'){const n=64,cv=new Float32Array(n),D=Math.max(.3,dur-.15);for(let i=0;i<n;i++)cv[i]=r*2**(Math.sin(i/n*D*5.2*2*Math.PI)*.28*Math.min(1,i/14)/12);try{s.playbackRate.setValueCurveAtTime(cv,t+.12,D)}catch(e){}}
  if(o.desliza){s.playbackRate.setValueAtTime(r,t+o.em*.55);s.playbackRate.linearRampToValueAtTime(2**((o.desliza-k)/12),t+o.em)}
  s.connect(f);f.connect(g);g.connect(o.saida||this.pista(tb));s.start(t,B[k].ini+(o.art==='h'?.012:0));
  const z=t+dur;g.gain.setValueAtTime(v,Math.max(z,t+.003));g.gain.setTargetAtTime(0,z,o.art==='x'?.018:.045);s.stop(z+.4);
  const voz={g,s,t};if(o.corda!=null){const q=this.cordas[o.corda];if(q&&q.t<t){try{q.g.gain.cancelScheduledValues(t);q.g.gain.setValueAtTime(q.v,t);q.g.gain.setTargetAtTime(0,t,.012);q.s.stop(t+.12)}catch(e){}}voz.v=v;this.cordas[o.corda]=voz}
  this.vozes.add(voz);s.onended=()=>this.vozes.delete(voz);return voz},
 // golpe num acorde. notas: [[corda, casa], ...] da grave para a aguda
 golpe(ns,o={}){const O=afi(o.af),a=[...ns].sort((x,y)=>x[0]-y[0]);if(o.sentido==='c')a.reverse();const p=o.passo??(o.art==='x'?.005:.014),t0=Math.max(o.t||0,this.ctx.currentTime+.005);a.forEach(([i,f],j)=>this.nota(O[i]+f,{...o,t:t0+j*p,corda:i,vel:(o.vel??.7)*(o.sentido==='c'?.86:1)*(1-(a.length>4?.12:0)),dur:o.dur?Math.max(.05,o.dur-j*p):4}))},
 cala(){const t=this.ctx?this.ctx.currentTime:0;for(const v of this.vozes)try{v.g.gain.cancelScheduledValues(t);v.g.gain.setTargetAtTime(0,t,.03);v.s.stop(t+.2)}catch(e){}this.vozes.clear();this.cordas=[]},
 peca(k,t,v=.8){const B=this.buf.bateria;if(!B)return;const c=this.ctx,s=c.createBufferSource(),g=c.createGain();s.buffer=B[k].ab;g.gain.value=v;s.connect(g);g.connect(this.pista('bateria'));t=Math.max(t,c.currentTime);s.start(t,B[k].ini);const q={g,s,t};this.vozes.add(q);s.onended=()=>this.vozes.delete(q)},
 clique(t,forte){const c=this.ctx,o=c.createOscillator(),g=c.createGain();o.type='triangle';o.frequency.value=forte?1760:1175;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(forte?.4:.24,t+.001);g.gain.exponentialRampToValueAtTime(.0008,t+.055);o.connect(g);g.connect(this.sai);o.start(t);o.stop(t+.07)},
 certo(){if(!this.ctx||!this.sons)return;const t=this.ctx.currentTime;[76,83].forEach((m,i)=>this.sino(m,t+i*.075))},
 errado(){if(!this.ctx||!this.sons)return;this.sino(47,this.ctx.currentTime,.13)},sons:true,
 sino(m,t,v=.09){const c=this.ctx,o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.value=440*2**((m-69)/12);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.004);g.gain.exponentialRampToValueAtTime(.0005,t+.24);o.connect(g);g.connect(this.sai);o.start(t);o.stop(t+.26)}
};
// Sequenciador: só um toca de cada vez. passos: [{b (tempo), f(t, segundosPorTempo), ui()}]
const Seq={at:null,
 async toca(o){this.para();const me=this.at={o,i:0,volta:0,fila:[],vivo:true};try{await Som.pronta(o.timbre)}catch(e){this.at===me&&this.para();avisa('Não consegui carregar o som. Verifica a ligação e tenta outra vez.');return}
  if(o.precisa)for(const n of o.precisa)try{await Som.carrega(n)}catch(e){}
  if(!me.vivo)return;const P=[...o.passos].sort((a,b)=>a.b-b.b),bpm=()=>typeof o.bpm==='function'?o.bpm():o.bpm;let t=Som.ctx.currentTime+.12,b=0;
  const conta=o.conta||0;for(let k=0;k<conta;k++){const x=t;Som.clique(x,k===0);me.fila.push({t:x,ui:()=>o.aoContar&&o.aoContar(conta-k)});t+=60/bpm()}
  me.t0=t;const T=()=>{if(!me.vivo)return;const c=Som.ctx.currentTime;if(document.hidden&&t<c)t=c+.05;
   while(t<c+.16){const n=P[me.i];const fim=o.total,q=n?n.b:fim;
    // metrónomo e passos avançam em conjunto, para o andamento poder mudar a meio
    const prox=Math.min(q,Math.floor(b+1e-6)+1,fim);
    if(b===0||Math.abs(b-Math.round(b))<1e-6){if(!me.batida||me.batida!==me.volta+':'+Math.round(b)){me.batida=me.volta+':'+Math.round(b);if(b<fim-1e-6&&o.metro&&o.metro())Som.clique(t,Math.round(b)%(o.compasso||4)===0);const bb=Math.round(b),tt=t;if(o.aoTempo)me.fila.push({t:tt,ui:()=>o.aoTempo(bb,tt)})}}
    if(n&&n.b<=b+1e-6){const s=60/bpm();n.f&&n.f(t,s);if(n.ui)me.fila.push({t,ui:n.ui});me.i++;continue}
    if(b>=fim-1e-6){if(o.repete&&o.repete()){me.volta++;me.i=0;b=0;o.aoRepetir&&me.fila.push({t,ui:()=>o.aoRepetir(me.volta)});continue}me.fila.push({t:t+(o.cauda||.1),ui:()=>{if(this.at===me){this.at=null;me.vivo=false;o.fim&&o.fim(true)}}});me.acabou=1;break}
    t+=(prox-b)*60/bpm();b=prox}
   if(!me.acabou)me.h=setTimeout(T,28)};T();
  const U=()=>{if(!me.vivo)return;const c=Som.ctx.currentTime;while(me.fila.length&&me.fila[0].t<=c)me.fila.shift().ui();if(me.vivo)requestAnimationFrame(U)};U()},
 para(){const a=this.at;if(!a)return;a.vivo=false;clearTimeout(a.h);this.at=null;Som.cala();a.o.fim&&a.o.fim(false)}};
document.addEventListener('visibilitychange',()=>{if(document.hidden)Seq.para()});
// toca uma lista simples de notas MIDI: [[tempo, nota ou lista de notas, duração]]
const tocaNotas=(ns,o={})=>Seq.toca({timbre:o.timbre,bpm:o.bpm||100,total:Math.max(...ns.map(n=>n[0]+(n[2]||1))),cauda:.5,fim:o.fim,passos:ns.map(([b,m,d],j)=>({b,ui:o.ui&&(()=>o.ui(j)),f:(t,s)=>[].concat(m).forEach((x,i)=>Som.nota(x,{t:t+i*.014,dur:(d||1)*s,vel:.72}))}))});

// ---------- acompanhamento: bateria, baixo e guitarra ----------
// g: mão direita (b, c, x, .; maiúscula é acento) ou arp: corda por passo (B = baixo do acorde). n: passos por compasso, tp: tempos
const ESTILOS={
 dedilhado:{nome:'Dedilhado',bpm:84,timbre:'acustica',n:8,tp:4,arp:['B',3,4,5,'B',3,4,3]},
 pop:{nome:'Pop',bpm:96,timbre:'acustica',n:8,tp:4,g:'B.bc.cbc',k:'x...xx..',s:'..x...x.',h:'xxxxxxxx',bx:'R..R.R..'},
 rock:{nome:'Rock',bpm:116,timbre:'crunch',n:8,tp:4,g:'BbbbBbbb',k:'x..x.x..',s:'..x...x.',h:'x.x.x.x.',bx:'RRRRRRRR'},
 reggae:{nome:'Reggae',bpm:80,timbre:'limpa',n:8,tp:4,g:'.c.c.c.c',curto:.4,k:'....x...',s:'....x...',h:'x.xxx.xx',bx:'R..R.5.R'},
 blues:{nome:'Blues com shuffle',bpm:92,timbre:'limpa',n:8,tp:4,sw:1,g:'B.bcB.bc',curto:.9,k:'x...x...',s:'..x...x.',h:'xxxxxxxx',bx:'R.3.5.6.'},
 funk:{nome:'Funk',bpm:94,timbre:'limpa',n:16,tp:4,g:'B.xx.cx.B.xcxxbx',curto:.6,k:'x..x..x...x.....',s:'....x.......x...',h:'x.x.x.x.x.x.x.x.',bx:'R..R..8...R.5.7.'},
 valsa:{nome:'Valsa, 3/4',bpm:104,timbre:'acustica',n:6,tp:3,g:'B.b.b.',k:'x.....',s:'..q.q.',bx:'R.....'},
 seisoito:{nome:'Balada em 6/8',bpm:66,timbre:'limpa',n:6,tp:2,arp:['B',2,3,4,3,2],k:'x.....',s:'...x..',h:'xxxxxx',bx:'R...5.'},
 bossa:{nome:'Bossa nova',bpm:112,timbre:'nylon',n:8,tp:4,g:'b..b..b.',curto:1.2,k:'x..xx..x',a:'x..x..x.',h:'xxxxxxxx',bx:'R..55..R',suave:1},
 deserto:{nome:'Deserto',bpm:78,timbre:'deserto',n:8,tp:4,arp:['B',3,2,4,'x',3,2,4],bx:'R.......'}};
const GRAU=(k,g)=>({R:0,'3':/m(?!aj)|dim/.test(k)?3:4,'5':/dim|b5/.test(k)?6:7,'6':9,'7':10,'8':12})[g];
// devolve os passos de uma sequência de acordes. compassos: quantos por acorde
const banda=(acs,est,o={})=>{const E=ESTILOS[est],P=[],q=E.tp/E.n,T=o.timbre||E.timbre,cp=o.compassos||1,q2=acs.length*cp;for(let c=0;c<q2;c++){const nome=acs[c/cp|0],fr=forma(nome),b0=c*E.tp,ns=fr.map((f,i)=>f===null?null:[i,f]).filter(Boolean),bx=ns[0],fina=ns.slice(1);
  for(let j=0;j<E.n;j++){const sw=E.sw&&j%2?q*.33:0,b=b0+j*q+sw,ui=o.ui&&(j===0?()=>o.ui(c/cp|0,c%cp):null),G=E.g&&E.g[j],A=E.arp&&E.arp[j];const L=E.g||E.arp;
   let fim=E.n-j;if(E.g)for(let z=j+1;z<E.n;z++)if(E.g[z]!=='.'){fim=z-j;break}
   P.push({b,ui,f:(t,s)=>{const v=.9+Math.random()*.1;
    if(!o.semGuitarra){if(G&&G!=='.'){const x=G.toLowerCase();if(x==='x')Som.golpe(fina.slice(-4),{t,art:'x',vel:.5,timbre:T});else{const usa=x==='c'?fina.slice(-4):G==='B'||!E.k?ns:ns;Som.golpe(usa,{t,sentido:x,vel:(G===x?.42:.56)*v*(E.suave?.8:1),dur:Math.min(E.curto||9,fim)*q*s*(E.curto?.95:1),timbre:T})}}
     if(A!=null){if(A==='x')Som.golpe(ns.slice(0,2),{t,art:'x',vel:.8,timbre:T});else{let c2=A==='B'?bx:ns.find(n=>n[0]===A)||fina[(j+A)%fina.length]||bx;if(A==='B'&&j>=4&&ns[1]&&ns[1][0]<3)c2=ns[1];Som.nota(OPEN[c2[0]]+c2[1],{t,corda:c2[0],dur:Math.min((E.n-j)*q*s+.08,2.4),vel:(A==='B'?.66:.5)*v,timbre:T})}}}
    if(!o.semBaixo&&E.bx&&E.bx[j]!=='.'){let r=OPEN[bx[0]]+bx[1];if(!nome.includes('/')){const R=raiz(nome);r=28+((R-28)%12+12)%12}else while(r>40)r-=12;if(r<28)r+=12;let d=E.n-j;for(let z=j+1;z<E.n;z++)if(E.bx[z]!=='.'){d=z-j;break}Som.nota(r+GRAU(nome,E.bx[j]),{t,dur:d*q*s*.92,vel:.52*v,B:Som.buf.baixo,saida:Som.pista('baixo')})}
    if(!o.semBateria){const sv=E.suave?.55:1;if(E.k&&E.k[j]==='x')Som.peca(E.suave?'bomboSuave':'bombo',t,.6*sv);if(E.s&&E.s[j]==='x')Som.peca('tarola',t,.42*v);if(E.s&&E.s[j]==='q')Som.peca('pedal',t,.3);if(E.a&&E.a[j]==='x')Som.peca('aro',t,.35);if(E.h&&E.h[j]==='x')Som.peca('prato',t,(j%2?.13:.22)*v*sv)}}})}}
 return{passos:P,total:q2*E.tp,compasso:E.tp,timbre:T,precisa:['baixo','bateria']}};

// ---------- microfone ----------
const Mic={vivo:false,async liga(cb){if(this.vivo){this.cb=cb;return true}Som.inicia();if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return false;
  try{this.st=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}})}catch(e){return false}
  await Som.acorda();const c=Som.ctx,s=this.src=c.createMediaStreamSource(this.st),a=c.createAnalyser(),h=c.createBiquadFilter();h.type='highpass';h.frequency.value=60;a.fftSize=4096;s.connect(h);h.connect(a);this.vivo=true;this.cb=cb;const x=new Float32Array(4096);
  const F=()=>{if(!this.vivo)return;a.getFloatTimeDomainData(x);this.cb&&this.cb(altura(x,c.sampleRate));this.h=setTimeout(F,55)};F();document.body.classList.add('a-ouvir');return true},
 desliga(){if(!this.vivo)return;this.vivo=false;clearTimeout(this.h);this.cb=null;this.st.getTracks().forEach(t=>t.stop());try{this.src.disconnect()}catch(e){}document.body.classList.remove('a-ouvir')}};
// altura de uma nota: método NSDF (McLeod). Devolve {f, m, cents, vol} ou só {vol}
function altura(x,sr){const N=2048,max=Math.min(1100,Math.floor(sr/62)),min=Math.floor(sr/1150);let e=0;for(let i=0;i<N;i++)e+=x[i]*x[i];const vol=Math.sqrt(e/N);if(vol<.004)return{vol};
 const n=new Float32Array(max+1);for(let L=0;L<=max;L++){let r=0,m=0;for(let i=0;i<N;i++){const a=x[i],b=x[i+L];r+=a*b;m+=a*a+b*b}n[L]=m?2*r/m:0}
 let i=1;while(i<max&&n[i]>0)i++;const ps=[];while(i<max){while(i<max&&n[i]<=0)i++;let bi=i,b=-1;while(i<max&&n[i]>0){if(n[i]>b){b=n[i];bi=i}i++}if(b>0&&bi>=min&&bi<max-1)ps.push([bi,b])}
 if(!ps.length)return{vol};const mx=Math.max(...ps.map(p=>p[1]));if(mx<.8)return{vol};const p=ps.find(p=>p[1]>=mx*.92),a=n[p[0]-1],b=n[p[0]],c=n[p[0]+1],T=p[0]+(a-c)/(2*(a-2*b+c)||1),f=sr/T,md=69+12*Math.log2(f/440),m=Math.round(md);return{f,m,cents:Math.round((md-m)*100),vol}}
