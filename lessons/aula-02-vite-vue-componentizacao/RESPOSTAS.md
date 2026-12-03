# Respostas técnicas — Aula 02

Estudante: Ana Clara Cunha Santos

## Comparação
1. O cabeçalho, o cartão e o rodapé foram separados em componentes com responsabilidades próprias.
2. AppHeader.vue apresenta o tema; ProjectCard.vue apresenta a proposta do encontro; AppFooter.vue identifica o protótipo. App.vue organiza os três.
3. Componentes demais podem fragmentar trechos simples e dificultar a leitura e a manutenção.

## Fluxo e SFC
O index.html contém #app. main.js importa Vue, App.vue e os estilos, e monta a aplicação. App.vue importa os três filhos e usa suas tags no template. Os templates descrevem a interface, script setup concentra os imports e style scoped limita os estilos ao componente.

## Ticket de saída — proposta para revisão
1. Vue é o framework; Vite organiza o ambiente de desenvolvimento e o build.
2. AppHeader.vue encapsula uma região da interface com estrutura e estilos próprios.
3. App.vue importa e renderiza AppHeader, ProjectCard e AppFooter, em arquivos separados.
4. A rota npm permite HMR e build; depende de Node e das dependências instaladas. A rota realmente utilizada pela dupla não foi confirmada.

## Evidências e pendências
Os três componentes foram personalizados e estão registrados no Git. Reconstrução manual, HMR, revisão por pares e observação do Console não foram confirmados. O botão permanece estático, conforme o enunciado da aula.
