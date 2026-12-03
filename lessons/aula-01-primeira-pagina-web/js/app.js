const botao = document.querySelector('#acao');
const status = document.querySelector('#status');

botao.addEventListener('click', () => {
  status.textContent = 'Obrigado pelo interesse na leitura comunitária! Esta é uma demonstração; nenhum dado foi enviado.';
});

