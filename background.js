'use strict';

importScripts('update-config.js','update-common.js','updates.js');

const PREFIX='multiai.v18.';
const HUB_URL=chrome.runtime.getURL('hub.html');
const PROVIDERS={
  chatgpt:{url:'https://chatgpt.com/',hosts:['chatgpt.com']},
  gemini:{url:'https://gemini.google.com/app',hosts:['gemini.google.com']},
  deepseek:{url:'https://chat.deepseek.com/',hosts:['chat.deepseek.com']},
  claude:{url:'https://claude.ai/new',hosts:['claude.ai']},
  grok:{url:'https://grok.com/',hosts:['grok.com','www.grok.com']}
};
const validId=v=>typeof v==='string'&&/^[a-f0-9-]{36}$/i.test(v);
const roleKey=id=>'worker:'+id;
const configKey=r=>PREFIX+r.hub+'.'+r.provider+'.config';
const heartbeatKey=r=>PREFIX+r.hub+'.'+r.provider+'.heartbeat';
const isHub=s=>s.id===chrome.runtime.id&&s.url===HUB_URL&&(s.frameId===0||s.frameId===undefined)&&Number.isInteger(s.tab?.id);
function isProvider(s,r) {
  try {const u=new URL(s.url);return s.id===chrome.runtime.id&&s.frameId===0&&u.protocol==='https:'&&PROVIDERS[r.provider]?.hosts.includes(u.hostname);}
  catch{return false;}
}
async function roleFor(sender){
  if(!Number.isInteger(sender.tab?.id))return null;
  const key=roleKey(sender.tab.id);
  const role=(await chrome.storage.session.get(key))[key];
  if(!role||!isProvider(sender,role))return null;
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
  if(!validId(role.hub)||!validId(role.token)||!Object.hasOwn(PROVIDERS,role.provider))throw Error('Conexão inválida.');
  const config=(await chrome.storage.local.get(configKey(role)))[configKey(role)];
  if(config?.token!==role.token)throw Error('Conexão não registrada.');
  // Registra o papel antes de navegar: nenhum token vai na URL do provedor.
  const tab=await chrome.tabs.create({url:'about:blank',active:false,openerTabId:sender.tab.id});
  try {
    await chrome.storage.session.set({[roleKey(tab.id)]:role});
    await chrome.tabs.update(tab.id,{url:PROVIDERS[role.provider].url});
    return {tabId:tab.id};
  } catch(e) {
    await chrome.storage.session.remove(roleKey(tab.id)).catch(()=>{});
    await chrome.tabs.remove(tab.id).catch(()=>{});
    throw e;
  }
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
