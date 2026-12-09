/* Deixa o site abrir sem internet. Arquivos do site: tenta a rede primeiro (para pegar a versão nova)
   e usa a cópia guardada se a rede falhar ou demorar. Login e banco (Supabase) nunca passam por aqui. */
const VERSAO='atc-2026-12-09c';
const BASE=[
  './','index.html','privacidade.html','manifest.webmanifest',
  'core/style.css','core/app.js','core/menu.js','core/nuvem.js','core/config.js',
  'perfil/','perfil/perfil.js',
  'modulo-2/','modulo-2/modulo.js','modulo-2/licoes.js','modulo-2/questoes.js','modulo-2/figuras.js','modulo-2/tutor.js',
  'modulo-4/','modulo-4/modulo.js','modulo-4/licoes.js','modulo-4/questoes.js','modulo-4/figuras.js','modulo-4/tutor.js',
  'icons/icon-192.png',
  /* figuras das trilhas, para abrir sem internet mesmo as que ainda não foram vistas */
  'modulo-2/img/s01-alanina-ld.webp','modulo-2/img/s01-alifaticos.webp','modulo-2/img/s01-aromaticos.webp','modulo-2/img/s01-estrutura.webp','modulo-2/img/s01-fenilcetonuria.webp','modulo-2/img/s01-ionizacao.webp','modulo-2/img/s01-negativos.webp','modulo-2/img/s01-polares.webp','modulo-2/img/s01-polimero.webp','modulo-2/img/s01-positivos.webp','modulo-2/img/s02-dipeptideo.webp','modulo-2/img/s02-folha-ligacoes.webp','modulo-2/img/s02-gfp.webp','modulo-2/img/s02-helice.webp','modulo-2/img/s02-mioglobina.webp','modulo-2/img/s02-polipeptideo.webp','modulo-2/img/s02-quaternaria.webp','modulo-2/img/s02-secundaria.webp','modulo-2/img/s02-terminais.webp'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSAO).then(c=>Promise.all(BASE.map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{})))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSAO).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
const DE_FORA=['cdn.jsdelivr.net','fonts.googleapis.com','fonts.gstatic.com'];
self.addEventListener('fetch',e=>{const req=e.request;if(req.method!=='GET')return;const url=new URL(req.url);
  if(url.origin===self.location.origin){e.respondWith(redePrimeiro(req));return;}
  if(DE_FORA.includes(url.hostname)){e.respondWith(guardadoPrimeiro(req));}});
async function redePrimeiro(req){const cache=await caches.open(VERSAO);
  const rede=fetch(req).then(r=>{if(r&&r.ok&&r.type==='basic')cache.put(req,r.clone());return r;});
  const guardado=await cache.match(req,{ignoreSearch:true});
  if(!guardado)return rede.catch(()=>req.mode==='navigate'?cache.match('./'):Response.error());
  const lento=new Promise(ok=>setTimeout(()=>ok(guardado),3500));
  return Promise.race([rede.catch(()=>guardado),lento]);}
async function guardadoPrimeiro(req){const cache=await caches.open(VERSAO);const guardado=await cache.match(req);
  const rede=fetch(req).then(r=>{if(r&&(r.ok||r.type==='opaque'))cache.put(req,r.clone());return r;}).catch(()=>guardado);
  return guardado||rede;}
