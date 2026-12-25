# MultiAI Hub

**Versão 4.1.0 · Extensão gratuita para Google Chrome (120+)**

Compare **ChatGPT, Gemini, DeepSeek, Claude e Grok** lado a lado, usando suas próprias sessões autenticadas. A versão 4.1.0 melhora a reconexão, preserva a seleção de provedores entre sessões e mantém o cadastro **experimental** de IAs personalizadas por seleção visual de elementos. Não exige Tampermonkey, chaves de API nem assinatura do Hub. Continuam valendo as condições e os limites de cada plataforma.

## Baixar e instalar

**[Baixar a versão mais recente](https://github.com/jorgegsm28/multiai-hub/releases/latest)** · **[Manual ilustrado de instalação e atualização (PDF)](Manual-de-Instalacao-MultiAI-Hub.pdf)**

1. Em **Assets**, baixe o arquivo oficial `MultiAI-Hub-Chrome-v4.1.0.zip` ou o ZIP da versão mais recente. Não use os arquivos automáticos *Source code*.
2. Extraia o ZIP para uma pasta permanente, por exemplo `Documentos/MultiAI-Hub`. A pasta escolhida deve conter diretamente `manifest.json`.
3. Se usava o MultiAI Hub no Tampermonkey, desative apenas o script do Hub.
4. No Chrome, abra `chrome://extensions`, ative **Modo do desenvolvedor** e clique em **Carregar sem compactação**.
5. Selecione a pasta extraída. Fixe o ícone do MultiAI Hub, abra a extensão e clique em **Conectar**.
6. Faça login nas IAs escolhidas, mantenha as abas abertas e envie um teste.

**Já tem a extensão instalada? Siga a atualização abaixo. Não a remova.**

## Atualizar preservando a instalação

1. Abra **Atualizações** no Hub. Confirme `jorgegsm28/multiai-hub`, clique em **Ativar consulta**, autorize a consulta ao GitHub e use **Verificar agora**. Também é possível abrir a [página oficial de lançamentos](https://github.com/jorgegsm28/multiai-hub/releases).
2. Baixe o ZIP oficial da nova versão e extraia em uma pasta temporária. Não use o código-fonte automático.
3. Aguarde os envios em andamento terminarem, feche o painel do Hub e guarde uma cópia de segurança dos arquivos da instalação atual.
4. Localize a pasta **originalmente carregada** no Chrome e copie para ela o conteúdo extraído da nova versão, substituindo os arquivos existentes. Não crie uma subpasta extra.
5. Em `chrome://extensions`, clique em **Recarregar** no cartão da extensão já instalada. **Não remova, não instale outra cópia e não mude a pasta de instalação**. Isso evita perder o armazenamento local associado à extensão original.
6. Confira a nova versão no cartão do Chrome, reabra o Hub, reconecte as IAs e verifique as configurações e os envios com uma mensagem simples.

A consulta ao GitHub pode avisar de uma versão nova automaticamente, mas não instala a atualização. O procedimento detalhado, inclusive recuperação em caso de erro, está no [manual PDF](Manual-de-Instalacao-MultiAI-Hub.pdf).

## Recursos

- Envio paralelo para as cinco IAs nativas, com seleção persistente e reconexão que tenta reutilizar a aba vinculada.
- **Abrir aba** leva à conversa original; **Nova conversa** abre intencionalmente outra aba. Envios anteriores sem confirmação impedem a recuperação automática quando a aba não responde.
- Captura de textos, imagens, tabelas, fórmulas, códigos, gráficos e diagramas conforme o suporte de cada plataforma.
- Ditado em português brasileiro, anexos e downloads conforme o suporte.
- Verificador opcional de lançamentos públicos do GitHub.
- Cadastro experimental de IAs via **+ Adicionar / gerenciar IA**, com permissão HTTPS solicitada para o domínio escolhido e seletores de campo, envio e resposta.

Integrações personalizadas não suportam anexos nesta versão. O funcionamento dos seletores e a captura dependem da página de cada IA. Faça testes de mensagens consecutivas antes de adotá-las. Não há garantia de compatibilidade universal.

## Suporte e privacidade

Se o Chrome não carregar a extensão, confira a pasta que contém `manifest.json` e `icons/`. Se um provedor parar de responder, use **Abrir aba** para conferir o login e a última mensagem; use **Reconectar** para recuperar a conversa existente. Se um envio ficou incerto, confirme no site antes de abrir uma nova conversa ou reenviar. Se a aba estiver perdida, a recuperação pode criar uma nova conversa. Conteúdos interativos podem ficar disponíveis apenas no site original. Ao relatar falhas, informe versão, provedor e tipo de erro, sem divulgar credenciais ou conversas privadas.

- [Procedimento para IAs personalizadas](LEIA-ME.md)
- [Privacidade e permissões](PRIVACIDADE.md)

## Histórico

- **4.1.0** — recuperação de abas nativas e personalizadas, proteção contra repetição em conexões incertas, abertura direta da conversa, seleção persistente e correção do aviso de atualização.
- **4.0.0** — cadastro e configuração visual de IAs personalizadas, permissões de host sob demanda e colunas adicionais; recurso experimental.
- **3.6.0** — distribuição pública reorganizada, manual ilustrado e ícones preservados.
- **3.5.0** — captura de gráficos do Gemini e verificação de lançamentos.
- **3.4** — ditado universal e motor original portado para Chrome.

Distribuição local gratuita, fora da Chrome Web Store. A extensão depende das interfaces web dos provedores, que podem mudar.
