"""Recebe o livro em páginas A4 e faz: livro-a5.pdf (uma página A5 por folha) e
livro-imprimir-a4.pdf (duas páginas A5 lado a lado, frente e verso, para cortar ao meio e empilhar).
A capa (capa/capa-a5.pdf: frente e contracapa) entra nos dois, com o verso de cada uma em branco.
Uso: python3 imprimir.py livro-a4.pdf pasta-de-saida"""
import shutil, sys, tempfile
from pypdf import PdfReader, PdfWriter, PageObject, Transformation
A5W, A5H = 419.53, 595.28
origem, saida = sys.argv[1], sys.argv[2]
tmp = tempfile.mkdtemp()
def gravar(w, nome):  # comprime, grava em disco local e só depois copia (a pasta do projeto é lenta)
    for p in w.pages:
        p.compress_content_streams()
    w.compress_identical_objects()
    w.write(f"{tmp}/{nome}")
    shutil.copyfile(f"{tmp}/{nome}", f"{saida}/{nome}")
capa = PdfReader(f"{saida}/capa/capa-a5.pdf").pages
# None é uma página em branco: o verso da capa e a página antes da contracapa
pags = [capa[0], None, *PdfReader(origem).pages, None, capa[1]]
n = len(pags)
def por(f, p, x=0):
    if p is not None:
        f.merge_transformed_page(p, Transformation().scale(A5W / float(p.mediabox.width)).translate(x, 0))

a5 = PdfWriter()
for p in pags:
    f = PageObject.create_blank_page(width=A5W, height=A5H)
    por(f, p)
    a5.add_page(f)
gravar(a5, "livro-a5.pdf")

# Cortar e empilhar: metade esquerda = primeira metade do livro, metade direita = segunda metade.
assert n % 4 == 0, "o número de páginas tem de ser múltiplo de 4"
m = n // 2
imp = PdfWriter()
def folha(esq, dir):
    f = PageObject.create_blank_page(width=2 * A5W, height=A5H)
    for i, x in ((esq, 0), (dir, A5W)):
        por(f, pags[i - 1], x)
    imp.add_page(f)
for i in range(1, m, 2):
    folha(i, m + i)          # frente
    folha(m + i + 1, i + 1)  # verso, a virar pelo lado curto
gravar(imp, "livro-imprimir-a4.pdf")
print(n, "páginas A5,", n // 4, "folhas A4")
