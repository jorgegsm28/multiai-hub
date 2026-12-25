'use strict';

importScripts('custom-config.js','update-config.js','update-common.js','updates.js');

const PREFIX='multiai.v18.';
const HUB_URL=chrome.runtime.getURL('hub.html');
const PROVIDERS={
  chatgpt:{url:'https://chatgpt.com/',hosts:['chatgpt.com']},
  gemini:{url:'https://gemini.google.com/app',hosts:['gemini.google.com']},
  deepseek:{url:'https://chat.deepseek.com/',hosts:['chat.deepseek.com']},
  claude:{url:'https://claude.ai/new',hosts:['claude.ai']},
  grok:{url:'https://grok.com/',hosts:['grok.com','www.grok.com']}
};
const validId=v=>typeof v==='string'&&/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(v);
const roleKey=id=>'worker:'+id;
const configKey=r=>PREFIX+r.hub+'.'+r.provider+'.config';
const heartbeatKey=r=>PREFIX+r.hub+'.'+r.provider+'.heartbeat';
const isHub=s=>s.id===chrome.runtime.id&&s.url===HUB_URL&&(s.frameId===0||s.frameId===undefined)&&Number.isInteger(s.tab?.id);
async function lookupProvider(id){
  if(Object.hasOwn(PROVIDERS,id))return PROVIDERS[id];
  const custom=MultiAICustom.read((await chrome.storage.local.get(MultiAICustom.key))[MultiAICustom.key]);
  return Object.hasOwn(custom,id)?custom[id]:null;
}
async function isProvider(s,r) {
  try {const u=new URL(s.url);return s.id===chrome.runtime.id&&s.frameId===0&&u.protocol==='https:'&&(await lookupProvider(r.provider))?.hosts.includes(u.hostname);}
  catch{return false;}
}
async function roleFor(sender){
  if(!Number.isInteger(sender.tab?.id))return null;
  const key=roleKey(sender.tab.id);
  const role=(await chrome.storage.session.get(key))[key];
  if(!role||!await isProvider(sender,role))return null;
  const config=(await chrome.storage.local.get(configKey(role)))[configKey(role)];
  return config?.token===role.token?role:null;
}
let openingHub=null;
async function openHub(){
  if(openingHub)return openingHub;
  openingHub=(async()=>{
    const contexts=await chrome.runtime.getContexts({contextTypes:['TAB'],documentUrls:[HUB_URL]});
    let tabId=contexts.find(c=>c.tabId>=0)?.tabId;
    if(tabId===undefined){
      const saved=(await chrome.storage.session.get('hubTabId')).hubTabId;
      if(Number.isInteger(saved)){
        const tab=await chrome.tabs.get(saved).catch(()=>null);
        if(tab&&(tab.url===HUB_URL||tab.pendingUrl===HUB_URL))tabId=saved;
      }
    }
    if(tabId!==undefined){
      const tab=await chrome.tabs.update(tabId,{active:true});
      if(tab.windowId!==undefined)await chrome.windows.update(tab.windowId,{focused:true});
    }else {
      const tab=await chrome.tabs.create({url:HUB_URL,active:true});
      await chrome.storage.session.set({hubTabId:tab.id});
    }
  })();
  try{await openingHub;}finally{openingHub=null;}
}
chrome.action.onClicked.addListener(()=>{void openHub().catch(console.error);});
function installMenu(){
  chrome.contextMenus.removeAll(()=>{
    chrome.contextMenus.create({id:'diagnostic',title:'Copiar diagnóstico MultiAI nesta aba',contexts:['action']},()=>{if(chrome.runtime.lastError)console.warn(chrome.runtime.lastError.message);});
  });
}
chrome.runtime.onInstalled.addListener(installMenu);
chrome.contextMenus.onClicked.addListener((info,tab)=>{
  if(info.menuItemId==='diagnostic'&&Number.isInteger(tab?.id)){
    void chrome.tabs.sendMessage(tab.id,{type:'multiAI:diagnostic'}).catch(()=>{});
  }
});

async function openWorker(message,sender){
  if(!isHub(sender))throw Error('Origem não autorizada.');
  const role={hub:message.hub,provider:message.provider,token:message.token};
  const provider=await lookupProvider(role.provider);
  if(!validId(role.hub)||!validId(role.token)||!provider)throw Error('Conexão inválida.');
  if(provider.custom){
    const origin='https://'+provider.host+'/*';
    if(!await chrome.permissions.contains({origins:[origin]}))throw Error('Permissão do site não concedida.');
    const scriptId='custom-host-'+Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(provider.host)))).map(x=>x.toString(16).padStart(2,'0')).join('');
    const native=Object.values(PROVIDERS).some(p=>p.hosts.includes(provider.host));
    if(!native && !(await chrome.scripting.getRegisteredContentScripts({ids:[scriptId]})).length){
      await chrome.scripting.registerContentScripts([{id:scriptId,matches:[origin],js:['custom-config.js','bridge.js','engine.js'],runAt:'document_start',persistAcrossSessions:true}]);
    }
  }
  const config=(await chrome.storage.local.get(configKey(role)))[configKey(role)];
  if(config?.token!==role.token)throw Error('Conexão não registrada.');
  // Registra o papel antes de navegar: nenhum token vai na URL do provedor.
  const tab=await chrome.tabs.create({url:'about:blank',active:false,openerTabId:sender.tab.id});
  try {
    await chrome.storage.session.set({[roleKey(tab.id)]:role});
    await chrome.tabs.update(tab.id,{url:provider.url});
    return {tabId:tab.id};
  } catch(e) {
    await chrome.storage.session.remove(roleKey(tab.id)).catch(()=>{});
    await chrome.tabs.remove(tab.id).catch(()=>{});
    throw e;
  }
}
// Recupera somente uma aba já vinculada ao mesmo Hub, provedor e token.
const recovering=new Map();
async function ensureWorker(message,sender){
  if(!isHub(sender))throw Error('Origem não autorizada.');
  const {hub,provider,token}=message;
  const role={hub,provider,token};
  const p=await lookupProvider(provider);
  if(!validId(hub)||!validId(token)||!p)throw Error('Conexão inválida.');
  if((await chrome.storage.local.get(configKey(role)))[configKey(role)]?.token!==token)throw Error('Conexão expirada.');
  const lock=hub+':'+provider+':'+token;
  if(recovering.has(lock))return recovering.get(lock);
  const task=(async()=>{
    const entries=await chrome.storage.session.get(null);
    const matches=Object.entries(entries).filter(([k,r])=>/^worker:\d+$/.test(k)&&r?.hub===hub&&r.provider===provider&&r.token===token);
    const jobKey=PREFIX+hub+'.'+provider+'.job',resultKey=PREFIX+hub+'.'+provider+'.result';
    async function assertNoUnresolvedJob(){
      const state=await chrome.storage.local.get([configKey(role),jobKey,resultKey,heartbeatKey(role)]);
      if(state[configKey(role)]?.token!==token)throw Error('Conexão modificada. Tente novamente.');
      const job=state[jobKey],result=state[resultKey],heartbeat=state[heartbeatKey(role)];
      if((job?.token===token&&!(result?.token===token&&result.job===job.id&&['done','error','uncertain','cancelled'].includes(result.status))) ||
         (heartbeat?.token===token&&heartbeat.busy&&Date.now()-heartbeat.time<90000))
        throw Error('Envio anterior sem confirmação ou aba ocupada. Confira a aba antes de iniciar outra conversa.');
    }
    for(const [k] of matches){
      const id=Number(k.slice(7));
      const tab=await chrome.tabs.get(id).catch(()=>null);
      if(!tab)continue;
      let u;try{u=new URL(tab.pendingUrl||tab.url);}catch{continue;}
      if(u.protocol!=='https:'||!p.hosts.includes(u.hostname))throw Error('A aba vinculada mudou de domínio. Reconecte manualmente.');
      const ping=async()=>{const r=await chrome.tabs.sendMessage(id,{type:'multiAI:ping'},{frameId:0}).catch(()=>null);return r?.ok&&r.active&&r.worker&&r.role?.token===token&&r.role?.hub===hub&&r.role?.provider===provider;};
      const wait=async(ms)=>{const end=Date.now()+ms;do{if(await ping())return true;await new Promise(r=>setTimeout(r,350));}while(Date.now()<end);return false;};
      if(await wait(tab.status==='loading'?12000:1200)){await assertNoUnresolvedJob();return {tabId:id,recovered:false};}
      // Só chamado antes de um novo envio, nunca para repetir um clique anterior.
      await assertNoUnresolvedJob();
      await chrome.tabs.reload(id);
      if(await wait(18000))return {tabId:id,recovered:true};
      throw Error('A aba existente não respondeu após recarregar. Confira a permissão e o login.');
    }
    await assertNoUnresolvedJob();
    return {missing:true};
  })();
  recovering.set(lock,task);
  try{return await task;}finally{recovering.delete(lock);}
}
// Abre somente a aba vinculada à conexão atual, sem reenviar ou recarregar.
async function focusWorker(message,sender){
  if(!isHub(sender))throw Error('Origem não autorizada.');
  const {hub,provider,token}=message, role={hub,provider,token};
  const p=await lookupProvider(provider);
  if(!validId(hub)||!validId(token)||!p||(await chrome.storage.local.get(configKey(role)))[configKey(role)]?.token!==token)
    throw Error('Conexão expirada.');
  const entries=await chrome.storage.session.get(null);
  for(const [k,r] of Object.entries(entries)){
    if(!/^worker:\d+$/.test(k)||r?.hub!==hub||r.provider!==provider||r.token!==token)continue;
    const tab=await chrome.tabs.get(Number(k.slice(7))).catch(()=>null);
    if(!tab)continue;
    const u=new URL(tab.pendingUrl||tab.url);
    if(u.protocol!=='https:'||!p.hosts.includes(u.hostname))continue;
    await chrome.tabs.update(tab.id,{active:true});
    await chrome.windows.update(tab.windowId,{focused:true});
    return {tabId:tab.id};
  }
  throw Error('A aba vinculada não está disponível. Use Reconectar ou Nova conversa.');
}
// Recupera apenas o PNG/artefato visual de um job Gemini ativo.
// Nenhum cookie, token de conta ou credencial é enviado.
async function geminiArtifact35(message, sender) {
  const role=await roleFor(sender);
  if(role?.provider!=='gemini'||!validId(message.job))throw Error('Solicitação de imagem não autorizada.');
  const key=PREFIX+role.hub+'.gemini.job';
  const job=(await chrome.storage.local.get(key))[key];
  if(job?.id!==message.job||job.token!==role.token)throw Error('Solicitação expirada.');
  const url=new URL(message.url);
  if(url.origin!=='https://lh3.googleusercontent.com'||url.username||url.password||url.href.length>32768)
    throw Error('Origem de imagem não permitida.');
  const controller=new AbortController();
  const timer=setTimeout(()=>controller.abort(),12000);
  const limit=3*1024*1024;
  try {
    const response=await fetch(url.href,{
      credentials:'omit',redirect:'error',referrerPolicy:'no-referrer',
      signal:controller.signal
    });
    if(!response.ok)throw Error('Imagem indisponível.');
    const mime=(response.headers.get('content-type')||'').split(';')[0].trim().toLowerCase();
    if(!/^image\/(png|jpeg|jpg|webp|gif|bmp)$/.test(mime))throw Error('Formato de imagem inválido.');
    if(Number(response.headers.get('content-length')||0)>limit)throw Error('Imagem acima do limite.');
    const reader=response.body?.getReader();
    if(!reader)throw Error('Imagem vazia.');
    const chunks=[];
    let size=0;
    while(true){
      const {done,value}=await reader.read();
      if(done)break;
      size+=value.length;
      if(size>limit){await reader.cancel();throw Error('Imagem acima do limite.');}
      chunks.push(value);
    }
    if(!size)throw Error('Imagem vazia.');
    const bytes=new Uint8Array(size);
    let offset=0;
    for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.length;}
    let binary='';
    for(let i=0;i<bytes.length;i+=16384)binary+=String.fromCharCode(...bytes.subarray(i,i+16384));
    return {data:'data:'+mime+';base64,'+btoa(binary)};
  } finally {clearTimeout(timer);}
}
chrome.runtime.onMessage.addListener((message,sender,reply)=>{
  if(!message||typeof message.type!=='string'||!message.type.startsWith('multiAI:'))return;
  (async()=>{
    switch(message.type){
      case 'multiAI:role': return {role:await roleFor(sender)};
      case 'multiAI:ensureWorker': return await ensureWorker(message,sender);
      case 'multiAI:focusWorker': return await focusWorker(message,sender);
      case 'multiAI:openWorker': return await openWorker(message,sender);
      case 'multiAI:geminiArtifact35': return await geminiArtifact35(message,sender);
      case 'multiAI:openLink': {
        if(!await roleFor(sender))throw Error('Aba não conectada.');
        const url=new URL(message.url);
        if(!['https:','http:'].includes(url.protocol)||url.username||url.password)throw Error('Endereço inválido.');
        await chrome.tabs.create({url:url.href,active:false,openerTabId:sender.tab.id});
        return {};
      }
      default: throw Error('Comando desconhecido.');
    }
  })().then(data=>reply({ok:true,...data}),e=>reply({ok:false,error:String(e?.message||e)}));
  return true;
});
chrome.tabs.onRemoved.addListener(tabId=>{
  void(async()=>{
    const k=roleKey(tabId),role=(await chrome.storage.session.get(k))[k];
    if(!role)return;
    await chrome.storage.session.remove(k);
    const statePrefix=PREFIX+'workerstate.'+role.token+'.';
    const all=await chrome.storage.local.get(null);
    const oldState=Object.keys(all).filter(key=>key.startsWith(statePrefix));
    if(oldState.length)await chrome.storage.local.remove(oldState);
    const h=heartbeatKey(role),heartbeat=(await chrome.storage.local.get(h))[h];
    if(heartbeat?.token===role.token)await chrome.storage.local.remove(h);
  })().catch(console.error);
});
