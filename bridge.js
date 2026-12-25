/* Adaptador do armazenamento síncrono do motor 3.4 para a API assíncrona MV3. */
'use strict';
const MultiAIChrome=(()=>{
  const prefix='multiai.v18.';
  const hubPage=location.href===chrome.runtime.getURL('hub.html');
  const values=new Map(), listeners=new Map(), pending=new Map();
  let seq=0, role=null, scheduled=false, chain=Promise.resolve(), failure=null;
  let initialized=false, early=[];
  const menus=new Map();
  let active=false, workerReady=false;
  function tracked(k){return typeof k==='string'&&k.startsWith(prefix);}
  function errorText(e){return String(e?.message||e);}
  function showError(e){
    failure=e instanceof Error?e:Error(errorText(e));
    console.error('[MultiAI] Armazenamento:',failure);
    if(hubPage){
      const display=()=>{
        let warning=document.getElementById('multiAI-storage-error');
        if(!warning){
          warning=document.createElement('div');warning.id='multiAI-storage-error';
          warning.setAttribute('role','alert');
          warning.style.cssText='position:fixed;bottom:0;left:0;right:0;z-index:2147483647;background:#7d2525;color:white;padding:12px;font:14px system-ui;pointer-events:auto';
          document.body.append(warning);
        }
        warning.textContent='Falha no armazenamento da extensão. Recarregue o Hub antes de enviar novamente: '+errorText(e);
      };
      if(document.body)display();else document.addEventListener('DOMContentLoaded',display,{once:true});
    }
  }
  function apply(changes){
    const events=[];
    for(const [k,change] of Object.entries(changes)){
      if(!tracked(k)||pending.has(k))continue;
      const old=values.get(k);
      if(change.newValue===undefined)values.delete(k);else values.set(k,change.newValue);
      events.push([k,old,change.newValue]);
    }
    // Publica somente depois de tornar todos os valores do lote visíveis.
    for(const [k,old,next] of events)for(const l of listeners.values())if(l.key===k){
      try{l.cb(k,old,next,true);}catch(e){console.error('[MultiAI] listener',e);}
    }
  }
  function changed(changes,area){
    if(area!=='local')return;
    if(!initialized)early.push(changes);else apply(changes);
  }
  async function message(type,extra={}){
    const r=await chrome.runtime.sendMessage({type,...extra});
    if(!r?.ok)throw Error(r?.error||'O serviço da extensão não respondeu.');
    return r;
  }
  const ready=(async()=>{
    if(!hubPage){
      role=(await message('multiAI:role')).role;
      if(!role)return false;
    }
    active=true;
    chrome.storage.onChanged.addListener(changed);
    const snapshot=await chrome.storage.local.get(null);
    for(const [k,v] of Object.entries(snapshot))if(tracked(k))values.set(k,v);
    initialized=true;
    for(const changes of early)apply(changes);
    early=[];
    return true;
  })();
  function assertActive(){
    if(failure)throw failure;
    if(!active||!initialized)throw Error('Armazenamento ainda não inicializado.');
  }
  // Cada lote é gravado na ordem em que foi gerado. Não há set/remove concorrentes
  // no mesmo documento; arquivos são persistidos antes de liberar os jobs.
  const unsent=new Map();
  function enqueue(k,value,remove){
    assertActive();
    const version=++seq;
    if(remove)values.delete(k);else values.set(k,value);
    const item={k,value,remove,version};
    pending.set(k,item);unsent.set(k,item);
    if(!scheduled){scheduled=true;queueMicrotask(commit);}
  }
  function commit(){
    scheduled=false;
    if(!unsent.size)return;
    const batch=[...unsent.values()];unsent.clear();
    chain=chain.then(async()=>{
      if(failure)return;
      // Remove primeiro: um lote contém apenas a última operação por chave.
      const deletes=batch.filter(x=>x.remove).map(x=>x.k);
      const sets=Object.fromEntries(batch.filter(x=>!x.remove).map(x=>[x.k,x.value]));
      if(deletes.length)await chrome.storage.local.remove(deletes);
      if(Object.keys(sets).length)await chrome.storage.local.set(sets);
      for(const item of batch)if(pending.get(item.k)?.version===item.version)pending.delete(item.k);
    }).catch(showError);
  }
  async function flush(){
    if(unsent.size)commit();
    await chain;
    if(failure)throw failure;
  }
  function get(k,fallback=null){return values.has(k)?values.get(k):fallback;}
  function set(k,v){enqueue(k,v,false);}
  function del(k){enqueue(k,undefined,true);}
  function list(){return [...values.keys()];}
  function listen(k,cb){const id=++seq;listeners.set(id,{key:k,cb});return id;}
  function unlisten(id){listeners.delete(id);}
  async function openWorker(provider,hub,token){await flush();return message('multiAI:openWorker',{provider,hub,token});}
  function openLink(url){return message('multiAI:openLink',{url});}
  async function clipboard(value){
    try{await navigator.clipboard.writeText(String(value));}
    catch(e){throw Error('Não foi possível copiar. Verifique se a aba está ativa. '+errorText(e));}
  }
  // O estado de retomada dos workers fica na extensão, e não no sessionStorage da página.
  const pageState={
    getItem(k){return hubPage?window.sessionStorage.getItem(k):get(prefix+'workerstate.'+role.token+'.'+k,null);},
    setItem(k,v){if(hubPage)window.sessionStorage.setItem(k,String(v));else set(prefix+'workerstate.'+role.token+'.'+k,String(v));},
    removeItem(k){if(hubPage)window.sessionStorage.removeItem(k);else del(prefix+'workerstate.'+role.token+'.'+k);}
  };
  function registerMenu(name,cb){menus.set(name,cb);}
  chrome.runtime.onMessage.addListener((msg,_sender,reply)=>{
    if(msg?.type==='multiAI:ping'){
      reply({ok:true,active:active&&initialized&&!failure,role,worker:workerReady});return;
    }
    if(msg?.type!=='multiAI:diagnostic')return;
    const cb=menus.get('MultiAI: copiar diagnóstico do provedor');
    if(!cb)return;
    Promise.resolve().then(cb).then(()=>reply({ok:true}),e=>reply({ok:false,error:errorText(e)}));
    return true;
  });
  return {ready,hubPage,markWorkerReady(){workerReady=true;},ensureWorker:async(provider,hub,token)=>{await flush();return message('multiAI:ensureWorker',{provider,hub,token});},focusWorker:async(provider,hub,token)=>{await flush();return message('multiAI:focusWorker',{provider,hub,token});},get role(){return role;},get,set,del,list,listen,unlisten,openWorker,openLink,clipboard,registerMenu,pageState,flush,showError};
})();
const GM_getValue=MultiAIChrome.get;
const GM_setValue=MultiAIChrome.set;
const GM_deleteValue=MultiAIChrome.del;
const GM_listValues=MultiAIChrome.list;
const GM_addValueChangeListener=MultiAIChrome.listen;
const GM_removeValueChangeListener=MultiAIChrome.unlisten;
const GM_registerMenuCommand=MultiAIChrome.registerMenu;
const GM_setClipboard=MultiAIChrome.clipboard;
