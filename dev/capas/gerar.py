import sys,colorsys
from PIL import Image,ImageDraw,ImageFilter
import numpy as np
# uso: artes.py pasta_saida agua proteina membrana dna  (qualquer tamanho quadrado; coordenadas na escala 515)
out,*src=sys.argv[1:]
def fixdna(im):
    s=im.width/515;a=np.asarray(im.convert('HSV')).astype(int).copy()
    def hue(poly,lo,hi,to):
        m=Image.new('L',im.size,0);ImageDraw.Draw(m).polygon([(x*s,y*s) for x,y in poly],fill=255)
        h=a[...,0];ok=(np.asarray(m)>0)&(((h>=lo)&(h<=hi)) if lo<=hi else ((h>=lo)|(h<=hi)))&(a[...,1]>60)
        a[...,0][ok]=to
    hue([(-2,286),(17,284),(51,345),(37,356)],8,45,100)      # ambar -> verde (par com coral)
    hue([(32,280),(48,276),(80,327),(66,337)],235,18,26)     # coral -> ambar (par com azul)
    return Image.fromarray(a.astype('uint8'),'HSV').convert('RGB')
for n,p in enumerate(src,1):
    im=Image.open(p).convert('RGB');d=min(im.size);im=im.crop((0,0,d,d))
    if n==4: im=fixdna(im)
    if d<600: im=im.crop((12,12,d-12,d-12))
    if im.width>900: im=im.resize((900,900),Image.LANCZOS)
    im.save(f'{out}/capa-{n}.webp',quality=80,method=6)
