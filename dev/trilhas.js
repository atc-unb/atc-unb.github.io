/* Gera core/trilhas.js (título, número de passos e minutos de cada trilha), usado pela página inicial.
   Rodar de novo quando mudar uma trilha: node dev/trilhas.js. O dev/testes/dados.js acusa se ficar velho. */
const fs=require('fs'),path=require('path'),vm=require('vm');const R=path.join(__dirname,'..');
const o={};for(const m of [1,2,3,4]){const w={};w.window=w;vm.createContext(w);vm.runInContext(fs.readFileSync(`${R}/modulo-${m}/licoes.js`,'utf8')+';window.__T=TRILHAS',w);
 o[m]=w.__T.map(t=>({id:t.id,t:t.titulo,p:t.cards.length,min:t.min||10}));}
const txt='/* Gerado por dev/trilhas.js. Não editar à mão. */\nwindow.TRILHAS_RESUMO='+JSON.stringify(o)+';\n';
if(require.main===module)fs.writeFileSync(R+'/core/trilhas.js',txt);
module.exports=txt;
