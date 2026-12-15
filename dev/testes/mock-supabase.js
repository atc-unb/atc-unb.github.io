/* Supabase falso para testes: banco em localStorage, login simulado. */
(function(){
const DBK='MOCKDB',SK='MOCKSESSION';
/* O convite para entrar (core/nuvem.js) atrapalha os testes antigos; o t11 liga com MOCKCONVITE=1. */
if(!localStorage.getItem('MOCKCONVITE')&&!localStorage.getItem('atc-convite-ate'))localStorage.setItem('atc-convite-ate',String(Date.now()+1e10));
const db=()=>JSON.parse(localStorage.getItem(DBK)||'{"admins":[{"email":"admin@teste.com"}],"perfis":[],"progresso":[],"respostas":[],"reportes":[]}');
const put=d=>localStorage.setItem(DBK,JSON.stringify(d));
const sess=()=>JSON.parse(localStorage.getItem(SK)||'null');
const PK={perfis:['id'],progresso:['user_id','modulo'],admins:['email']};
function isAdmin(){const s=sess();return !!(s&&db().admins.some(a=>a.email===s.user.email));}
function q(table){const st={f:[],r:null,single:false,op:'select',rows:null};
  const exec=()=>{const d=db();d.reportes=d.reportes||[];const s=sess();if(table==='reportes'&&st.op==='insert'){st.rows.forEach(o=>d.reportes.push(Object.assign({id:d.reportes.length+1,criado_em:new Date().toISOString(),user_id:s?s.user.id:null,resolvido:false},o)));put(d);return {data:null,error:null};}
    if(!s)return {data:null,error:{message:'sem login'}};const uid=s.user.id;
    if(st.op==='del'&&!isAdmin()){const m=r=>st.f.every(([k,v])=>r[k]==v);const n0=d[table].length;d[table]=d[table].filter(r=>!(m(r)&&(r.user_id===uid||r.id===uid)));put(d);return {data:null,error:null,count:n0-d[table].length};}
    if(st.op==='update'&&table==='perfis'&&!isAdmin()){d.perfis.forEach(r=>{if(r.id===uid&&st.f.every(([k,v])=>r[k]==v))Object.assign(r,st.rows);});put(d);return {data:null,error:null};}
    if(st.op==='update'||st.op==='del'){if(!isAdmin())return {data:null,error:{message:'RLS'}};d[table]=d[table].flatMap(r=>st.f.every(([k,v])=>r[k]==v)?(st.op==='del'?[]:[Object.assign(r,st.rows)]):[r]);put(d);return {data:null,error:null};}
    if(st.op==='select'){let rows=(d[table]||[]).filter(r=>isAdmin()||r.user_id===uid||r.id===uid);
      st.f.forEach(([k,v])=>rows=rows.filter(r=>r[k]==v));if(st.r)rows=rows.slice(st.r[0],st.r[1]+1);
      if(st.single)return {data:rows[0]||null,error:null};return {data:rows,error:null};}
    if(st.op==='upsert'){const pk=PK[table];const o=st.rows;if((o.user_id||o.id)!==uid)return {data:null,error:{message:'RLS'}};
      d[table]=d[table].filter(r=>!pk.every(k=>r[k]==o[k]));d[table].push(o);put(d);return {data:null,error:null};}
    if(st.op==='insert'){for(const o of st.rows)if(o.user_id!==uid)return {data:null,error:{message:'RLS'}};
      st.rows.forEach(o=>d[table].push(Object.assign({id:d[table].length+1,criado_em:new Date().toISOString()},o)));put(d);return {data:null,error:null};}};
  const b={select(){st.op=st.op==='select'?'select':st.op;return b},eq(k,v){st.f.push([k,v]);return b},range(a,z){st.r=[a,z];return b},
    maybeSingle(){st.single=true;return b},upsert(o){st.op='upsert';st.rows=o;return b},update(o){st.op='update';st.rows=o;return b},delete(){st.op='del';return b},insert(a){st.op='insert';st.rows=Array.isArray(a)?a:[a];return b},
    then(ok,err){return Promise.resolve(exec()).then(ok,err)}};return b;}
let cbs=[];
window.supabase={createClient(){return {
  auth:{getSession:async()=>({data:{session:sess()}}),
    onAuthStateChange(cb){cbs.push(cb);return {data:{subscription:{unsubscribe(){}}}}},
    signInWithOAuth:async()=>{const em=localStorage.getItem('MOCKUSER')||'aluno@teste.com';
      localStorage.setItem(SK,JSON.stringify({user:{id:'u-'+em,email:em,user_metadata:(()=>{const fn=em.split('@')[0].replace(/^./,c=>c.toUpperCase())+' Teste';return localStorage.getItem('MOCKNOVO')?{full_name:fn}:{full_name:fn,nome_atc:fn};})()}}));location.reload();return {error:null}},
    updateUser:async({data})=>{const x=JSON.parse(localStorage.getItem(SK)||'null');if(x){x.user.user_metadata=Object.assign({},x.user.user_metadata,data);localStorage.setItem(SK,JSON.stringify(x));}return {data:{user:x&&x.user},error:null}},
    signOut:async()=>{localStorage.removeItem(SK);cbs.forEach(c=>c('SIGNED_OUT',null));return {error:null}}},
  from:q,
  rpc:async(n)=>{if(n==='eh_admin')return {data:isAdmin(),error:null};if(n==='limpar_semestre'){if(!isAdmin())return {error:{message:'no'}};const d=db();d.perfis=[];d.progresso=[];d.respostas=[];put(d);return {error:null}}}
}}};
})();
