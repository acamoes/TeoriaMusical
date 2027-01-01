// Junta tudo por ordem (00 início, 01 a 48, 99 consulta) e faz os PDFs do livro.
// Uso: NODE_PATH=<pasta node_modules com playwright> node montar.js   (precisa do pdfunite e de python3 com pypdf)
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),os=require('os'),{execFileSync}=require('child_process');
(async()=>{const b=await chromium.launch(),tmp=fs.mkdtempSync(path.join(os.tmpdir(),'livro-')),fs_=fs.readdirSync(__dirname).filter(f=>/^\d\d-.*\.html$/.test(f)).sort();
// cada ficheiro tem um número fixo de páginas, por isso a página inicial sabe-se antes de imprimir
let n=1;const jobs=fs_.map(f=>{const k=(fs.readFileSync(path.join(__dirname,f),'utf8').match(/<section class="pag/g)||[]).length,j={f,ini:n,k,o:path.join(tmp,f+'.pdf')};n+=k;return j});
const fila=[...jobs];await Promise.all([0,1,2,3].map(async()=>{for(let j;j=fila.shift();){const p=await b.newPage({viewport:{width:794,height:1123}});
 await p.goto('file://'+path.join(__dirname,j.f)+'?p='+j.ini,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);await p.pdf({path:j.o,preferCSSPageSize:true,printBackground:true});await p.close()}}));
await b.close();const a4=path.join(tmp,'a4.pdf');execFileSync('pdfunite',[...jobs.map(j=>j.o),a4]);
console.log(n-1,'páginas');console.log(execFileSync('python3',[path.join(__dirname,'imprimir.py'),a4,path.join(__dirname,'..')]).toString())})()
