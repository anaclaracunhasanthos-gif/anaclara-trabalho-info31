const botao = document.querySelector('#acao');
const status = document.querySelector('#status');

botao.addEventListener('click', () => {
  status.textContent = 'Interesse registrado neste protótipo. Nenhum dado foi enviado.';
});

