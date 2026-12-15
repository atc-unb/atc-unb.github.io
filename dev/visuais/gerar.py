import json,sys,re
import os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from mol import draw
from rdkit import Chem
def sugar_notes(smi):
    m=Chem.MolFromSmiles(smi);ri=m.GetRingInfo();notes={}
    for ring in ri.AtomRings():
        if len(ring)!=5:continue
        syms=[m.GetAtomWithIdx(i).GetSymbol() for i in ring]
        if syms.count('O')!=1 or any(s not in 'CO' for s in syms):continue
        o=[i for i in ring if m.GetAtomWithIdx(i).GetSymbol()=='O'][0]
        cs=[n.GetIdx() for n in m.GetAtomWithIdx(o).GetNeighbors()]
        c1=[c for c in cs if any(n.GetSymbol()=='N' for n in m.GetAtomWithIdx(c).GetNeighbors())]
        if not c1:continue
        c1=c1[0];c4=[c for c in cs if c!=c1][0]
        notes[c1]="1′";prev,cur=o,c1;k=2
        while k<=4:
            nxt=[n.GetIdx() for n in m.GetAtomWithIdx(cur).GetNeighbors() if n.GetIdx() in ring and n.GetIdx()!=prev][0]
            notes[nxt]=f"{k}′";prev,cur=cur,nxt;k+=1
        c5=[n.GetIdx() for n in m.GetAtomWithIdx(c4).GetNeighbors() if n.GetIdx() not in ring and n.GetSymbol()=='C']
        if c5:notes[c5[0]]="5′"
    return notes
M={
1:{
'cafeina':('cafeína','Cn1cnc2c1c(=O)n(C)c(=O)n2C',None),
'cafeina_prot':('cafeína protonada (ácido conjugado)','Cn1c[nH+]c2c1c(=O)n(C)c(=O)n2C',None),
'acido_cafeico':('ácido cafeico (carbonos numerados)','OC(=O)/C=C/c1ccc(O)c(O)c1',{5:1,12:2,10:3,8:4,7:5,6:6,4:7,3:8,1:9}),
'o_quinona':('o-quinona do ácido cafeico (carbonos numerados)','OC(=O)/C=C/C1=CC(=O)C(=O)C=C1',{5:1,6:2,7:3,9:4,11:5,12:6,4:7,3:8,1:9}),
'trigonelina':('trigonelina (forma ácida)','C[n+]1cccc(C(=O)O)c1',None),
'trigonelina_des':('trigonelina desprotonada (N⁺ e COO⁻)','C[n+]1cccc(C(=O)[O-])c1',None),
'acido_nicotinico':('ácido nicotínico','OC(=O)c1cccnc1',None),
'acido_citrico':('ácido cítrico','OC(=O)CC(O)(CC(=O)O)C(=O)O',None),
'acido_hialuronico':('ácido hialurônico (unidade que se repete: ácido glicurônico + N-acetilglicosamina)','OC(=O)C1OC(OC2C(NC(C)=O)C(O*)OC(CO)C2O)C(O)C(O)C1O*',None),
'acido_pantotenico':('ácido pantotênico','CC(C)(CO)C(O)C(=O)NCCC(=O)O',None),
'pantotenato':('pantotenato (base conjugada)','CC(C)(CO)C(O)C(=O)NCCC(=O)[O-]',None),
'ureia':('ureia','NC(N)=O',None),
'acido_urico':('ácido úrico','O=c1[nH]c(=O)c2[nH]c(=O)[nH]c2[nH]1',None),
'creatinina':('creatinina','CN1CC(=O)N=C1N',None),
'etanol':('etanol','CCO',None),'acido_acetico':('ácido acético','CC(=O)O',None),'etano':('etano','CC',None),
'neopentano':('neopentano','CC(C)(C)C',None),'hexano':('hexano','CCCCCC',None),'benzeno':('benzeno','c1ccccc1',None),
'ciclohexano':('ciclo-hexano','C1CCCCC1',None),'acetonitrila':('acetonitrila','CC#N',None),
'hesperidina':('hesperidina','COc1ccc(C2CC(=O)c3c(O)cc(OC4OC(COC5OC(C)C(O)C(O)C5O)C(O)C(O)C4O)cc3O2)cc1O',None)},
2:{
'dmt':('DMT (dimetiltriptamina)','CN(C)CCc1c[nH]c2ccccc12',None),
'melatonina':('melatonina','CC(=O)NCCc1c[nH]c2ccc(OC)cc12',None),
'dopamina':('dopamina','NCCc1ccc(O)c(O)c1',None),
'serotonina':('serotonina','NCCc1c[nH]c2ccc(O)cc12',None),
'triptofano':('triptofano (L, em pH 7)','[NH3+][C@@H](Cc1c[nH]c2ccccc12)C(=O)[O-]',None),
'harmina':('harmina','CC1=NC=CC2=C1NC3=C2C=CC(=C3)OC',None),
'selegilina':('selegilina','CC(CC1=CC=CC=C1)N(C)CC#C',None),
'dopal':('3,4-di-hidroxifenilacetaldeído','O=CCc1ccc(O)c(O)c1',None),
'glutamato':('L-glutamato (pH 7)','[NH3+][C@@H](CCC(=O)[O-])C(=O)[O-]',None),
'alanina':('L-alanina (pH 7)','[NH3+][C@@H](C)C(=O)[O-]',None),
'piruvato':('piruvato','CC(=O)C(=O)[O-]',None),
'lisina':('lisina (pH 7,4)','[NH3+]CCCC[C@@H](C(=O)[O-])[NH3+]',None),
'aspartato':('aspartato (pH 7,4)','[NH3+][C@@H](CC(=O)[O-])C(=O)[O-]',None),
'arginina':('arginina (pH 7,4)','NC(=[NH2+])NCCC[C@@H](C(=O)[O-])[NH3+]',None),
'histidina':('histidina (pH 7,4, quase toda sem carga na cadeia lateral)','[NH3+][C@@H](Cc1c[nH]cn1)C(=O)[O-]',None)},
3:{
'glicopiranose':('glicopiranose (carbonos numerados)','OCC1OC(O)C(O)C(O)C1O',{1:6,2:5,4:1,6:2,8:3,10:4}),
'frutofuranose':('frutofuranose (carbonos numerados)','OCC1OC(O)(CO)C(O)C1O',{1:6,2:5,4:2,6:1,8:3,10:4}),
'fosfatidilcolina':('fosfatidilcolina 16:0 / 18:1(Δ⁹ cis)','CCCCCCCCCCCCCCCC(=O)OCC(COP(=O)([O-])OCC[N+](C)(C)C)OC(=O)CCCCCCC/C=C\\CCCCCCCC',None),
'esfingomielina':('esfingomielina (esfingosina + ácido graxo 16:0 em amida)','CCCCCCCCCCCCC/C=C/C(O)C(COP(=O)([O-])OCC[N+](C)(C)C)NC(=O)CCCCCCCCCCCCCCC',None),
'colesterol':('colesterol','CC(C)CCCC(C)C1CCC2C1(CCC3C2CC=C4C3(CCC(C4)O)C)C',None),
'colato':('colato','CC(CCC(=O)[O-])C1CCC2C1(C(CC3C2C(CC4C3(CCC(C4)O)C)O)O)C',None),
'seminolipideo':('seminolipídeo (galactose 3-sulfato + glicerol com cadeia alquil e acil)','CCCCCCCCCCCCCCCCOCC(OC(=O)CCCCCCCCCCCCCCC)COC1OC(CO)C(O)C(OS(=O)(=O)[O-])C1O',None),
'esteárico':('ácido esteárico 18:0','CCCCCCCCCCCCCCCCCC(=O)O',None),
'palmítico':('ácido palmítico 16:0','CCCCCCCCCCCCCCCC(=O)O',None),
'oleico':('ácido oleico 18:1(Δ⁹), ω-9','CCCCCCCC/C=C\\CCCCCCCC(=O)O',None),
'linoleico':('ácido linoleico 18:2(Δ⁹,¹²), ω-6','CCCCC/C=C\\C/C=C\\CCCCCCCC(=O)O',None),
'linolênico':('ácido α-linolênico 18:3(Δ⁹,¹²,¹⁵), ω-3','CC/C=C\\C/C=C\\C/C=C\\CCCCCCCC(=O)O',None),
'tag':('triacilglicerídeo 16:0 / 18:1(Δ⁹) / 18:3(Δ⁹,¹²,¹⁵)','CCCCCCCCCCCCCCCC(=O)OCC(OC(=O)CCCCCCC/C=C\\CCCCCCCC)COC(=O)CCCCCCC/C=C\\C/C=C\\C/C=C\\CC',None)},
4:{
'aciclovir':('aciclovir','Nc1nc2c(ncn2COCCO)c(=O)[nH]1',None),
'aciclovir_tp':('aciclovir trifosfato','Nc1nc2c(ncn2COCCOP(=O)(O)OP(=O)(O)OP(=O)(O)O)c(=O)[nH]1',None),
'dgtp':('dGTP (nucleotídeo normal)','Nc1nc2c(ncn2C2CC(O)C(COP(=O)(O)OP(=O)(O)OP(=O)(O)O)O2)c(=O)[nH]1','sugar'),
'gemcitabina':('gemcitabina','Nc1ccn(C2OC(CO)C(O)C2(F)F)c(=O)n1','sugar'),
'desoxicitidina':('desoxicitidina','Nc1ccn(C2CC(O)C(CO)O2)c(=O)n1','sugar'),
'fu':('5-fluorouracil','O=c1[nH]cc(F)c(=O)[nH]1',None),
'ddatp':('ddATP (2′,3′-didesoxiadenosina trifosfato)','Nc1ncnc2c1ncn2C1CCC(COP(=O)(O)OP(=O)(O)OP(=O)(O)O)O1','sugar')}}
ADDH={'etanol','acido_acetico','etano','neopentano','hexano','benzeno','ciclohexano','acetonitrila','ureia'}
NOCG={'aciclovir_tp','dgtp','ddatp'}
for m,d in M.items():
    out={}
    for k,(n,smi,notes) in d.items():
        if notes=='sugar':notes=sugar_notes(smi)
        big=len(smi)>45
        sv=draw(smi,notes,addh=k in ADDH,cg=k not in NOCG)
        sv=re.sub(r'(\d+\.\d)\d+',r'\1',sv)
        out[k]={'n':n,'svg':sv}
    js='/* Estruturas das moléculas citadas nas questões (gerado com RDKit por dev/visuais/gerar.py). */\nwindow.QMOL='+json.dumps(out,ensure_ascii=False)+';\n'
    raiz=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..')
    open(os.path.join(raiz,f'modulo-{m}','qmol.js'),'w').write(js);print(m,len(out),len(js)//1024,'KB')
