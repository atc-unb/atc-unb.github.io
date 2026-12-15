/* Figuras mostradas junto das questões que falam de uma molécula (pedido do Gabriel, 15/12/2026).
   Cada regra: rx = precisa casar; e = também precisa casar; n = não pode casar; v = o que mostrar.
   mol:x vem de qmol.js (estruturas desenhadas com RDKit). Ver docs/PROJETO.md. */
window.QVIS=[
 {rx:/cafeico|quinona/i,e:/nox|oxid|reduz|quinona|átomos? 3|reação apresentada/i,v:['mol:acido_cafeico','mol:o_quinona']},
 {rx:/cafeico/i,n:/nox|oxid|reduz|quinona|átomos? 3|reação apresentada/i,v:['mol:acido_cafeico']},
 {rx:/cafeína/i,e:/protona|conjugad|Brønsted|cátion|próton/i,v:['mol:cafeina','mol:cafeina_prot']},
 {rx:/cafeína/i,n:/protona|conjugad|Brønsted|cátion|próton/i,v:['mol:cafeina']},
 {rx:/trigonelina/i,n:/desprotonada|COO⁻/i,v:['mol:trigonelina']},
 {rx:/trigonelina/i,e:/desprotonada|COO⁻/i,v:['mol:trigonelina_des']},
 {rx:/nicotínico/i,v:['mol:acido_nicotinico']},
 {rx:/cítrico/i,v:['mol:acido_citrico']},
 {rx:/hialur/i,v:['mol:acido_hialuronico']},
 {rx:/pantot[eê]nico/i,v:['mol:acido_pantotenico']},
 {rx:/pantotenato/i,v:['mol:pantotenato']},
 {rx:/ureia/i,v:['mol:ureia']},
 {rx:/ácido úrico|\burato\b/i,v:['mol:acido_urico']},
 {rx:/creatinina/i,v:['mol:creatinina']},
 {rx:/etanol/i,v:['mol:etanol']},
 {rx:/ácido acético/i,n:/pKa = 4,76/i,v:['mol:acido_acetico']},
 {rx:/\betano\b/i,v:['mol:etano']},
 {rx:/neopentano/i,v:['mol:neopentano']},
 {rx:/(^|[^-])hexano/i,v:['mol:hexano']},
 {rx:/benzeno/i,v:['mol:benzeno']},
 {rx:/ciclo-hexano/i,v:['mol:ciclohexano']},
 {rx:/acetonitrila/i,v:['mol:acetonitrila']},
 {rx:/hesperidina/i,v:['mol:hesperidina']}];
