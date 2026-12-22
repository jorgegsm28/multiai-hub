# MultiAI Hub

**Versão 3.6.0 · Extensão gratuita para Google Chrome**

Compare respostas de **ChatGPT, Gemini, DeepSeek, Claude e Grok** lado a lado, usando suas próprias sessões autenticadas. Não exige Tampermonkey, chaves de API ou assinatura do Hub. Os limites e planos de cada IA continuam valendo.

## Download e instalação

**[Baixar a versão mais recente](https://github.com/jorgegsm28/multiai-hub/releases/latest)**

1. Na página de lançamento, abra **Assets** e baixe o arquivo MultiAI-Hub-Chrome-v3.6.0.zip ou o ZIP correspondente à última versão. Não use o arquivo automático *Source code*.
2. Extraia o ZIP em uma pasta permanente, por exemplo Documentos/MultiAI-Hub. Não apague essa pasta depois da instalação.
3. Se você usava o MultiAI Hub no Tampermonkey, desative apenas o script do Hub.
4. Digite chrome://extensions na barra de endereços do Chrome.
5. Ative o **Modo do desenvolvedor** e clique em **Carregar sem compactação**.
6. Selecione a pasta extraída que contém manifest.json.
7. Fixe a extensão no menu de extensões do Chrome (ícone de quebra-cabeça), abra o MultiAI Hub e clique em **Conectar**.
8. Faça login nos provedores selecionados, caso necessário, mantenha as abas abertas e envie uma mensagem de teste.

**[Manual de instalação ilustrado (PDF)](Manual-de-Instalacao-MultiAI-Hub.pdf)** — as imagens do PDF ilustram uma versão anterior; o procedimento permanece o mesmo.

## Recursos

- Envio paralelo de prompts para as cinco IAs, com seleção individual e reconexão.
- Captura de textos, imagens, tabelas, fórmulas, códigos, gráficos e diagramas disponibilizados pelos sites.
- Ditado em português brasileiro para transcrever e enviar texto.
- Anexos e downloads conforme o suporte de cada plataforma.
- Verificação opcional de novas versões.

## Atualizar

1. No Hub, abra **Atualizações** e ative a consulta de lançamentos públicos do GitHub.
2. Se houver uma nova versão, baixe o ZIP na [página de lançamentos](https://github.com/jorgegsm28/multiai-hub/releases).
3. Aguarde todos os envios em andamento terminarem. Extraia os arquivos na **mesma pasta** da extensão instalada e substitua os antigos.
4. Acesse chrome://extensions e clique em **Recarregar** no cartão do MultiAI Hub.
5. Reabra o Hub e reconecte os provedores.

O aviso é automático quando a consulta está ativa; a instalação da atualização é manual.

## Suporte

- Se o Chrome não carregar a extensão, verifique se a pasta escolhida contém manifest.json e a subpasta icons.
- Se uma IA parar de responder, verifique o login e reconecte sua aba.
- Alguns elementos interativos podem ser exibidos de forma estática ou ficar disponíveis somente na aba original.
- Para reportar falhas, informe versão, provedor e tipo de componente. Não inclua conversas privadas ou credenciais.
- Consulte também [instruções adicionais](LEIA-ME.md) e [privacidade e permissões](PRIVACIDADE.md).

## Versões

- **3.6.0** — distribuição pública reorganizada; documentação do desenvolvedor separada; manual ilustrado, ícones e arquivos de instalação preservados.
- **3.5.0** — captura de gráficos do Gemini via full-width-image e recuperação restrita ao CDN lh3.googleusercontent.com; verificação de lançamentos públicos.
- **3.4** — ditado universal e motor original portado para Chrome.

Distribuição local gratuita, fora da Chrome Web Store. O funcionamento depende das interfaces web dos provedores e precisa de validação em sessões reais.
