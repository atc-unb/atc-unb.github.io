import json,re,sys
from rdkit import Chem
from rdkit.Chem import rdDepictor, AllChem
from rdkit.Chem.Draw import rdMolDraw2D
rdDepictor.SetPreferCoordGen(True)
def draw(smi,notes=None,w=420,h=300,label_map=None,addh=False,cg=True):
    m=Chem.MolFromSmiles(smi)
    assert m is not None, smi
    if addh:
        m=Chem.AddHs(m)
    rdDepictor.SetPreferCoordGen(cg)
    rdDepictor.Compute2DCoords(m)
    for a in m.GetAtoms():
        if a.GetSymbol()=='*':a.SetProp('atomLabel','R')
    if notes:
        for idx,txt in notes.items(): m.GetAtomWithIdx(idx).SetProp('atomNote',str(txt))
    d=rdMolDraw2D.MolDraw2DSVG(-1,-1)
    o=d.drawOptions(); o.clearBackground=False; o.bondLineWidth=2; o.annotationFontScale=0.75; o.padding=0.08
    o.additionalAtomLabelPadding=0.1
    o.fixedBondLength=34; o.fixedFontSize=17
    rdMolDraw2D.PrepareAndDrawMolecule(d,m)
    d.FinishDrawing(); s=d.GetDrawingText()
    s=re.sub(r'<\?xml[^>]*\?>\s*','',s); s=re.sub(r'<!-- .*? -->\s*','',s)
    s=s.replace("xmlns:rdkit='http://www.rdkit.org/xml' ","").replace("xmlns:xlink='http://www.w3.org/1999/xlink'","")
    s=re.sub(r"width='(\d+)px' height='(\d+)px'",lambda mm:f"width='{mm.group(1)}' height='{mm.group(2)}' style='max-width:100%;height:auto' role='img'",s)
    s=s.replace('#000000','currentColor').replace('#FF0000','var(--molO)').replace('#0000FF','var(--molN)').replace('#33CCCC','var(--molF)').replace('#CCCC00','var(--molS)').replace('#FF7F00','var(--molP)')
    s=re.sub(r"<rect style='opacity:1.0;fill:#FFFFFF[^>]*>\s*</rect>\s*",'',s)
    return s
def atoms(smi):
    m=Chem.MolFromSmiles(smi);return [(a.GetIdx(),a.GetSymbol(),[n.GetIdx() for n in a.GetNeighbors()]) for a in m.GetAtoms()]
if __name__=='__main__':
    for a in atoms(sys.argv[1]):print(a)
