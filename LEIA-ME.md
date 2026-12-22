# MultiAI Hub — extensão Chrome 3.6.0
Continuação da série MultiAI Hub 3.x em Manifest V3.

## Instalação gratuita no Chrome, sem Tampermonkey
1. Extraia o ZIP para uma pasta permanente, por exemplo Documentos/MultiAI-Hub.
2. Se o script MultiAI Hub estiver instalado no Tampermonkey, desative apenas esse script. Não é necessário desinstalar o Tampermonkey.
3. Na barra de endereços do Chrome, digite chrome://extensions e pressione Enter.
4. Ative o **Modo do desenvolvedor**.
5. Clique em **Carregar sem compactação** e selecione a pasta extraída que contém o manifest.json.
6. Abra o menu de extensões (peça de quebra-cabeça) e fixe o MultiAI Hub.
7. Clique no ícone MultiAI Hub (ou reabra o painel existente).
8. Selecione as IAs, clique em **Conectar** e confira o login em cada aba aberta. Envie primeiro uma mensagem curta.

Se uma versão anterior estiver ativa em abas já abertas, atualize essas abas depois de desativar o userscript. O Hub abre suas próprias abas de trabalho; abas pessoais não são utilizadas automaticamente. Mantenha as abas de trabalho abertas para receber as respostas.

## Recursos preservados
- ChatGPT, Gemini, DeepSeek, Claude e Grok, em paralelo.
- Captura de respostas, texto formatado, imagens, tabelas, matemática, código, componentes visuais e Mermaid, conforme as possibilidades do motor 3.x.
- Anexos e solicitações de download na conversa original.
- Ditado pt-BR, local quando o navegador oferece o recurso; ditado on-line opcional com consentimento.
- Sem servidores próprios, APIs pagas, chaves ou assinatura do Hub.
- Os limites e planos próprios de cada provedor continuam válidos.

## Diagnóstico
Em uma aba de um dos cinco provedores, clique com o botão direito no ícone da extensão e escolha “Copiar diagnóstico MultiAI nesta aba”. O diagnóstico descreve seletores e contagens, sem copiar o conteúdo das conversas. Se não funcionar, recarregue a aba após instalar a extensão.

## Atualização
Guarde a pasta da extensão. Para atualizar, substitua os arquivos por uma versão mais recente e clique em Recarregar na página chrome://extensions. Recarregue o Hub. Reconecte os provedores e não atualize durante um envio.

## Limites
A extensão depende das interfaces web dos provedores. Uma alteração nessas páginas pode exigir ajustes. Alguns elementos interativos e mapas podem ser exibidos como representações estáticas ou exigir a aba original. A extensão não executa código gerado pelas IAs. O suporte a ditado e a arquivos de áudio não é universal.
A instalação local é gratuita; não há publicação na Chrome Web Store nesta versão. Para instalar em outro computador, basta repetir as etapas com o ZIP.
Esta versão inclui correção de captura do gráfico do Gemini; falta validar ponta a ponta em um Chrome real. O PDF aprovado ilustra a versão 1.0.0; o procedimento de instalação permanece o mesmo.


## Verificar atualizações pelo GitHub (3.6.0)
O botão **Atualizações**, no topo do Hub, abre o verificador.
1. O repositório oficial é jorgegsm28/multiai-hub.
2. Abra "Ver lançamentos no GitHub" para consultar as versões publicadas. Não informe tokens de acesso à extensão.
3. Para receber avisos de versões públicas, clique em **Ativar consulta** e autorize o acesso à API pública do GitHub. A consulta ocorre a cada seis horas e também pode ser solicitada manualmente.
4. Se houver versão estável mais recente, o Hub mostra um aviso e o link do ZIP correspondente, quando publicado.
5. Espere os envios terminarem. Baixe e extraia o ZIP na mesma pasta da extensão instalada, substituindo os arquivos. Em chrome://extensions, clique em **Recarregar** no cartão do MultiAI Hub. Feche/reabra o Hub e reconecte os provedores.
6. Para parar a consulta, clique em **Desativar consulta**.

A extensão é distribuída gratuitamente pelo GitHub. Os planos e limites de cada IA são independentes.
