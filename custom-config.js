'use strict';
// Configuração local, sem código executável fornecido pelo usuário.
globalThis.MultiAICustom = (() => {
 const key='multiai.v18.customProviders';
 const validId=id=>/^custom_[a-f0-9]{32}$/.test(id);
 function normalize(x){
  if(!x||!validId(x.id)||typeof x.name!=='string'||!x.name.trim()||x.name.length>60)throw Error('Nome ou identificador inválido.');
  const u=new URL(x.url); if(u.protocol!=='https:'||u.username||u.password||u.port)throw Error('Use uma URL HTTPS sem credenciais ou porta personalizada.');
  const out={id:x.id,name:x.name.trim(),url:u.href,host:u.hostname,hosts:[u.hostname],color:'#b6a0ef',custom:true};
  for(const k of ['input','send','answer','stop']){const v=x[k];if(typeof v!=='string'||v.length>2000||(!v&&k!=='stop'))throw Error('Seletor inválido: '+k);out[k]=v?[v]:[];}
  out.upload=[];out.images=out.answer.map(s=>s+' img');return out;
 }
 function read(raw){const result={};for(const x of Array.isArray(raw)?raw:[]){try{const p=normalize(x);result[p.id]=p;}catch{}}return result;}
 return {key,normalize,read,validId};
})();
