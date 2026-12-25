# Dados e permissões do MultiAI Hub (versão local)
O MultiAI Hub funciona no navegador e não tem servidor próprio, anúncios, telemetria ou API de IA configurada.

- Prompts, respostas, estados de conexão e anexos temporários são guardados localmente no armazenamento da extensão. Esses dados são usados para transportar informações entre o painel e suas abas de trabalho.
- Enviar encaminha o prompt e os anexos para as plataformas que você seleciona, sujeito ao suporte de cada site. Cada plataforma processa dados conforme suas próprias condições e políticas.
- A extensão não solicita senhas nem lê cookies para autenticação: utiliza as sessões já abertas ou iniciadas por você nos sites.
- O acesso predefinido a sites abrange os domínios de ChatGPT, Gemini, DeepSeek, Claude e Grok, mais o host lh3.googleusercontent.com para recuperar imagens de gráficos do Gemini. Domínios adicionais podem ser autorizados pelo usuário ao configurar IAs personalizadas, e api.github.com pode ser autorizado para a consulta de atualizações. O painel pode carregar URLs de imagens presentes em respostas ou na prévia de código que você escolher abrir.
- Ditado local é preferido. Caso o usuário autorize o modo on-line, a fala pode ser processada pelo serviço de reconhecimento do navegador. O Hub só envia o texto transcrito às IAs depois de o usuário clicar em Enviar.
- A permissão de armazenamento sem limite padrão permite preservar imagens e arquivos temporários maiores. A permissão de área de transferência serve para copiar as respostas ou o diagnóstico. O menu de contexto disponibiliza o diagnóstico.
- Limpar remove do painel os dados das IAs selecionadas; anexos temporários são limpos pelo motor após uso ou expiração. Remover a extensão pelo Chrome apaga o seu armazenamento local, mas não as conversas que já foram enviadas aos provedores.
- Não há sincronização de histórico pelo Hub entre computadores. A seleção de IAs permanece no armazenamento local, mesmo quando o painel é fechado. IAs personalizadas recém-adicionadas ficam desmarcadas até seleção explícita.

## Verificação opcional de atualizações (v3.6)
- O verificador permanece desativado até você autorizar a consulta ao domínio api.github.com no painel Atualizações. Quando ativo, consulta somente os metadados públicos do lançamento mais recente do repositório indicado (por padrão, jorgegsm28/multiai-hub).
- A consulta usa HTTPS sem autenticação, cookies ou tokens. Não transmite prompts, respostas, arquivos, senhas, histórico, identificadores do Hub ou dados das contas nas IAs. O GitHub recebe os dados técnicos normais de uma requisição web (incluindo IP).
- As consultas periódicas ocorrem aproximadamente a cada seis horas enquanto autorizadas. Você pode desativá-las no painel e revogar a permissão do GitHub.
- A atualização é manual. O Hub informa a versão e oferece links para a página oficial do lançamento e, se o ZIP esperado estiver publicado, para o arquivo. Não executa nem instala código remoto.
- Repositórios privados podem ser acessados pelo usuário autenticado em uma aba normal do GitHub. A consulta automática sem autenticação não pode ler seus lançamentos.

## Imagens de execução de código do Gemini (3.5.0)
A permissão de host adicional é limitada a https://lh3.googleusercontent.com/. A extensão tenta recuperar imagens presentes na resposta de uma aba Gemini conectada, para um envio ativo. A solicitação de recuperação via serviço da extensão não envia cookies nem credenciais, não segue redirecionamentos e aceita somente imagens raster de até 3 MiB. Nenhum novo script é injetado no host de imagens. Os dados são mantidos no armazenamento local do Hub. Se o recurso estiver protegido ou indisponível, a imagem pode precisar ser vista na aba original.

## IAs personalizadas (4.0 experimental)
O usuário concede acesso ao domínio HTTPS escolhido. Nome, URL e seletores ficam no armazenamento local da extensão. O Hub usa a sessão autenticada do próprio usuário e envia o prompt ao site selecionado. A remoção da configuração não revoga automaticamente a permissão do domínio; revogue-a nos controles do Chrome.
