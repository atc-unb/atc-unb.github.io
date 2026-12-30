/* Página de endereço não encontrado */
(function(){
 var m=location.pathname.match(/modulo-(\d)/);
 var base=location.pathname.split('/modulo-')[0].replace(/\/[^\/]*$/,'')+'/';
 if(m){document.getElementById('t').textContent='Módulo '+m[1]+' ainda não está pronto';
  document.getElementById('m').textContent='A monitoria está preparando o conteúdo da P'+m[1]+'. Enquanto isso, veja os módulos que já estão disponíveis.';}
 document.getElementById('v').href=location.pathname.indexOf('/modulo-')>=0?location.pathname.split('/modulo-')[0]+'/':'/';
})();
