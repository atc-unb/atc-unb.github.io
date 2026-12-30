/* Tema e acessibilidade, antes de a página aparecer (carregado no head) */
try{var r=document.documentElement,t=localStorage.getItem('atc-tema');if(t==='light'||t==='dark'||t==='auto')r.dataset.theme=t;var a=JSON.parse(localStorage.getItem('atc-a11y')||'{}');for(var k in a)if(a[k])r.classList.add('a11y-'+k)}catch(e){}
