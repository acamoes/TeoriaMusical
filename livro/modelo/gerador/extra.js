// páginas do princípio (00) e do fim (99)
const fs=require('fs'),path=require('path');const{t,p,b,key,dia,tab,cxa,cx,nota,tb,box,OC,rit,h3,c}=require('./base');const D=path.join(__dirname,'..')+'/';
const pagina=(f,tit,secs,L)=>fs.writeFileSync(D+f,`<!DOCTYPE html><html lang="pt-PT"><head><meta charset="utf-8"><title>${tit}</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anton&family=Noto+Music&family=Instrument+Sans:wght@400;500;600;700&display=block">
<link rel="stylesheet" href="livro.css"></head><body>
${secs.join('\n')}
<script>
window.LICAO=${JSON.stringify(L)};
</script><script src="livro.js"></script></body></html>
`);
const sec=(...x)=>`<section class="pag"><div class="col">\n${x.join('\n')}\n</div></section>`;
// índice: título de cada lição lido do próprio ficheiro. 4 páginas de abertura, 4 por lição
const MOD=['','Fundamentos','Primeiros acordes','Escalas e tonalidade','Harmonia','Acordes mais ricos','Melodias e solos','Passo seguinte','Composição'];
const L=fs.readdirSync(D).filter(f=>/^\d\d-.*\.html$/.test(f)&&!/^(00|99)/.test(f)).sort().map(f=>{const h=fs.readFileSync(D+f,'utf8');return{n:+f.slice(0,2),t:h.match(/<h1>(.*?)<\/h1>/)[1],m:+h.match(/modulo:(\d)/)[1]}});
const cons='<div><h3 style="display:flex;justify-content:space-between"><span>Consulta</span><span>201</span></h3></div>';
const bloco=m=>!m?cons:`<div><h3><em>${m}</em>${MOD[m]}</h3>${L.filter(l=>l.m===m).map(l=>`<p><b>${l.n}</b><span>${l.t}</span><span>${4*l.n+1}</span></p>`).join('')}</div>`;
const col=(...m)=>`<div style="display:grid;gap:5mm;align-content:start">${m.map(bloco).join('')}</div>`;
const seta=x=>`<svg viewBox="0 0 160 66" style="width:44mm">${x}</svg>`;
pagina('00-inicio.html','Início',[
`<section class="pag rosto"><div class="t">Teoria<br>Musical<br><em>para</em><br>Guitar&shy;ristas</div><div class="u">49 lições com diagramas, tablaturas e exercícios.</div><div class="a">Feito por André Camões</div></section>`.replace('Guitar&shy;ristas','Guitarristas'),
sec(`<div class="ind">${col(1,2,3,4,0)}${col(5,6,7,8)}</div>`),
sec(b('As cores','São iguais em todo o livro. A cor diz o papel da nota no acorde ou na escala.',key),
b('Diagramas e braço',`<div class="cx" style="grid-template-columns:42mm 1fr;align-items:center"><div data-dia="Am" data-cap=""></div><div>${p('No diagrama, a 6ª corda está à esquerda e a 1ª à direita. O número dentro da marca é o dedo: 1 é o indicador, 4 é o mindinho. O X quer dizer que não se toca. Marca vazia em cima é corda solta.','No braço e nas escalas, a 1ª corda está em cima, como na tablatura.')}</div></div>`),
b('Tablatura','Cada linha é uma corda e o número é a casa. Por baixo está a contagem: 1, 2, 3, 4 são os tempos e os "e" ficam a meio.',tab('a'),'O arco é um ligado. A linha inclinada é um slide. A seta é um bend de um tom. A onda é vibrato. O X é um golpe abafado.')),
sec(b('Batida','Seta para baixo ou para cima, conforme a mão. Laranja é acento. Quadro vazio é silêncio.',rit('r')),
b('Números romanos','Os acordes de um tom têm um número. Maiúscula quer dizer maior, minúscula quer dizer menor. Em C maior, V é G e vi é Am.'),
b('Nomes das notas','Usam-se as letras: A é lá, B é si, C é dó, D é ré, E é mi, F é fá, G é sol. O # sobe uma casa e o b desce uma casa.'.replace('O # ','O <i class="sh">♯</i> ').replace('o b desce','o <i class="sh">♭</i> desce')),
nota('Como usar','Podes seguir a ordem ou saltar pelos números de "Ver também", no fim de cada lição. Marca o quadrado quando souberes tocar os exemplos sem olhar.'),
nota('Por onde começar','Se já tocas alguns acordes, começa pelas lições 1, 3, 5 e 6. Se já conheces os acordes e queres solar, vai à 14. Se queres escrever canções, vai da 17 à 20 e depois à 35.')),
],{titulos:['','Índice','Como ler este livro','Como ler este livro'],legenda:5,outras:'outras',acordes:{Am:OC.Am},ritmo:{r:{p:'B.bc.cbc'}},tab:{a:{raiz:'A',cor:'r',comp:[c(0,'3/5h 3/7 2/5s 2/8 - 3/7b - -'),c(0,'5/x+4/x+3/x - 3/5 - 4/7v - - -')]}}});
const A={C:OC.C,D:OC.D,E:OC.E,G:OC.G,A:OC.A,F:OC.F,Am:OC.Am,Dm:OC.Dm,Em:OC.Em,Bm:'x 2 4 4 3 2|. 1 3 4 2 1|1 5 2',C7:'x 3 2 3 1 0|. 3 2 4 1 .',D7:'x x 0 2 1 2|. . . 2 1 3',E7:'0 2 0 1 0 0|. 2 . 1 . .',G7:'3 2 0 0 0 1|3 2 . . . 1',A7:'x 0 2 0 2 0|. . 2 . 3 .',B7:'x 2 1 2 0 2|. 2 1 3 . 4',
Gm:'3 5 5 3 3 3|1 3 4 1 1 1|0 5 3',Gm7:'3 5 3 3 3 3|1 3 1 1 1 1|0 5 3',Gmaj7:'3 5 4 4 3 3|1 4 2 3 1 1|0 5 3',Cm:'x 3 5 5 4 3|. 1 3 4 2 1|1 5 3',Cm7:'x 3 5 3 4 3|. 1 3 1 2 1|1 5 3',Cmaj7:'x 3 5 4 5 3|. 1 3 2 4 1|1 5 3',Csus2:'x 3 5 5 3 3|. 1 3 4 1 1|1 5 3',Csus4:'x 3 5 5 6 3|. 1 2 3 4 1|1 5 3',G5:'3 5 5 x x x|1 3 4 . . .',C9:'x 3 2 3 3 3|. 2 1 3 3 3|3 5 3',Cm7b5:'x 3 4 3 4 x|. 1 3 2 4 .',Cdim7:'x 3 4 2 4 x|. 2 3 1 4 .',Caug:'x 3 2 1 1 x|. 4 3 1 2 .','G~G maior':'3 5 5 4 3 3|1 3 4 2 1 1|0 5 3','C~C maior':'x 3 5 5 5 3|. 1 2 3 4 1|1 5 3','G7~G7 ':'3 5 3 4 3 3|1 3 1 2 1 1|0 5 3'};
const g4=(...k)=>`<div class="g4" data-cap="" data-dia="${k.join(',')}"></div>`;
const G=['I','ii','iii','IV','V','vi','vii°'],T=[['C','Dm','Em','F','G','Am','Bdim'],['G','Am','Bm','C','D','Em','F#dim'],['D','Em','F#m','G','A','Bm','C#dim'],['A','Bm','C#m','D','E','F#m','G#dim'],['E','F#m','G#m','A','B','C#m','D#dim'],['B','C#m','D#m','E','F#','G#m','A#dim'],['F','Gm','Am','Bb','C','Dm','Edim'],['Bb','Cm','Dm','Eb','F','Gm','Adim'],['Eb','Fm','Gm','Ab','Bb','Cm','Ddim'],['Ab','Bbm','Cm','Db','Eb','Fm','Gdim']];
const comp=x=>x.replace('<table>','<table class="comp">');
pagina('99-consulta.html','Consulta',[
sec(g4('C','D','E','F','G','A','Am','Dm','Em','Bm','C7','D7','E7','G7','A7','B7')),
sec(p('Primeiro em G, com a fundamental na 6ª corda. Depois em C, na 5ª corda.'),g4('G~G maior','Gm','G7~G7 ','Gm7','Gmaj7','G5','C~C maior','Cm','Cm7','Cmaj7','Csus2','Csus4','C9','Cm7b5','Cdim7','Caug').replace('"g4"','"g4" style="row-gap:4mm"')),
sec(key,p('Todas em A. Desliza a forma até o quadrado da 6ª corda ficar na nota que queres.'),cx('1fr 1fr',cxa('a','Maior'),cxa('b','Menor natural'),cxa('d','Pentatónica menor'),cxa('e','Blues'),cxa('f','Menor harmónica'),cxa('g','Dórico')).replace('class="cx" style="','class="cx" style="row-gap:5mm;')),
sec(b('Os acordes de cada tom',comp(tb(G,...T)).replace(/<th>(.*?)<\/th>/g,'<th>$1</th>')),b('Fórmulas dos acordes','O número entre parênteses é a distância à fundamental, em casas.',comp(tb(['Acorde','Notas','Acorde','Notas'],['maior','1, 3 (4), 5 (7)','7','maior com 7ª (10)'],['m','1, 3 (3), 5 (7)','maj7','maior com 7ª (11)'],['dim','1, 3 (3), 5 (6)','m7','menor com 7ª (10)'],['aug','1, 3 (4), 5 (8)','add9','maior com 9ª (14)'],['sus2, sus4','a 3ª passa a 2ª ou 4ª','1ª inversão','a 3ª no baixo: C/E, G/B, D/F#'])))),
],{titulos:['Consulta: open chords','Consulta: formas que se movem','Consulta: escalas','Consulta: tons e fórmulas'],semAnel:1,legenda:4,outras:'outras',acordes:A,
caixa:{a:box('A',4,8,'5 7|4 5 7|4 6 7|4 6 7|5 7|4 5 7',{celulas:5}),b:box('A',4,8,'5 7 8|5 7 8|5 7|4 5 7|5 6 8|5 7 8',{celulas:5}),d:box('A',5,8,'5 8|5 7|5 7|5 7|5 8|5 8',{celulas:5}),e:box('A',5,8,'5 8|5 6 7|5 7|5 7 8|5 8|5 8',{celulas:5}),f:box('A',4,9,'5 7 8|5 7 8|6 7|4 5 7|5 6 9|5 7 8'),g:box('A',4,8,'5 7 8|5 7|4 5 7|4 5 7|5 7 8|5 7 8',{celulas:5})}});
