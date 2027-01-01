from pypdf import PdfReader,PdfWriter,PageObject,Transformation as T
D='/mnt/project-files/livro/capa/';W,H=419.53,595.28;m=72/25.4;e=W/594.96
p=PdfReader('/tmp/w/capa/capa-a4.pdf').pages
a=PdfWriter()
for q in p[:2]:
    f=PageObject.create_blank_page(width=W,height=H);f.merge_transformed_page(q,T().scale(e));a.add_page(f)
a.write(D+'capa-a5.pdf')
i=PdfWriter();f=PageObject.create_blank_page(width=2*W,height=H)
f.merge_transformed_page(p[1],T().scale(e));f.merge_transformed_page(p[0],T().scale(e).translate(W,0));i.add_page(f);i.write(D+'capa-imprimir-a4.pdf')
g=PdfReader('/tmp/w/capa/capa-final.pdf').pages[0];s=2**-.5;w,h=float(g.mediabox.width)*s,float(g.mediabox.height)*s
o=PdfWriter();f=PageObject.create_blank_page(width=w,height=h);f.merge_transformed_page(g,T().scale(s));o.add_page(f);o.write(D+'capa-grafica-a5.pdf');print(w/m,h/m)
