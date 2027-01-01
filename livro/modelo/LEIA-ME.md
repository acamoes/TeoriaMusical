# Modelo das lições

O livro é A5 (decisão do André a 2026-12-26). As páginas desenham-se em A4 e o `montar.js` reduz a 70,7%, por isso a letra mais pequena no desenho é cerca de 11,5 pt. São 204 páginas numeradas (208 nos PDFs, com a capa, a contracapa e os versos em branco): `00-inicio` (rosto, índice, como ler), 49 lições de 4 páginas (a lição n começa na página 4n+1) e `99-consulta`. Nada passa de uma página para a outra. A versão antiga em livro aberto está em `../v6-livro-aberto/`.

## Regras do André
- O braço aparece inteiro no cabeçalho da primeira página da lição.
- Explicação a sério, em frases simples, e espaço à volta de tudo. Se não couber, acrescenta páginas. Nunca reduzas letra nem diagramas.
- Cada lição tem 4 páginas: cabeçalho, ideia e resumo; como funciona; formas; tocar, treinar e ouvir. Um número par de páginas mantém cada lição a começar numa página da direita.

- Sem grandes brancos: se sobrar um terço de página, junta uma caixa `.extra` com "Sabias que?" ou "Numa canção". Factos e acordes de canções confirmam-se sempre numa fonte antes de entrar. O `livro.js` reparte a folga pequena pelos intervalos.
- Tudo centrado e alinhado: números ao centro dos separadores, desenhos encostados à margem do título.

## Fazer uma lição nova
1. Copiar a lição mais parecida e mudar os textos e os dados em `window.LICAO`. Cada `<section class="pag">` é uma página.
2. Correr `NODE_PATH=/opt/node-tools/node_modules node confirmar.js <nome-sem-extensão>`. Compara cada nota desenhada com a teoria, acusa marcas ou letras que se tocam, páginas cheias demais e diz quantos mm sobram em cada uma.
3. Ver as páginas: o verificador não vê se a digitação é confortável.
4. Correr `node montar.js` (mesmo NODE_PATH, cerca de 45 s). Junta tudo por ordem e chama o `imprimir.py`, que faz `../livro-a5.pdf` (uma página por folha) e `../livro-imprimir-a4.pdf` (duas A5 por lado, frente e verso a virar pelo lado curto; cortar ao meio e pôr o monte da esquerda em cima do da direita).

## Geradores
As 37 lições novas, o início e a consulta escrevem-se em `gerador/` (`m1-2.js` a `m8b.js`, `extra.js`, com ajudas em `base.js`). Muda o texto aí e corre `node gerador/<ficheiro>.js`; o HTML é escrito por cima. As 12 essenciais (01, 03, 05, 06, 10, 14, 17, 18, 20, 23, 24, 25) editam-se diretamente no HTML. Se mudar uma página de início de lição, acertar o índice em `extra.js`.

## Dados (`LICAO`)
- `modulo`, `ver` (rodapé da última página), `legenda` (3, 4 com a 7ª, 5 com a 9ª), `outras` (nome das notas brancas na legenda), `semAnel`.
- `acordes`: `'casas da 6ª à 1ª|dedos|barre'`. Barre opcional: da corda, à corda, casa (0 = 6ª corda).
- Nome `C~3ª menor` num acorde: raiz C, mostra só o que vem depois do `~`.
- `braco`: acorde, notas, formas, e ainda `escala`, `neutro`, `grandes`, `medio`, `pontos`, `setas`, `linhas`, `textos`, `rotulos`, `chaves`. Exemplos nas lições 5, 14, 18 e 20.
- `regua`, `caixa` e `tab` (tablatura: `'5/3'` é corda 5, casa 3; `+` junta notas; `-` é pausa). Aparecem em `data-regua`, `data-caixa` e `data-tab`.
- `escala`: o verificador recusa notas fora dela nas caixas. "ver: baixo errado" é só aviso, normal em tríades invertidas.
- Na página: `data-dia` e `data-cap` (acordes), `data-escada` (4 acordes por linha, com o baixo em degraus).

## Estilo
- Anton nos títulos e acordes, Instrument Sans no texto, ♯ e ♭ em Noto Music.
- Preto #12100f, laranja #ee5a1f, amarelo #f6c21c, azul #1f5d8f, creme #f8e7d6.
- Fundamental: quadrado laranja. 3ª: amarelo. 5ª: azul. 7ª: preto. 9ª: creme. Outras: branco. Anel: baixo.
- `fT`, `fS`, `fD`: tónica, subdominante, dominante. `cor` num título evita que ii e vi passem a maiúsculas.

## Extras do motor
- Tablatura: contagem automática por baixo (`semConta` desliga, `conta` muda). Sufixos na nota: `h` e `p` ligado, `s` slide, `b` bend, `v` vibrato, `x` abafada. `passagem:1` aceita notas fora do acorde.
- `ritmo` (`data-ritmo`): b para baixo, c para cima, x abafado, . silêncio, B acento. `circulo`: círculo das quintas.
- Outras afinações: 4º campo do acorde ou `af` (DADGBE, DADGAD, DGDGBD).
- `legenda` pode ser texto, por exemplo `'rtq'`. Sus: 4ª a branco, 2ª com a cor da 9ª.
- Quadrado "Já sei esta lição" e linhas de notas na última página (`semSei` desliga).

## Capa
`../capa/capa-a5.pdf` (frente e verso), `capa-imprimir-a4.pdf` (as duas numa folha A4) e `capa-grafica-a5.pdf` (aberta, lombada de 10 mm, sangria de 3 mm). A lombada é uma estimativa para 100 folhas de 80 g (são agora 104).

## Regras visuais desde a revisão de 2026-12-26 (aprovadas pelo André)
- Nada importante a menos de 7 mm da borda no desenho (5 mm no A5): cabeçalho preto recortado, separadores e rodapé para dentro. Só a capa vai até à borda.
- Preto cheio só no cabeçalho da primeira página da lição. Nas outras, título corrido com uma linha fina.
- Letra preta sobre laranja, nunca branca.
- Tablatura: cordas a 23 unidades (`CORDA` em `livro.js`, lido também pelo `confirmar.js`), números a 21, contagem a 143 do topo.
- `Treina` (etiqueta laranja) e `Ouve` (etiqueta preta) ganham a classe sozinhos, pelo texto do título.
- As notas do braço desenham-se por cima da sombra. A versão anterior está em `../v8-antes-da-revisao/`.

## Segunda revisão (2026-12-30, aprovada pelo André)
- "Casa" é só o traste. A nota ou o acorde onde a música descansa chama-se "repouso".
- Quadros com acordes laranja levam `funcsF` (legenda com "de fora do tom"). Sem laranja, `funcs`.
- `resp` em `LICAO`: resposta curta de um exercício, ao lado de "Já sei esta lição" (uma ou duas linhas).
- O `livro.js` mantém a legenda de cores sempre à mesma distância do título, reparte a folga pelos blocos e tabelas e junta até 8 linhas de notas.
- Versão anterior em `../v9-antes-da-2a-revisao/`.

## Lição 32, os sete modos (2026-12-31, pedida pelo André)
- Entrou a seguir à 31; as antigas 32 a 48 passaram a 33 a 49. A numeração antiga está em `../v10-antes-dos-modos/`.
- `caixa` aceita `cordas:3` (só as graves), `nova` (nota com sombra, em meios-tons acima da fundamental) e `quarta:1` (escreve a 4ª aumentada).
- `gerador/extra.js` lê os títulos dos HTML: corre-o depois dos outros geradores.
- Num título, o "e" entre dois acordes fica minúsculo, para não parecer o acorde E.
- A capa faz-se com `../capa/capa-final.build.js` e depois `capa-pdf.js` e `capa-pdf.py` (usam `/tmp/w/capa`; SPINE=14.14 B=4.243 em A4 dá lombada de 10 mm e sangria de 3 mm em A5).
- `confirmar.js` compara agora também as letras escritas debaixo do nome do acorde com o desenho (erro encontrado pelo André na página 39, Em7).
