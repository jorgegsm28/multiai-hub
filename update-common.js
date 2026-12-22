/* Validação compartilhada entre o painel e o verificador. */
globalThis.MultiAIUpdateCommon = (() => {
  'use strict';
  function repository(input) {
    if (typeof input !== 'string') return '';
    let s = input.trim();
    if (s.startsWith('https://')) {
      try {
        const u = new URL(s);
        if (u.protocol !== 'https:' || u.hostname.toLowerCase() !== 'github.com' ||
            u.port || u.username || u.password || u.search || u.hash) return '';
        s = u.pathname.replace(/^\//, '').replace(/\/$/, '');
      } catch { return ''; }
    }
    s = s.replace(/\.git$/i, '');
    const parts = s.split('/');
    if (parts.length !== 2 || !/^[a-z0-9](?:[a-z0-9-]{0,38})$/i.test(parts[0]) ||
        !/^[a-z0-9_.-]{1,100}$/i.test(parts[1]) || ['.','..'].includes(parts[1])) return '';
    return parts[0].toLowerCase() + '/' + parts[1].toLowerCase();
  }
  function version(input) {
    if (typeof input !== 'string' || !/^v?\d+(?:\.\d+){0,3}$/.test(input)) return null;
    const parts = input.replace(/^v/, '').split('.');
    if (parts.some(p => p.length > 1 && p[0] === '0' || p.length > 5 || Number(p) > 65535)) return null;
    const n = parts.map(Number);
    if (n.every(v => v === 0)) return null;
    return { text: parts.join('.'), n: [...n, 0, 0, 0].slice(0,4) };
  }
  function compare(a,b) {
    const l=version(a),r=version(b);
    if(!l||!r) return null;
    for(let i=0;i<4;i++) if(l.n[i]!==r.n[i]) return l.n[i]>r.n[i]?1:-1;
    return 0;
  }
  function releasePage(repo,tag) {
    if (repository(repo)!==repo) return '';
    return 'https://github.com/'+repo+'/releases'+(version(tag)?'/tag/'+encodeURIComponent(tag):'');
  }
  function releaseInfo(raw, repo, installed) {
    if(!raw || raw.draft!==false || raw.prerelease!==false || !version(raw.tag_name))
      throw Error('O lançamento precisa ter uma tag de versão estável, como v3.6.0.');
    const tag=raw.tag_name, ver=version(tag).text;
    const page=releasePage(repo,tag);
    if(!page)throw Error('Repositório inválido.');
    const name='MultiAI-Hub-Chrome-v'+ver+'.zip';
    const expected='https://github.com/'+repo+'/releases/download/'+encodeURIComponent(tag)+'/'+name;
    const asset=Array.isArray(raw.assets)?raw.assets.find(a=>{
      if(a?.name!==name||a.state!=='uploaded'||typeof a.browser_download_url!=='string')return false;
      try{
        const u=new URL(a.browser_download_url),e=new URL(expected);
        // GitHub may keep original casing in the owner/repo.
        return u.origin===e.origin && !u.username && !u.password && !u.search && !u.hash &&
          u.pathname.split('/').slice(1,3).join('/').toLowerCase()===repo &&
          u.pathname.split('/').slice(3).join('/')===e.pathname.split('/').slice(3).join('/');
      }catch{return false;}
    }):null;
    return {
      tag, version:ver, available:compare(ver,installed)>0,
      page, download:asset?expected:'',
      notes:typeof raw.body==='string'?raw.body.slice(0,5000):'',
      published:typeof raw.published_at==='string'?raw.published_at.slice(0,50):''
    };
  }
  return Object.freeze({repository,version,compare,releasePage,releaseInfo});
})();
