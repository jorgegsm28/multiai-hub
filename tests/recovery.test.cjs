const test=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const hub='11111111-1111-4111-8111-111111111111',token='22222222-2222-4222-8222-222222222222';
const prefix='multiai.v18.'+hub+'.';
function harness({provider='chatgpt',url='https://chatgpt.com/c/test',withTab=true,respond=true,recover=false,previous=null,result=null,busy=false}={}){
 const role={hub,provider,token};const key=prefix+provider+'.';
 const local={[key+'config']:{token}};
 if(previous)local[key+'job']=previous;
 if(result)local[key+'result']=result;
 if(busy)local[key+'heartbeat']={token,busy:true,time:Date.now()};
 if(provider.startsWith('custom_')) local['multiai.v18.customProviders']=[{id:provider,name:'Test',url:'https://example.com/',input:'textarea',send:'button',answer:'article',stop:''}];
 const session=withTab?{'worker:7':role}:{};
 const calls={reload:0,focus:0,create:0,ping:0};
 const store=map=>({get:async k=>k===null?{...map}:Object.fromEntries((Array.isArray(k)?k:[k]).filter(x=>x in map).map(x=>[x,map[x]])),set:async o=>Object.assign(map,o),remove:async k=>{for(const x of [].concat(k))delete map[x]}});
 const events={addListener(){}};
 let tick=0;
 const chrome={runtime:{id:'test',getURL:x=>'chrome-extension://test/'+x,onInstalled:events,onMessage:events},
 action:{onClicked:events},contextMenus:{onClicked:events},storage:{local:store(local),session:store(session)},
 tabs:{onRemoved:events,get:async id=>{if(!withTab||id!==7)throw Error('missing');return {id,url,status:'complete',windowId:4}},sendMessage:async()=>{calls.ping++;return respond||recover&&calls.reload?{ok:true,active:true,worker:true,role}:null},reload:async()=>{calls.reload++},update:async()=>{calls.focus++},create:async()=>{calls.create++}},
 windows:{update:async()=>{}}};
 const context=vm.createContext({chrome,URL,console,Date:{now:()=>Date.now()+tick},setTimeout:f=>{tick+=400;queueMicrotask(f)},importScripts(){}});
 vm.runInContext(fs.readFileSync('custom-config.js','utf8'),context);
 vm.runInContext(fs.readFileSync('background.js','utf8'),context);
 const sender={id:'test',url:'chrome-extension://test/hub.html',frameId:0,tab:{id:1}};
 return {calls,role,ensure:(r=role,s=sender)=>context.ensureWorker(r,s),focus:(r=role,s=sender)=>context.focusWorker(r,s)};
}
test('nativa existente: reutiliza sem recarregar ou criar aba',async()=>{const h=harness();assert.equal((await h.ensure()).tabId,7);assert.equal(h.calls.reload,0);assert.equal(h.calls.create,0)});
test('personalizada existente: continua compatível',async()=>{const h=harness({provider:'custom_'+'a'.repeat(32),url:'https://example.com/chat'});assert.equal((await h.ensure()).tabId,7)});
test('aba ociosa sem resposta: recarrega uma única vez',async()=>{const h=harness({respond:false,recover:true});assert.equal((await h.ensure()).recovered,true);assert.equal(h.calls.reload,1)});
test('envio anterior sem confirmação: não recarrega',async()=>{const h=harness({respond:false,previous:{id:'job',token}});await assert.rejects(h.ensure(),/sem confirmação/);assert.equal(h.calls.reload,0)});
test('resultado de token diferente não autoriza recarga',async()=>{const h=harness({respond:false,previous:{id:'job',token},result:{job:'job',token:'other',status:'done'}});await assert.rejects(h.ensure(),/sem confirmação/);assert.equal(h.calls.reload,0)});
test('aba perdida e job incerto: não inicia outra conversa automaticamente',async()=>{const h=harness({withTab:false,previous:{id:'job',token}});await assert.rejects(h.ensure(),/sem confirmação/);assert.equal(h.calls.create,0)});
test('aba perdida, sem envio pendente: permite nova conexão',async()=>{const h=harness({withTab:false});assert.equal((await h.ensure()).missing,true)});
test('aba mudou de domínio: não recarrega nem focaliza',async()=>{const h=harness({url:'https://example.com/'});await assert.rejects(h.ensure(),/domínio/);await assert.rejects(h.focus(),/não está disponível/);assert.equal(h.calls.reload,0);assert.equal(h.calls.focus,0)});
test('origem não autorizada é rejeitada',async()=>{const h=harness();await assert.rejects(h.ensure(h.role,{id:'foreign'}),/Origem/);await assert.rejects(h.focus(h.role,{id:'foreign'}),/Origem/)});
test('abrir aba apenas focaliza a conversa atual',async()=>{const h=harness();assert.equal((await h.focus()).tabId,7);assert.equal(h.calls.focus,1);assert.equal(h.calls.reload,0)});
test('token modificado não permite acessar conversa antiga',async()=>{const h=harness();await assert.rejects(h.focus({...h.role,token:hub}),/expirada/);assert.equal(h.calls.focus,0)});
test('recarga bloqueada enquanto o heartbeat está ocupado',async()=>{const h=harness({respond:false,busy:true});await assert.rejects(h.ensure(),/ocupada/);assert.equal(h.calls.reload,0)});
test('atualização: ZIP 4.1 reconhecido pelo comparador da 4.0',()=>{const c=vm.createContext({URL});vm.runInContext(fs.readFileSync('update-common.js','utf8'),c);const C=c.MultiAIUpdateCommon;const repo='jorgegsm28/multiai-hub';const name='MultiAI-Hub-Chrome-v4.1.0.zip';const url='https://github.com/'+repo+'/releases/download/v4.1.0/'+name;const release={tag_name:'v4.1.0',draft:false,prerelease:false,assets:[{name,state:'uploaded',browser_download_url:url}]};assert.equal(C.releaseInfo(release,repo,'4.0.0').available,true);assert.equal(C.releaseInfo(release,repo,'4.1.0').available,false);assert.equal(C.releaseInfo(release,repo,'4.0.0').download,url)});
test('aba responde, mas job antigo ainda está sem confirmação: protege o job',async()=>{const h=harness({previous:{id:'job',token}});await assert.rejects(h.ensure(),/sem confirmação/);assert.equal(h.calls.reload,0)});
test('job concluído e token correto: reutiliza a conversa',async()=>{const h=harness({previous:{id:'job',token},result:{job:'job',token,status:'done'}});assert.equal((await h.ensure()).tabId,7)});
