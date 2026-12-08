/* Configuração geral da plataforma.
   supabaseUrl e supabaseKey vêm do painel do Supabase (Project Settings > API).
   A chave aqui é a "anon public": ela foi feita para ficar visível no site.
   NUNCA coloque aqui a chave "service_role". */
window.ATC_CONFIG={
  supabaseUrl:'',
  supabaseKey:'',
  semestre:'2027.1',
  modulos:[
    {n:1,nome:'Química da vida',resumo:'Átomos e ligações, interações não covalentes, ácidos e bases, pH, pKa e tampões.',cor:'#b0479f',pronto:false},
    {n:2,nome:'Proteínas e enzimas',resumo:'Aminoácidos, estrutura de proteínas, hemoglobina, bioenergética, catálise e cinética enzimática.',cor:'#a3127f',pronto:false},
    {n:3,nome:'Carboidratos, lipídeos e membranas',resumo:'Monossacarídeos, ligações glicosídicas, ácidos graxos, fosfolipídeos, esteroides, biomembranas e transporte.',cor:'#6a2c91',pronto:false},
    {n:4,nome:'Ácidos nucleicos e célula',resumo:'DNA e RNA, replicação, transcrição, tradução, organelas, citoesqueleto e matriz extracelular.',cor:'#4b2373',pronto:true}
  ]
};
