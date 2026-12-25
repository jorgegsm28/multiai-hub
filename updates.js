/* Serviço de atualização: somente metadados de lançamentos públicos do GitHub.
   Nenhum arquivo de código é baixado, instalado ou executado automaticamente. */
(() => {
  'use strict';
  const C=globalThis.MultiAIUpdateCommon;
  const KEY='multiai.updates.settings', STATE='multiai.updates.status';
  const ALARM='multiai.release-check', ORIGIN='https://api.github.com/*';
  const interval=Math.max(1,Number(globalThis.MultiAIUpdateConfig.intervalHours)||6);
  const current=chrome.runtime.getManifest().version;
  const recommended=C.repository(globalThis.MultiAIUpdateConfig.repository);
  const hub=chrome.runtime.getURL('hub.html');
  const allowed=s=>s?.id===chrome.runtime.id&&s.url===hub&&(s.frameId===0||s.frameId===undefined);
  let checking=null, configGate=Promise.resolve(), rev=0;
  const serialize=fn=>{const task=configGate.then(fn,fn);configGate=task.catch(()=>{});return task;};
  async function settings(){
    const s=(await chrome.storage.local.get(KEY))[KEY];
    return {repo:C.repository(s?.repo)||recommended, enabled:s?.enabled===true};
  }
  async function status(){
    const cfg=await settings();
    const data=(await chrome.storage.local.get(STATE))[STATE];
    return {settings:cfg, installed:current, permitted:await permitted(), status:data?.repo===cfg.repo?effectiveStatus(data):null};
  }
  // Após instalar uma atualização, a última consulta ainda pode anunciar a versão
  // que acabou de ser instalada. Recalcule com a versão real do manifesto.
  function effectiveStatus(data){
    if(!data||!['available','current'].includes(data.kind))return data;
    const comparison=C.compare(data.version,current);
    if(comparison===null)return data;
    const available=comparison>0;
    return {...data,available,kind:available?'available':'current'};
  }
  function permitted(){return chrome.permissions.contains({origins:[ORIGIN]});}
  async function badge(state){
    await chrome.action.setBadgeBackgroundColor({color:'#237d70'});
    await chrome.action.setBadgeText({text:effectiveStatus(state)?.kind==='available'?'↑':''});
  }
  async function ensureAlarm(){
    if((await settings()).enabled&&await permitted()){
      if(!await chrome.alarms.get(ALARM))await chrome.alarms.create(ALARM,{delayInMinutes:interval*60,periodInMinutes:interval*60});
    }else await chrome.alarms.clear(ALARM);
  }
  async function publish(cfg,epoch,state){
    return serialize(async()=>{
      const latest=await settings();
      if(epoch!==rev || latest.repo!==cfg.repo || !latest.enabled || !await permitted())return;
      const data={...state,repo:cfg.repo,checkedAt:Date.now()};
      await chrome.storage.local.set({[STATE]:data});
      await badge(data);
    });
  }
  async function readJSONBounded(res){
    const max=1024*1024;
    if(Number(res.headers?.get('content-length'))>max)throw Error('Resposta do GitHub muito grande.');
    if(!res.body?.getReader){
      const text=await res.text();
      if(text.length>max)throw Error('Resposta do GitHub muito grande.');
      return JSON.parse(text);
    }
    const reader=res.body.getReader(), decoder=new TextDecoder();
    let text='',size=0;
    while(true){
      const chunk=await reader.read();
      if(chunk.done)break;
      size+=chunk.value.byteLength;
      if(size>max){await reader.cancel();throw Error('Resposta do GitHub muito grande.');}
      text+=decoder.decode(chunk.value,{stream:true});
    }
    return JSON.parse(text+decoder.decode());
  }
  async function check(force=false){
    const cfg=await settings(), epoch=rev;
    if(!cfg.enabled||!cfg.repo||!await permitted())return status();
    const old=(await chrome.storage.local.get(STATE))[STATE];
    const minAge=force?30000:interval*3600000;
    if(old?.repo===cfg.repo&&Date.now()-old.checkedAt<minAge){await badge(old);return status();}
    if(checking?.repo===cfg.repo&&checking.rev===epoch)return checking.task;
    const task=(async()=>{
      const ctl=new AbortController(), timer=setTimeout(()=>ctl.abort(),12000);
      try{
        const url='https://api.github.com/repos/'+cfg.repo+'/releases/latest';
        const response=await fetch(url,{method:'GET',credentials:'omit',redirect:'error',
          cache:'no-store',referrerPolicy:'no-referrer',headers:{Accept:'application/vnd.github+json'},signal:ctl.signal});
        if(response.status===404){
          await publish(cfg,epoch,{kind:'private-or-empty',message:'Repositório privado, inexistente ou sem lançamento público. Abra o GitHub com sua conta para conferir.'});
        }else if(response.status===403||response.status===429){
          await publish(cfg,epoch,{kind:'error',message:'O GitHub limitou as consultas. Tente novamente mais tarde.'});
        }else if(!response.ok){
          await publish(cfg,epoch,{kind:'error',message:'Não foi possível consultar o GitHub (HTTP '+response.status+').'});
        }else{
          const info=C.releaseInfo(await readJSONBounded(response),cfg.repo,current);
          await publish(cfg,epoch,{kind:info.available?'available':'current',...info});
        }
      }catch(e){
        await publish(cfg,epoch,{kind:'error',message:'Falha ao consultar o GitHub. Confira a conexão e o endereço do repositório.'});
      }finally{clearTimeout(timer);}
      return status();
    })();
    checking={repo:cfg.repo,rev:epoch,task};
    try{return await task;}finally{if(checking?.task===task)checking=null;}
  }
  async function enable(repo){
    const name=C.repository(repo);
    if(!name)throw Error('Informe usuário/repositório ou a URL do GitHub.');
    if(!await permitted())throw Error('Autorize a consulta ao GitHub pelo painel.');
    await serialize(async()=>{
      rev++;
      await chrome.storage.local.set({[KEY]:{repo:name,enabled:true}});
      await chrome.storage.local.remove(STATE);
      await badge(null);
      await ensureAlarm();
    });
    return check(true);
  }
  async function disable(){
    return serialize(async()=>{
      rev++;
      const cfg=await settings();
      await chrome.storage.local.set({[KEY]:{repo:cfg.repo,enabled:false}});
      await chrome.storage.local.remove(STATE);
      await chrome.alarms.clear(ALARM);
      await badge(null);
      return status();
    });
  }
  chrome.runtime.onMessage.addListener((msg,sender,reply)=>{
    if(!msg||typeof msg.type!=='string'||!msg.type.startsWith('multiAIUpdates:'))return;
    if(!allowed(sender)){reply({ok:false,error:'Origem não autorizada.'});return;}
    (async()=>{
      switch(msg.type){
        case 'multiAIUpdates:status':return status();
        case 'multiAIUpdates:enable':return enable(msg.repo);
        case 'multiAIUpdates:check':return check(true);
        case 'multiAIUpdates:disable':return disable();
        default:throw Error('Operação desconhecida.');
      }
    })().then(result=>reply({ok:true,result}),err=>reply({ok:false,error:String(err?.message||err)}));
    return true;
  });
  const start=()=>{void ensureAlarm().then(()=>check(false)).catch(console.warn);};
  chrome.runtime.onStartup.addListener(start);
  chrome.runtime.onInstalled.addListener(start);
  chrome.alarms.onAlarm.addListener(a=>{if(a.name===ALARM)void check(false).catch(console.warn);});
  chrome.permissions.onRemoved.addListener(p=>{
    if(p.origins?.includes(ORIGIN))void disable().catch(console.warn);
  });
  start();
})();
