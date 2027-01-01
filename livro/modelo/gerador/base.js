const fs=require('fs'),D=require('path').join(__dirname,'..')+'/';
const t=s=>s.replace(/meios-tons/g,'<span style="white-space:nowrap">meios-tons</span>').replace(/(?<![A-Za-z])([A-G])#/g,'$1<i class="sh">♯</i>').replace(/(?<![A-Za-z])([A-G])b(?![a-ln-z])/g,'$1<i class="sh">♭</i>');
const p=(...a)=>a.map(s=>`<p>${t(s)}</p>`).join('\n'),cor=h=>/class="cor"/.test(h)?h:h.replace(/(?<![\p{L}])([A-G][#b]?(?:m|dim|aug|maj|sus)(?:maj|add|sus|dim)?[0-9]*(?:b5)?|i{1,3}|iv|vi{0,2})(?![\p{L}])/gu,'<span class="cor">$1</span>').replace(/(?<=(?:^|[ :>])[A-G](?:<\/span>|m<\/span>)?) e (?=[A-G])/g,' <span class="cor">e</span> '),b=(h,...a)=>`<div class="bloco"><h2>${t(cor(h))}</h2>\n${a.map(x=>x[0]==='<'?x:p(x)).join('\n')}</div>`;
const key='<div class="key"></div>',dia=(d,c)=>`<div class="g3" data-cap="${c}" data-dia="${d}"></div>`,tab=id=>`<div data-tab="${id}"></div>`,reg=id=>`<div data-regua="${id}"></div>`;
const cxa=(id,n)=>`<div>${n?`<h3>${t(n)}</h3>`:''}<div data-caixa="${id}"></div></div>`,cx=(cols,...l)=>`<div class="cx" style="grid-template-columns:${cols}">${l.map(x=>x[0]==='<'?x:0).join('')}</div>`;
const lado=(a,...x)=>`<div class="cx" style="grid-template-columns:${a};align-items:center">${x.join('')}</div>`;
const treina=(...a)=>b('Treina',`<ol>${a.map(x=>`<li>${t(x)}</li>`).join('')}</ol>`),ouve=(...a)=>b('Ouve',...a),nota=(h,...a)=>`<div class="nota"><h2>${t(h)}</h2>${p(...a)}</div>`,sabias=(...a)=>`<div class="extra"><i>?</i><div><h2>Sabias que?</h2>${a.map(x=>x[0]==='<'?x:p(x)).join('')}</div></div>`,cancao=(...a)=>`<div class="extra"><i><svg viewBox="0 0 20 20"><path d="M7 15V3l10-2v11" fill="none" stroke="#fff" stroke-width="2.4"/><circle cx="4.8" cy="15.6" r="3.2" fill="#fff"/><circle cx="14.8" cy="12.8" r="3.2" fill="#fff"/></svg></i><div><h2>${a[0]}</h2>${a.slice(1).map(x=>x.startsWith('<table')?x:p(x)).join('')}</div></div>`,
resumo=(...a)=>`<div class="nota"><h2>Em resumo</h2><ul>${a.map(x=>`<li>${t(x)}</li>`).join('')}</ul></div>`;
const pg=(n,f,tit,lead,res,pags,L)=>(pags[0].push(resumo(...res)),fs.writeFileSync(D+f+'.html',`<!DOCTYPE html><html lang="pt-PT"><head><meta charset="utf-8"><title>Lição ${n}: ${tit}</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anton&family=Noto+Music&family=Instrument+Sans:wght@400;500;600;700&display=block">
<link rel="stylesheet" href="livro.css"></head><body>
${pags.map((q,i)=>`<section class="pag${i?'':' abre'}">
${i?'':`<header class="top"><svg id="neck" viewBox="0 0 210 144"></svg><h1>${tit}</h1><div class="no">${n}</div><p class="lead">${t(lead)}</p></header>
`}<div class="col">
${q.join('\n')}
</div></section>`).join('\n')}
<script>
window.LICAO={${Object.entries(L).map(([k,v])=>` ${k}:${JSON.stringify(v)}`).join(',\n').slice(1)}};
</script><script src="livro.js"></script></body></html>
`));
const c=(ac,n)=>({ac:ac?(Array.isArray(ac)?ac:[[0,ac]]):[],n:n.split(' ')});
const box=(raiz,f0,f1,s,o={})=>({raiz,f0,f1,n:s.split('|'),...o});
const NAT=[0,2,4,5,7,9,11],SOL=k=>k.split(' ').map((x,i)=>[i,x]);
const OC={C:'x 3 2 0 1 0|. 3 2 . 1 .',G:'3 2 0 0 0 3|2 1 . . . 3',D:'x x 0 2 3 2|. . . 1 3 2',A:'x 0 2 2 2 0|. . 1 2 3 .',E:'0 2 2 1 0 0|. 2 3 1 . .',Am:'x 0 2 2 1 0|. . 2 3 1 .',Em:'0 2 2 0 0 0|. 2 3 . . .',Dm:'x x 0 2 3 1|. . . 2 3 1',F:'1 3 3 2 1 1|1 3 4 2 1 1|0 5 1'};
const pk=(...a)=>Object.fromEntries(a.map(k=>[k,OC[k]]));

const rit=id=>`<div data-ritmo="${id}"></div>`,circ=id=>`<div data-circulo="${id}"></div>`,h3=x=>`<h3>${t(x)}</h3>`;
// quadros: q(['fT C I','fD G V',...], colunas)
const q=(l,n)=>`<div class="pr${n&&n!==4?' c'+n:''}">${l.map(x=>{const[k,a,...r]=x.split('|');return`<i class="${k}">${t(a)}${r.length?`<small>${t(r.join('|'))}</small>`:''}</i>`}).join('')}</div>`;
const tb=(...l)=>`<table>${l.map((r,i)=>`<tr>${r.map(x=>i?`<td>${t(x)}</td>`:`<th>${t(x)}</th>`).join('')}</tr>`).join('')}</table>`;
const funcs='<div class="key" data-fixa><span><i class="fT" style="width:7mm;height:5mm"></i>tónica</span><span><i class="fS" style="width:7mm;height:5mm"></i>subdominante</span><span><i class="fD" style="width:7mm;height:5mm"></i>dominante</span></div>';
const funcsF=funcs.replace(/<\/div>$/,'<span><i class="fR" style="width:7mm;height:5mm"></i>de fora do tom</span></div>');
const ul=(...a)=>`<ul>${a.map(x=>`<li>${t(x)}</li>`).join('')}</ul>`;
const barras=(...l)=>`<div class="barras">${l.map(x=>{const[k,n,h]=x.split('|');return`<i class="${k}" style="height:${h}%">${n}</i>`}).join('')}</div>`;
module.exports={t,p,b,key,dia,tab,reg,cxa,cx,lado,treina,ouve,nota,sabias,cancao,resumo,pg,c,box,NAT,OC,pk,rit,circ,h3,q,tb,funcs,funcsF,ul,barras};
