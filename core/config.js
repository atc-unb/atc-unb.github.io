/* Configuração geral da plataforma.
   supabaseUrl e supabaseKey vêm do painel do Supabase (Project Settings > API).
   A chave aqui é a "publishable": ela foi feita para ficar visível no site.
   NUNCA coloque aqui uma chave "secret" ou "service_role". */
window.ATC_CONFIG={
  supabaseUrl:'https://lmnkducdizmefwgmkhyz.supabase.co',
  supabaseKey:'sb_publishable_6p5T7mwnRZ1ouTBRhBh2Jg_UAC3Bg1Y',
  semestre:'2027.1',
  modulos:[
    {n:1,nome:'Química da vida',curto:'Átomo, ligações e pH',resumo:'Átomo, ligações e polaridade, ligação de hidrogênio e outras interações, ácidos e bases, pH, pKa, tampões e oxirredução.',cor:'#b0479f',pronto:true},
    {n:2,nome:'Proteínas e enzimas',curto:'Hemoglobina, KM e inibidores',resumo:'Aminoácidos, ligação peptídica, estrutura de proteínas, hemoglobina, catálise, cinética, inibição e regulação de enzimas.',cor:'#a3127f',pronto:true},
    {n:3,nome:'Carboidratos, lipídeos e membranas',curto:'Açúcares, gorduras e transporte',resumo:'Monossacarídeos, ligações glicosídicas, ácidos graxos, fosfolipídeos, esteroides, biomembranas e transporte.',cor:'#6a2c91',pronto:true},
    {n:4,nome:'Ácidos nucleicos e célula',curto:'DNA, tradução e organelas',resumo:'DNA e RNA, replicação, transcrição, tradução, organelas, citoesqueleto e matriz extracelular.',cor:'#4b2373',pronto:true}
  ]
};
