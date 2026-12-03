# Respostas técnicas — Aula 01

Estudante: Ana Clara Cunha Santos

## Ticket de saída — proposta de respostas para revisão
1. O navegador inicia a requisição HTTP e o servidor responde com os recursos solicitados.
2. O HTML é o arquivo original; o DOM é a representação em memória que pode ser alterada pelo JavaScript.
3. O histórico de commits, os arquivos separados e a interação demonstram o incremento; a execução no navegador ainda precisa ser confirmada.
4. Rota sugerida: Python, com `python -m http.server 8000`. A rota efetivamente utilizada pela estudante não foi confirmada.

## Fluxo
O navegador solicita index.html, css/style.css e js/app.js. O botão #acao dispara um evento de clique; o JavaScript altera textContent de #status, sem reescrever o HTML no servidor. A mensagem informa que nenhum dado é enviado.

## Evidências e pendências
O código e o backlog foram personalizados e registrados no Git. A inspeção do Network, do Console e a autoavaliação individual de pré-requisitos precisam de confirmação da estudante. Não foram simuladas observações pessoais.
