/* Interface de consulta de versões: somente a página própria da extensão. */
globalThis.MultiAIUpdatesUI = (() => {
  'use strict';
  const C=globalThis.MultiAIUpdateCommon, ORIGIN='https://api.github.com/*';
  const STATUS='multiai.updates.status', SETTINGS='multiai.updates.settings';
  function mount(root){
    const top=root.querySelector('.top');
    if(!top||root.querySelector('#multiAI-update-toggle'))return;
    const doc=top.ownerDocument;
    const el=(tag,text,cls)=>{
      const a=doc.createElement(tag);
      if(text)a.textContent=text;
      if(cls)a.className=cls;
      return a;
    };
    const css=el('style');
    css.textContent=`
    .multiAI-update-toggle{margin-left:auto;white-space:nowrap}
    .multiAI-update-toggle[data-new="true"]{color:#c1f9e8;background:#174b43;border-color:#337e6e;font-weight:650}
    .multiAI-update-panel{background:#191d23;color:#e6e8ed;border:1px solid #343b45;border-radius:12px;padding:15px;font:13px system-ui;display:grid;gap:9px}
    .multiAI-update-panel h2{font-size:15px;margin:0}
    .multiAI-update-panel input{min-width:180px;flex:1;background:#111419;color:#e7ebf1;border:1px solid #454e59;border-radius:8px;padding:9px 10px}
    .multiAI-update-actions{display:flex;flex-wrap:wrap;align-items:center;gap:7px}
    .multiAI-update-status{line-height:1.45;overflow-wrap:anywhere}
    .multiAI-update-meta{font-size:12px;color:#aab3c1}
    .multiAI-update-panel a{color:#9fc2ff;text-decoration:underline;text-underline-offset:3px}
    .multiAI-update-panel pre{font:12px/1.45 system-ui;white-space:pre-wrap;overflow-wrap:anywhere;max-height:180px;overflow:auto;margin:4px 0;background:#111419;padding:10px;border-radius:7px}
    `;
    root.append(css);
    const toggle=el('button','Atualizações','multiAI-update-toggle');
    toggle.id='multiAI-update-toggle';toggle.type='button';toggle.setAttribute('aria-expanded','false');
    top.insertBefore(toggle,top.querySelector('#close'));
    const panel=el('section',null,'multiAI-update-panel');panel.hidden=true;
    const title=el('h2','Atualizações do MultiAI Hub');
    const desc=el('div','Consulte lançamentos públicos do GitHub. Os arquivos são instalados manualmente; nenhum código remoto será executado.','multiAI-update-meta');
    const row=el('div',null,'multiAI-update-actions'),input=el('input');
    input.type='text';input.placeholder='usuário/repositório';input.setAttribute('aria-label','Repositório GitHub');input.spellcheck=false;
    const activate=el('button','Ativar consulta');activate.type='button';
    const verify=el('button','Verificar agora');verify.type='button';verify.disabled=true;
    const disable=el('button','Desativar consulta');disable.type='button';disable.disabled=true;
    row.append(input,activate,verify,disable);
    const output=el('div','Carregando…','multiAI-update-status');output.setAttribute('role','status');
    const meta=el('div',null,'multiAI-update-meta');
    const links=el('div',null,'multiAI-update-actions');
    const notes=el('details');notes.hidden=true;
    notes.append(el('summary','Histórico desta versão'));
    const content=el('pre');notes.append(content);
    panel.append(title,desc,row,output,meta,links,notes);
    top.after(panel);
    let current=null,busy=false,editing=false;
    const request=async(type,extra={})=>{
      const res=await chrome.runtime.sendMessage({type,...extra});
      if(!res?.ok)throw Error(res?.error||'O verificador não respondeu.');
      return res.result;
    };
    function link(label,url){
      const a=el('a',label);a.href=url;a.target='_blank';a.rel='noopener noreferrer';links.append(a);
    }
    function draw(state){
      current=state;
      const cfg=state.settings,s=state.status,repo=C.repository(cfg.repo);
      if(!editing)input.value=repo;
      activate.textContent=cfg.enabled?'Salvar repositório':'Ativar consulta';
      verify.disabled=busy||!cfg.enabled||!state.permitted;
      disable.disabled=busy||!cfg.enabled;
      activate.disabled=busy;
      toggle.textContent=s?.kind==='available'&&cfg.enabled?'Atualização disponível · v'+s.version:'Atualizações';
      toggle.dataset.new=String(s?.kind==='available'&&cfg.enabled);
      const newer=s?.kind==='available';
      let msg='Consulta desativada. Informe o repositório e ative quando ele tiver lançamentos públicos.';
      if(cfg.enabled&&!state.permitted)msg='Permissão não concedida. Ative novamente a consulta.';
      else if(cfg.enabled&&s){
        if(s.kind==='available')msg='Nova versão disponível: v'+s.version+(s.download?'':' (abra o lançamento para localizar os arquivos).');
        else if(s.kind==='current')msg='Nenhuma atualização mais recente encontrada.';
        else msg=s.message||'Não foi possível consultar as versões.';
      }else if(cfg.enabled)msg='Consulta ativada. Aguardando verificação.';
      output.textContent=msg;
      meta.textContent='Instalada: v'+state.installed+(s?.checkedAt?' · Última consulta: '+new Date(s.checkedAt).toLocaleString('pt-BR'):'')+(cfg.enabled?' · Verificação a cada 6 horas.':'');
      links.replaceChildren();
      const page=C.releasePage(repo);
      if(page)link('Ver lançamentos no GitHub',page);
      if(cfg.enabled&&newer&&s?.tag&&C.version(s.tag)){
        const verified=C.releasePage(repo,s.tag);
        if(verified)link('Ver nova versão',verified);
        const ver=C.version(s.tag).text,name='MultiAI-Hub-Chrome-v'+ver+'.zip';
        const download='https://github.com/'+repo+'/releases/download/'+encodeURIComponent(s.tag)+'/'+name;
        if(s.download===download)link('Baixar ZIP v'+ver,download);
      }
      notes.hidden=!(cfg.enabled&&s?.notes);content.textContent=cfg.enabled?s?.notes||'':'';
    }
    const refresh=()=>request('multiAIUpdates:status').then(draw).catch(e=>{output.textContent=e.message;});
    function setBusy(value){
      busy=value;input.disabled=value;activate.disabled=value;
      verify.disabled=value||!current?.settings.enabled||!current?.permitted;
      disable.disabled=value||!current?.settings.enabled;
    }
    async function perform(fn){
      if(busy)return;
      setBusy(true);output.textContent='Consultando…';
      try{const result=await fn();if(result){editing=false;draw(result);}}
      catch(e){output.textContent=e.message||String(e);}
      finally{setBusy(false);}
    }
    toggle.onclick=()=>{panel.hidden=!panel.hidden;toggle.setAttribute('aria-expanded',String(!panel.hidden));if(!panel.hidden)void refresh();};
    input.addEventListener('input',()=>{editing=true;});
    activate.onclick=()=>{
      const repo=C.repository(input.value);
      if(!repo){output.textContent='Informe usuário/repositório ou https://github.com/usuário/repositório.';return;}
      void perform(async()=>{
        // A solicitação precisa ocorrer no gesto direto do usuário.
        const permission=await chrome.permissions.request({origins:[ORIGIN]});
        if(!permission)throw Error('Permissão não concedida. Você ainda pode abrir o GitHub manualmente.');
        return request('multiAIUpdates:enable',{repo});
      });
    };
    verify.onclick=()=>void perform(()=>request('multiAIUpdates:check'));
    disable.onclick=()=>void perform(async()=>{
      const result=await request('multiAIUpdates:disable');
      await chrome.permissions.remove({origins:[ORIGIN]}).catch(()=>{});
      return result;
    });
    chrome.storage.onChanged.addListener((changes,area)=>{
      if(area==='local'&&(STATUS in changes||SETTINGS in changes)&&!busy)void refresh();
    });
    void refresh();
  }
  return Object.freeze({mount});
})();
