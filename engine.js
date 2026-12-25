(async () => {
    'use strict';
    const activated = await MultiAIChrome.ready;

    // ==========================================
    // CONFIGURAÇÕES
    // ==========================================

    const VERSION = '4.1.0';
    const MAX_FILES = 5;
    const MAX_TOTAL_MB = 10;
    const MAX_IMAGE_MB = 3;
    const MAX_RESPONSE_IMAGES_MB = 20;
    const MAX_IMAGE_DIMENSION = 1800;
    const STABILIZATION = 30000;
    const POLLING = 500;
    const TIMEOUT = 900000;
    const UPLOAD_TIMEOUT = 180000;
    const REVIEW_TIMEOUT = 300000;
    const CHUNK_SIZE = 256 * 1024;

    const N = 'multiai.v18.';

    // ==========================================
    // INTELIGÊNCIAS ARTIFICIAIS
    // ==========================================

    const P = {
        chatgpt: {
            name: 'ChatGPT',
            host: 'chatgpt.com',
            url: 'https://chatgpt.com/',
            color: '#5bd0b1',

            input: [
                '.ProseMirror[role="textbox"][contenteditable="true"]',
                '#prompt-textarea',
                '[data-testid="prompt-textarea"]',
                'form textarea'
            ],

            send: [
                'button[data-testid="send-button"]',
                'button[aria-label="Enviar mensagem" i]',
                'button[aria-label="Enviar" i]',
                'button[aria-label="Send" i]',
                'button[aria-label="Send message" i]'
            ],

            stop: [
                '[data-testid="stop-button"]',
                'button[aria-label*="Stop generating" i]',
                'button[aria-label*="Stop streaming" i]',
                'button[aria-label*="Interromper" i]',
                'button[aria-label*="Parar de responder" i]'
            ],

            answer: [
                '[data-message-author-role="assistant"]',
                '[data-message-role="assistant"]',
                '[data-testid="assistant-message"]'
            ],

            upload: [
                'button[data-testid="composer-plus-btn"]',
                'button[aria-label="Add files and photos" i]',
                'button[aria-label="Adicionar arquivos e fotos" i]'
            ],

            images: [
                '[class~="group/search-image"] img',
                '[data-message-author-role="assistant"] img',
                '[data-message-role="assistant"] img'
            ]
        },

        gemini: {
            name: 'Gemini',
            host: 'gemini.google.com',
            url: 'https://gemini.google.com/app',
            color: '#8aafff',

            input: [
                'rich-textarea .ql-editor[contenteditable="true"]',
                'rich-textarea [contenteditable="true"]',
                '.ql-editor[contenteditable="true"]',
                '[role="textbox"][contenteditable="true"]'
            ],

            send: [
                'button[aria-label="Send message" i]',
                'button[aria-label="Send" i]',
                'button[aria-label="Enviar mensagem" i]',
                'button[aria-label="Enviar" i]',
                'button.send-button:not(.stop-button)'
            ],

            stop: [
                'button.stop-button',
                'button[aria-label*="Stop response" i]',
                'button[aria-label*="Stop generating" i]',
                'button[aria-label*="Parar" i]',
                'button[aria-label*="Interromper" i]'
            ],

            answer: [
                'model-response',
                'structured-content-container.model-response-text',
                '.model-response-text',
                'message-content',
                '.markdown-main-panel'
            ],

            upload: [
                'button[aria-label="Open upload file menu" i]',
                'button[aria-label*="menu de upload" i]',
                'button[aria-label="Adicionar arquivos" i]'
            ],

            images: [
                'full-width-image img',
                'generated-image img',
                'single-image img',
                'button.image-button img',
                'model-response img'
            ]
        },

        deepseek: {
            name: 'DeepSeek',
            host: 'chat.deepseek.com',
            url: 'https://chat.deepseek.com/',
            color: '#aba0ff',

            input: [
                'textarea#chat-input',
                'textarea[placeholder*="DeepSeek" i]',
                'textarea[placeholder*="Message" i]',
                'textarea[placeholder*="Mensagem" i]',
                'textarea'
            ],

            send: [
                '#chat-input-send-button',
                '[data-testid="send-button"]',
                'button[aria-label*="Send" i]',
                '[role="button"][aria-label*="Send" i]',
                '[role="button"][aria-label*="Enviar" i]',
                'div.ds-button--primary.ds-button--filled.ds-button--circle[role="button"]'
            ],

            stop: [
                '[data-testid="stop-button"]',
                '[aria-label*="Stop generating" i]',
                '[aria-label*="Parar" i]',
                'div[role="button"]:has(svg.ds-icon-stop)'
            ],

            answer: [
                '[data-message-author-role="assistant"]',
                '.ds-message-assistant',
                '.ds-markdown'
            ],

            upload: [
                'button[aria-label="Attach file" i]',
                'button[aria-label="Upload file" i]'
            ],

            images: [
                '.ds-message-assistant img',
                '.ds-markdown img'
            ]
        },

        claude: {
            name: 'Claude',
            host: 'claude.ai',
            url: 'https://claude.ai/new',
            color: '#e8a47b',

            input: [
                'div.ProseMirror[contenteditable="true"]',
                'fieldset div[contenteditable="true"]',
                '[contenteditable="true"][role="textbox"]'
            ],

            send: [
                'button[data-testid="send-button"]',
                'button[aria-label="Send message" i]',
                'button[aria-label="Send" i]',
                'button[aria-label="Enviar mensagem" i]',
                'button[aria-label="Enviar" i]',
                'fieldset button[type="submit"]'
            ],

            stop: [
                'button[aria-label="Stop response" i]',
                'button[aria-label="Stop" i]',
                'button[aria-label*="Parar resposta" i]',
                '[data-is-streaming="true"]'
            ],

            answer: [
                '[data-testid="assistant-message"]',
                '[data-testid="ai-message"]',
                '[data-testid="message-assistant"]',
                '.font-claude-response',
                '.font-claude-message'
            ],

            upload: [
                'button[aria-label="Add files" i]',
                'button[aria-label="Attach files" i]',
                'button[aria-label="Adicionar arquivos" i]'
            ],

            images: [
                '[data-testid="assistant-message"] img',
                'button[class*="group/tile"] img',
                '.font-claude-response img'
            ]
        },
        grok: {
            name: 'Grok',
            host: 'grok.com',
            hosts: ['grok.com','www.grok.com'],
            url: 'https://grok.com/',
            color: '#c9cdd5',

            input: [
                '.tiptap.ProseMirror[contenteditable="true"]',
                '.ProseMirror[contenteditable="true"]',
                '[contenteditable="true"][role="textbox"]',
                'textarea[aria-label*="Grok" i]',
                'textarea[placeholder*="Grok" i]',
                'textarea[placeholder*="Ask" i]',
                'textarea[placeholder*="Pergunte" i]',
                'main textarea'
            ],
            send: [
                'button[data-testid="send-button"]',
                'button[aria-label="Submit" i]',
                'button[aria-label="Send message" i]',
                'button[aria-label="Send" i]',
                'button[aria-label="Enviar mensagem" i]',
                'button[aria-label="Enviar" i]',
                'button[aria-label="提交"]'
            ],
            stop: [
                'button[data-testid="stop-button"]',
                'button[aria-label="Stop" i]',
                'button[aria-label*="Stop generating" i]',
                'button[aria-label*="Stop response" i]',
                'button[aria-label*="Parar" i]',
                'button[aria-label*="Interromper" i]'
            ],
            answer: [
                '[data-testid="assistant-message"]',
                '[data-message-author-role="assistant"]',
                '[data-message-role="assistant"]',
                '[data-response-markdown]',
                '.response-content-markdown',
                'div.items-start .message-bubble'
            ],
            upload: [
                'button[aria-label="Attach" i]',
                'button[aria-label*="Attach file" i]',
                'button[aria-label*="Add file" i]',
                'button[aria-label*="Upload file" i]',
                'button[aria-label*="Anexar" i]',
                'button[aria-label*="Adicionar arquivo" i]'
            ],
            images: [
                '[data-testid="assistant-message"] img',
                '[data-response-markdown] img',
                '.response-content-markdown img',
                'div.items-start .message-bubble img'
            ]
        }
    };

    Object.assign(P, MultiAICustom.read(GM_getValue(MultiAICustom.key, [])));
    const ids = Object.keys(P);
    const safeName = id => P[id].name.replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

    const provider = MultiAIChrome.role?.provider || ids.find(
        id => (P[id].hosts || [P[id].host]).includes(location.hostname)
    );

    if (!provider && !MultiAIChrome.hubPage) return;

    // ==========================================
    // FUNÇÕES BÁSICAS
    // ==========================================

    const now = () => Date.now();
    const uid = () => crypto.randomUUID();
    const sleep = ms => new Promise(r => setTimeout(r, ms));

    const get = (k, fallback = null) => GM_getValue(k, fallback);
    const put = (k, v) => GM_setValue(k, v);
    const del = k => GM_deleteValue(k);

    const key = (hub, id, type) =>
        `${N}${hub}.${id}.${type}`;

    const validId = id =>
        typeof id === 'string' &&
        /^[a-f0-9-]{36}$/i.test(id);

    const terminal = status =>
        ['done', 'error', 'uncertain', 'cancelled'].includes(status);

    const mb = bytes =>
        (bytes / 1024 / 1024).toFixed(2) + ' MB';

    function qs(root, selector) {
        try {
            return [...root.querySelectorAll(selector)];
        } catch {
            return [];
        }
    }

    function visible(el) {
        return !!el &&
            el.isConnected &&
            el.getClientRects().length > 0 &&
            getComputedStyle(el).visibility !== 'hidden';
    }

    function enabled(el) {
        return visible(el) &&
            !el.disabled &&
            !el.closest(
                '[disabled], [aria-disabled="true"], .ds-button--disabled'
            );
    }

    function find(selectors, predicate = visible, root = document) {
        for (const selector of selectors) {
            const el = qs(root, selector).find(predicate);
            if (el) return el;
        }
        return null;
    }

    function textOf(el) {
        if (!el) return '';

        if (['TEXTAREA', 'INPUT'].includes(el.tagName)) {
            return el.value || '';
        }

        return (el.innerText || el.textContent || '').trim();
    }

    function norm(value) {
        return String(value || '')
            .replace(/\r\n/g, '\n')
            .replace(/\u00a0/g, ' ')
            .trim();
    }

    async function waitFor(fn, duration, valid = () => true) {
        const end = now() + duration;

        while (now() < end && valid()) {
            const result = fn();
            if (result) return result;
            await sleep(250);
        }

        return null;
    }

    function whenBody(fn) {
        if (document.body) fn();
        else document.addEventListener(
            'DOMContentLoaded',
            fn,
            { once: true }
        );
    }

    function hashString(value) {
        let h = 2166136261;

        for (let i = 0; i < value.length; i++) {
            h = Math.imul(
                h ^ value.charCodeAt(i),
                16777619
            );
        }

        return (h >>> 0).toString(36);
    }

    function safeUrl(value, image = false) {
        if (!value || !String(value).trim()) return '';

        try {
            const url = new URL(value, location.href);

            if (image) {
                return url.protocol === 'https:' ? url.href : '';
            }

            return ['https:', 'http:'].includes(url.protocol)
                ? url.href
                : '';

        } catch {
            return '';
        }
    }

    function deletePrefix(prefix) {
        for (const k of GM_listValues()) {
            if (k.startsWith(prefix)) del(k);
        }
    }

    function readDataURL(blob) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();

            reader.onload = () => resolve(String(reader.result));

            reader.onerror = () =>
                reject(Error('Erro ao ler arquivo.'));

            reader.readAsDataURL(blob);
        });
    }

    // Compatibilidade de arquivos de áudio anexados manualmente.
    const AUDIO_PROVIDERS33 = new Set(['chatgpt','gemini','grok']);

    function isAudioFile33(file) {
        return /^audio\//i.test(String(file?.type||'')) ||
            /\.(?:wav|wave|mp3|m4a|aac|ogg|oga|opus|flac|aiff|aif|amr)$/i.test(String(file?.name||''));
    }

    function audioTargets33(list, files, experimental=false) {
        const audio=files.some(isAudioFile33);
        const recipients=audio&&!experimental?list.filter(id=>AUDIO_PROVIDERS33.has(id)):[...list];
        return {audio,recipients,skipped:list.filter(id=>!recipients.includes(id))};
    }

    function audioPrompt33(text,files) {
        return String(text||'').trim() ||
            (files.some(isAudioFile33)
                ? 'Ouça o áudio anexado e responda à solicitação contida nele em português brasileiro, considerando os demais anexos, se houver.'
                : files.length?'Analise os arquivos anexados.':'');
    }

    function audioClock33(seconds){
        const s=Math.max(0,Math.floor(seconds));
        return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');
    }


    // ==========================================
    // ARMAZENAMENTO DOS ANEXOS
    // ==========================================

    const filePrefix = batch =>
        N + 'attachments.' + batch + '.';

    async function storeFiles(batch, files, hub, recipients) {
        const prefix = filePrefix(batch);

        put(prefix + 'meta', {
            batch,
            hub,
            recipients,
            created: now(),
            files: files.map(file => ({
                name: file.name,
                type: file.type,
                size: file.size,
                lastModified: file.lastModified,
                chunks: Math.ceil(file.size / CHUNK_SIZE)
            }))
        });

        try {
            for (let i = 0; i < files.length; i++) {
                for (
                    let offset = 0, part = 0;
                    offset < files[i].size;
                    offset += CHUNK_SIZE, part++
                ) {
                    const data = await readDataURL(
                        files[i].slice(offset, offset + CHUNK_SIZE)
                    );

                    put(
                        prefix + i + '.' + part,
                        data.slice(data.indexOf(',') + 1)
                    );
                }
            }
        } catch (error) {
            deletePrefix(prefix);
            throw error;
        }
    }

    function restoreFiles(batch) {
        const prefix = filePrefix(batch);
        const meta = get(prefix + 'meta');

        if (!meta) throw Error('Anexos temporários não encontrados.');

        return meta.files.map((file, index) => {
            const parts = [];

            for (let i = 0; i < file.chunks; i++) {
                const data = get(prefix + index + '.' + i);

                if (typeof data !== 'string') {
                    throw Error('Arquivo incompleto: ' + file.name);
                }

                parts.push(
                    Uint8Array.from(atob(data), c => c.charCodeAt(0))
                );
            }

            const restored = new File(parts, file.name, {
                type: file.type,
                lastModified: file.lastModified
            });

            if (restored.size !== file.size) {
                throw Error('Erro ao restaurar ' + file.name);
            }

            return restored;
        });
    }

    function cleanupFiles(hub) {
        for (const k of GM_listValues()) {
            if (
                !k.startsWith(N + 'attachments.') ||
                !k.endsWith('.meta')
            ) continue;

            const meta = get(k);
            if (!meta) continue;

            if (now() - meta.created > 86400000) {
                deletePrefix(filePrefix(meta.batch));
                continue;
            }

            if (meta.hub !== hub) continue;

            const consumed = meta.recipients.every(r => {
                const ack = get(key(hub, r.id, 'ack'));
                const result = get(key(hub, r.id, 'result'));

                return (
                    ack?.job === meta.batch &&
                    ack?.token === r.token
                ) || (
                    result?.job === meta.batch &&
                    result?.token === r.token &&
                    terminal(result.status)
                );
            });

            if (consumed) deletePrefix(filePrefix(meta.batch));
        }
    }

    // ==========================================
    // CAPTURA DOS TURNOS
    // ==========================================

    const USER_SELECTOR = [
        '[data-message-author-role="user"]',
        '[data-message-role="user"]',
        '[data-testid="human-message"]',
        '[data-testid="user-message"]',
        '.font-user-message',
        'user-query',
        ...(provider === 'grok' ? ['[data-user-message-row]', 'div.items-end .message-bubble'] : [])
    ].join(',');

    const ASSISTANT_SELECTOR = [
        '[data-message-author-role="assistant"]',
        '[data-message-role="assistant"]',
        '[data-author-role="assistant"]',
        '[data-testid="assistant-message"]'
    ].join(',');

    function chatgptLiveNodes() {
        return qs(
            document,
            '[data-turn-transcript="live"]'
        ).filter(el =>
            el.closest('[data-talvt-turn-state]') &&
            el.closest('[data-turn-key]') &&
            !el.closest(USER_SELECTOR)
        );
    }

    function answerIdentity(el) {
        return el?.closest('[data-turn-key]')
            ?.getAttribute('data-turn-key') ||
            el?.getAttribute('data-message-id') ||
            ((provider === 'grok') &&
                (el?.closest('[id^="response-"]')?.id ||
                 el?.getAttribute('data-message-key') ||
                 el?.getAttribute('data-message-item-id'))) ||
            null;
    }

    function answerNodes(p) {
        if (p === P.chatgpt) {
            const live = chatgptLiveNodes();
            if (live.length) return live;
        }

        for (const selector of p.answer) {
            const nodes = qs(document, selector).filter(
                el => visible(el) && !el.closest(USER_SELECTOR) &&
                    (!(p === P.grok) ||
                        (!el.closest('nav, aside, form, header, [contenteditable="true"]') &&
                         !el.querySelector(USER_SELECTOR)))
            );

            if (nodes.length) {
                return nodes.filter(x =>
                    !nodes.some(y => y !== x && y.contains(x))
                );
            }
        }

        return [];
    }

    function parseChatGPT(raw, prompt, trusted = false) {
        let body = norm(raw);

        const header = /^(?:você disse|you said)\s*:?\s*/i;

        const hadUser = header.test(body);

        body = body.replace(header, '');

        if (
            hadUser &&
            norm(prompt) &&
            body.startsWith(norm(prompt))
        ) {
            body = body.slice(norm(prompt).length).trimStart();
        }

        const final =
            /(?:^|\n)\s*(?:o\s+)?chatgpt\s+(?:disse|respondeu|said|replied)\s*:?\s*/i
                .exec(body);

        const live =
            /(?:^|\n)\s*(?:o\s+)?chatgpt\s+(?:está respondendo|está pensando|is responding|is thinking|is typing)\s*:?\s*/i
                .exec(body);

        if (final) {
            body = body.slice(final.index + final[0].length);
        } else if (live) {
            body = body.slice(live.index + live[0].length);
        } else if (!trusted || hadUser) {
            return '';
        }

        body = body.trim();

        return /^(pensando|thinking|carregando|loading|aguardando)[.…]*$/i
            .test(body) ? '' : body;
    }

    // 3.2: nunca reaproveitar folhas de estilo SVG como texto da resposta.
    // A leitura normal fica intacta quando não existe estilo embutido.
    function answerPlain32(root) {
        if(!root)return '';
        if(!root.querySelector?.('style,script'))return textOf(root);
        const block=/^(div|p|section|article|h[1-6]|li|ul|ol|blockquote|table|thead|tbody|tfoot|pre)$/i;
        function read(el) {
            if(el.nodeType===3)return el.nodeValue||'';
            if(el.nodeType!==1)return '';
            const tag=el.localName.toLowerCase();
            if(['style','script','noscript','template','defs','metadata','title','desc'].includes(tag))return '';
            if(tag==='br')return '\n';
            if(tag==='svg'){
                const labels=[];
                for(const node of el.querySelectorAll('text, foreignObject')){
                    if(node.closest('defs,marker,clipPath,mask,pattern'))continue;
                    const label=read(node).trim();
                    if(label&&!labels.includes(label))labels.push(label);
                }
                return labels.length?'\n[Diagrama ou gráfico: '+labels.join('; ')+']\n':'\n';
            }
            if(tag==='tr')return '\n'+Array.from(el.children).map(read).map(x=>x.trim()).join('\t')+'\n';
            if(tag==='pre')return '\n'+el.textContent+'\n';
            const s=Array.from(el.childNodes).map(read).join('');
            return block.test(tag)?'\n'+s+'\n':s;
        }
        return read(root).trim().replace(/\n{3,}/g,'\n\n');
    }

    // Detecta somente sequências de CSS gerado pelo Mermaid. Não modifica
    // automaticamente o prompt, nem remove blocos de código arbitrários.
    function cleanupMermaidCss32(value) {
        const input=String(value||'');
        const marker=/(?:\\)?#(?:chatgpt-)?mermaid-[\w\\-]+/ig;
        const starts=/^(?:(?:\\)?#(?:chatgpt-)?mermaid-[\w\\-]+|@(?:-webkit-)?keyframes\s+[\w-]+)/i;
        let output='',cursor=0,removed=0,m;
        function rule(at) {
            const open=input.indexOf('{',at);
            if(open<0||open-at>2500||/[;{}\r\n]/.test(input.slice(at,open)))return null;
            let depth=1,quote='',comment=false;
            for(let i=open+1;i<input.length;i++){
                const c=input[i],next=input[i+1];
                if(comment){if(c==='*'&&next==='/'){comment=false;i++;}continue;}
                if(quote){if(c==='\\'){i++;continue;}if(c===quote)quote='';continue;}
                if(c==='/'&&next==='*'){comment=true;i++;continue;}
                if(c==='"'||c==="'"){quote=c;continue;}
                if(c==='{')depth++;
                else if(c==='}'&&--depth===0){
                    return input.slice(open+1,i).includes(':')?i+1:null;
                }
            }
            return null;
        }
        while((m=marker.exec(input))){
            if(m.index<cursor)continue;
            let end=m.index,count=0;
            while(starts.test(input.slice(end))){
                const next=rule(end);
                if(next===null)break;
                count++;end=next;
                const whitespace=/^\s*/.exec(input.slice(end))[0].length;
                if(starts.test(input.slice(end+whitespace)))end+=whitespace;
            }
            if(count<3)continue;
            output+=input.slice(cursor,m.index)+'\n';
            removed+=end-m.index;
            cursor=end;marker.lastIndex=end;
        }
        return {text:output+input.slice(cursor),removed};
    }

    // Para respostas antigas, a cópia aproveita apenas os rótulos de SVG;
    // não serializa CSS, atributos, paths, HTML ou dados internos.
    function labelsFromSvg32(svg) {
        const labels=[];
        function text(n){
            if(typeof n==='string')return n;
            if(!n||['defs','style','script','title','desc','marker'].includes(n.tag))return '';
            return (n.c||[]).map(text).join('');
        }
        function visit(n){
            if(!n||typeof n==='string'||['defs','style','script','title','desc','marker','clipPath','mask','pattern'].includes(n.tag))return;
            if(n.tag==='text'||n.tag==='foreignObject'){
                const s=text(n).trim();
                if(s&&!labels.includes(s))labels.push(s);
                return;
            }
            for(const c of n.c||[])visit(c);
        }
        visit(svg);
        return labels.join('; ');
    }

    function copyResponse32(result) {
        const plain=String(result?.text||'');
        let hasDiagram=false;
        function find(n){
            if(!n||typeof n!=='object')return;
            if(n.t==='svg26'||n.t==='mermaid31')hasDiagram=true;
            for(const c of n.c||[])find(c);
        }
        for(const n of result?.rich?.tree||[])find(n);
        // Sem visual, conserva a resposta original, inclusive CSS solicitado.
        if(!hasDiagram)return plain;
        const clean=cleanupMermaidCss32(plain);
        if(clean.removed){
            // Os rótulos legíveis continuam no texto. O código Mermaid
            // original só pode ser copiado quando efetivamente disponível.
            return clean.text.trim();
        }
        // Se a resposta é apenas um visual, fornece rótulos ou código.
        if(plain.trim())return plain;
        const out=[];
        function visual(n){
            if(!n||typeof n!=='object')return;
            if(n.t==='svg26')out.push('[Diagrama ou gráfico: '+(labelsFromSvg32(n.g)||'disponível no Hub')+']');
            else if(n.t==='mermaid31')out.push('\x60\x60\x60mermaid\n'+String(n.source||'')+'\n\x60\x60\x60');
            else for(const c of n.c||[])visual(c);
        }
        for(const n of result?.rich?.tree||[])visual(n);
        return out.join('\n\n');
    }

    function answerText(el) {
        if (!el) return '';

        if (provider === 'gemini') {
            const root = el.closest('model-response') || el;

            const selectors = [
                'structured-content-container.model-response-text',
                '.model-response-text',
                'message-content',
                '.markdown-main-panel'
            ];

            for (const selector of selectors) {
                const nodes = qs(root, selector);

                const outer = nodes.filter(x =>
                    !nodes.some(y => y !== x && y.contains(x))
                );

                const parts = [
                    ...new Set(outer.map(answerPlain32).filter(Boolean))
                ];

                if (parts.length) return parts.join('\n\n');
            }

            return answerPlain32(root)
                .replace(/^O Gemini disse\s*/i, '');
        }

        if (provider === 'claude') {
            const nodes = qs(
                el,
                '.standard-markdown, .progressive-markdown'
            );

            if (nodes.length) {
                return [
                    ...new Set(nodes.map(answerPlain32).filter(Boolean))
                ].join('\n\n');
            }

            return answerPlain32(el);
        }

        if (provider === 'grok') {
            const markdown = el.querySelector('[data-response-markdown], .response-content-markdown, .markdown, .markdown-body');
            return answerPlain32(markdown || el);
        }

        if (el.matches('[data-turn-transcript="live"]')) {
            return answerPlain32(el);
        }

        return answerPlain32(
            el.querySelector('.markdown, .markdown-body') || el
        );
    }

    // ==========================================
    // IDENTIFICAÇÃO DAS IMAGENS — V2.3
    // ==========================================

    function imageSource(img) {
        return img.currentSrc ||
            img.getAttribute('src') ||
            img.getAttribute('data-src') ||
            '';
    }

    function imageFingerprint(img) {
        const source = imageSource(img);

        return source
            ? hashString(source) + ':' + source.length
            : '';
    }

    // 3.5: gráficos exportados pela execução de código do Gemini.
    const geminiArtifactIds35 = new WeakMap();
    function geminiArtifactId35(el) {
        if (!el) return '';
        if (!geminiArtifactIds35.has(el)) geminiArtifactIds35.set(el, uid());
        return geminiArtifactIds35.get(el);
    }

    function geminiArtifact35(el) {
        return el?.closest('full-width-image') || null;
    }

    function freshGeminiArtifact35(el, baseline) {
        const artifact = geminiArtifact35(el);
        if (!artifact) return true;
        const dom = geminiArtifactId35(artifact);
        const response = geminiArtifactId35(el.closest('model-response'));
        const signature = imageFingerprint(el);
        return !(baseline || []).some(x =>
            (x.kind === 'gemini-artifact35' &&
                (x.dom === dom || (signature && x.signature === signature))) ||
            (x.kind === 'gemini-response35' && response && x.dom === response));
    }

    function candidateImages(p, onlyVisible = true) {
        return [...new Set(
            p.images.flatMap(selector => qs(document, selector))
        )].filter(img => {
            if (img.closest(USER_SELECTOR)) return false;

            if (
                img.matches('.sparkle-image, .mavatar-image') ||
                img.closest('nav, aside, [role="navigation"]')
            ) return false;

            if (onlyVisible && !visible(img)) return false;
            if (p === P.gemini && geminiArtifact35(img)) {
                if (img.closest('form, header, footer, [contenteditable="true"]')) return false;
                return !!imageSource(img);
            }

            if (
                img.naturalWidth &&
                img.naturalHeight &&
                (
                    img.naturalWidth < 100 ||
                    img.naturalHeight < 100
                )
            ) return false;

            return !!imageSource(img);
        });
    }

    // ==========================================
    // PLANILHAS DO GEMINI
    // ==========================================

    function geminiPanels() {
        if (provider !== 'gemini') return [];

        return qs(
            document,
            'button:has(.export-button-content)'
        ).filter(visible).map((button, index) => {
            const header = button.closest('.title-container');

            if (!header) return null;

            const name = textOf(header)
                .split('\n')
                .map(x => x.trim())
                .filter(Boolean)
                .filter(x =>
                    !/^(exportar|export|baixar|download|drive)$/i.test(x)
                )[0] || 'Arquivo do Gemini';

            return {
                id: 'gemini-panel::' + name + '::' + index,
                signature: name + '|' +
                    (button.getAttribute('aria-controls') || ''),
                name,
                type: 'Arquivo do Gemini',
                mode: 'gemini-export',
                element: button
            };

        }).filter(Boolean);
    }

    function getBaseline(p) {
        return [
            ...answerNodes(p).map(el => ({
                id: answerIdentity(el),
                text: answerText(el)
            })),

            ...candidateImages(p, false).map(img => ({
                kind: 'image',
                signature: imageFingerprint(img)
            })),

            ...(p === P.gemini ? [
                ...qs(document, 'full-width-image').map(el => ({
                    kind: 'gemini-artifact35',
                    dom: geminiArtifactId35(el),
                    signature: imageFingerprint(el.querySelector('img') || el)
                })),
                ...qs(document, 'model-response').map(el => ({
                    kind: 'gemini-response35', dom: geminiArtifactId35(el)
                }))
            ] : []),

            ...geminiPanels().map(panel => ({
                kind: 'gemini-panel',
                signature: panel.signature
            }))
        ];
    }

    function freshNodes(p, baseline) {
        const old = (baseline || []).filter(item => !item.kind);

        const current = answerNodes(p);
        const last = current.at(-1);

        if (!last) return [];

        const identity = answerIdentity(last);

        if (identity && old.some(item => item.id === identity)) {
            return [];
        }

        if (current.length > old.length) {
            return current.slice(old.length);
        }

        if (identity) return [last];

        const text = answerText(last);

        return text && !old.some(item => item.text === text)
            ? [last]
            : [];
    }

    function freshText(p, baseline, prompt) {
        const nodes = freshNodes(p, baseline);

        if (!nodes.length) return '';

        if (p === P.chatgpt) {
            const last = nodes.at(-1);

            const explicit = last.querySelector(ASSISTANT_SELECTOR);

            if (explicit) {
                return parseChatGPT(answerPlain32(explicit), prompt, true);
            }

            const turn = last.closest('[data-talvt-turn-state]');

            const review = !!turn?.querySelector(
                'button[aria-label="Avaliar resposta"],' +
                'button[aria-label="Rate response"],' +
                'button[aria-label="Good response"]'
            );

            return parseChatGPT(
                answerText(last),
                prompt,
                review ||
                !last.matches('[data-turn-transcript="live"]')
            );
        }

        return [
            ...new Set(nodes.map(answerText).filter(Boolean))
        ].join('\n\n');
    }

    // ==========================================
    // RAÍZES VISUAIS DA RESPOSTA — V2.3
    // ==========================================

    function uniqueRoots(roots) {
        const unique = [...new Set(roots)];

        return unique.filter(x =>
            !unique.some(y => y !== x && y.contains(x))
        );
    }

    function responseRoots(p, baseline) {
        return uniqueRoots(
            freshNodes(p, baseline).map(el => {
                if (p === P.chatgpt) {
                    const turn = el.closest('[data-turn-key]');

                    if (turn) {
                        return turn.querySelector(
                            ASSISTANT_SELECTOR
                        ) || turn;
                    }
                }

                if (p === P.gemini) {
                    return el.closest('model-response') || el;
                }

                if (p === P.claude) {
                    return el.closest(
                        '[data-testid="assistant-message"]'
                    ) || el;
                }

                return el;
            })
        );
    }

    function richRoots(p, baseline) {
        const roots = [];

        for (const el of freshNodes(p, baseline)) {

            if (p === P.chatgpt) {
                const turn = el.closest('[data-turn-key]');

                if (turn) {
                    const assistant = turn.querySelector(
                        ASSISTANT_SELECTOR
                    );

                    if (assistant && visible(assistant)) {
                        roots.push(assistant);
                    } else {
                        roots.push(
                            ...qs(
                                turn,
                                '.markdown, .markdown-body'
                            ).filter(x =>
                                visible(x) &&
                                !x.closest(USER_SELECTOR)
                            )
                        );
                    }

                    continue;
                }

                if (!el.matches('[data-turn-transcript="live"]')) {
                    roots.push(el);
                }

            } else if (p === P.claude) {

                // Seletor confirmado no diagnóstico.

                roots.push(
                    el.closest(
                        '[data-testid="assistant-message"]'
                    ) || el
                );

            } else if (p === P.gemini) {

                roots.push(el.closest('model-response') || el);

            } else {

                roots.push(el);
            }
        }

        // Captura imagens novas que estejam fora
        // dos contêineres Markdown.

        const oldImages = new Set(
            (baseline || [])
                .filter(item => item.kind === 'image')
                .map(item => item.signature)
        );

        for (const img of candidateImages(p)) {
            if (oldImages.has(imageFingerprint(img))) continue;
            if (p === P.gemini && !freshGeminiArtifact35(img, baseline)) continue;

            if (!roots.some(root => root.contains(img))) {
                roots.push(img);
            }
        }

        return uniqueRoots(roots).sort((a, b) => {
            if (a === b) return 0;

            return a.compareDocumentPosition(b) &
                Node.DOCUMENT_POSITION_FOLLOWING
                ? -1
                : 1;
        });
    }

    // ==========================================
    // TRANSFERÊNCIA DE IMAGENS — V2.3
    // ==========================================

    function rasterData(value) {
        return /^data:image\/(?:png|jpeg|jpg|webp|gif|bmp);base64,/i
            .test(value || '');
    }

    function imageBytes(data) {
        return Math.ceil(
            (data.length - data.indexOf(',') - 1) * 0.75
        );
    }

    function saveMedia(ref, data) {
        if (!rasterData(data)) return false;

        const count = Math.ceil(data.length / CHUNK_SIZE);

        try {
            for (let i = 0; i < count; i++) {
                put(
                    ref + '.' + i,
                    data.slice(
                        i * CHUNK_SIZE,
                        (i + 1) * CHUNK_SIZE
                    )
                );
            }

            put(ref + '.meta', {
                count,
                size: imageBytes(data)
            });

            return true;

        } catch {
            deletePrefix(ref + '.');
            return false;
        }
    }

    function readMedia(ref) {
        const meta = get(ref + '.meta');

        if (
            !meta ||
            !Number.isInteger(meta.count) ||
            meta.count < 1 ||
            meta.count > 30
        ) return '';

        let data = '';

        for (let i = 0; i < meta.count; i++) {
            const part = get(ref + '.' + i);

            if (typeof part !== 'string') return '';

            data += part;
        }

        return rasterData(data) ? data : '';
    }

    function canvasImage(el) {
        try {
            const isCanvas = el.tagName === 'CANVAS';

            const width = isCanvas ? el.width : el.naturalWidth;
            const height = isCanvas ? el.height : el.naturalHeight;

            if (!width || !height) return '';

            const scale = Math.min(
                1,
                MAX_IMAGE_DIMENSION / Math.max(width, height)
            );

            const canvas = document.createElement('canvas');

            canvas.width = Math.max(1, Math.round(width * scale));
            canvas.height = Math.max(1, Math.round(height * scale));

            canvas.getContext('2d').drawImage(
                el,
                0,
                0,
                canvas.width,
                canvas.height
            );

            return canvas.toDataURL('image/webp', 0.85);

        } catch {
            return '';
        }
    }

    async function fetchImage(source) {

        // Recupera somente o endereço de uma imagem
        // que já esteja presente na resposta exibida.
        // Não utiliza endpoints de APIs de IA.

        const url = new URL(source, location.href);

        if (
            url.protocol !== 'https:' &&
            url.protocol !== 'blob:'
        ) return '';

        if (
            url.protocol === 'blob:' &&
            url.origin !== location.origin
        ) return '';

        const controller = new AbortController();

        const timer = setTimeout(
            () => controller.abort(),
            10000
        );

        try {
            const response = await fetch(url.href, {
                credentials:
                    url.origin === location.origin
                        ? 'same-origin'
                        : 'omit',
                referrerPolicy: 'no-referrer',
                signal: controller.signal
            });

            if (!response.ok) return '';

            const type = (
                response.headers.get('content-type') || ''
            ).split(';')[0];

            if (
                !/^image\/(?:png|jpeg|jpg|webp|gif|bmp)$/i.test(type)
            ) return '';

            const limit = MAX_IMAGE_MB * 1024 * 1024;

            const length = Number(
                response.headers.get('content-length') || 0
            );

            if (length > limit) return '';

            const reader = response.body?.getReader();

            if (!reader) return '';

            const chunks = [];
            let total = 0;

            while (true) {
                const { done, value } = await reader.read();

                if (done) break;

                total += value.length;

                if (total > limit) {
                    await reader.cancel();
                    return '';
                }

                chunks.push(value);
            }

            return await readDataURL(
                new Blob(chunks, { type })
            );

        } catch {
            return '';

        } finally {
            clearTimeout(timer);
        }
    }

    function createMediaContext(prefix, valid) {
        const cache = new Map();

        let pending = 0;
        let total = 0;

        for (const k of GM_listValues()) {
            if (
                k.startsWith(prefix) &&
                k.endsWith('.meta')
            ) {
                total += get(k)?.size || 0;
            }
        }

        function store(ref, data) {
            if (!valid() || !rasterData(data)) return false;

            const size = imageBytes(data);

            if (
                size > MAX_IMAGE_MB * 1024 * 1024 ||
                total + size >
                    MAX_RESPONSE_IMAGES_MB * 1024 * 1024
            ) return false;

            if (get(ref + '.meta')) return true;

            if (saveMedia(ref, data)) {
                total += size;
                return true;
            }

            return false;
        }

        function capture(el) {
            const isCanvas = el.tagName === 'CANVAS';

            // Ignora os canvas decorativos de 1x1,
            // 8x3 e outros tamanhos pequenos.

            if (
                isCanvas &&
                (el.width < 80 || el.height < 80)
            ) return null;

            const source = isCanvas
                ? canvasImage(el)
                : imageSource(el);

            if (!source) return null;

            const id = hashString(source) + '-' + source.length;

            const ref = prefix + id;

            const alt =
                el.getAttribute('alt') ||
                el.getAttribute('aria-label') ||
                (provider === 'gemini' && geminiArtifact35(el) ? 'Imagem ou gráfico do Gemini' : 'Imagem da resposta');

            if (!cache.has(id)) {
                cache.set(id, {
                    state: 'new',
                    ref
                });
            }

            const item = cache.get(id);

            if (get(ref + '.meta')) {
                item.state = 'ready';
            }

            if (
                item.state === 'new' &&
                (
                    isCanvas ||
                    source.startsWith('blob:') ||
                    el.complete
                )
            ) {
                item.state = 'loading';
                pending++;

                void (async () => {
                    try {
                        let data = rasterData(source)
                            ? source
                            : canvasImage(el);

                        // Gemini: fallback para imagens blob.
                        // ChatGPT e Claude: tenta recuperar a
                        // própria imagem HTTPS quando permitido.

                        if (
                            !rasterData(data) ||
                            imageBytes(data) >
                                MAX_IMAGE_MB * 1024 * 1024
                        ) {
                            // O CDN do Gemini pode negar CORS ao content script.
                            // Usa o serviço da extensão apenas para o host confirmado.
                            data = await fetchImage(source);
                            if (provider === 'gemini' && geminiArtifact35(el) &&
                                !rasterData(data) && valid()) {
                                try {
                                    const url = new URL(source, location.href);
                                    if (url.origin === 'https://lh3.googleusercontent.com' &&
                                        !url.username && !url.password) {
                                        const job = prefix.slice(0,-1).split('.').at(-1);
                                        const reply = await chrome.runtime.sendMessage({
                                            type:'multiAI:geminiArtifact35', job, url:url.href
                                        });
                                        if (reply?.ok && rasterData(reply.data)) data = reply.data;
                                    }
                                } catch { /* conserva o link original como alternativa */ }
                            }
                        }

                        item.state = store(ref, data)
                            ? 'ready'
                            : 'fallback';

                    } catch {
                        item.state = 'fallback';

                    } finally {
                        pending--;
                    }
                })();
            }

            return {
                t: 'image',
                alt,
                ref: item.state === 'ready' ? ref : '',
                url: safeUrl(source, true),
                pending:
                    item.state === 'loading' ||
                    item.state === 'new'
            };
        }

        return {
            capture,
            pending: () => pending
        };
    }

    // ==========================================
    // CAPTURA HTML SEGURA
    // ==========================================

    const HTML_TAGS = new Set([
        'div', 'span', 'p', 'h1', 'h2', 'h3', 'h4',
        'h5', 'h6', 'strong', 'b', 'em', 'i', 'u',
        's', 'del', 'blockquote', 'ul', 'ol', 'li',
        'dl', 'dt', 'dd', 'table', 'thead', 'tbody',
        'tfoot', 'tr', 'td', 'th', 'caption',
        'pre', 'code', 'br', 'hr', 'sup', 'sub', 'a',
        'figure', 'figcaption', 'details', 'summary',
        'mark', 'small'
    ]);

    const MATH_TAGS = new Set([
        'math', 'mrow', 'mi', 'mn', 'mo', 'mtext',
        'mfrac', 'msqrt', 'mroot', 'msub', 'msup',
        'msubsup', 'munder', 'mover', 'munderover',
        'mtable', 'mtr', 'mtd', 'mspace',
        'mfenced', 'menclose', 'mstyle', 'semantics',
        'mphantom', 'mpadded', 'merror', 'mlabeledtr'
    ]);

    const MATH_NS =
        'http://www.w3.org/1998/Math/MathML';

    const SKIP_SELECTOR = [
        'script', 'style', 'iframe', 'object', 'embed',
        'form', 'input', 'textarea', 'select',

        // Correção: não excluir os botões que
        // contêm imagens ou gráficos.

        'button:not(:has(img, canvas))',
        '[role="button"]:not(:has(img, canvas))',

        'nav', '[role="toolbar"]',
        '[hidden]', '.sr-only', '.visually-hidden',
        '.katex-html', 'annotation', 'annotation-xml',
        'model-thoughts', 'response-footer',
        'message-actions', 'svg',
        ...(provider === 'grok' ? ['[data-no-copy]', '[data-testid="assistant-message-actions"]'] : []),
        '.sparkle-image', '.mavatar-image',
        USER_SELECTOR
    ].join(',');

    // 3.0: segue a árvore visual composta dentro das respostas.
    // Um ShadowRoot aberto pode conter SVGs que querySelectorAll do documento
    // não alcança. Slots são expandidos sem repetir os filhos do host.
    function composedChildren30(el) {
        if (el.localName === 'slot' && typeof el.assignedNodes === 'function') {
            const assigned = el.assignedNodes({flatten:true});
            if (assigned.length) return assigned;
        }
        return Array.from(el.shadowRoot?.childNodes || el.childNodes || []);
    }

    function composedParent30(el) {
        return el?.assignedSlot || el?.parentElement || el?.getRootNode?.()?.host || null;
    }

    function composedClosest30(el, selector) {
        for (let e=el; e; e=composedParent30(e)) {
            if (e.matches?.(selector)) return e;
        }
        return null;
    }

    function visualWithin30(el) {
        const stack=[el], seen=new Set();
        while (stack.length && seen.size < 12000) {
            const n=stack.pop();
            if (n.nodeType !== 1 || seen.has(n)) continue;
            seen.add(n);
            if (n.matches(VISUAL26 + ',img,canvas,[data-mermaid]')) return true;
            stack.push(...composedChildren30(n));
        }
        return false;
    }

    function captureRich(p, baseline, media) {
        const roots = richRoots(p, baseline);

        if (!roots.length) return null;

        let count = 0;
        let textLength = 0;
        let truncated = false;

        const usedImages = new Set();
        const visited30 = new WeakSet();

        function convert(node, mathMode = false) {
            count++;

            if (count > 18000 || textLength > 350000) {
                truncated = true;
                return null;
            }

            if (node.nodeType === Node.TEXT_NODE) {
                const text = node.nodeValue || '';
                textLength += text.length;
                return text;
            }

            if (node.nodeType !== Node.ELEMENT_NODE) {
                return null;
            }

            const el = node;
            if (visited30.has(el)) return null;
            visited30.add(el);
            const tag = el.localName.toLowerCase();
            if (el.matches('.mapboxgl-map')) return captureMap27(el, media);
            if (tag === 'canvas' && el.closest('.mapboxgl-map')) return null;
            if (tag === 'svg') return captureSvg26(el);
            if (p === P.gemini && (tag === 'pre' || tag === 'code' || tag === 'code-block')) {
                const source=mermaidSource31(el.innerText) || mermaidSource31(el.textContent);
                if(source) {
                    textLength+=source.length;
                    return {t:'mermaid31',source,c:[source]};
                }
            }
            if (tag === 'input' && el.type === 'range') return captureRange26(el);

            if (tag === 'img' || tag === 'canvas') {
                if (!visible(el)) return null;

                if (el.closest(USER_SELECTOR)) return null;
                if (p === P.gemini && tag === 'img' && !freshGeminiArtifact35(el, baseline)) return null;

                if (
                    tag === 'img' &&
                    !(p === P.gemini && geminiArtifact35(el)) &&
                    el.naturalWidth &&
                    (
                        el.naturalWidth < 80 ||
                        el.naturalHeight < 80
                    )
                ) return null;

                if (
                    tag === 'canvas' &&
                    (el.width < 80 || el.height < 80)
                ) return null;

                if (tag === 'img') {
                    const signature = imageFingerprint(el);

                    if (usedImages.has(signature)) return null;

                    usedImages.add(signature);
                }

                return media.capture(el);
            }

            if (el.classList.contains('katex')) {
                const math = el.querySelector('math');

                if (math) return convert(math, true);
            }

            if (el.matches(SKIP_SELECTOR) && !(el.matches('button,[role="button"]') && visualWithin30(el))) return null;

            if (tag === 'math' || mathMode) {
                if (!MATH_TAGS.has(tag)) return null;

                const attrs = {};

                for (const name of [
                    'display', 'mathvariant', 'stretchy',
                    'fence', 'separator', 'accent',
                    'rowspan', 'columnspan'
                ]) {
                    const value = el.getAttribute(name);

                    if (value && value.length < 40) {
                        attrs[name] = value;
                    }
                }

                return {
                    t: tag,
                    math: true,
                    a: attrs,
                    c: [...el.childNodes]
                        .map(child => convert(child, true))
                        .filter(x => x !== null)
                };
            }

            const children = composedChildren30(el)
                .map(child => convert(child))
                .filter(x => x !== null);

            const safeTag = HTML_TAGS.has(tag)
                ? tag
                : 'div';

            const attrs = {};
            const component = el.getAttribute('data-d-component');
            if (COMPONENTS26.has(component)) attrs.widget26 = component;

            if (safeTag === 'a') {
                const href = safeUrl(el.getAttribute('href'));

                if (href) attrs.href = href;
            }

            if (['td', 'th'].includes(safeTag)) {
                for (const name of ['colspan', 'rowspan']) {
                    const value = Number(el.getAttribute(name));

                    if (value > 1 && value <= 100) {
                        attrs[name] = value;
                    }
                }
            }

            if (safeTag === 'ol') {
                const start = Number(el.getAttribute('start'));

                if (start > 0 && Number.isInteger(start)) {
                    attrs.start = start;
                }
            }

            return {
                t: safeTag,
                a: attrs,
                c: children
            };
        }

        const tree = roots.map(root => convert(root))
            .filter(x => x !== null);

        if (truncated) return null;

        if (JSON.stringify(tree).length > 700000) return null;

        return {
            tree,
            textLength,
            imageCount: usedImages.size
        };
    }

    // ==========================================
    // ARQUIVOS GERADOS PELAS IAs
    // ==========================================

    const EXTENSIONS =
        'xlsx|xls|xlsm|ods|csv|tsv|docx|doc|odt|' +
        'pdf|pptx|ppt|odp|txt|md|rtf|zip|rar|7z|' +
        'png|jpg|jpeg|webp|gif|svg|bmp|tiff|' +
        'mp3|wav|wave|ogg|oga|opus|m4a|aac|flac|aiff|amr|mp4|webm|mov|' +
        'json|xml|html|css|js|ts|py|r|rmd|' +
        'ipynb|sql|yaml|yml|tex|parquet|sav|dta';

    const FILE_REGEX = new RegExp(
        '\\.(' + EXTENSIONS + ')(?:$|[?#\\s])',
        'i'
    );

    function fileNameFrom(value) {
        if (!value) return '';

        try {
            value = decodeURIComponent(value);
        } catch {}

        const regex = new RegExp(
            '[^/\\\\<>:"|?*\\n\\r]+\\.(' +
            EXTENSIONS +
            ')(?=$|[?#\\s)])',
            'i'
        );

        const match = String(value).match(regex);

        return match
            ? match[0]
                .replace(/^(?:download|baixar)\s*[:–-]?\s*/i, '')
                .trim()
            : '';
    }

    function fileType(name) {
        const ext = name.split('.').at(-1).toLowerCase();

        if (['xlsx', 'xls', 'xlsm', 'ods'].includes(ext)) return 'Planilha';
        if (['doc', 'docx', 'odt'].includes(ext)) return 'Documento';
        if (['ppt', 'pptx', 'odp'].includes(ext)) return 'Apresentação';
        if (ext === 'pdf') return 'PDF';
        if (['csv', 'tsv', 'parquet'].includes(ext)) return 'Dados';
        if (['zip', 'rar', '7z'].includes(ext)) return 'Compactado';
        if (['png', 'jpg', 'jpeg', 'webp', 'gif', 'svg'].includes(ext)) {
            return 'Imagem';
        }

        if (['mp3','wav','wave','ogg','oga','opus','m4a','aac','flac','aiff','amr'].includes(ext)) return 'Áudio';
        return 'Arquivo';
    }

    function fileIcon(name) {
        return {
            Planilha: '▦',
            Documento: '▤',
            Apresentação: '▣',
            PDF: 'PDF',
            Dados: 'CSV',
            Compactado: 'ZIP',
            Imagem: '▧',
            'Áudio': '♫',
            Arquivo: '↓'
        }[fileType(name)] || '↓';
    }

    function collectDownloads(p, baseline) {
        const files = [];
        const seen = new Set();
        const counts = new Map();

        if (p === P.gemini) {
            const previous = (baseline || [])
                .filter(item => item.kind === 'gemini-panel')
                .map(item => item.signature);

            files.push(
                ...geminiPanels().filter(
                    panel => !previous.includes(panel.signature)
                )
            );
        }

        for (const root of responseRoots(p, baseline)) {
            for (const el of qs(root, 'a[href], button, [role="button"]')) {

                if (!visible(el) || el.closest(USER_SELECTOR)) continue;

                const href = el.getAttribute('href') || '';
                const download = el.getAttribute('download');

                const label = [
                    el.getAttribute('aria-label'),
                    el.getAttribute('title'),
                    el.getAttribute('data-testid'),
                    textOf(el)
                ].filter(Boolean).join(' ');

                const downloadLabel =
                    /download|baixar|transferir arquivo/i.test(label);

                const fileUrl =
                    /^(?:sandbox:|blob:)/i.test(href) ||
                    FILE_REGEX.test(href);

                const route =
                    /\/download(?:[/?]|$)|download_intent=true/i.test(href);

                if (
                    /exportar para|export to|copy link|copiar link/i
                        .test(label) ||
                    el.querySelector('.export-button-content')
                ) continue;

                if (el.tagName === 'A') {
                    if (
                        !fileUrl && !route &&
                        download === null && !downloadLabel
                    ) continue;

                    if (/^(?:javascript:|data:)/i.test(href)) continue;

                } else if (!downloadLabel) {
                    continue;
                }

                const name =
                    fileNameFrom(download) ||
                    fileNameFrom(label) ||
                    fileNameFrom(href) ||
                    'Arquivo gerado';

                const fingerprint = name + '|' + href + '|' + label;

                if (seen.has(fingerprint)) continue;

                seen.add(fingerprint);

                if (
                    p === P.gemini &&
                    files.some(file =>
                        file.mode === 'gemini-export' &&
                        (
                            file.name === name ||
                            name.replace(/\.[^.]+$/, '') === file.name
                        )
                    )
                ) continue;

                const ordinal = counts.get(name) || 0;
                counts.set(name, ordinal + 1);

                files.push({
                    id: name + '::' + ordinal,
                    name,
                    type: fileType(name),
                    mode: 'native',
                    element: el
                });
            }
        }

        return files.slice(0, 30);
    }

    function publicDownloads(p, baseline) {
        return collectDownloads(p, baseline).map(
            ({ id, name, type, mode }) => ({
                id, name, type, mode
            })
        );
    }

    async function downloadGemini(button, valid) {
        if (!enabled(button)) {
            throw Error('Botão Exportar indisponível.');
        }

        if (button.getAttribute('aria-expanded') !== 'true') {
            button.click();
        }

        const baixar = await waitFor(() => {
            const menu = document.getElementById(
                button.getAttribute('aria-controls')
            );

            const option = menu?.querySelector(
                'gem-menu-item[value="download"]'
            );

            return enabled(option) ? option : null;

        }, 5000, valid);

        if (!baixar || !valid()) {
            throw Error('Opção Baixar indisponível.');
        }

        baixar.click();
    }

    // ==========================================
    // ENVIO DE PROMPTS
    // ==========================================

    function editable(p) {
        const acceptable = el =>
            visible(el) &&
            !el.disabled &&
            !el.readOnly &&
            !el.closest('[inert], [aria-disabled="true"]') &&
            (!(p === P.grok) ||
                (!el.closest(USER_SELECTOR) && !el.closest(ASSISTANT_SELECTOR) &&
                 !el.closest('nav, aside, header'))) &&
            (
                el.tagName === 'TEXTAREA' ||
                el.tagName === 'INPUT' ||
                el.isContentEditable
            );
        const exact = find(p.input, acceptable);
        if (exact || !p.custom) return exact;
        // Recover a changed composer only when a single safe candidate exists.
        const candidates = qs(document, 'textarea, [contenteditable="true"][role="textbox"], [contenteditable="true"]')
            .filter(el => acceptable(el) && !el.closest('nav, aside, header, [role="dialog"], [role="search"], [contenteditable="false"]') &&
                !el.parentElement?.closest('[contenteditable="true"]'));
        const buttons = [...new Set(p.send.flatMap(selector => qs(document, selector)))].filter(visible);
        if (candidates.length !== 1 || buttons.length !== 1) return null;
        const editor = candidates[0];
        // Require a nearby configured send control, even if disabled while empty.
        let scope = editor.parentElement;
        for (let depth = 0; scope && scope !== document.body && depth < 8; depth++, scope = scope.parentElement) {
            if (scope.contains(buttons[0])) return editor;
        }
        return null;
    }

    function stopControl(p) {
        return find(p.stop);
    }

    function sendControl(p, input) {
        if (!input) return null;

        const safe = el => enabled(el) &&
            (!(p === P.grok) ||
                (!el.closest(USER_SELECTOR) && !el.closest(ASSISTANT_SELECTOR) &&
                 !el.closest('nav, aside, header'))) &&
            !p.stop.some(selector => {
                try {
                    return el.matches(selector);
                } catch {
                    return false;
                }
            });

        for (
            let scope = input.parentElement, depth = 0;
            scope && scope !== document.body && depth < 8;
            scope = scope.parentElement, depth++
        ) {
            const button = find(p.send, safe, scope);

            if (button) return button;
        }

        if (p === P.grok) {
            const possible = [...new Set(p.send.flatMap(selector => qs(document, selector)))]
                .filter(el => safe(el) && !el.closest(USER_SELECTOR) &&
                    !el.closest(ASSISTANT_SELECTOR) && !el.closest('nav,aside,header'));
            return possible.length === 1 ? possible[0] : null;
        }
        return find(p.send, safe);
    }

    function setInput(el, value) {
        el.focus();

        if (['TEXTAREA', 'INPUT'].includes(el.tagName)) {
            const proto = el.tagName === 'TEXTAREA'
                ? HTMLTextAreaElement.prototype
                : HTMLInputElement.prototype;

            Object.getOwnPropertyDescriptor(
                proto,
                'value'
            ).set.call(el, value);

            el.dispatchEvent(new Event('input', { bubbles: true }));
            el.dispatchEvent(new Event('change', { bubbles: true }));

        } else {
            const selection = window.getSelection();
            const range = document.createRange();

            range.selectNodeContents(el);

            selection.removeAllRanges();
            selection.addRange(range);

            let inserted = false;

            try {
                inserted = document.execCommand(
                    'insertText',
                    false,
                    value
                );
            } catch {}

            if (!inserted || norm(textOf(el)) !== norm(value)) {
                el.replaceChildren(document.createTextNode(value));

                el.dispatchEvent(new InputEvent('input', {
                    bubbles: true,
                    inputType: 'insertText',
                    data: value
                }));
            }

            selection.removeAllRanges();
        }
    }

    // Grok usa um editor ProseMirror. innerText pode acrescentar linhas
    // em branco entre parágrafos, e o React pode substituir o editor.
    function composerText29(el) {
        if (!el) return '';
        if (['TEXTAREA','INPUT'].includes(el.tagName)) return el.value || '';

        const block = /^(P|DIV|LI|PRE|BLOCKQUOTE|H[1-6])$/;
        function read(node) {
            if (node.nodeType === 3) return node.nodeValue || '';
            if (node.nodeType !== 1) return '';
            if (node.tagName === 'BR') {
                return node.classList?.contains('ProseMirror-trailingBreak') ? '' : '\n';
            }
            const children = Array.from(node.childNodes || []);
            if (children.length === 1 && children[0].tagName === 'BR') return '';
            let out = '', previousBlock = false, seen = false;
            for (const child of children) {
                const isBlock = child.nodeType === 1 && block.test(child.tagName);
                const value = read(child);
                if (!isBlock && !value) continue;
                if (seen && (isBlock || previousBlock)) out += '\n';
                out += value;
                previousBlock = isBlock;
                seen = true;
            }
            return out;
        }
        return read(el);
    }

    function promptMatches32(el, prompt) {
        if (!el || !norm(prompt)) return false;
        return norm(composerText29(el)) === norm(prompt) ||
               norm(textOf(el)) === norm(prompt);
    }

    function robustEditor32(p) {
        return p===P.chatgpt || p===P.claude || p===P.grok || p.custom;
    }

    async function writePrompt32(p, prompt, valid) {
        // Prompts longos são inseridos como texto simples antes de tentar
        // paste: alguns editores transformam colagens longas em arquivos.
        const long=prompt.length>4000;
        const techniques=long
            ? ['insertText','paste','beforeinput','paragraphs']
            : ['paste','insertText','beforeinput','paragraphs'];
        const before=attachmentSnapshot(editable(p));
        function checkAttachments() {
            const after=attachmentSnapshot(editable(p));
            if(after.removes>before.removes || after.images>before.images ||
                (after.uploading&&!before.uploading)) {
                throw Error(p.name+': o editor criou um anexo inesperado. Confira a aba; nada foi enviado.');
            }
        }

        for (const method of techniques) {
            if (!valid()) throw Error('Solicitação interrompida.');
            const el = editable(p);
            if (!el) break;
            if (promptMatches32(el, prompt)) {
                await sleep(long?800:350);
                checkAttachments();
                const fresh = editable(p);
                if (valid() && promptMatches32(fresh, prompt)) return fresh;
                continue;
            }

            try {
                if (['TEXTAREA','INPUT'].includes(el.tagName)) {
                    setInput(el, prompt);
                } else {
                    el.focus({preventScroll:true});
                    const selection = window.getSelection();
                    const range = document.createRange();
                    range.selectNodeContents(el);
                    selection.removeAllRanges();
                    selection.addRange(range);

                    if (method === 'paste') {
                        const transfer = new DataTransfer();
                        transfer.setData('text/plain', prompt);
                        el.dispatchEvent(new ClipboardEvent('paste', {
                            bubbles:true, cancelable:true, composed:true, clipboardData:transfer
                        }));
                    } else if (method === 'insertText') {
                        document.execCommand('insertText', false, prompt);
                    } else if (method === 'beforeinput') {
                        el.dispatchEvent(new InputEvent('beforeinput', {
                            bubbles:true, cancelable:true, inputType:'insertText', data:prompt
                        }));
                    } else {
                        // Último recurso: texto puro em parágrafos, nunca HTML do prompt.
                        // ProseMirror observa alterações no DOM e pode reconciliá-las.
                        const fragment = document.createDocumentFragment();
                        for (const line of prompt.replace(/\r\n/g,'\n').split('\n')) {
                            const paragraph = document.createElement('p');
                            if (line) paragraph.textContent = line;
                            else paragraph.append(document.createElement('br'));
                            fragment.append(paragraph);
                        }
                        el.replaceChildren(fragment);
                        el.dispatchEvent(new InputEvent('input', {
                            bubbles:true, inputType:'insertText', data:prompt
                        }));
                    }
                    // Mantém o foco e a posição do cursor para o editor nativo.
                    const current = editable(p);
                    if (current === el && el.isConnected) {
                        const caret = document.createRange();
                        caret.selectNodeContents(el);
                        caret.collapse(false);
                        selection.removeAllRanges();
                        selection.addRange(caret);
                    }
                }
            } catch (error) {
                console.debug('[MultiAI '+p.name+'] Método indisponível:', method, error.name);
            }

            const matched = await waitFor(() => {
                const fresh = editable(p);
                return promptMatches32(fresh, prompt) ? fresh : null;
            }, long?5500:2500, valid);
            checkAttachments();
            if (matched) {
                await sleep(long?800:450);
                checkAttachments();
                const fresh = editable(p);
                if (valid() && promptMatches32(fresh, prompt)) return fresh;
            }
        }

        if(!valid())throw Error('Solicitação interrompida.');
        const current=editable(p);
        throw Error(p.name+': não foi possível confirmar o texto ('+prompt.length+
            ' caracteres solicitados; '+composerText29(current).length+
            ' no editor). Nada foi enviado. Limpe o campo e tente novamente.');
    }

    // ==========================================
    // UPLOAD AUTOMÁTICO
    // ==========================================

    function acceptsFile(input, file) {
        const accept = (
            input.getAttribute('accept') || ''
        ).toLowerCase().trim();

        if (!accept || accept === '*/*') return true;

        return accept.split(',').some(rule => {
            rule = rule.trim();

            if (!rule || rule === '*/*') return true;

            if (rule.startsWith('.')) {
                return file.name.toLowerCase().endsWith(rule);
            }

            if (rule.endsWith('/*')) {
                return file.type.toLowerCase()
                    .startsWith(rule.slice(0, -1));
            }

            if(isAudioFile33(file)&&['audio/wav','audio/x-wav','audio/wave','audio/vnd.wave'].includes(rule)&&
                /\.(wav|wave)$/i.test(file.name))return true;
            return file.type.toLowerCase() === rule;
        });
    }

    function findUploadInput(editor, files) {
        const suitable = el =>
            !el.disabled &&
            !el.hasAttribute('webkitdirectory') &&
            files.every(file => acceptsFile(el, file));

        function choose(scope) {
            const all = qs(scope, 'input[type="file"]')
                .filter(suitable);

            if (all.length === 1) return all[0];

            const multiple = all.filter(x => x.multiple);

            return multiple.length === 1 ? multiple[0] : null;
        }

        for (
            let scope = editor?.parentElement, depth = 0;
            scope && scope !== document.body && depth < 8;
            scope = scope.parentElement, depth++
        ) {
            const input = choose(scope);
            if (input) return input;
        }

        return choose(document);
    }

    function attachToInput(input, files) {
        const transfer = new DataTransfer();

        files.forEach(file => transfer.items.add(file));

        input.files = transfer.files;

        input.dispatchEvent(new Event('input', { bubbles: true }));
        input.dispatchEvent(new Event('change', { bubbles: true }));
    }

    function pasteImages(editor, files) {
        const transfer = new DataTransfer();

        files.forEach(file => transfer.items.add(file));

        editor.focus();

        editor.dispatchEvent(new ClipboardEvent('paste', {
            bubbles: true,
            cancelable: true,
            composed: true,
            clipboardData: transfer
        }));
    }

    function composerScope(editor) {
        let scope = editor?.parentElement;

        for (let i = 0; i < 5; i++) {
            if (
                !scope?.parentElement ||
                scope.parentElement === document.body ||
                scope.parentElement.matches('main, article')
            ) break;

            if (scope.matches('form, fieldset')) return scope;

            scope = scope.parentElement;
        }

        return scope;
    }

    function attachmentSnapshot(editor) {
        const scope = composerScope(editor);

        if (!scope) return {
            labels: [],
            text: '',
            removes: 0,
            images: 0,
            uploading: false
        };

        const labels = qs(
            scope,
            '[aria-label], [title], [alt], [data-filename]'
        ).filter(visible).flatMap(el => [
            el.getAttribute('aria-label'),
            el.getAttribute('title'),
            el.getAttribute('alt'),
            el.getAttribute('data-filename')
        ]).filter(Boolean);

        const removes = qs(
            scope,
            'button, [role="button"]'
        ).filter(el =>
            visible(el) &&
            /(?:remove|remover|delete|excluir).*(?:attachment|file|image|anexo|arquivo|imagem)/i
                .test([
                    el.getAttribute('aria-label'),
                    el.getAttribute('title'),
                    el.getAttribute('data-testid')
                ].filter(Boolean).join(' '))
        ).length;

        return {
            labels,
            text: textOf(scope),
            removes,
            images: qs(
                scope,
                'img[src^="blob:"], img[src^="data:image"]'
            ).filter(visible).length,

            uploading: qs(
                scope,
                '[role="progressbar"], [aria-busy="true"],' +
                '[aria-label*="uploading" i]'
            ).some(visible)
        };
    }

    function attachmentsConfirmed(editor, files, before) {
        const after = attachmentSnapshot(editor);

        if (after.uploading) return false;

        const oldLabels = before.labels.map(x => x.toLowerCase());

        const labels = after.labels
            .map(x => x.toLowerCase())
            .filter(x => !oldLabels.includes(x));

        const names = files.every(file => {
            const name = file.name.toLowerCase();

            return labels.some(x => x.includes(name)) ||
                (
                    after.text.toLowerCase().includes(name) &&
                    !before.text.toLowerCase().includes(name)
                );
        });

        return names ||
            after.removes - before.removes >= files.length ||
            (
                files.every(file => file.type.startsWith('image/')) &&
                after.images - before.images >= files.length
            );
    }

    async function uploadFiles(p, files, valid, report, review) {
        if (!files.length) return;

        let editor = editable(p);

        if (!editor) throw Error('Campo de mensagem indisponível.');

        const before = attachmentSnapshot(editor);

        if (before.removes || before.images) {
            throw Error('A aba já contém anexos.');
        }

        report('Carregando ' + files.length + ' arquivo(s)...');

        let input = findUploadInput(editor, files);

        if (!input) {
            const menu = find(p.upload, enabled);

            if (menu) {
                menu.click();

                input = await waitFor(
                    () => findUploadInput(editable(p) || editor, files),
                    4000,
                    valid
                );
            }
        }

        if (!valid()) throw Error('Envio cancelado.');

        if (input) {
            if (input.multiple || files.length === 1) {
                attachToInput(input, files);

            } else {
                for (let i = 0; i < files.length; i++) {
                    editor = editable(p) || editor;

                    const snapshot = attachmentSnapshot(editor);

                    const next = findUploadInput(editor, [files[i]]);

                    if (!next) {
                        throw Error('Campo de upload desapareceu.');
                    }

                    attachToInput(next, [files[i]]);

                    report('Anexo ' + (i + 1) + ' de ' + files.length);

                    const ok = await waitFor(
                        () => attachmentsConfirmed(
                            editable(p) || editor,
                            [files[i]],
                            snapshot
                        ),
                        30000,
                        valid
                    );

                    if (!ok) {
                        throw Error(
                            'Não foi possível confirmar ' + files[i].name
                        );
                    }
                }
            }

        } else if (
            files.every(file => file.type.startsWith('image/'))
        ) {

            pasteImages(editable(p) || editor, files);

        } else {
            throw Error(files.some(isAudioFile33)?p.name+': a aba não apresentou um campo de upload compatível com áudio. Nenhuma mensagem foi enviada.':'Upload automático indisponível.');
        }

        report('Verificando anexos...');

        const confirmed = await waitFor(
            () => attachmentsConfirmed(
                editable(p) || editor,
                files,
                before
            ),
            35000,
            valid
        );

        if (confirmed) {
            await sleep(1500);

            if (
                attachmentsConfirmed(
                    editable(p) || editor,
                    files,
                    before
                )
            ) return;
        }

        if (!await review(files)) {
            throw Error('Anexos não confirmados. Envio cancelado.');
        }
    }

    // ==========================================
    // ABAS AUXILIARES
    // ==========================================

    const roleKey = N + 'worker';

    function startWorker({ hub, token, provider: id }) {
        const p = P[id];
        MultiAIChrome.markWorkerReady();

        const k = type => key(hub, id, type);

        const claimKey = N + 'claim.' + token;
        const captureKey = N + 'capture.' + token;
        const downloadClaim = N + 'downloadClaim.' + token;

        const mediaPrefix = k('media.');

        const active = () => get(k('config'))?.token === token && (!p.custom || !!MultiAICustom.read(get(MultiAICustom.key,[]))[id]);

        let busy = false;
        let downloading = false;
        let badge;

        let lastClaim = MultiAIChrome.pageState.getItem(claimKey);

        function write(
            job, status, text = '', detail = '',
            downloads = [], rich = null, extra = {}
        ) {
            if (
                !active() ||
                get(k('job'))?.id !== job.id
            ) return;

            put(k('result'), {
                token,
                job: job.id,
                status,
                text,
                detail,
                downloads,
                rich,
                time: now(),
                ...extra
            });
        }

        function heartbeat() {
            if (!active()) return;

            put(k('heartbeat'), {
                token,
                time: now(),
                ready: !!editable(p) && !stopControl(p),
                busy: busy || downloading
            });

            if (badge) {
                badge.textContent =
                    'MultiAI · ' + p.name + ' · ' +
                    (
                        busy
                            ? 'processando'
                            : downloading
                                ? 'baixando'
                                : 'conectado'
                    );
            }
        }

        whenBody(() => {
            if (!active()) {
                MultiAIChrome.pageState.removeItem(roleKey);
                return;
            }

            badge = document.createElement('div');

            badge.style.cssText = `
                position:fixed;
                bottom:8px;
                left:8px;
                padding:7px 10px;
                border-radius:8px;
                font:12px system-ui;
                background:#142134;
                color:#dce8fa;
                z-index:2147483647;
                pointer-events:none;
            `;

            document.body.append(badge);

            heartbeat();
        });

        async function requestReview(job, files, valid) {
            write(
                job,
                'review',
                '',
                'Confirme os anexos pelo Hub.',
                [],
                null,
                { files: files.map(file => file.name) }
            );

            const end = now() + REVIEW_TIMEOUT;

            while (valid() && now() < end) {
                const decision = get(k('uploadDecision'));

                if (
                    decision?.job === job.id &&
                    decision?.token === token
                ) {
                    del(k('uploadDecision'));

                    return decision.approved === true;
                }

                await sleep(400);
            }

            return false;
        }

        // ======================================
        // DOWNLOADS
        // ======================================

        async function receiveDownload(request) {
            if (
                !active() ||
                !request ||
                !document.body ||
                downloading ||
                request.token !== token ||
                !validId(request.nonce) ||
                request.nonce === MultiAIChrome.pageState.getItem(downloadClaim)
            ) return;

            const job = get(k('job'));
            const result = get(k('result'));

            if (
                !job ||
                request.job !== job.id ||
                result?.job !== job.id ||
                !result.downloads?.some(file => file.id === request.file)
            ) return;

            MultiAIChrome.pageState.setItem(downloadClaim, request.nonce);

            downloading = true;

            heartbeat();

            const valid = () =>
                active() && get(k('job'))?.id === job.id;

            try {
                const captured = JSON.parse(
                    MultiAIChrome.pageState.getItem(captureKey) || 'null'
                );

                if (!captured || captured.job !== job.id) {
                    throw Error('Referência do arquivo expirou.');
                }

                const file = collectDownloads(
                    p,
                    captured.baseline
                ).find(item => item.id === request.file);

                if (!file || !enabled(file.element)) {
                    throw Error('Arquivo indisponível.');
                }

                if (
                    id === 'gemini' &&
                    file.mode === 'gemini-export'
                ) {

                    await downloadGemini(file.element, valid);

                } else {

                    const el = file.element;

                    const href = el.getAttribute('href') || '';

                    if (
                        el.tagName === 'A' &&
                        /^https?:\/\//i.test(el.href) &&
                        !/^(sandbox:|blob:)/i.test(href) &&
                        !el.hasAttribute('download')
                    ) {
                        await MultiAIChrome.openLink(el.href);

                    } else {

                        el.click();
                    }
                }

                put(k('downloadResult'), {
                    nonce: request.nonce,
                    message: 'Download solicitado: ' + file.name,
                    ok: true
                });

            } catch (error) {
                put(k('downloadResult'), {
                    nonce: request.nonce,
                    message: error.message,
                    ok: false
                });

            } finally {
                downloading = false;
                heartbeat();
            }
        }

        // ======================================
        // RESPOSTAS EM TEMPO REAL
        // ======================================

        async function watchResponse(job, baseline, valid, previous = {}) {
            const started = now();

            const media = createMediaContext(
                mediaPrefix + job.id + '.',
                valid
            );

            let latest = previous.text || '';
            let downloads = previous.downloads || [];
            let rich = previous.rich || null;

            let signature = '';
            let changedAt = now();
            let lastRichCapture = 0;
            let confirmed = !!latest;
            let wasGenerating = false;

            while (
                valid() &&
                now() - started < TIMEOUT
            ) {
                await sleep(POLLING);

                let generating = !!stopControl(p);

                const nodes = freshNodes(p, baseline);

                if (id === 'chatgpt' && nodes.length) {
                    const state = nodes.at(-1)
                        .closest('[data-talvt-turn-state]')
                        ?.getAttribute('data-talvt-turn-state');

                    if (state && state !== 'complete') {
                        generating = true;
                    }
                }

                const next = freshText(
                    p,
                    baseline,
                    job.prompt
                );

                const files = publicDownloads(p, baseline);

                if (now() - lastRichCapture >= 1000) {
                    lastRichCapture = now();

                    try {
                        const captured = captureRich(
                            p,
                            baseline,
                            media
                        );

                        if (captured?.tree?.length) rich = captured;

                    } catch (error) {
                        console.warn(
                            '[MultiAI] Captura visual:',
                            error
                        );
                    }
                }

                const processingImages = media.pending() > 0;

                if (
                    generating ||
                    wasGenerating ||
                    processingImages
                ) {
                    changedAt = now();
                }

                wasGenerating = generating;

                if (generating) confirmed = true;

                const input = editable(p);

                if (input && !norm(textOf(input))) {
                    confirmed = true;
                }

                if (
                    next ||
                    files.length ||
                    rich?.tree?.length
                ) {
                    latest = next || latest;

                    downloads = files;

                    const newSignature = JSON.stringify([
                        latest,
                        downloads.map(file => file.id),
                        rich
                    ]);

                    if (newSignature !== signature) {
                        signature = newSignature;
                        changedAt = now();
                        confirmed = true;
                    }

                    if (generating || processingImages) {

                        write(
                            job,
                            'streaming',
                            latest,
                            processingImages
                                ? 'Carregando imagens...'
                                : 'Recebendo resposta...',
                            downloads,
                            rich
                        );

                    } else {

                        const elapsed = now() - changedAt;

                        if (elapsed >= STABILIZATION) {
                            write(
                                job,
                                'done',
                                latest,
                                'Resposta concluída.',
                                downloads,
                                rich
                            );

                            return;
                        }

                        write(
                            job,
                            'streaming',
                            latest,
                            'Estabilizando: ' +
                                Math.ceil(
                                    (STABILIZATION - elapsed) / 1000
                                ) + 's',
                            downloads,
                            rich
                        );
                    }
                }

                if (!confirmed && now() - started > 60000) {
                    write(
                        job,
                        'uncertain',
                        latest,
                        'Envio não confirmado.',
                        downloads,
                        rich
                    );
                    return;
                }

                if (
                    !latest &&
                    !downloads.length &&
                    !rich?.tree?.length &&
                    !generating &&
                    now() - started > 120000
                ) {
                    write(
                        job,
                        'uncertain',
                        '',
                        'Nenhuma resposta identificada.'
                    );
                    return;
                }
            }

            if (valid()) {
                write(
                    job,
                    'uncertain',
                    latest,
                    'Tempo máximo de captura atingido.',
                    downloads,
                    rich
                );
            }
        }

        // ======================================
        // RECEBER SOLICITAÇÕES
        // ======================================

        async function receive(job) {
            if (
                !active() ||
                busy ||
                downloading ||
                !job ||
                job.token !== token ||
                !validId(job.id) ||
                typeof job.prompt !== 'string'
            ) return;

            const valid = () =>
                active() && get(k('job'))?.id === job.id;

            const previous = get(k('result'));

            if (lastClaim === job.id) {
                if (
                    previous?.job === job.id &&
                    terminal(previous.status)
                ) return;

                let saved;

                try {
                    saved = JSON.parse(
                        MultiAIChrome.pageState.getItem(captureKey) || 'null'
                    );
                } catch {}

                if (saved?.job === job.id && saved.sent) {
                    busy = true;
                    heartbeat();

                    try {
                        await watchResponse(
                            job,
                            saved.baseline,
                            valid,
                            previous || {}
                        );

                    } catch (error) {
                        write(
                            job,
                            'uncertain',
                            previous?.text || '',
                            error.message,
                            previous?.downloads || [],
                            previous?.rich || null
                        );

                    } finally {
                        busy = false;
                        heartbeat();
                    }

                } else {
                    write(
                        job,
                        'uncertain',
                        previous?.text || '',
                        'A aba recarregou antes do envio.'
                    );
                }

                return;
            }

            if (now() - job.time > 120000) {
                lastClaim = job.id;

                MultiAIChrome.pageState.setItem(claimKey, job.id);

                write(job, 'error', '', 'Solicitação expirada.');

                return;
            }

            busy = true;
            lastClaim = job.id;

            MultiAIChrome.pageState.setItem(claimKey, job.id);

            MultiAIChrome.pageState.removeItem(captureKey);

            for (const storageKey of GM_listValues()) {
                if (
                    storageKey.startsWith(mediaPrefix) &&
                    !storageKey.startsWith(
                        mediaPrefix + job.id + '.'
                    )
                ) del(storageKey);
            }

            heartbeat();

            let clicked = false;

            try {
                await MultiAIChrome.flush(); // registra a solicitação antes de editar o site.
                if (!valid()) return;
                write(
                    job,
                    'waiting',
                    '',
                    'Preparando mensagem...'
                );

                let input = await waitFor(
                    () => editable(p),
                    60000,
                    valid
                );

                if (!input) {
                    throw Error(p.custom ? 'Campo de mensagem não identificado com segurança. Confira os seletores da IA personalizada.' : 'Campo não encontrado. Confira o login.');
                }

                if (stopControl(p)) {
                    throw Error('A conversa já está respondendo.');
                }

                if (norm(textOf(input)) || (robustEditor32(p)&&norm(composerText29(input)))) {
                    throw Error('A aba contém um rascunho anterior. Limpe o editor antes de reenviar.');
                }
                if(robustEditor32(p)) {
                    const previousAttachments=attachmentSnapshot(input);
                    if(previousAttachments.removes||previousAttachments.images||previousAttachments.uploading)
                        throw Error('A aba contém anexos anteriores. Confira o editor.');
                }

                let files = [];

                if (job.fileCount > 0) {
                    files = restoreFiles(job.id);

                    if (
                        files.length !== job.fileCount ||
                        files.length > MAX_FILES
                    ) {
                        throw Error('Quantidade inválida de anexos.');
                    }

                    put(k('ack'), {
                        token,
                        job: job.id,
                        time: now()
                    });
                }

                if (robustEditor32(p)) {
                    input = await writePrompt32(p, job.prompt, valid);
                } else {
                    setInput(input, job.prompt);
                    await sleep(400);
                    if (norm(textOf(input)) !== norm(job.prompt)) {
                        throw Error('O site não aceitou o prompt.');
                    }
                }

                if (files.length) {
                    await uploadFiles(
                        p,
                        files,
                        valid,
                        detail => write(
                            job, 'uploading', '', detail
                        ),
                        files => requestReview(job, files, valid)
                    );
                }

                input = editable(p);

                if (!input) throw Error('Campo de mensagem indisponível.');

                if (robustEditor32(p)) {
                    if (!norm(composerText29(input)) && !norm(textOf(input))) {
                        input = await writePrompt32(p, job.prompt, valid);
                    }
                    if (!promptMatches32(input, job.prompt)) {
                        throw Error(p.name+': o texto mudou durante a preparação dos anexos. Nada foi enviado.');
                    }
                } else {
                    if (!norm(textOf(input))) {
                        setInput(input, job.prompt);
                        await sleep(400);
                    }
                    if (norm(textOf(input)) !== norm(job.prompt)) {
                        throw Error('O prompt foi alterado.');
                    }
                }

                let button = await waitFor(() => {
                    const editor = editable(p);

                    if (
                        stopControl(p) ||
                        attachmentSnapshot(editor).uploading
                    ) return null;

                    return sendControl(p, editor);

                }, UPLOAD_TIMEOUT, valid);

                if (!button) {
                    throw Error('Botão de envio indisponível.');
                }

                if (!valid()) return;

                if (robustEditor32(p)) {
                    const fresh = editable(p);
                    if (!promptMatches32(fresh, job.prompt)) {
                        throw Error(p.name+': o editor mudou antes do envio. Nenhuma mensagem foi enviada.');
                    }
                    button = sendControl(p, fresh);
                    if (!button || stopControl(p) || attachmentSnapshot(fresh).uploading) {
                        throw Error(p.name+': o botão de envio mudou. Nenhuma mensagem foi enviada.');
                    }
                }

                const baseline = getBaseline(p);

                MultiAIChrome.pageState.setItem(
                    captureKey,
                    JSON.stringify({
                        job: job.id,
                        baseline,
                        sent: true
                    })
                );

                write(job, 'sending', '', 'Enviando...');

                await MultiAIChrome.flush(); // Persiste a tentativa antes do clique.
                if (!valid()) return;
                clicked = true;

                button.click();

                await watchResponse(job, baseline, valid);

            } catch (error) {
                const result = get(k('result'));

                write(
                    job,
                    clicked ? 'uncertain' : 'error',
                    result?.text || '',
                    error.message,
                    result?.downloads || [],
                    result?.rich || null
                );

            } finally {
                busy = false;
                heartbeat();
            }
        }

        const jobListener = GM_addValueChangeListener(
            k('job'),
            (_k, _old, next) => void receive(next)
        );

        const downloadListener = GM_addValueChangeListener(
            k('downloadRequest'),
            (_k, _old, next) => void receiveDownload(next)
        );

        const timer = setInterval(() => {
            if (!active()) {
                clearInterval(timer);

                GM_removeValueChangeListener(jobListener);
                GM_removeValueChangeListener(downloadListener);

                badge?.remove();

                return;
            }

            heartbeat();

            void receive(get(k('job')));

            void receiveDownload(
                get(k('downloadRequest'))
            );

        }, 2500);

        whenBody(() => {
            void receive(get(k('job')));
        });
    }

    // ==========================================
    // INTERFACE PRINCIPAL
    // ==========================================

    function startLauncher() {
        if (document.getElementById('multiai-hub-host')) return;

        const host = document.createElement('div');

        host.id = 'multiai-hub-host';

        document.body.append(host);

        const root = host.attachShadow({ mode: 'open' });

        root.innerHTML = `

        <style>

            :host {
                all:initial;
                font-family:system-ui,sans-serif;
                color-scheme:dark;
            }

            * { box-sizing:border-box; }
            [hidden] { display:none !important; }

            button,textarea,input { font:inherit; }

            button {
                cursor:pointer;
                padding:9px 13px;
                border:1px solid #353a42;
                border-radius:8px;
                background:#202329;
                color:#e3e6eb;
            }

            button:hover { background:#303640; }

            button:disabled {
                opacity:.4;
                cursor:not-allowed;
            }

            .primary {
                background:#376ee6;
                border-color:#527fee;
                color:white;
                font-weight:600;
            }

            .launcher {
                position:fixed;
                right:18px;
                bottom:100px;
                z-index:2147483646;
                font-weight:650;
                background:#202938;
                padding:11px 16px;
                box-shadow:0 4px 20px #0006;
            }

            .panel {
                position:fixed;
                inset:0;
                z-index:2147483647;
                padding:20px;
                background:#101114;
                color:#e4e6eb;
                display:flex;
                flex-direction:column;
                gap:14px;
                overflow:auto;
            }

            .top,.toolbar,.cardhead,.cardfoot {
                display:flex;
                align-items:center;
                justify-content:space-between;
                flex-wrap:wrap;
                gap:10px;
            }

            .brand {
                font-size:23px;
                font-weight:700;
                letter-spacing:-.7px;
            }

            .version {
                font-size:12px;
                color:#858b96;
                margin-left:7px;
            }

            .compose {
                border:1px solid #30343c;
                border-radius:12px;
                background:#191b20;
                padding:12px;
                display:flex;
                flex-direction:column;
                gap:11px;
            }

            textarea {
                width:100%;
                min-height:100px;
                max-height:35vh;
                border:0;
                outline:none;
                background:transparent;
                color:#f1f2f4;
                padding:8px;
                resize:vertical;
                line-height:1.6;
            }

            .choose,.actions {
                display:flex;
                flex-wrap:wrap;
                gap:9px;
                align-items:center;
            }

            .choose label {
                font-size:13px;
                display:flex;
                align-items:center;
                gap:6px;
                color:#c8ccd4;
                cursor:pointer;
            }

            input { accent-color:#6290ff; }

            .hint,.notice,.detail {
                font-size:12px;
                color:#a1a7b3;
            }

            .attachments {
                display:flex;
                gap:8px;
                flex-wrap:wrap;
            }

            .attachments:empty { display:none; }
            .speech-status34 { display:flex; flex-wrap:wrap; align-items:center; gap:6px 8px; }
            .speech-status34:has(> [hidden]:nth-child(1)):has(> [hidden]:nth-child(2)):has(> [hidden]:nth-child(3)) { display:none; }
            .speech-status34 button { padding:5px 8px; font-size:11px; }
            #mic.recording33 { background:#762b36; border-color:#e66d7b; color:#fff; }
            #audio-targets { display:flex; flex-wrap:wrap; align-items:center; gap:6px 12px; }
            .audio-test33 { display:flex; align-items:center; gap:5px; }
            .attachment.audio33 { width:min(245px,100%); }
            .attachment.audio33 .preview { padding:9px 26px 9px 6px; }
            .attachment.audio33 audio { width:100%; min-width:0; height:38px; }
            .status[data-state="audio-skipped"] { color:#e9bc73; }

            .attachment {
                width:125px;
                position:relative;
                background:#202329;
                border:1px solid #353a42;
                border-radius:9px;
                overflow:hidden;
            }

            .preview {
                height:64px;
                display:flex;
                justify-content:center;
                align-items:center;
                background:#131519;
                color:#88a9e9;
                font-size:22px;
            }

            .preview img {
                width:100%;
                height:100%;
                object-fit:contain;
            }

            .filename {
                padding:6px 7px;
                font-size:11px;
                white-space:nowrap;
                overflow:hidden;
                text-overflow:ellipsis;
            }

            .remove {
                position:absolute;
                right:4px;
                top:4px;
                width:22px;
                height:22px;
                padding:0;
                border-radius:50%;
            }

            .columns {
                display:grid;
                grid-template-columns:
                    repeat(var(--count,4),minmax(0,1fr));
                gap:12px;
                flex:1;
                min-height:300px;
            }

            .columns.six-layout { grid-auto-rows:minmax(380px,auto); flex:none; }
            .columns.six-layout .answer { max-height:60vh; }
            .card {
                min-width:0;
                border:1px solid #30343c;
                border-radius:12px;
                background:#191b20;
                display:flex;
                flex-direction:column;
                overflow:hidden;
            }

            .cardhead {
                padding:15px;
                border-bottom:1px solid #30343c;
            }

            .model {
                font-weight:650;
                font-size:15px;
                display:flex;
                gap:8px;
                align-items:center;
            }

            .dot {
                background:var(--accent);
                width:8px;
                height:8px;
                border-radius:50%;
            }

            .status {
                font-size:11px;
                color:#999faa;
            }

            .status[data-state="done"],
            .status[data-state="ready"] {
                color:#6ed5a2;
            }

            .status[data-state="error"],
            .status[data-state="uncertain"] {
                color:#ffad8b;
            }

            .status[data-state="uploading"],
            .status[data-state="review"] {
                color:#e9bc73;
            }

            .status[data-state="streaming"] {
                color:#91b8ff;
            }

            /* RESPOSTAS FORMATADAS */

            .answer {
                flex:1;
                min-height:150px;
                min-width:0;
                padding:17px;
                overflow:auto;
                overflow-wrap:anywhere;
                font-size:14px;
                line-height:1.7;
                color:#e4e6eb;
            }

            .answer.plain {
                white-space:pre-wrap;
            }

            .answer p { margin:0 0 12px; }

            .answer h1,.answer h2,.answer h3,.answer h4 {
                line-height:1.35;
                margin:18px 0 10px;
                font-weight:650;
            }

            .answer h1 { font-size:24px; }
            .answer h2 { font-size:20px; }
            .answer h3 { font-size:17px; }
            .answer h4 { font-size:15px; }

            .answer ul,.answer ol {
                padding-left:25px;
                margin:8px 0 14px;
            }

            .answer li { margin:4px 0; }

            .answer a {
                color:#91b8ff;
                text-decoration:underline;
            }

            .answer blockquote {
                border-left:3px solid #6486bb;
                padding:8px 12px;
                margin:12px 0;
                background:#222a35;
            }

            .answer hr {
                border:0;
                border-top:1px solid #3b414b;
                margin:18px 0;
            }

            .answer img {
                display:block;
                max-width:100%;
                height:auto;
                max-height:600px;
                object-fit:contain;
                border-radius:9px;
                margin:12px auto;
                cursor:zoom-in;
            }

            .answer figure { margin:12px 0; }

            .answer figcaption {
                font-size:12px;
                color:#a1a7b3;
                text-align:center;
            }

            .answer pre {
                background:#101216;
                border:1px solid #353a42;
                border-radius:8px;
                padding:12px;
                white-space:pre-wrap;
                overflow:auto;
                font:12px/1.6 Consolas,monospace;
            }

            .answer code {
                background:#292e36;
                font:12px/1.6 Consolas,monospace;
                padding:2px 4px;
                border-radius:4px;
            }

            .answer pre code {
                background:transparent;
                padding:0;
            }

            .table-wrap {
                max-width:100%;
                overflow:auto;
                margin:12px 0;
            }

            .answer table {
                width:100%;
                border-collapse:collapse;
                font-size:13px;
            }

            .answer th,.answer td {
                border:1px solid #40444d;
                padding:8px 10px;
                vertical-align:top;
                text-align:left;
            }

            .answer th { background:#2a303a; }

            .answer tr:nth-child(even) {
                background:#20242b;
            }

            .answer math { font-size:1.1em; }

            .answer math[display="block"] {
                display:block;
                overflow:auto;
                margin:15px 0;
            }

            .image-missing {
                display:block;
                padding:12px;
                border:1px dashed #454c59;
                border-radius:8px;
                margin:10px 0;
                font-size:12px;
                color:#a1a7b3;
            }

            .downloads {
                display:flex;
                flex-direction:column;
                gap:7px;
                padding:12px;
                border-top:1px solid #30343c;
            }

            .downloads:empty { display:none; }

            .download-item {
                display:flex;
                align-items:center;
                gap:10px;
                border:1px solid #353a42;
                background:#202329;
                padding:10px;
                border-radius:9px;
            }

            .file-icon {
                min-width:36px;
                height:36px;
                display:grid;
                place-items:center;
                color:#a5c4ed;
                background:#25384a;
                border-radius:7px;
                font-size:12px;
                font-weight:700;
            }

            .file-data {
                flex:1;
                min-width:0;
            }

            .file-title {
                overflow-wrap:anywhere;
                font-size:12px;
            }

            .file-type {
                font-size:10px;
                color:#939aa6;
            }

            .download-button {
                font-size:11px;
                color:#b8d2ff;
            }

            .detail { padding:0 14px 10px; }

            .cardfoot {
                padding:9px 12px;
                border-top:1px solid #30343c;
            }

            .cardfoot { flex-wrap:wrap; }
            .cardfoot button {
                font-size:11px;
                padding:5px 8px;
            }

            .review-box {
                background:#30271d;
                border:1px solid #725a3a;
                padding:11px;
                border-radius:8px;
                color:#efd1a2;
                font-size:12px;
                white-space:pre-wrap;
            }

            .dragover {
                outline:2px dashed #709cf4;
            }

            .lightbox {
                position:fixed;
                inset:0;
                z-index:2147483647;
                background:#000e;
                display:flex;
                align-items:center;
                justify-content:center;
                padding:30px;
            }

            .lightbox img {
                max-width:95vw;
                max-height:90vh;
                object-fit:contain;
                cursor:zoom-out;
            }

            .lightbox button {
                position:absolute;
                right:20px;
                top:20px;
            }

            @media(max-width:1000px) {
                .columns {
                    grid-template-columns:
                        repeat(var(--small-count,2),minmax(0,1fr));
                    flex:none;
                }

                .card { min-height:340px; }
                .answer { max-height:70vh; }
            }

            @media(max-width:600px) {
                .panel { padding:10px; }

                .columns { grid-template-columns:1fr; }
            }

        </style>

        <button class="launcher">MultiAI Hub</button>

        <section class="panel" hidden>

            <div class="top">
                <div class="brand">
                    MultiAI Hub
                    <span class="version">v${VERSION}</span>
                </div>
                <button id="close">×</button>
            </div>

            <div class="compose">

                <textarea
                    id="prompt"
                    placeholder="Envie uma mensagem, dite ou cole imagens..."
                ></textarea>

                <div id="attachments" class="attachments"></div>

                <input id="file-input" type="file" multiple hidden>

                <div class="toolbar">

                    <div class="choose">
                        ${ids.map(id => `
                            <label>
                                <input
                                    type="checkbox"
                                    value="${id}"
                                    ${P[id].custom ? '' : 'checked'}
                                >
                                ${safeName(id)}
                            </label>
                        `).join('')}
                    </div>

                    <div class="actions">
                        <button id="mic" type="button" aria-label="Começar ou parar ditado" aria-pressed="false" title="Dite uma mensagem para todas as IAs selecionadas">🎙 Ditar</button>
                        <button id="mic-cancel" type="button" hidden>Cancelar ditado</button>
                        <button id="attach">📎 Anexar</button>
                        <button id="custom-manage">+ Adicionar / gerenciar IA</button>
                        <button id="connect">Conectar</button>
                        <button id="clear">Limpar</button>
                        <button id="clean-mermaid" hidden>Remover CSS Mermaid</button>

                        <button id="cancel-review" hidden>
                            Cancelar
                        </button>

                        <button id="send" class="primary">
                            Enviar
                        </button>
                    </div>

                </div>

                <div id="file-count" class="hint"></div>
                <div class="speech-status34">
                    <div id="mic-status" class="hint" role="status" hidden></div>
                    <button id="speech-install" type="button" hidden>Instalar português local</button>
                    <button id="speech-online" type="button" hidden>Ditado on-line (opcional)</button>
                </div>
                <div id="audio-targets" class="hint" hidden>
                    <span id="audio-target-label"></span>
                    <label class="audio-test33"><input type="checkbox" id="audio-experimental" value="audio-experimental"> Tentar áudio nas IAs sem suporte confirmado</label>
                </div>

                <div id="review-box" class="review-box" hidden></div>

            </div>

            <div id="notice" class="notice" role="status"></div>

            <div class="columns"></div>

            <div class="lightbox" hidden>
                <button id="close-image">Fechar ×</button>
                <img alt="">
            </div>

        </section>

        `;

        const $ = selector => root.querySelector(selector);

        const panel = $('.panel');
        const prompt = $('#prompt');
        const notice = $('#notice');
        const columns = $('.columns');
        const lightbox = $('.lightbox');

        let hub = get(N + 'extensionHub');

        if (!validId(hub)) {
            hub = uid();

            put(N + 'extensionHub', hub);
        }

        const cards = {};
        const pending = {};
        const connectTasks = {};
        const previews = [];

        let attachments = [];
        let preparing = false;

        // 3.4: ditado universal. Nenhuma gravação é anexada automaticamente.
        // Local por padrão; reconhecimento remoto exige consentimento a cada sessão.
        let recording33=null;
        let audioHint33='';
        let skippedAudio33=new Set();
        let installAvailable34=false;
        let offerOnline34=false;
        const maxDictation34=300;

        function speechClass34(){
            return window.SpeechRecognition||window.webkitSpeechRecognition||null;
        }

        function audioPlan33(files=attachments){
            return audioTargets33(selected(),files,$('#audio-experimental').checked);
        }

        function showAudio33(){
            const r=recording33, mic=$('#mic'),cancel=$('#mic-cancel'),status=$('#mic-status');
            const active=!!r;
            const listening=r?.phase==='listening';
            mic.classList.toggle('recording33',listening);
            mic.setAttribute('aria-pressed',String(listening));
            mic.textContent=listening?'⏹ Parar '+audioClock33((now()-r.started)/1000):
                r?.phase==='checking'?'Verificando...':
                r?.phase==='installing'?'Instalando...':
                r?.phase==='starting'?'🎙 Iniciando...':
                r?.phase==='finishing'?'Finalizando...':'🎙 Ditar';
            mic.disabled=preparing||(active&&!listening)||(!active&&reviews().length>0);
            cancel.hidden=!active;
            status.hidden=!active&&!audioHint33;
            status.textContent=r?.phase==='checking'?'Verificando reconhecimento local em português brasileiro...':
                r?.phase==='installing'?'Instalando o pacote de idioma. O microfone não está ativo.':
                r?.phase==='starting'?'Autorize o microfone no navegador.':
                listening?(r.online?'Ditado on-line':'Ditado local')+' · Fale agora.':
                r?.phase==='finishing'?'Aguardando as últimas palavras...':audioHint33;
            const install=$('#speech-install'),online=$('#speech-online');
            install.hidden=!installAvailable34||active;
            online.hidden=!offerOnline34||active||!speechClass34();
            install.disabled=preparing||active||reviews().length>0;
            online.disabled=preparing||active||reviews().length>0;
            const plan=audioPlan33();
            const targets=$('#audio-targets');
            targets.hidden=!plan.audio;
            if(plan.audio){
                $('#audio-target-label').textContent=(plan.recipients.length?'Arquivo de áudio será enviado a: '+plan.recipients.map(id=>P[id].name).join(', '):'Nenhuma IA selecionada com suporte confirmado a arquivo de áudio.')+
                    (plan.skipped.length?' · Não serão enviadas: '+plan.skipped.map(id=>P[id].name).join(', '):'');
            }else $('#audio-experimental').checked=false;
        }

        function joinSpeech34(base,transcript){
            if(!transcript.trim())return base;
            return base+(base&&!/\s$/.test(base)?'\n':'')+transcript.trim();
        }

        function clearSpeechTimers34(r){
            clearInterval(r.timer);
            clearTimeout(r.finishTimer);
            clearTimeout(r.startTimer);
        }

        function finishSpeech34(r,message=''){
            if(recording33!==r)return;
            clearSpeechTimers34(r);
            // Conserva o último trecho provisório visível, mas exige revisão.
            const spoken=[r.final,r.interim].filter(Boolean).join(' ').trim();
            prompt.value=joinSpeech34(r.original,spoken);
            recording33=null;
            audioHint33=message || (spoken
                ?'Ditado concluído. Revise o texto e clique em Enviar.'
                :'Nenhuma fala reconhecida. Tente novamente.');
            if(r.interim&&spoken)audioHint33+=' Revise especialmente as últimas palavras.';
            renderAttachments();render();
            if(!panel.hidden)prompt.focus();
        }

        function cancelMic33(){
            const r=recording33;
            if(!r)return;
            recording33=null;
            clearSpeechTimers34(r);
            try{r.recognition?.abort();}catch{}
            prompt.value=r.original;
            audioHint33=r.phase==='installing'?'Instalação cancelada no painel; o navegador pode continuar baixando o pacote.':'Ditado cancelado. O texto anterior foi preservado.';
            renderAttachments();render();
        }

        function stopMic33(){
            const r=recording33;
            if(!r||r.phase!=='listening')return;
            r.phase='finishing';
            clearInterval(r.timer);
            try{
                r.recognition.stop();
                if(recording33===r){
                    r.finishTimer=setTimeout(()=>{
                        if(recording33!==r)return;
                        finishSpeech34(r);
                        try{r.recognition.abort();}catch{}
                    },5000);
                }
            }catch{
                finishSpeech34(r,'Ditado finalizado. Confira o texto.');
                try{r.recognition.abort();}catch{}
            }
            render();
        }

        function localSpeechUnavailable34(r,message,canInstall=false){
            if(recording33!==r)return;
            installAvailable34=canInstall;
            offerOnline34=!!speechClass34();
            finishSpeech34(r,message);
        }

        function beginRecognition34(r,Speech){
            if(recording33!==r)return;
            let recognition;
            try{
                recognition=new Speech();
                if(!r.online){
                    if(!('processLocally' in recognition)){
                        localSpeechUnavailable34(r,'Este navegador não expõe reconhecimento local. Use o ditado on-line opcional, ou Win + H no Windows.');
                        return;
                    }
                    recognition.processLocally=true;
                    if(recognition.processLocally!==true){
                        localSpeechUnavailable34(r,'Não foi possível ativar o processamento local do navegador.');
                        return;
                    }
                }else if('processLocally' in recognition)recognition.processLocally=false;
                recognition.lang='pt-BR';
                recognition.continuous=true;
                recognition.interimResults=true;
                recognition.maxAlternatives=1;
                r.recognition=recognition;
                r.phase='starting';
                recognition.onstart=()=>{
                    if(recording33!==r){try{recognition.abort();}catch{}return;}
                    clearTimeout(r.startTimer);
                    r.phase='listening';r.started=now();
                    r.timer=setInterval(()=>{
                        if(recording33!==r)return;
                        if(now()-r.started>=maxDictation34*1000)stopMic33();
                        else showAudio33();
                    },250);
                    render();
                };
                recognition.onresult=event=>{
                    if(recording33!==r)return;
                    const final=[],interim=[];
                    for(const result of Array.from(event.results||[])){
                        const words=String(result[0]?.transcript||'').trim();
                        if(words)(result.isFinal?final:interim).push(words);
                    }
                    r.final=final.join(' ');r.interim=interim.join(' ');
                    prompt.value=joinSpeech34(r.original,[r.final,r.interim].filter(Boolean).join(' '));
                    prompt.scrollTop=prompt.scrollHeight;
                };
                recognition.onerror=event=>{
                    if(recording33!==r)return;
                    const error=String(event.error||'unknown');
                    let message={
                        'not-allowed':'Permissão de microfone negada. Autorize o acesso nas configurações do site.',
                        'service-not-allowed':'O navegador ou o site bloqueou o reconhecedor.',
                        'language-not-supported':'Reconhecimento de português brasileiro indisponível.',
                        'audio-capture':'Não foi possível acessar o microfone.',
                        'no-speech':'Nenhuma fala reconhecida.',
                        'network':'Falha no serviço de reconhecimento de voz.',
                        'aborted':'Ditado interrompido.'
                    }[error]||'Erro no reconhecimento de voz: '+error;
                    if(!r.online){offerOnline34=true;message+=' Você pode tentar o modo on-line explicitamente, ou usar Win + H.';}
                    finishSpeech34(r,message);
                    try{recognition.abort();}catch{}
                };
                recognition.onend=()=>{
                    if(recording33===r)finishSpeech34(r);
                };
                recognition.start();
                if(recording33===r&&r.phase==='starting'){
                    r.startTimer=setTimeout(()=>{
                        if(recording33!==r||r.phase!=='starting')return;
                        finishSpeech34(r,'O microfone não iniciou. Confira a permissão e tente novamente.');
                        try{recognition.abort();}catch{}
                    },60000);
                }
                render();
            }catch(error){
                if(recording33!==r)return;
                if(!r.online)offerOnline34=true;
                finishSpeech34(r,'Não foi possível iniciar o ditado: '+error.message);
                try{recognition?.abort();}catch{}
            }
        }

        function newSpeechState34(phase,online=false){
            const r={phase,online,original:prompt.value,final:'',interim:'',recognition:null,
                timer:null,finishTimer:null,startTimer:null,started:0};
            recording33=r;audioHint33='';renderAttachments();render();return r;
        }

        async function startMic33(){
            if(preparing||recording33||reviews().length)return;
            const Speech=speechClass34();
            if(!Speech){
                audioHint33='Reconhecimento de voz indisponível neste navegador. No Windows, clique no campo e pressione Win + H.';
                offerOnline34=false;installAvailable34=false;render();return;
            }
            const r=newSpeechState34('checking');
            installAvailable34=false;offerOnline34=false;
            try{
                if(typeof Speech.available!=='function'){
                    localSpeechUnavailable34(r,'Reconhecimento de voz local não disponível neste navegador. O ditado on-line é opcional.');
                    return;
                }
                const status=await Speech.available({langs:['pt-BR'],processLocally:true,quality:'dictation'});
                if(recording33!==r)return;
                if(status==='available'){
                    beginRecognition34(r,Speech);
                }else if(status==='downloadable'||status==='downloading'){
                    localSpeechUnavailable34(r,status==='downloading'?'O pacote de português brasileiro está sendo baixado; tente novamente quando concluir.':'Instale o pacote de português brasileiro para ditar localmente.',
                        status==='downloadable'&&typeof Speech.install==='function');
                }else{
                    localSpeechUnavailable34(r,'O pacote de ditado local em português brasileiro não está disponível. Use a opção on-line somente se aceitar o processamento pelo navegador.');
                }
            }catch(error){
                localSpeechUnavailable34(r,'Não foi possível verificar o ditado local: '+error.message);
            }
        }

        function installSpeech34(){
            if(preparing||recording33||!installAvailable34||reviews().length)return;
            const Speech=speechClass34();
            if(!Speech||typeof Speech.install!=='function')return;
            const r=newSpeechState34('installing');
            // Chamada no próprio clique para preservar a ativação do usuário.
            let installing;
            try{installing=Speech.install({langs:['pt-BR'],quality:'dictation',processLocally:true});}
            catch(error){localSpeechUnavailable34(r,'Não foi possível instalar o pacote: '+error.message,true);return;}
            Promise.resolve(installing).then(ok=>{
                if(recording33!==r)return;
                installAvailable34=!ok;
                offerOnline34=!ok;
                finishSpeech34(r,ok?'Pacote de português instalado. Clique em Ditar para começar.':'Não foi possível instalar o pacote de idioma.');
            }).catch(error=>localSpeechUnavailable34(r,'Não foi possível instalar o pacote: '+error.message,true));
        }

        function startOnlineSpeech34(){
            if(preparing||recording33||!offerOnline34||reviews().length)return;
            const Speech=speechClass34();if(!Speech)return;
            if(!confirm('O ditado on-line pode transmitir sua voz para o serviço de reconhecimento do navegador. Nenhuma gravação será anexada às IAs. Autoriza este processamento nesta sessão de ditado?'))return;
            const r=newSpeechState34('starting',true);
            beginRecognition34(r,Speech);
        }

        $('#mic').onclick=()=>{if(recording33?.phase==='listening')stopMic33();else if(!recording33)void startMic33();};
        $('#mic-cancel').onclick=cancelMic33;
        $('#speech-install').onclick=installSpeech34;
        $('#speech-online').onclick=startOnlineSpeech34;
        window.addEventListener('pagehide',()=>{
            const r=recording33;
            if(!r)return;
            recording33=null;clearSpeechTimers34(r);
            try{r.recognition?.abort();}catch{}
        });


        const labels = {
            ready: 'Conectada',
            opening: 'Conectando...',
            login: 'Verificar login',
            offline: 'Desconectada',
            queued: 'Na fila',
            waiting: 'Preparando...',
            uploading: 'Anexando...',
            review: 'Confirmar anexos',
            sending: 'Enviando...',
            streaming: 'Respondendo...',
            done: 'Concluída',
            error: 'Erro',
            uncertain: 'Verificar aba',
            cancelled: 'Cancelada',
            'audio-skipped': 'Áudio não enviado'
        };

        // ======================================
        // IMAGENS AMPLIADAS
        // ======================================

        function showImage(src, alt) {
            const img = lightbox.querySelector('img');

            img.src = src;
            img.alt = alt || 'Imagem da resposta';

            lightbox.hidden = false;
        }

        function closeImage() {
            lightbox.hidden = true;

            lightbox.querySelector('img').removeAttribute('src');
        }

        $('#close-image').onclick = closeImage;

        lightbox.onclick = event => {
            if (
                event.target === lightbox ||
                event.target.tagName === 'IMG'
            ) closeImage();
        };

        root.addEventListener('keydown', event => {
            if (event.key === 'Escape') closeImage();
        });

        // ======================================
        // RENDERIZAÇÃO DAS RESPOSTAS — V2.3
        // ======================================

        function renderRichNode(node, allowedPrefix) {
            if (typeof node === 'string') {
                return document.createTextNode(node);
            }

            if (!node || typeof node !== 'object') {
                return document.createTextNode('');
            }

            if (node.t === 'map27') return renderMap27(node, child => renderRichNode(child, allowedPrefix));
            if (node.t === 'svg26') return renderSvg26(node);
            if (node.t === 'mermaid31') return renderMermaid31(String(node.source||'').slice(0,50000));
            if (node.t === 'range26') return renderRange26(node, allowedPrefix);
            if (node.t === 'image') {
                const data = node.ref &&
                    node.ref.startsWith(allowedPrefix)
                    ? readMedia(node.ref)
                    : '';

                const src = rasterData(data)
                    ? data
                    : safeUrl(node.url, true);

                function unavailable() {
                    const box = document.createElement('span');

                    box.className = 'image-missing';

                    box.textContent = node.pending
                        ? 'Carregando imagem...'
                        : 'Imagem disponível na aba original: ' +
                            (node.alt || 'Imagem');

                    return box;
                }

                if (!src) return unavailable();

                const img = document.createElement('img');

                img.src = src;
                img.alt = node.alt || 'Imagem da resposta';
                img.loading = 'lazy';
                img.referrerPolicy = 'no-referrer';

                img.onclick = () => {
                    showImage(img.src, img.alt);
                };

                img.onerror = () => {
                    img.replaceWith(unavailable());
                };

                return img;
            }

            if (node.math && MATH_TAGS.has(node.t)) {
                const el = document.createElementNS(MATH_NS, node.t);

                for (const attr of [
                    'display', 'mathvariant', 'stretchy',
                    'fence', 'separator', 'accent',
                    'rowspan', 'columnspan'
                ]) {
                    if (node.a?.[attr] !== undefined) {
                        el.setAttribute(
                            attr,
                            String(node.a[attr]).slice(0, 40)
                        );
                    }
                }

                for (const child of node.c || []) {
                    el.append(renderRichNode(child, allowedPrefix));
                }

                return el;
            }

            const tag = HTML_TAGS.has(node.t)
                ? node.t
                : 'div';

            const el = document.createElement(tag);
            if (COMPONENTS26.has(node.a?.widget26)) el.classList.add('widget26-' + node.a.widget26);

            if (tag === 'a') {
                const href = safeUrl(node.a?.href);

                if (href) {
                    el.href = href;
                    el.target = '_blank';
                    el.rel = 'noopener noreferrer';
                }
            }

            if (['td', 'th'].includes(tag)) {
                for (const attr of ['rowspan', 'colspan']) {
                    const value = Number(node.a?.[attr]);

                    if (value > 1 && value <= 100) {
                        el.setAttribute(attr, value);
                    }
                }
            }

            if (tag === 'ol' && node.a?.start > 0) {
                el.start = node.a.start;
            }

            for (const child of node.c || []) {
                el.append(renderRichNode(child, allowedPrefix));
            }

            if (tag === 'pre') return previewCode27(el);

            if (tag === 'table') {
                const wrap = document.createElement('div');

                wrap.className = 'table-wrap';

                wrap.append(el);

                return wrap;
            }

            return el;
        }

        function renderAnswer(id, result, job) {
            const card = cards[id];

            const plain = result?.text || '';
            const rich = result?.rich;
            const files = result?.downloads || [];

            const signature = JSON.stringify([
                job?.id,
                plain,
                rich,
                files.length
            ]);

            if (card.answerSignature === signature) return;

            card.answerSignature = signature;

            const answer = card.answer;

            const atBottom =
                answer.scrollHeight -
                answer.scrollTop -
                answer.clientHeight < 50;

            answer.replaceChildren();

            answer.classList.remove('plain');

            if (
                job &&
                Array.isArray(rich?.tree) &&
                rich.tree.length
            ) {
                const allowedPrefix = key(
                    hub,
                    id,
                    'media.' + job.id + '.'
                );

                // Se foram capturadas apenas imagens,
                // exibe primeiro todo o texto da IA.

                const missingText =
                    plain &&
                    textCoverage25(plain, rich.tree) < 0.7;

                if (missingText && rich.textLength < 60) {
                    const text = document.createElement('div');

                    text.style.whiteSpace = 'pre-wrap';
                    text.textContent = plain;

                    answer.append(text);
                }

                for (const node of rich.tree) {
                    answer.append(
                        renderRichNode(node, allowedPrefix)
                    );
                }

                // Se uma parte do texto estiver faltando,
                // mantém o texto integral visível.

                if (missingText && rich.textLength >= 60) {
                    const details = document.createElement('details');

                    details.open = true;

                    const summary = document.createElement('summary');
                    summary.textContent = 'Texto integral da resposta';

                    const text = document.createElement('div');

                    text.style.whiteSpace = 'pre-wrap';
                    text.textContent = plain;

                    details.append(summary, text);

                    answer.append(details);
                }

            } else {

                answer.classList.add('plain');

                answer.textContent = plain ||
                    (
                        files.length
                            ? 'Arquivo disponível para download.'
                            : job
                                ? 'Aguardando resposta...'
                                : 'A resposta aparecerá aqui.'
                    );
            }

            if (atBottom) {
                answer.scrollTop = answer.scrollHeight;
            }
        }

        // ======================================
        // ESCOLHA DAS IAs
        // ======================================

        try {
            const persisted = get(N + 'selectedProviders41', null);
            const saved = Array.isArray(persisted) ? persisted :
                JSON.parse(MultiAIChrome.pageState.getItem(N + 'selected') || 'null');

            if (Array.isArray(saved)) {
                if (!Array.isArray(persisted) && !MultiAIChrome.pageState.getItem(N + 'providers28') &&
                    ['chatgpt','gemini','deepseek','claude'].every(id => saved.includes(id))) {
                    for (const id of ['grok']) if (!saved.includes(id)) saved.push(id);
                }
                for (
                    const el of qs(
                        root,
                        '.choose input[type="checkbox"]'
                    )
                ) {
                    el.checked = saved.includes(el.value);
                }
            }
            MultiAIChrome.pageState.setItem(N + 'providers28','1');
            for(const id of ids) if(P[id].custom) MultiAIChrome.pageState.setItem(N+'seen.'+id,'1');

        } catch {}

        function selected() {
            return qs(
                root,
                '.choose input[type="checkbox"]:checked'
            ).map(el => el.value).filter(id => ids.includes(id));
        }

        // ======================================
        // ANEXOS DO USUÁRIO
        // ======================================

        function totalSize() {
            return attachments.reduce(
                (sum, file) => sum + file.size,
                0
            );
        }

        function addFiles(files) {
            if (preparing || recording33) {
                if(recording33)notice.textContent='Finalize ou cancele o ditado antes de adicionar arquivos.';
                return;
            }

            const rejected = [];

            for (const file of files) {
                if (attachments.length >= MAX_FILES) {
                    rejected.push(file.name + ': limite de quantidade');
                    continue;
                }

                if (
                    totalSize() + file.size >
                    MAX_TOTAL_MB * 1024 * 1024
                ) {
                    rejected.push(file.name + ': limite de tamanho');
                    continue;
                }

                if (
                    attachments.some(old =>
                        old.name === file.name &&
                        old.size === file.size &&
                        old.lastModified === file.lastModified
                    )
                ) continue;

                attachments.push(file);
            }

            renderAttachments();
            render();

            if (rejected.length) {
                notice.textContent = rejected.join('; ');
            }
        }

        function renderAttachments() {
            while (previews.length) {
                URL.revokeObjectURL(previews.pop());
            }

            const container = $('#attachments');

            container.replaceChildren();

            attachments.forEach((file, index) => {
                const item = document.createElement('div');

                item.className = 'attachment';

                const preview = document.createElement('div');

                preview.className = 'preview';

                if (file.type.startsWith('image/')) {
                    const img = document.createElement('img');

                    const url = URL.createObjectURL(file);

                    previews.push(url);

                    img.src = url;
                    img.alt = file.name;

                    preview.append(img);

                } else if(isAudioFile33(file)) {
                    item.classList.add('audio33');
                    const audio=document.createElement('audio');
                    const url=URL.createObjectURL(file);
                    previews.push(url);
                    audio.src=url;
                    audio.controls=true;
                    audio.preload='metadata';
                    audio.setAttribute('aria-label','Ouvir '+file.name);
                    preview.append(audio);
                } else {
                    preview.textContent = fileIcon(file.name);
                }

                const filename = document.createElement('div');

                filename.className = 'filename';
                filename.textContent = file.name;
                filename.title = file.name + ' · ' + mb(file.size);

                const remove = document.createElement('button');

                remove.className = 'remove';
                remove.textContent = '×';
                remove.disabled = preparing || !!recording33;

                remove.onclick = () => {
                    if (preparing || recording33) return;

                    attachments.splice(index, 1);
                    if(!attachments.some(isAudioFile33))audioHint33='';

                    renderAttachments();
                    render();
                };

                item.append(preview, filename, remove);

                container.append(item);
            });

            $('#file-count').textContent =
                attachments.length + '/' + MAX_FILES +
                ' anexos · ' +
                mb(totalSize()) + ' / ' +
                MAX_TOTAL_MB + ' MB · Ctrl + Enter';
        }

        $('#attach').onclick = () => {
            if (!preparing && !recording33) $('#file-input').click();
        };

        $('#file-input').addEventListener('change', event => {
            addFiles([...event.target.files]);
            event.target.value = '';
        });

        panel.addEventListener('paste', event => {
            if (preparing || recording33 || panel.hidden) return;

            const clipboard = event.clipboardData;

            if (!clipboard) return;

            let files = [...clipboard.files];

            if (!files.length) {
                files = [...clipboard.items]
                    .filter(item => item.kind === 'file')
                    .map(item => item.getAsFile())
                    .filter(Boolean);
            }

            if (!files.length) return;

            event.preventDefault();
            event.stopPropagation();

            files = files.map((file, index) => {
                if (!file.type.startsWith('image/')) return file;

                const extension = file.type
                    .split('/')
                    .at(-1)
                    .replace('jpeg', 'jpg')
                    .replace('svg+xml', 'svg');

                return new File(
                    [file],
                    'imagem-' + now() + '-' + index + '.' + extension,
                    {
                        type: file.type,
                        lastModified: now()
                    }
                );
            });

            addFiles(files);

        }, true);

        panel.addEventListener('dragover', event => {
            if (
                !event.dataTransfer ||
                ![...event.dataTransfer.types].includes('Files')
            ) return;

            event.preventDefault();

            $('.compose').classList.add('dragover');
        });

        panel.addEventListener('dragleave', event => {
            if (!panel.contains(event.relatedTarget)) {
                $('.compose').classList.remove('dragover');
            }
        });

        panel.addEventListener('drop', event => {
            const files = [...(event.dataTransfer?.files || [])];

            if (!files.length) return;

            event.preventDefault();
            event.stopPropagation();

            $('.compose').classList.remove('dragover');

            addFiles(files);
        });

        // ======================================
        // CONEXÕES E ESTADOS
        // ======================================

        function config(id) {
            return get(key(hub, id, 'config'));
        }

        function heartbeat(id) {
            const c = config(id);
            const h = get(key(hub, id, 'heartbeat'));

            return c && h?.token === c.token &&
                now() - h.time < 90000
                ? h
                : null;
        }

        function jobOf(id) {
            const c = config(id);
            const job = get(key(hub, id, 'job'));

            return c && job?.token === c.token ? job : null;
        }

        function resultOf(id) {
            const job = jobOf(id);
            const result = get(key(hub, id, 'result'));

            return job &&
                result?.token === job.token &&
                result.job === job.id
                ? result
                : null;
        }

        function isBusy(id) {
            const job = jobOf(id);
            const result = resultOf(id);

            if (heartbeat(id)?.busy) return true;

            if (result && terminal(result.status)) return false;

            if (!job) return false;

            return now() - job.time < 1800000 &&
                (
                    !!heartbeat(id) ||
                    now() - job.time < 120000
                );
        }

        function clearMedia(id) {
            deletePrefix(key(hub, id, 'media.'));
        }

        async function connect(id, force = false) {
            if (connectTasks[id]) return connectTasks[id];
            let createdToken = null;
            const task = (async () => {
                const current = config(id)?.token;
                if (!force && current) {
                    const recovered = await MultiAIChrome.ensureWorker(id, hub, current);
                    if (!recovered.missing) {
                        pending[id] = 0;
                        return true;
                    }
                }

                const token = createdToken = uid();
                put(key(hub, id, 'config'), { token, time: now() });
                for (const type of [
                    'job', 'result', 'heartbeat', 'ack',
                    'uploadDecision', 'downloadRequest', 'downloadResult'
                ]) del(key(hub, id, type));
                clearMedia(id);
                pending[id] = now();
                await MultiAIChrome.openWorker(id, hub, token);
                return true;
            })().catch(error => {
                if (createdToken) {
                    pending[id] = 0;
                    if (config(id)?.token === createdToken) del(key(hub, id, 'config'));
                }
                notice.textContent = 'Erro ao conectar ' + P[id].name + ': ' + error.message;
                return false;
            }).finally(() => {
                delete connectTasks[id];
                render();
            });
            connectTasks[id] = task;
            return task;
        }

        // ======================================
        // CONFIRMAÇÃO DOS ANEXOS
        // ======================================

        function reviews() {
            return ids.filter(id =>
                resultOf(id)?.status === 'review' &&
                isBusy(id)
            );
        }

        function answerReviews(approved) {
            const list = reviews();

            if (!list.length) return;

            if (
                approved &&
                !confirm(
                    'Confirma que todos os anexos estão presentes ' +
                    'e carregados em ' +
                    list.map(id => P[id].name).join(', ') +
                    '?'
                )
            ) return;

            for (const id of list) {
                const job = jobOf(id);

                if (!job) continue;

                put(key(hub, id, 'uploadDecision'), {
                    token: job.token,
                    job: job.id,
                    approved,
                    time: now()
                });
            }

            notice.textContent = approved
                ? 'Envio confirmado.'
                : 'Envios pendentes cancelados.';

            render();
        }

        // ======================================
        // DOWNLOADS NO HUB
        // ======================================

        function requestDownload(id, file) {
            const job = jobOf(id);

            if (!job || !heartbeat(id)) {
                notice.textContent =
                    P[id].name + ': aba auxiliar desconectada.';
                return;
            }

            put(key(hub, id, 'downloadRequest'), {
                nonce: uid(),
                token: job.token,
                job: job.id,
                file: file.id,
                time: now()
            });

            notice.textContent =
                'Solicitando download de ' + file.name + '...';
        }

        function renderDownloads(id, files) {
            const card = cards[id];

            const signature = JSON.stringify([
                jobOf(id)?.id,
                files
            ]);

            if (card.downloadSignature === signature) return;

            card.downloadSignature = signature;

            card.downloads.replaceChildren();

            for (const file of files) {
                const item = document.createElement('div');
                item.className = 'download-item';

                const icon = document.createElement('div');
                icon.className = 'file-icon';
                icon.textContent = fileIcon(file.name);

                const data = document.createElement('div');
                data.className = 'file-data';

                const title = document.createElement('div');
                title.className = 'file-title';
                title.textContent = file.name;

                const type = document.createElement('div');
                type.className = 'file-type';
                type.textContent = file.type;

                data.append(title, type);

                const button = document.createElement('button');
                button.className = 'download-button';
                button.textContent = '↓ Baixar';

                button.onclick = () => requestDownload(id, file);

                item.append(icon, data, button);

                card.downloads.append(item);
            }
        }

        // ======================================
        // CARTÕES
        // ======================================

        for (const id of ids) {
            const card = document.createElement('article');

            card.className = 'card';

            card.style.setProperty('--accent', P[id].color);

            card.innerHTML = `
                <div class="cardhead">
                    <div class="model">
                        <span class="dot"></span>
                        ${safeName(id)}
                    </div>
                    <span class="status"></span>
                </div>

                <div class="answer"></div>
                <div class="downloads"></div>
                <div class="detail"></div>

                <div class="cardfoot">
                    <button class="copy">Copiar</button>
                    <button class="focus-worker" title="Abrir a conversa vinculada">Abrir aba</button>
                    <button class="reconnect" title="Recuperar a aba existente">Reconectar</button>
                    <button class="new-chat" title="Abrir outra conversa e substituir o resultado no Hub">Nova conversa</button>
                </div>
            `;

            columns.append(card);

            cards[id] = {
                card,
                status: card.querySelector('.status'),
                answer: card.querySelector('.answer'),
                downloads: card.querySelector('.downloads'),
                detail: card.querySelector('.detail'),
                copy: card.querySelector('.copy'),
                reconnect: card.querySelector('.reconnect'),
                focusWorker: card.querySelector('.focus-worker'),
                newChat: card.querySelector('.new-chat'),
                answerSignature: null,
                downloadSignature: null
            };

            cards[id].copy.onclick = async () => {
                if(skippedAudio33.has(id)&&!isBusy(id))return;
                const result = resultOf(id);

                const value=copyResponse32(result);
                if (value) {
                    try {
                        await GM_setClipboard(value);
                        notice.textContent = 'Resposta de ' + P[id].name + ' copiada.';
                    } catch (error) { notice.textContent = error.message; }
                }
            };

            cards[id].focusWorker.onclick = async () => {
                try {
                    const token=config(id)?.token;
                    if(!token)throw Error('Conecte a IA primeiro.');
                    await MultiAIChrome.focusWorker(id,hub,token);
                } catch(error){notice.textContent=error.message;}
            };
            cards[id].reconnect.onclick = async () => {
                if (preparing || isBusy(id)) return;
                const ok=await connect(id);
                if(ok!==false)notice.textContent=P[id].name+': conexão verificada.';
                render();
            };
            cards[id].newChat.onclick = () => {
                if (preparing || isBusy(id) || connectTasks[id]) return;

                if (
                    config(id) &&
                    !confirm(
                        'Abrir uma nova conversa em ' + P[id].name +
                        '? O resultado atual será removido do Hub; a conversa antiga ficará no site. Confira envios incertos antes de continuar.'
                    )
                ) return;

                connect(id, true);

                render();
            };

            for (const type of [
                'heartbeat', 'result', 'config', 'job'
            ]) {
                GM_addValueChangeListener(
                    key(hub, id, type),
                    () => {
                        if (!panel.hidden) render();
                    }
                );
            }

            GM_addValueChangeListener(
                key(hub, id, 'downloadResult'),
                (_key, _old, result) => {
                    if (result) {
                        notice.textContent =
                            P[id].name + ': ' + result.message;
                    }
                }
            );
        }

        // ======================================
        // COLUNAS DINÂMICAS
        // ======================================

        function updateColumns() {
            const list = selected();
            const count = Math.max(1, list.length);

            columns.style.setProperty('--count', count > 4 ? 3 : count);
            columns.classList.toggle('six-layout', count > 4);

            columns.style.setProperty(
                '--small-count',
                Math.min(2, count)
            );

            columns.hidden = list.length === 0;

            for (const id of ids) {
                cards[id].card.hidden = !list.includes(id);
            }

            const serialized=JSON.stringify(list);
            if(JSON.stringify(get(N+'selectedProviders41',null))!==serialized)
                put(N+'selectedProviders41',list);
            if(MultiAIChrome.pageState.getItem(N+'selected')!==serialized)
                MultiAIChrome.pageState.setItem(N+'selected',serialized);
        }

        // ======================================
        // ATUALIZAÇÃO DO HUB
        // ======================================

        function render() {
            updateColumns();

            for (const id of ids) {
                const card = cards[id];

                if (card.card.hidden) continue;
                if(skippedAudio33.has(id)&&!isBusy(id)){
                    card.status.textContent=labels['audio-skipped'];
                    card.status.dataset.state='audio-skipped';
                    renderAnswer(id,{text:'Envio ignorado: suporte a anexos de áudio não confirmado.'},null);
                    renderDownloads(id,[]);
                    card.detail.textContent='Selecione a opção de teste para tentar nesta IA.';
                    card.detail.hidden=false;
                    card.copy.disabled=true;
                    card.reconnect.disabled=preparing || !!connectTasks[id];
                    card.focusWorker.disabled=!config(id)?.token;
                    card.newChat.disabled=preparing || !!connectTasks[id];
                    continue;
                }

                const hb = heartbeat(id);
                const job = jobOf(id);
                const result = resultOf(id);

                const connecting =
                    pending[id] &&
                    now() - pending[id] < 30000;

                const stale =
                    job &&
                    !isBusy(id) &&
                    (!result || !terminal(result.status));

                const state = stale
                    ? 'uncertain'
                    : result?.status ||
                        (
                            job
                                ? 'queued'
                                : hb
                                    ? hb.ready
                                        ? 'ready'
                                        : 'login'
                                    : connecting
                                        ? 'opening'
                                        : 'offline'
                        );

                card.status.textContent = labels[state] || state;

                card.status.dataset.state = state;

                renderAnswer(id, result, job);

                renderDownloads(id, result?.downloads || []);

                const disconnected=!!config(id)&&!hb&&!connecting;
                card.detail.textContent = stale
                    ? 'A aba deixou de responder. Confira o site antes de reenviar.'
                    : [result?.detail,disconnected?'Aba desconectada; use Reconectar ou Abrir aba.':''].filter(Boolean).join(' · ');

                card.detail.hidden = !card.detail.textContent;

                card.copy.disabled = !result?.text && !result?.rich?.tree?.length;

                card.reconnect.disabled = preparing || isBusy(id) || !!connectTasks[id];
                card.newChat.disabled = preparing || isBusy(id) || !!connectTasks[id];
                card.focusWorker.disabled = !config(id)?.token;
            }

            const review = reviews();

            $('#review-box').hidden = !review.length;

            $('#cancel-review').hidden = !review.length;

            if (review.length) {

                $('#review-box').textContent =
                    'Confira os anexos antes de confirmar:\n' +
                    review.map(id =>
                        P[id].name + ': ' +
                        (resultOf(id)?.files || []).join(', ')
                    ).join('\n');

                $('#send').textContent = 'Confirmar e enviar';

                const batches = new Set(
                    review.map(id => jobOf(id)?.id)
                );

                const waitingOther = ids.some(id => {
                    const job = jobOf(id);
                    const result = resultOf(id);

                    return job &&
                        batches.has(job.id) &&
                        isBusy(id) &&
                        (
                            !result ||
                            ['queued', 'waiting', 'uploading']
                                .includes(result.status)
                        );
                });

                $('#send').disabled =
                    preparing || !!recording33 || waitingOther;

            } else {

                $('#send').textContent =
                    preparing ? 'Preparando...' : 'Enviar';

                $('#send').disabled =
                    preparing || !!recording33 ||
                    (!prompt.value.trim() && !attachments.length) ||
                    !audioPlan33().recipients.length ||
                    selected().some(isBusy);
            }

            $('#attach').disabled =
                preparing || !!recording33 ||
                attachments.length >= MAX_FILES;

            $('#connect').disabled = preparing || !!recording33;
            $('#clear').disabled = preparing || !!recording33;
            showAudio33();
            $('#clean-mermaid').hidden = !cleanupMermaidCss32(prompt.value).removed;
            $('#clean-mermaid').disabled = preparing || !!recording33 || selected().some(isBusy);
            for (const el of qs(root, '.choose input[type="checkbox"]')) el.disabled = preparing;
            prompt.disabled = preparing;
            prompt.readOnly = !!recording33;
        }

        // ======================================
        // ENVIO SIMULTÂNEO
        // ======================================

        async function submit() {
            if (preparing || recording33) return;

            if (reviews().length) {
                if (!$('#send').disabled) {
                    answerReviews(true);
                }
                return;
            }

            const files = [...attachments];
            const plan=audioPlan33(files);
            const list=plan.recipients;
            const value=audioPrompt33(prompt.value,files);
            if(!list.length&&plan.audio){
                notice.textContent='Nenhuma IA selecionada com suporte confirmado a áudio.';
                return;
            }

            if (
                !value ||
                !list.length ||
                list.some(isBusy)
            ) return;

            if(files.length && list.some(id=>P[id].custom)){notice.textContent='IAs personalizadas ainda não suportam anexos. Desmarque-as para enviar arquivos.';return;}
            const batch = uid();

            preparing = true;

            render();
            renderAttachments();

            let dispatched = false;

            try {
                const connections = await Promise.all(list.map(id => connect(id)));
                if (connections.includes(false)) throw Error('Não foi possível abrir uma das abas. Reconecte e tente novamente.');

                const recipients = list.map(id => {
                    const c = config(id);

                    if (!c) {
                        throw Error(
                            'Não foi possível conectar ' + P[id].name
                        );
                    }

                    return {
                        id,
                        token: c.token
                    };
                });

                if (files.length) {
                    notice.textContent = 'Preparando anexos...';

                    await storeFiles(
                        batch,
                        files,
                        hub,
                        recipients
                    );
                }

                await MultiAIChrome.flush();

                for (const recipient of recipients) {
                    if (
                        config(recipient.id)?.token !== recipient.token
                    ) {
                        throw Error('Conexão modificada durante o preparo.');
                    }
                }

                for (const recipient of recipients) {
                    const id = recipient.id;

                    clearMedia(id);

                    for (const type of [
                        'result', 'ack', 'uploadDecision',
                        'downloadRequest', 'downloadResult'
                    ]) {
                        del(key(hub, id, type));
                    }

                    put(key(hub, id, 'job'), {
                        id: batch,
                        token: recipient.token,
                        prompt: value,
                        fileCount: files.length,
                        time: now()
                    });

                    dispatched = true;
                }

                await MultiAIChrome.flush();
                skippedAudio33=new Set(plan.skipped);
                notice.textContent =
                    'Enviado para ' +
                    list.map(id => P[id].name).join(', ') +
                    '.' + (plan.skipped.length?' Áudio não enviado a '+plan.skipped.map(id=>P[id].name).join(', ')+'.':'');
                audioHint33='';
                $('#audio-experimental').checked=false;
                attachments = [];

            } catch (error) {

                if (!dispatched) {
                    try { deletePrefix(filePrefix(batch)); } catch {}
                }

                notice.textContent = 'Erro: ' + error.message;

            } finally {

                preparing = false;

                renderAttachments();

                render();
            }
        }

        // ======================================
        // EVENTOS
        // ======================================

        function open() {
            panel.hidden = false;

            render();

            prompt.focus();
        }

        $('.launcher').onclick = open;

        $('#close').onclick = () => {
            if(recording33)cancelMic33();
            closeImage();
            panel.hidden = true;
        };

        $('#send').onclick = () => void submit();

        $('#cancel-review').onclick = () => {
            answerReviews(false);
        };

        $('#custom-manage').onclick = () => {
            if(preparing || recording33 || ids.some(isBusy)) {notice.textContent='Aguarde o fim dos envios.';return;}
            chrome.tabs.create({url:chrome.runtime.getURL('custom.html')});
        };
        $('#connect').onclick = () => {
            if (!selected().length) {

                notice.textContent =
                    'Selecione pelo menos uma IA.';

                return;
            }

            selected().forEach(id => connect(id));

            notice.textContent =
                'Conectando as IAs selecionadas...';

            render();
        };

        $('#clean-mermaid').onclick = () => {
            if(preparing || recording33 || selected().some(isBusy))return;
            const cleaned=cleanupMermaidCss32(prompt.value);
            if(!cleaned.removed)return;
            prompt.value=cleaned.text;
            notice.textContent=cleaned.removed+' caracteres de CSS gerado pelo Mermaid removidos. Confira o prompt antes do envio.';
            render();
            prompt.focus();
        };

        $('#clear').onclick = () => {
            if (preparing || recording33 || ids.some(isBusy)) {

                notice.textContent =
                    'Aguarde as solicitações terminarem.';

                return;
            }

            cleanupFiles(hub);

            for (const id of selected()) {
                for (const type of [
                    'job', 'result', 'ack', 'uploadDecision',
                    'downloadRequest', 'downloadResult'
                ]) {
                    del(key(hub, id, type));
                }

                clearMedia(id);
            }

            prompt.value = '';
            attachments = [];
            skippedAudio33.clear();
            audioHint33='';
            installAvailable34=false;
            offerOnline34=false;
            $('#audio-experimental').checked=false;

            notice.textContent = 'Painel limpo.';

            renderAttachments();
            render();
        };

        prompt.addEventListener('keydown', event => {
            if (
                event.key === 'Enter' &&
                (event.ctrlKey || event.metaKey)
            ) {
                event.preventDefault();

                if (!$('#send').disabled) void submit();
            }
        });

        root.addEventListener('input', render);
        root.addEventListener('change', render);

        if (MultiAIChrome.hubPage) {
            $('.launcher').hidden = true;
            $('#close').hidden = true;
            document.getElementById('boot')?.remove();
            open();
            try { globalThis.MultiAIUpdatesUI?.mount(root); } catch (e) { console.warn('[MultiAI] Atualizações:', e); }
        }

        setInterval(() => {
            if (!panel.hidden) render();
        }, 1500);

        setInterval(() => {
            if (!preparing) cleanupFiles(hub);
        }, 15000);

        cleanupFiles(hub);

        renderAttachments();
        render();
    }

    // ==========================================
    // INICIALIZAÇÃO
    // ==========================================

    // ===== MultiAI Hub 2.4: captura independente de imagens =====
    const originalCaptureRich = captureRich;
    const originalMediaContext = createMediaContext;

    function imageKey24(el) {
        return el.tagName === 'CANVAS'
            ? 'canvas:' + hashString(canvasImage(el))
            : imageFingerprint(el);
    }

    function usableImage24(el) {
        if (el.closest('.mapboxgl-map')) return false;
        if (!el.isConnected || el.closest(USER_SELECTOR) ||
            el.closest('nav, aside, [role="navigation"], form') ||
            el.matches('.sparkle-image, .mavatar-image')) return false;
        if (el.tagName === 'CANVAS') {
            return el.width >= 100 && el.height >= 100 && visible(el);
        }
        if (!imageSource(el)) return false;
        if (provider === 'gemini' && geminiArtifact35(el)) return visible(el);
        const w = el.naturalWidth || el.width || 0;
        const h = el.naturalHeight || el.height || 0;
        return (w >= 100 && h >= 100) || (!el.complete && visible(el));
    }

    function independentImages24(p, baseline) {
        const old = new Set((baseline || [])
            .filter(x => x.kind === 'image').map(x => x.signature));
        const roots = responseRoots(p, baseline);
        const candidates = new Set();
        for (const root of roots) {
            for (const el of qs(root, 'img, canvas')) {
                if (usableImage24(el) && (p !== P.gemini || freshGeminiArtifact35(el, baseline))) candidates.add(el);
            }
        }
        for (const selector of p.images) {
            for (const el of qs(document, selector)) {
                if (usableImage24(el) &&
                    (p !== P.gemini || freshGeminiArtifact35(el, baseline)) &&
                    (!old.has(imageFingerprint(el)) ||
                     roots.some(r => r.contains(el)))) candidates.add(el);
            }
        }
        return [...candidates].sort((a,b) =>
            a === b ? 0 : a.compareDocumentPosition(b) &
                Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);
    }

    async function blobData24(source) {
        try {
            const url = new URL(source, location.href);
            if (url.protocol !== 'blob:' || url.origin !== location.origin) return '';
            const response = await fetch(url.href);
            if (!response.ok) return '';
            const blob = await response.blob();
            if (!blob.size || blob.size > 40 * 1024 * 1024) return '';
            if (blob.size <= MAX_IMAGE_MB * 1024 * 1024) {
                const data = await readDataURL(blob);
                if (rasterData(data)) return data;
            }
            const bitmap = await createImageBitmap(blob);
            try {
                const scale = Math.min(1, MAX_IMAGE_DIMENSION /
                    Math.max(bitmap.width, bitmap.height));
                const canvas = document.createElement('canvas');
                canvas.width = Math.max(1, Math.round(bitmap.width * scale));
                canvas.height = Math.max(1, Math.round(bitmap.height * scale));
                canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
                return canvas.toDataURL('image/webp', 0.85);
            } finally {
                bitmap.close();
            }
        } catch { return ''; }
    }

    // Reutiliza o mesmo armazenamento da versão 2.3.
    createMediaContext = function(prefix, valid) {
        const original = originalMediaContext(prefix, valid);
        const blobs = new Map();
        let pending = 0;
        function capture(el) {
            const source = el.tagName === 'IMG' ? imageSource(el) : '';
            if (!source.startsWith('blob:')) return original.capture(el);
            const id = hashString(source) + '-' + source.length;
            const ref = prefix + id;
            let item = blobs.get(id);
            if (!item) {
                item = {state:'loading'};
                blobs.set(id, item);
                pending++;
                (async () => {
                    try {
                        let data = canvasImage(el);
                        if (!rasterData(data) || imageBytes(data) > MAX_IMAGE_MB * 1024 * 1024) {
                            data = await blobData24(source);
                        }
                        const total = GM_listValues().filter(k =>
                            k.startsWith(prefix) && k.endsWith('.meta'))
                            .reduce((sum,k) => sum + (get(k)?.size || 0), 0);
                        const ok = valid() && rasterData(data) &&
                            imageBytes(data) <= MAX_IMAGE_MB * 1024 * 1024 &&
                            total + imageBytes(data) <= MAX_RESPONSE_IMAGES_MB * 1024 * 1024 &&
                            (get(ref + '.meta') || saveMedia(ref, data));
                        item.state = ok ? 'ready' : 'fallback';
                    } catch { item.state = 'fallback'; }
                    finally { pending--; }
                })();
            }
            return {t:'image', ref:item.state === 'ready' ? ref : '',
                url:'', alt:el.alt || 'Imagem da resposta',
                pending:item.state === 'loading'};
        }
        return {capture, pending:() => pending + original.pending()};
    };

    captureRich = function(p, baseline, media) {
        const images = independentImages24(p, baseline);
        const captured = new Map();
        const proxy = {capture(el) {
            const id = imageKey24(el);
            if (!id) return null;
            if (captured.has(id)) return captured.get(id);
            const node = media.capture(el);
            if (node) {
                node.mid24 = id;
                captured.set(id, node);
            }
            return node;
        }};
        // Capture independent media first, even if the HTML traversal fails.
        for (const el of images) {
            try { proxy.capture(el); } catch (error) {
                console.warn('[MultiAI 2.4] Imagem:', error);
            }
        }
        let rich = null;
        try { rich = originalCaptureRich(p, baseline, proxy); }
        catch (error) { console.warn('[MultiAI 2.4] Formatação:', error); }

        const tree = Array.isArray(rich?.tree) ? rich.tree : [];
        const inside = new Set();
        function collect(n) {
            if (!n || typeof n !== 'object') return;
            if (n.t === 'image' && n.mid24) inside.add(n.mid24);
            for (const c of n.c || []) collect(c);
        }
        tree.forEach(collect);
        const extra = [...captured].filter(([id]) => !inside.has(id))
            .map(([,node]) => node);
        if (extra.length) {
            tree.push({t:'div', c:extra});
        }
        if (!tree.length) return null;
        const entries = [...captured.values()];
        if (entries.length) {
            const ready = entries.filter(n => n.ref).length;
            const remote = entries.filter(n => !n.ref && n.url).length;
            const waiting = entries.filter(n => n.pending).length;
            tree.push({t:'small', c:[
                'Imagens detectadas: ' + entries.length +
                ' · Transferidas: ' + ready +
                ' · Links diretos: ' + remote +
                ' · Carregando: ' + waiting
            ]});
        }
        return {tree, textLength:rich?.textLength || 0,
            imageCount:entries.length};
    };

    // Adds a download link to each image rendered in the Hub.
    const originalLauncher24 = startLauncher;
    startLauncher = function() {
        originalLauncher24();
        const shadow = document.getElementById('multiai-hub-host')?.shadowRoot;
        if (!shadow || shadow.querySelector('#media24-style')) return;
        const style = document.createElement('style');
        style.id = 'media24-style';
        style.textContent = '.media24-download{display:block;font-size:11px;margin:-5px 0 12px;text-align:center;color:#91b8ff;cursor:pointer}';
        shadow.append(style);
        function decorate() {
            for (const img of shadow.querySelectorAll('.answer img:not([data-media24])')) {
                img.dataset.media24 = '1';
                const link = document.createElement('a');
                link.className = 'media24-download';
                link.textContent = rasterData(img.src) ? 'Baixar imagem' : 'Abrir imagem original';
                link.href = img.src;
                if (rasterData(img.src)) {
                    const extension = img.src.split(';')[0].split('/')[1] || 'png';
                    link.download = 'MultiAI-imagem.' + extension;
                } else {
                    link.target = '_blank';
                    link.rel = 'noopener noreferrer';
                }
                img.after(link);
                img.addEventListener('load', decorate, {once:true});
                img.addEventListener('error', () => {
                    link.remove();
                    decorate();
                }, {once:true});
            }
            for (const answer of shadow.querySelectorAll('.answer')) {
                const images = [...answer.querySelectorAll('img')];
                const failed = answer.querySelectorAll('.image-missing').length;
                if (!images.length && !failed) continue;
                let status = answer.querySelector('.media24-status');
                if (!status) {
                    status = document.createElement('small');
                    status.className = 'media24-status';
                    answer.append(status);
                }
                const message = ' · Exibidas: ' +
                    images.filter(img => img.complete && img.naturalWidth > 0).length +
                    ' · Indisponíveis: ' + failed;
                if (status.textContent !== message) status.textContent = message;
            }
        }
        const observer = new MutationObserver(decorate);
        observer.observe(shadow, {childList:true, subtree:true});
        decorate();
    };

    // ===== MultiAI Hub 2.5: estrutura DIL, tabelas e MathML =====
    const baselineBefore25 = getBaseline;
    const rootsBefore25 = richRoots;

    const FORMAT25 = 'table, .katex, math, [data-d-component="text"], ' +
        '[data-d-component="heading"], h1, h2, h3, h4, h5, h6, ' +
        'ul, ol, pre, blockquote';

    function compact25(value) {
        return String(value || '').normalize('NFKC').replace(/\s+/g, '');
    }

    function formatNodes25() {
        const nodes = qs(document, FORMAT25).filter(el =>
            visible(el) &&
            !el.closest(USER_SELECTOR) &&
            !el.closest('nav, aside, header, footer, form, [role="navigation"], ' +
                '[contenteditable="true"], [hidden], .sr-only, .visually-hidden, #multiai-hub-host') &&
            !(el.matches('math') && el.closest('.katex'))
        );
        return uniqueRoots(nodes.map(el =>
            el.closest('table, ul, ol, pre, blockquote, .katex') || el
        ));
    }

    function formatSignature25(el) {
        return el.localName + ':' + hashString(compact25(textOf(el)));
    }

    getBaseline = function(p) {
        const previous = baselineBefore25(p);
        if (p !== P.chatgpt) return previous;
        return previous.concat(formatNodes25().map(el => ({
            kind: 'format25',
            signature: formatSignature25(el)
        })));
    };

    function agrees25(el, transcript) {
        if (!transcript) return false;
        const chunks = el.matches('table')
            ? qs(el, 'th, td').map(textOf).map(compact25).filter(Boolean)
            : [compact25(textOf(el))].filter(Boolean);
        if (!chunks.length) return false;
        const total = chunks.reduce((sum, s) => sum + s.length, 0);
        const found = chunks.reduce((sum, s) =>
            sum + (transcript.includes(s) ? s.length : 0), 0);
        return total >= 3 && found >= total * 0.9;
    }

    function visualBlocks25(p, baseline) {
        const fresh = freshNodes(p, baseline);
        if (!fresh.length) return [];
        const turns = fresh.map(el => el.closest('[data-turn-key]') || el);
        const transcript = compact25(freshText(p, baseline, ''));
        const old = new Set((baseline || []).filter(x => x.kind === 'format25')
            .map(x => x.signature));
        return formatNodes25().filter(el => {
            const currentTurn = turns.some(turn => turn.contains(el));
            const assistant = el.closest(ASSISTANT_SELECTOR);
            if (currentTurn && assistant) return true;
            if (currentTurn && agrees25(el, transcript)) return true;
            if (old.has(formatSignature25(el))) return false;
            // Visual components can be outside the transcript wrapper.
            return agrees25(el, transcript);
        });
    }

    richRoots = function(p, baseline) {
        const roots = rootsBefore25(p, baseline);
        if (p !== P.chatgpt) return roots;
        const blocks = visualBlocks25(p, baseline);
        if (!blocks.length) return roots;
        const combined = uniqueRoots([...roots, ...blocks]);

        // An ancestor skipped by the sanitizer must not hide a real table.
        for (const block of blocks) {
            const covering = combined.find(root => root === block || root.contains(block));
            if (covering && covering !== block) {
                for (let el = block.parentElement; el; el = el.parentElement) {
                    if (el.matches(SKIP_SELECTOR)) {
                        combined.push(block);
                        break;
                    }
                    if (el === covering) break;
                }
            }
        }

        return [...new Set(combined)].sort((a,b) =>
            a === b ? 0 : a.compareDocumentPosition(b) &
                Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);
    };

    // Coverage of the real text, ignoring line breaks introduced by tables.
    function textCoverage25(plain, tree) {
        const parts = [];
        function walk(node) {
            if (typeof node === 'string') { parts.push(node); return; }
            if (!node || typeof node !== 'object') return;
            if (node.t === 'svg26') walk(node.g);
            for (const child of node.c || []) walk(child);
        }
        for (const node of tree || []) walk(node);
        const captured = compact25(parts.join(''));
        const lines = String(plain || '').split(/\n+/).map(compact25).filter(Boolean);
        const total = lines.reduce((sum, s) => sum + s.length, 0);
        if (!total) return 1;
        return lines.reduce((sum, s) =>
            sum + (captured.includes(s) ? s.length : 0), 0) / total;
    }

    const launcherBefore25 = startLauncher;
    startLauncher = function() {
        launcherBefore25();
        const shadow = document.getElementById('multiai-hub-host')?.shadowRoot;
        if (!shadow || shadow.querySelector('#format25-style')) return;
        const style = document.createElement('style');
        style.id = 'format25-style';
        style.textContent = [
            '.answer .table-wrap{overflow-x:auto;max-width:100%;}',
            '.answer table{display:table!important;width:100%;table-layout:auto;border-collapse:collapse;white-space:normal;}',
            '.answer thead{display:table-header-group!important;}',
            '.answer tbody{display:table-row-group!important;}',
            '.answer tfoot{display:table-footer-group!important;}',
            '.answer tr{display:table-row!important;}',
            '.answer th,.answer td{display:table-cell!important;vertical-align:top;padding:8px 10px;white-space:normal;overflow-wrap:anywhere;}',
            '.answer td p,.answer th p{margin:0!important;}',
            '.answer td p+p,.answer th p+p{margin-top:5px!important;}',
            '.answer math{max-width:100%;}',
            '.answer math[display="block"]{overflow-x:auto;}'
        ].join('\n');
        shadow.append(style);
    };


    // ===== MultiAI Hub 2.6: gráficos, diagramas, cartões e sliders =====
    const baselineBefore26 = getBaseline;
    const rootsBefore26 = richRoots;
    const VISUAL26 = '.mapboxgl-map, svg.recharts-surface, svg.flowchart, [data-d-component="svg"] svg, svg[data-d-component="svg"], [data-d-component="card"], [data-d-component="slider"]';
    const COMPONENTS26 = new Set(['card','row','col','grid','grid-item','box','title','caption','label','slider','divider']);
    const SVG26 = new Set('svg g defs path rect circle ellipse line polyline polygon text tspan textPath title desc clipPath mask marker linearGradient radialGradient stop pattern foreignObject symbol use'.split(' '));
    const SVGATTR26 = new Set('id viewBox preserveAspectRatio x y x1 y1 x2 y2 cx cy r rx ry width height d points transform fill fill-opacity fill-rule stroke stroke-width stroke-opacity stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit opacity clip-path clip-rule mask marker-start marker-mid marker-end markerWidth markerHeight markerUnits refX refY orient gradientUnits gradientTransform offset stop-color stop-opacity spreadMethod patternUnits patternTransform text-anchor dominant-baseline alignment-baseline dx dy rotate textLength lengthAdjust font-size font-family font-weight font-style letter-spacing visibility display color href xlink:href'.split(' '));
    const widgetIds26=new WeakMap();
    function widgetId26(el){if(!widgetIds26.has(el))widgetIds26.set(el,uid());return widgetIds26.get(el);}
    const SVGSTYLE26 = ['fill','stroke','stroke-width','stroke-opacity','fill-opacity','fill-rule','stroke-dasharray','stroke-dashoffset','stroke-linecap','stroke-linejoin','stroke-miterlimit','font-family','font-size','font-weight','font-style','text-anchor','dominant-baseline','alignment-baseline','color','stop-color','stop-opacity','opacity','visibility','marker-start','marker-mid','marker-end','clip-path','mask'];
    const SVGSTYLEBASE30 = SVGSTYLE26.filter(name=>!['fill-rule','stroke-dasharray','stroke-dashoffset','stroke-linecap','stroke-linejoin','stroke-miterlimit','alignment-baseline','opacity','visibility','marker-start','marker-mid','marker-end','clip-path','mask'].includes(name));
    const XHTML26 = new Set(['div','span','p','b','strong','i','em','br','small']);
    const XHTMLSTYLE26 = ['color','font-size','font-family','font-weight','font-style','text-align','line-height','white-space','display','align-items','justify-content','width','height','margin','padding'];
    const NS26 = 'http://www.w3.org/2000/svg';

    function visibleWidget26(el) {
        return visible(el) && !composedClosest30(el, USER_SELECTOR) &&
            !composedClosest30(el, 'nav,aside,header,footer,form,[contenteditable="true"],[hidden],.sr-only,.visually-hidden');
    }

    function widgets26() {
        return qs(document,VISUAL26).filter(visibleWidget26).filter(el => {
            if (el.localName !== 'svg') return true;
            const r=el.getBoundingClientRect();
            return r.width>=80 && r.height>=35;
        });
    }

    function widgetSignature26(el) {
        return el.localName+':'+hashString(el.outerHTML);
    }

    getBaseline = function(p) {
        const base=baselineBefore26(p);
        return p===P.chatgpt ? base.concat(widgets26().map(el=>({
            kind:'widget26',signature:widgetSignature26(el),dom:widgetId26(el)
        }))) : base;
    };

    function newWidgets26(p,baseline) {
        if(p!==P.chatgpt) return [];
        const fresh=freshNodes(p,baseline);
        if(!fresh.length) return [];
        const turns=fresh.map(el=>el.closest('[data-turn-key]')||el);
        const old=new Set((baseline||[]).filter(x=>x.kind==='widget26').map(x=>x.signature));
        const oldDom=new Set((baseline||[]).filter(x=>x.kind==='widget26').map(x=>x.dom));
        const oldTurns=new Set((baseline||[]).filter(x=>!x.kind&&x.id).map(x=>x.id));
        return widgets26().filter(el=>{
            const identity=answerIdentity(el);
            if(identity&&oldTurns.has(identity)) return false;
            if(turns.some(t=>t.contains(el))) return true;
            return !oldDom.has(widgetId26(el))&&!old.has(widgetSignature26(el));
        });
    }

    richRoots = function(p,baseline) {
        const roots=rootsBefore26(p,baseline);
        if(p!==P.chatgpt) return roots;
        const widgets=newWidgets26(p,baseline);
        const combined=uniqueRoots([...roots,...widgets]);
        for(const widget of widgets){
            const covering=combined.find(r=>r===widget||r.contains(widget));
            if(!covering||covering===widget) continue;
            for(let e=widget.parentElement;e;e=e.parentElement){
                if(e.matches(SKIP_SELECTOR)){combined.push(widget);break;}
                if(e===covering) break;
            }
        }
        return [...new Set(combined)].sort((a,b)=>a===b?0:
            a.compareDocumentPosition(b)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1);
    };

    function safeSvgValue26(value) {
        const s=String(value||'').trim();
        if(!s||s.length>60000||/[<>;@\\]/.test(s)||/javascript:|data:|https?:|expression\s*\(/i.test(s))return '';
        if(/url\s*\(/i.test(s)){
            const match=/^url\(\s*['"]?(#[\w:.-]+)['"]?\s*\)$/i.exec(s);
            return match?'url('+match[1]+')':'';
        }
        return s;
    }

    function svgCssValue30(raw, svg) {
        const value=String(raw || '').trim();
        const match=/^url\(\s*['"]?([^'")]+)['"]?\s*\)$/i.exec(value);
        if (!match || match[1].startsWith('#')) return safeSvgValue26(value);
        try {
            const url=new URL(match[1], svg.ownerDocument.baseURI);
            const here=new URL(svg.ownerDocument.URL);
            if (url.origin === here.origin && url.pathname === here.pathname &&
                url.search === here.search && /^#[\w:.-]+$/.test(url.hash)) {
                return safeSvgValue26('url('+url.hash+')');
            }
        } catch {}
        return '';
    }

    function captureSvg26(svg, detached=false) {
        if(!detached&&!visibleWidget26(svg))return null;
        const vb=(svg.getAttribute('viewBox')||'').trim().split(/[ ,]+/).map(Number);
        const w=parseFloat(svg.getAttribute('width'))||vb[2]||400;
        const h=parseFloat(svg.getAttribute('height'))||vb[3]||250;
        const rect=detached?{width:Math.max(1,Math.min(4000,w)),height:Math.max(1,Math.min(4000,h))}:svg.getBoundingClientRect();
        if(!detached&&(rect.width<80||rect.height<35))return null;
        let count=0, size=0, exceeded=false;
        function walk(el,html=false){
            if(el.nodeType===3){size+=(el.nodeValue||'').length;return el.nodeValue||'';}
            if(el.nodeType!==1)return null;
            const tag=el.localName;
            if(html?!XHTML26.has(tag):!SVG26.has(tag))return null;
            if(++count>3000||size>170000){exceeded=true;return null;}
            const a={},s={};
            if(!html)for(const attr of el.attributes){
                if(!SVGATTR26.has(attr.name))continue;
                const value=safeSvgValue26(attr.value);
                if(!value)continue;
                if(/href$/i.test(attr.name)&&!/^#[\w:.-]+$/.test(value))continue;
                a[attr.name]=value;size+=value.length;
            }
            const css=detached?el.style:getComputedStyle(el);
            const parent30=composedParent30(el);
            const parentCss=!detached&&parent30?getComputedStyle(parent30):null;
            for(const name of html?XHTMLSTYLE26:(svg.getRootNode?.()?.host?SVGSTYLE26:SVGSTYLEBASE30)){
                if(a[name])continue;
                if(!html&&el!==svg&&tag!=='stop'&&!['opacity','clip-path','mask'].includes(name)&&parentCss&&css.getPropertyValue(name)===parentCss.getPropertyValue(name))continue;
                const value=detached?safeSvgValue26(css?.getPropertyValue(name)):svgCssValue30(css?.getPropertyValue(name),svg);
                if ((name==='opacity' && value==='1') || (['clip-path','mask','marker-start','marker-mid','marker-end'].includes(name) && value==='none')) continue;
                if(value&&value.length<200){s[name]=value;size+=value.length;}
            }
            return {tag,html,a,s,c:[...el.childNodes]
                .map(n=>walk(n,html||tag==='foreignObject')).filter(n=>n!==null)};
        }
        const g=walk(svg);
        if(!g||exceeded||size>170000||JSON.stringify(g).length>150000)return null;
        if(!g.a.viewBox)g.a.viewBox='0 0 '+rect.width+' '+rect.height;
        let background='';
        for(let el=detached?null:svg;el&&!background;el=composedParent30(el)){
            const bg=getComputedStyle(el).backgroundColor;
            if(bg&&bg!=='transparent'&&!/^rgba\([^)]*,\s*0\s*\)$/.test(bg))background=bg;
        }
        return {t:'svg26',g,w:Math.round(rect.width),h:Math.round(rect.height),
            bg:background||'#fff'};
    }

    function renderSvg26(node){
        const wrap=document.createElement('div');wrap.className='widget26-chart';
        const prefix='mh26-'+uid()+'-';
        const replaceRefs=s=>s.replace(/url\(\s*#([\w:.-]+)\s*\)/g,(_,id)=>'url(#'+prefix+id+')');
        function build(n,html=false){
            if(typeof n==='string')return document.createTextNode(n);
            if(!n||typeof n!=='object'||(html?!XHTML26.has(n.tag):!SVG26.has(n.tag)))return document.createTextNode('');
            const el=html?document.createElementNS('http://www.w3.org/1999/xhtml',n.tag):document.createElementNS(NS26,n.tag);
            if(!html)for(const [name,raw] of Object.entries(n.a||{})){
                if(!SVGATTR26.has(name))continue;
                let value=safeSvgValue26(raw);if(!value)continue;
                if(name==='id'){if(!/^[\w:.-]+$/.test(value))continue;value=prefix+value;}
                else if(/href$/i.test(name)){
                    if(!/^#[\w:.-]+$/.test(value))continue;
                    value='#'+prefix+value.slice(1);
                    if(name==='xlink:href'){el.setAttributeNS('http://www.w3.org/1999/xlink','href',value);continue;}
                }else value=replaceRefs(value);
                el.setAttribute(name,value);
            }
            for(const [name,raw] of Object.entries(n.s||{})){
                if(!(html?XHTMLSTYLE26:SVGSTYLE26).includes(name))continue;
                const value=safeSvgValue26(raw);if(value)el.style.setProperty(name,replaceRefs(value));
            }
            for(const child of n.c||[])el.append(build(child,html||n.tag==='foreignObject'));
            return el;
        }
        const svg=build(node.g);
        if(svg.localName!=='svg')return wrap;
        svg.setAttribute('width','100%');svg.removeAttribute('height');
        svg.style.width='100%';svg.style.height='auto';
        if(node.w>0&&node.h>0)svg.style.aspectRatio=node.w+'/'+node.h;
        if(/^#[0-9a-f]{3,8}$|^rgba?\([\d.,\s%]+\)$/i.test(node.bg||''))wrap.style.backgroundColor=node.bg;
        wrap.append(svg);return wrap;
    }

    // 3.1 — visualização local de flowcharts do Gemini. Não acessa o iframe
    // sandboxed, não executa o código fornecido e não carrega bibliotecas.
    function mermaidSource31(value) {
        let source=String(value||'').trim();
        source=source.replace(/^```mermaid\s*\n/i,'').replace(/\n```\s*$/,'').trim();
        source=source.replace(/^Mermaid\s*\n/i,'').trim();
        return /^(?:flowchart|graph)\s+(?:TB|TD|BT|LR|RL)\b/i.test(source)&&source.length<=50000?source:'';
    }

    function parseMermaid31(source) {
        source=mermaidSource31(source);
        if(!source) return null;
        const lines=source.split(/\r?\n/);
        const head=/^(?:flowchart|graph)\s+(TB|TD|BT|LR|RL)\s*;?\s*$/i.exec(lines.shift()?.trim()||'');
        if(!head) return null;
        const dir=head[1].toUpperCase();
        const root={id:'',label:'',dir,children:[],group:true};
        const map=new Map(), stack=[root], edges=[];
        const current=()=>stack.at(-1);
        function label(s) {
            return s.trim().replace(/^"|"$/g,'').replace(/<br\s*\/?\s*>/gi,'\n')
                .replace(/&quot;/g,'"').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>');
        }
        function add(id,name,shape,group=false) {
            if(map.has(id)) {
                const item=map.get(id);
                if(group!==item.group&&group) throw Error('Subgrafo duplicado');
                if(name!==undefined&&!item.group){item.label=label(name);item.shape=shape;}
                return item;
            }
            if(map.size>=100) throw Error('Diagrama muito grande');
            const item={id,label:name===undefined?id:label(name),shape,group,
                dir:current().dir,children:[],parent:current()};
            map.set(id,item);current().children.push(item);return item;
        }
        function readNode(str) {
            const m=/^([\p{L}\p{N}_][\p{L}\p{N}_-]*?)(?=\s|[\[({]|--|==|-\.|<|$)/u.exec(str);
            if(!m) return null;
            let rest=str.slice(m[0].length).trimStart(), shape='rect',name;
            const shapes=[
                ['([','])','round'],['[(',')]','cylinder'],
                ['[[',']]','subroutine'],['((', '))','circle'],
                ['{{','}}','hex'],['[',']','rect'],['(',')','round'],['{','}','diamond']
            ];
            for(const [open,close,kind] of shapes) {
                if(!rest.startsWith(open)) continue;
                let quote=false,end=-1;
                for(let i=open.length;i<rest.length;i++) {
                    if(rest[i]==='"'&&rest[i-1]!=='\\')quote=!quote;
                    if(!quote&&rest.startsWith(close,i)){end=i;break;}
                }
                if(end<0) return null;
                name=rest.slice(open.length,end);shape=kind;
                rest=rest.slice(end+close.length).trimStart();break;
            }
            return {id:m[1],name,shape,rest};
        }
        try {
            for(let line of lines) {
                line=line.trim().replace(/;\s*$/,'');
                if(!line||line.startsWith('%%')) continue;
                if(/^end$/i.test(line)){if(stack.length===1)return null;stack.pop();continue;}
                const direction=/^direction\s+(TB|TD|BT|LR|RL)$/i.exec(line);
                if(direction){current().dir=direction[1].toUpperCase();continue;}
                if(/^subgraph\s+/i.test(line)){
                    const sub=line.replace(/^subgraph\s+/i,'');
                    const parsed=readNode(sub);
                    if(parsed&&!parsed.rest) stack.push(add(parsed.id,parsed.name??parsed.id,'rect',true));
                    else if(/^[\w\s-]+$/u.test(sub)) stack.push(add('subgraph_'+map.size,sub,'rect',true));
                    else return null;
                    continue;
                }
                // Ignore styling directives, not additional executable content.
                if(/^(?:classDef|class|style|linkStyle|click)\s/i.test(line))continue;
                let first=readNode(line);
                if(!first)return null;
                add(first.id,first.name,first.shape);
                let rest=first.rest,from=first.id;
                while(rest) {
                    const e=/^(<-->|<==>|<-\.->|-->|-\.->|==>|---|--x|--o|<--)(?:\s*\|([^|]*)\|)?\s*/.exec(rest);
                    const labelled=e?null:/^--\s+(.+?)\s+-->\s*/.exec(rest);
                    if(!e&&!labelled)return null;
                    const op=e?e[1]:'-->', edgeLabel=e?e[2]:labelled[1];
                    const next=readNode(rest.slice((e||labelled)[0].length));
                    if(!next||edges.length>=220)return null;
                    add(next.id,next.name,next.shape);
                    edges.push({from,to:next.id,op,label:edgeLabel?label(edgeLabel):''});
                    from=next.id;rest=next.rest;
                }
            }
        }catch{return null;}
        if(stack.length!==1||!map.size)return null;
        return {root,map,edges};
    }

    function layoutMermaid31(graph) {
        const {root,map,edges}=graph;
        const pad=34,gap=55;
        function wrap(label,max=28) {
            const rows=[];
            for(const line of label.split('\n')){
                let row='';
                for(const word of line.split(/\s+/)){
                    if(row&&row.length+word.length+1>max){rows.push(row);row='';}
                    if(word.length>max){
                        if(row){rows.push(row);row='';}
                        for(let i=0;i<word.length;i+=max)rows.push(word.slice(i,i+max));
                    }else row+=(row?' ':'')+word;
                }
                if(row||!line)rows.push(row);
            }
            return rows.slice(0,12);
        }
        function size(item) {
            item.lines=wrap(item.label,item.group?42:29);
            if(!item.group){
                item.w=Math.max(132,Math.min(310,Math.max(...item.lines.map(x=>x.length),1)*8+34));
                item.h=Math.max(54,item.lines.length*19+24);
                if(item.shape==='diamond'){item.w+=32;item.h+=24;}
                return;
            }
            item.children.forEach(size);
            const children=item.children;
            const horizontal=/^(LR|RL)$/.test(item.dir);
            // Rank sibling groups/nodes according to forward edges; feedback
            // edges are drawn but do not force infinite rank changes.
            const index=new Map(children.map((n,i)=>[n.id,i]));
            const ranks=children.map(()=>0);
            const ancestor=(id)=>{
                let n=map.get(id);
                while(n&&n.parent!==item)n=n.parent;
                return n?.id;
            };
            const pairs=edges.map(e=>[index.get(ancestor(e.from)),index.get(ancestor(e.to))])
                .filter(([a,b])=>a!==undefined&&b!==undefined&&a<b)
                .sort((a,b)=>a[0]-b[0]);
            for(const [a,b] of pairs)ranks[b]=Math.max(ranks[b],ranks[a]+1);
            const layers=new Map();
            children.forEach((n,i)=>{const k=ranks[i];if(!layers.has(k))layers.set(k,[]);layers.get(k).push(n);});
            // Split very wide ranks to keep diagram navigable in a Hub card.
            const rows=[];
            for(const [,nodes] of [...layers].sort((a,b)=>a[0]-b[0])){
                const max=item===root?3:4;
                for(let i=0;i<nodes.length;i+=max)rows.push(nodes.slice(i,i+max));
            }
            if(/^(BT|RL)$/.test(item.dir))rows.reverse();
            const inward=item===root?25:pad;
            const heading=item===root?0:Math.max(26,item.lines.length*19+10);
            let primary=inward, crossMax=0;
            for(const row of rows){
                const cross=row.reduce((s,n)=>s+(horizontal?n.h:n.w),0)+gap*Math.max(0,row.length-1);
                const main=Math.max(...row.map(n=>horizontal?n.w:n.h),0);
                let offset=inward;
                for(const n of row){
                    if(horizontal){n.x=primary+(main-n.w)/2;n.y=heading+offset;}
                    else{n.x=offset;n.y=heading+primary+(main-n.h)/2;}
                    offset+=(horizontal?n.h:n.w)+gap;
                }
                primary+=main+gap;crossMax=Math.max(crossMax,cross);
            }
            const mainSize=Math.max(50,primary-(rows.length?gap:0)+inward);
            item.w=horizontal?mainSize:Math.max(140,crossMax+2*inward,item.lines.join('').length*7+2*inward);
            item.h=horizontal?Math.max(75,crossMax+2*inward+heading):mainSize+heading;
        }
        size(root);
        function offset(item,x=0,y=0){item.x=(item.x||0)+x;item.y=(item.y||0)+y;if(item.group)item.children.forEach(c=>offset(c,item.x,item.y));}
        offset(root);
        if(root.w>15000||root.h>15000)return null;
        return {...graph,w:root.w,h:root.h};
    }

    function renderMermaid31(source) {
        const outer=document.createElement('div');
        outer.className='mermaid31';
        const graph=parseMermaid31(source);
        const model=graph&&layoutMermaid31(graph);
        const code=document.createElement('details');
        const summary=document.createElement('summary');
        summary.textContent=model?'Código Mermaid':'Código Mermaid — visualização local não disponível para esta sintaxe';
        const pre=document.createElement('pre');pre.textContent=source;
        code.append(summary,pre);
        if(!model){code.open=true;outer.append(code);return outer;}
        const scroll=document.createElement('div');scroll.className='mermaid31-scroll';
        const controls=document.createElement('div');controls.className='mermaid31-controls';
        const caption=document.createElement('small');caption.textContent='Fluxograma · renderização local';
        const zoom=document.createElement('button');zoom.type='button';zoom.textContent='Ampliar';
        controls.append(caption,zoom);
        const svg=document.createElementNS(NS26,'svg');
        svg.setAttribute('xmlns',NS26);
        svg.setAttribute('viewBox','0 0 '+model.w+' '+model.h);
        svg.setAttribute('role','img');svg.setAttribute('aria-label','Fluxograma Mermaid');
        svg.style.width='100%';svg.style.height='auto';svg.style.display='block';
        svg.style.background='#fff';
        let enlarged=false;
        zoom.onclick=()=>{enlarged=!enlarged;zoom.textContent=enlarged?'Ajustar':'Ampliar';svg.style.width=enlarged?Math.max(model.w,750)+'px':'100%';svg.style.maxWidth=enlarged?'none':'100%';};
        function el(tag,attrs={},value){
            const n=document.createElementNS(NS26,tag);
            for(const [k,v] of Object.entries(attrs))n.setAttribute(k,String(v));
            if(value!==undefined)n.textContent=value;
            return n;
        }
        const marker='mh31-'+uid();
        const defs=el('defs');
        const arrow=el('marker',{id:marker,viewBox:'0 0 10 10',refX:9,refY:5,markerWidth:7,markerHeight:7,orient:'auto-start-reverse'});
        arrow.append(el('path',{d:'M0 0 L10 5 L0 10 Z',fill:'#65758b'}));defs.append(arrow);svg.append(defs);
        const groups=el('g'),paths=el('g'),nodes=el('g'),labels=el('g');
        svg.append(groups,paths,nodes,labels);
        function multiline(parent,item,x,y,fill='#24354b',size=14){
            const t=el('text',{x,y,fill,'font-size':size,'font-family':'system-ui,sans-serif','text-anchor':'middle'});
            item.lines.forEach((line,i)=>t.append(el('tspan',{x,dy:i?19:0},line)));parent.append(t);
        }
        const {map,edges}=model;
        for(const item of map.values()){
            const {x,y,w,h}=item;
            if(item.group){
                groups.append(el('rect',{x,y,width:w,height:h,rx:13,fill:'#f3f6fa',stroke:'#aab7c9','stroke-width':1.2}));
                multiline(groups,item,x+w/2,y+20,'#3f536d',13);
            }
        }
        function anchor(a,b){
            const cx=a.x+a.w/2,cy=a.y+a.h/2,dx=b.x+b.w/2-cx,dy=b.y+b.h/2-cy;
            const factor=Math.min(dx?Math.abs(a.w/2/dx):Infinity,dy?Math.abs(a.h/2/dy):Infinity);
            if(!Number.isFinite(factor)) return [cx,cy];
            return [cx+dx*factor,cy+dy*factor];
        }
        edges.forEach((edge,i)=>{
            const a=map.get(edge.from),b=map.get(edge.to);
            if(!a||!b)return;
            let [x1,y1]=anchor(a,b),[x2,y2]=anchor(b,a);
            let d,mx=(x1+x2)/2,my=(y1+y2)/2;
            if(a===b){
                x1=a.x+a.w;y1=a.y+a.h/2;x2=a.x+a.w/2;y2=a.y;
                d='M'+x1+' '+y1+' C'+(x1+30)+' '+y1+' '+(x1+30)+' '+(y2-30)+' '+x2+' '+y2;
                mx=x1+22;my=y2-12;
            }else{
                const reverse=edges.some((e,j)=>j!==i&&e.from===edge.to&&e.to===edge.from);
                const bend=reverse?20:0, vx=x2-x1,vy=y2-y1,len=Math.hypot(vx,vy)||1;
                mx-=vy/len*bend;my+=vx/len*bend;
                d='M'+x1+' '+y1+' Q'+mx+' '+my+' '+x2+' '+y2;
            }
            const attrs={d,fill:'none',stroke:'#65758b','stroke-width':edge.op.includes('==')?2.5:1.5};
            if(edge.op.includes('.'))attrs['stroke-dasharray']='5 4';
            if(edge.op.endsWith('>'))attrs['marker-end']='url(#'+marker+')';
            if(edge.op.startsWith('<'))attrs['marker-start']='url(#'+marker+')';
            paths.append(el('path',attrs));
            if(edge.label)labels.append(el('text',{x:mx,y:my-5,'text-anchor':'middle','font-size':12,'font-family':'system-ui,sans-serif',fill:'#334155',stroke:'#fff','stroke-width':3,'paint-order':'stroke'},edge.label.slice(0,100)));
        });
        for(const item of map.values()){
            if(item.group)continue;
            const {x,y,w,h}=item;
            const common={fill:'#ebf0fe',stroke:'#6b7fac','stroke-width':1.2};
            if(item.shape==='diamond')nodes.append(el('polygon',{points:[x+w/2+','+y,x+w+','+(y+h/2),x+w/2+','+(y+h),x+','+(y+h/2)].join(' '),...common}));
            else if(item.shape==='circle')nodes.append(el('ellipse',{cx:x+w/2,cy:y+h/2,rx:w/2,ry:h/2,...common}));
            else if(item.shape==='hex')nodes.append(el('polygon',{points:[(x+15)+','+y,(x+w-15)+','+y,(x+w)+','+(y+h/2),(x+w-15)+','+(y+h),(x+15)+','+(y+h),x+','+(y+h/2)].join(' '),...common}));
            else if(item.shape==='cylinder'){
                nodes.append(el('path',{d:'M'+x+' '+(y+8)+' Q'+(x+w/2)+' '+(y-8)+' '+(x+w)+' '+(y+8)+' V'+(y+h-8)+' Q'+(x+w/2)+' '+(y+h+8)+' '+x+' '+(y+h-8)+' Z',...common}));
                nodes.append(el('path',{d:'M'+x+' '+(y+8)+' Q'+(x+w/2)+' '+(y+24)+' '+(x+w)+' '+(y+8),fill:'none',stroke:'#6b7fac'}));
            }else nodes.append(el('rect',{x,y,width:w,height:h,rx:item.shape==='round'?Math.min(25,h/2):7,...common}));
            multiline(nodes,item,x+w/2,y+h/2-(item.lines.length-1)*19/2+5);
        }
        scroll.append(svg);outer.append(controls,scroll,code);return outer;
    }

    function rangeSignature26(el){
        return hashString([el.getAttribute('aria-label'),el.min,el.max,el.step,
            textOf(el.closest('[data-d-component="slider"]')) .replace(/[-+]?\d+(?:[.,]\d+)?/g,'')].join('|'));
    }
    function allRanges26(){
        if (provider === 'grok') {
            return [...new Set(answerNodes(P[provider]).flatMap(root => qs(root,'input[type="range"]')))]
                .filter(visibleWidget26);
        }
        return qs(document,'[data-d-component="slider"] input[type="range"]');
    }
    function captureRange26(el){
        const index=allRanges26().indexOf(el);
        if(index<0||!visibleWidget26(el))return null;
        return {t:'range26',index,sig:rangeSignature26(el),min:el.min||'0',
            max:el.max||'100',step:el.step||'1',value:el.value,
            label:el.getAttribute('aria-label')||'Ajustar valor'};
    }
    function renderRange26(node,prefix){
        const box=document.createElement('div');box.className='widget26-range';
        const input=document.createElement('input');input.type='range';
        input.min=node.min;input.max=node.max;input.step=node.step;input.value=node.value;
        input.setAttribute('aria-label',node.label||'Ajustar valor');
        const output=document.createElement('output');output.textContent=input.value;
        input.oninput=()=>output.textContent=input.value;
        input.onchange=()=>{
            const [hub,id,kind,jobId]=prefix.slice(N.length).split('.');
            if(kind!=='media'||!validId(hub)||!validId(jobId)||!P[id])return;
            const config=get(key(hub,id,'config')),job=get(key(hub,id,'job'));
            const result=get(key(hub,id,'result'));
            if(!config||job?.id!==jobId||job.token!==config.token||result?.status!=='done'){
                output.textContent='Aguarde a conclusão';return;
            }
            put(key(hub,id,'widget26'),{nonce:uid(),token:config.token,job:jobId,
                index:node.index,sig:node.sig,value:input.value,time:now()});
            output.textContent=input.value+' · atualizando';
            setTimeout(()=>{if(output.isConnected&&output.textContent.includes('atualizando'))output.textContent=input.value+' · confira a aba original';},5000);
        };
        box.append(input,output);return box;
    }

    const workerBefore26=startWorker;
    startWorker=function(role){
        workerBefore26(role);
        if(!['chatgpt','grok'].includes(role.provider))return;
        const {hub,token,provider:id}=role;
        const k=type=>key(hub,id,type);
        let last=null,working=false;
        const timer=setInterval(async()=>{
            if(get(k('config'))?.token!==token){clearInterval(timer);return;}
            if(working)return;
            const request=get(k('widget26')),job=get(k('job')),result=get(k('result'));
            if(!request||request.nonce===last||request.token!==token||
               request.job!==job?.id||job.token!==token||result?.job!==job.id||
               result.status!=='done'||now()-request.time>30000)return;
            last=request.nonce;working=true;
            try{
                const saved=JSON.parse(MultiAIChrome.pageState.getItem(N+'capture.'+token)||'null');
                if(saved?.job!==job.id)return;
                const baseline=saved.baseline;
                const el=allRanges26()[request.index];
                if(!el||rangeSignature26(el)!==request.sig||
                  !(id === 'chatgpt' ? newWidgets26(P[id],baseline).some(w=>w.contains(el)) :
                        freshNodes(P[id],baseline).some(w=>w.contains(el))))return;
                const value=Number(request.value),min=Number(el.min||0),max=Number(el.max||100);
                if(!Number.isFinite(value)||value<min||value>max)return;
                const setter=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value')?.set;
                if(!setter)return;
                setter.call(el,String(value));
                el.dispatchEvent(new Event('input',{bubbles:true}));
                el.dispatchEvent(new Event('change',{bubbles:true}));
                await sleep(500);
                const valid=()=>get(k('config'))?.token===token&&get(k('job'))?.id===job.id;
                if(!valid())return;
                const media=createMediaContext(k('media.')+job.id+'.',valid);
                let rich=captureRich(P[id],baseline,media);
                if(media.pending()>0){
                    for(let i=0;i<12&&media.pending()>0&&valid();i++)await sleep(250);
                    rich=captureRich(P[id],baseline,media);
                }
                if(valid()&&rich?.tree?.length)put(k('result'),{...result,rich,
                    text:freshText(P[id],baseline,job.prompt)||result.text,time:now()});
            }catch(error){console.warn('[MultiAI 2.6] Slider:',error);}
            finally{working=false;}
        },750);
    };

    const launcherBefore26=startLauncher;
    startLauncher=function(){
        launcherBefore26();
        const shadow=document.getElementById('multiai-hub-host')?.shadowRoot;
        if(!shadow||shadow.querySelector('#widget26-style'))return;
        const style=document.createElement('style');style.id='widget26-style';
        style.textContent=[
            '.widget26-chart{overflow:auto;padding:8px;border-radius:8px;margin:12px 0;max-width:100%;}',
            '.widget26-chart svg{display:block;max-width:100%;}',
            '.mermaid31{margin:12px 0;min-width:0;max-width:100%;}',
            '.mermaid31-scroll{overflow:auto;border:1px solid #414753;border-radius:8px;background:#fff;padding:6px;}',
            '.mermaid31-controls{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;}',
            '.mermaid31 details{margin-top:6px;}',
            '.mermaid31 summary{cursor:pointer;color:#b6bac3;}',
            '.widget26-card{border:1px solid #414753;border-radius:10px;padding:14px;margin:8px 0;background:#242830;}',
            '.widget26-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(120px,100%),1fr));gap:8px;}',
            '.widget26-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center;}',
            '.widget26-title{font-size:1.2em;font-weight:650;}',
            '.widget26-caption,.widget26-label{font-size:.86em;color:#b6bac3;}',
            '.widget26-range{display:flex;align-items:center;gap:8px;margin:8px 0;}',
            '.widget26-range input{width:100%;min-width:0;accent-color:#86aaff;}',
            '.widget26-divider{border-top:1px solid #414753;margin:10px 0;}'
        ].join('\n');
        shadow.append(style);
    };


    // ===== MultiAI Hub 2.7: mapas e visualização segura de código =====
    const mapFrames27 = new WeakMap();

    function mapFrame27(map) {
        const canvas = map.querySelector('canvas.mapboxgl-canvas');
        if (!canvas || !canvas.width || !canvas.height) return null;
        const cached = mapFrames27.get(canvas);
        if (cached) return cached;
        try {
            const sample = document.createElement('canvas');
            sample.width = sample.height = 24;
            const ctx = sample.getContext('2d', {willReadFrequently:true});
            if (!ctx) return null;
            ctx.drawImage(canvas,0,0,24,24);
            const data = ctx.getImageData(0,0,24,24).data;
            let opaque = 0;
            const colors = new Set();
            for (let i=0;i<data.length;i+=4) {
                if (data[i+3] > 32) {
                    opaque++;
                    colors.add((data[i]>>4)+','+(data[i+1]>>4)+','+(data[i+2]>>4));
                }
            }
            // WebGL can expose an empty or cleared drawing buffer.
            if (opaque < 288 || colors.size < 3) return null;
            const frame = document.createElement('canvas');
            const scale = Math.min(1,MAX_IMAGE_DIMENSION/Math.max(canvas.width,canvas.height));
            frame.width = Math.max(1,Math.round(canvas.width*scale));
            frame.height = Math.max(1,Math.round(canvas.height*scale));
            frame.getContext('2d').drawImage(canvas,0,0,frame.width,frame.height);
            mapFrames27.set(canvas,frame);
            return frame;
        } catch { return null; }
    }

    function captureMap27(map,media) {
        if (!visibleWidget26(map)) return null;
        const rect=map.getBoundingClientRect();
        if(rect.width<100||rect.height<100)return null;
        const markers=qs(map,'.mapboxgl-marker').slice(0,100).map(el=>{
            const r=el.getBoundingClientRect();
            const label=String(el.getAttribute('aria-label')||
                el.querySelector('[aria-label]')?.getAttribute('aria-label')||
                el.getAttribute('title')||textOf(el)||'').trim().slice(0,180);
            return {label,
                x:Math.max(0,Math.min(100,(r.left+r.width/2-rect.left)/rect.width*100)),
                y:Math.max(0,Math.min(100,(r.top+r.height/2-rect.top)/rect.height*100))};
        }).filter(m=>m.label);
        const frame=mapFrame27(map);
        const image=frame?media.capture(frame):null;
        const url=(P[provider].hosts || [P[provider].host]).includes(location.hostname)
            ? location.origin+location.pathname : '';
        return {t:'map27',c:image?[image]:[],markers,
            attribution:textOf(map.querySelector('.mapboxgl-ctrl-attrib')).slice(0,500),
            url};
    }

    function renderMap27(node,renderChild) {
        const wrap=document.createElement('div');wrap.className='map27';
        const region=document.createElement('div');region.className='map27-frame';
        if(node.c?.length) {
            for(const child of node.c)region.append(renderChild(child));
            for(const marker of node.markers||[]) {
                if(!Number.isFinite(marker.x)||!Number.isFinite(marker.y))continue;
                const pin=document.createElement('span');
                pin.className='map27-pin';
                pin.textContent='📍 '+String(marker.label||'').slice(0,180);
                pin.style.left=Math.max(0,Math.min(100,marker.x))+'%';
                pin.style.top=Math.max(0,Math.min(100,marker.y))+'%';
                region.append(pin);
            }
        }else{
            region.textContent='Não foi possível copiar os pixels do mapa WebGL.';
        }
        wrap.append(region);
        if(node.markers?.length){
            const list=document.createElement('div');list.className='map27-list';
            for(const m of node.markers){
                const item=document.createElement('span');item.textContent='📍 '+String(m.label||'').slice(0,180);
                list.append(item);
            }
            wrap.append(list);
        }
        const note=document.createElement('small');
        note.textContent=(node.c?.length?'Imagem estática do mapa. ':'Mapa disponível na conversa original. ')+
            String(node.attribution||'');
        wrap.append(note);
        try{
            const url=new URL(node.url);
            if(url.protocol==='https:' && ['chatgpt.com','grok.com','www.grok.com'].includes(url.hostname) &&
                /^\/(?:c|chat|prompt|conversation)\/[\w-]+\/?$/.test(url.pathname)){
                const link=document.createElement('a');
                link.href=url.origin+url.pathname;link.target='_blank';link.rel='noopener noreferrer';
                link.textContent='Abrir mapa interativo na conversa original';
                link.className='map27-link';wrap.append(link);
            }
        }catch{}
        return wrap;
    }

    function previewMarkup27(source){
        const text=String(source||'').trim().replace(/^(?:html|svg)\s*\n/i,'');
        return text.length<=200000 && /^(?:<!doctype\s+html[^>]*>\s*|<!--[^]*?-->\s*)?<(?:svg|html|body|div|section|article|table|p|img|figure|main|h[1-6]|canvas|ul|ol)\b/i.test(text)?text:'';
    }

    function previewTemplate27(source){
        const template=document.createElement('template');
        template.innerHTML=source;
        return template.content;
    }

    function previewSvg27(svg){
        const captured=captureSvg26(svg,true);
        if(!captured)return document.createTextNode('SVG não compatível ou muito grande.');
        return renderSvg26(captured);
    }

    function previewHTML27(source){
        const wrap=document.createElement('div');wrap.className='preview27-body';
        const allowed=new Set([...HTML_TAGS,'section','article','main','header','footer','img']);
        const cssAllowed=new Set(['color','background-color','font-size','font-weight','font-style','text-align',
            'border-color','border-width','border-style','border-radius','padding','margin','width','height',
            'max-width','line-height','white-space','display','gap','flex-direction','justify-content','align-items']);
        let count=0;
        function render(node){
            if(node.nodeType===3)return document.createTextNode(node.nodeValue||'');
            if(node.nodeType!==1||++count>3000)return document.createTextNode('');
            const tag=node.localName;
            if(tag==='svg')return previewSvg27(node);
            if(tag==='canvas')return document.createTextNode('[Canvas exige JavaScript; execução desativada.]');
            if(!allowed.has(tag))return document.createTextNode('');
            if(tag==='img'){
                const src=node.getAttribute('src')||'';
                if(/^data:image\/svg\+xml;base64,/i.test(src)){
                    try{
                        const raw=src.slice(src.indexOf(',')+1);
                        if(raw.length>200000)throw Error('Limite');
                        const decoded=new TextDecoder().decode(Uint8Array.from(atob(raw),c=>c.charCodeAt(0)));
                        const svg=previewTemplate27(decoded).querySelector('svg');
                        if(svg)return previewSvg27(svg);
                    }catch{}
                    return document.createTextNode('[SVG Base64 não compatível]');
                }
                const img=document.createElement('img');
                img.alt=node.getAttribute('alt')||'Imagem';
                img.referrerPolicy='no-referrer';
                if(rasterData(src)&&src.length<=4*1024*1024)img.src=src;
                else {
                    try{
                        const url=new URL(src);
                        if(url.protocol==='https:'&&!url.username&&!url.password)img.src=url.href;
                    }catch{}
                }
                return img;
            }
            const el=document.createElement(tag);
            if(['td','th'].includes(tag))for(const name of ['rowspan','colspan']){
                const n=Number(node.getAttribute(name));if(n>=1&&n<=100)el.setAttribute(name,n);
            }
            for(const name of cssAllowed){
                const value=safeSvgValue26(node.style?.getPropertyValue(name));
                if(value&&!/url\s*\(/i.test(value)&&value.length<=150)el.style.setProperty(name,value);
            }
            for(const child of node.childNodes)el.append(render(child));
            return el;
        }
        const body=previewTemplate27(source);
        for(const child of body.childNodes)wrap.append(render(child));
        return wrap;
    }

    function previewCode27(pre){
        const source=previewMarkup27(pre.querySelector('code')?.textContent||pre.textContent);
        if(!source)return pre;
        const wrap=document.createElement('div');wrap.className='preview27';
        const button=document.createElement('button');button.type='button';
        button.className='preview27-button';button.textContent='Visualizar HTML / SVG';
        const pane=document.createElement('div');pane.hidden=true;
        button.onclick=()=>{
            if(!pane.hidden){pane.hidden=true;button.textContent='Visualizar HTML / SVG';return;}
            pane.replaceChildren(previewHTML27(source));pane.hidden=false;
            button.textContent='Ocultar visualização';
        };
        wrap.append(pre,button,pane);return wrap;
    }

    const launcherBefore27=startLauncher;
    startLauncher=function(){
        launcherBefore27();
        const shadow=document.getElementById('multiai-hub-host')?.shadowRoot;
        if(!shadow||shadow.querySelector('#visual27-style'))return;
        const style=document.createElement('style');style.id='visual27-style';
        style.textContent=[
            '.map27{border:1px solid #414753;border-radius:10px;padding:10px;margin:10px 0;}',
            '.map27-frame{position:relative;overflow:hidden;min-height:60px;}',
            '.map27-frame img{width:100%;height:auto;margin:0!important;display:block;}',
            '.map27-pin{position:absolute;transform:translate(-50%,-50%);font-size:10px;color:#111;background:#fff;border-radius:5px;padding:3px;pointer-events:none;max-width:140px;}',
            '.map27-list{display:flex;flex-wrap:wrap;gap:5px;margin:6px 0;font-size:11px;}',
            '.map27-list span{background:#303641;border-radius:5px;padding:3px 5px;}',
            '.map27-link{display:block;margin-top:8px;}',
            '.preview27-button{font-size:12px;margin:0 0 8px;}',
            '.preview27-body{border:1px solid #414753;border-radius:8px;padding:10px;background:#fff;color:#222;overflow:auto;margin:8px 0;}',
            '.preview27-body img{max-width:100%;height:auto;}'
        ].join('\n');
        shadow.append(style);
    };


    // ===== MultiAI Hub 3.2: diagnóstico do editor =====
    if (provider) {
        GM_registerMenuCommand('MultiAI: copiar diagnóstico do provedor', async () => {
            const p = P[provider];
            const describe = el => el ? {
                tag:el.tagName, type:el.getAttribute('type'),
                testid:el.getAttribute('data-testid'),
                aria:el.getAttribute('aria-label'),
                placeholder:el.getAttribute('placeholder'),
                classe:String(el.getAttribute('class')||'').slice(0,250)
            } : null;
            const editor=editable(p);
            const scope=composerScope(editor);
            const data={
                provider,
                editor:describe(editor),
                caracteresEditor:composerText29(editor).length,
                caracteresVisiveis:textOf(editor).length,
                blocosEditor:editor?Array.from(editor.children).map(el=>el.tagName).slice(0,40):[],
                enviar:describe(sendControl(p,editor)),
                parar:describe(stopControl(p)),
                respostas:p.answer.map(selector=>({selector,quantidade:qs(document,selector).filter(visible).length})),
                anexos:scope?qs(scope,'input[type="file"]').map(describe):[],
                botoes:scope?qs(scope,'button,[role="button"]').filter(visible).slice(-24).map(describe):[]
            };
            await GM_setClipboard(JSON.stringify(data,null,2));
            alert('Diagnóstico copiado. Nenhum conteúdo da conversa foi incluído.');
        });
    }

    if (MultiAIChrome.hubPage && activated) {
        whenBody(startLauncher);
    } else if (activated && provider && MultiAIChrome.role?.provider === provider) {
        const role = MultiAIChrome.role;
        if (validId(role.hub) && validId(role.token)) startWorker(role);
    }

})().catch(error => {
    console.error('[MultiAI Hub] Inicialização:', error);
    if (MultiAIChrome.hubPage) MultiAIChrome.showError(error);
});
