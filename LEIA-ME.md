# MultiAI Hub 4.1.0

A versão inclui um **recurso experimental** de cadastro de IAs personalizadas. Para a instalação e a atualização, leia o [Manual ilustrado (PDF)](Manual-de-Instalacao-MultiAI-Hub.pdf) e o [README](README.md).

## Configurar uma IA personalizada

1. Abra o Hub e clique em **+ Adicionar / gerenciar IA**.
2. Informe o nome e a URL HTTPS e clique em **Abrir seleção visual**. Autorize somente o domínio que deseja integrar.
3. Na aba aberta, faça login diretamente no serviço e abra uma conversa de teste com uma resposta existente, sem dados pessoais.
4. Volte ao gerenciador e clique em **Iniciar seleção na aba aberta**.
5. Siga as etapas na página: selecione o campo de mensagem, o botão de envio, o bloco de resposta e, se visível, o botão de parada. Se não houver botão de parada, pule essa etapa.
6. Volte ao gerenciador, confira os seletores identificados e clique em **Salvar integração**. Clique em **Recarregar Hub** somente quando não houver envio ativo.
7. A nova IA fica desmarcada por padrão. Selecione apenas a nova IA, clique em **Conectar** e envie uma mensagem de teste. Faça novos envios consecutivos para verificar se cada resposta corresponde ao prompt mais recente, sem histórico ou elementos da página misturados.

Para alterar a seleção, use **Reconfigurar** no gerenciador. Para excluir a integração, use **Remover** e recarregue o painel. Remover uma integração não revoga automaticamente a permissão de domínio; faça isso nos controles do Chrome, se desejar.

## Recuperar a conversa

Use **Abrir aba** para verificar o serviço original, **Reconectar** para tentar recuperar a mesma aba e **Nova conversa** para iniciar outra. Se um envio estiver sem confirmação, verifique o site antes de reenviar.

## Limitações

- Seletores heurísticos podem falhar; páginas com iframe, Shadow DOM fechado ou editores especiais podem não funcionar.
- As IAs personalizadas não suportam anexos nesta versão; desmarque-as para enviar arquivos às IAs nativas.
- A captura rica das IAs personalizadas não foi validada de forma abrangente.
- O assistente de configuração não envia uma mensagem automaticamente.
- Confirme login, domínio e captura em sua própria sessão antes de utilizar conteúdo importante.

Não é necessário remover a extensão antiga para atualizar. Use a mesma pasta e o botão **Recarregar** do Chrome, conforme o manual.
