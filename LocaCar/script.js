// ======== FILTRO DE CATEGORIAS ========
const botoes = document.querySelectorAll('.categorias button');
const carros = document.querySelectorAll('.carro-card');

botoes.forEach(botao => {
  botao.addEventListener('click', () => {
    const categoria = botao.getAttribute('data-categoria');

    // Destacar botão ativo
    botoes.forEach(b => b.classList.remove('ativo'));
    botao.classList.add('ativo');

    // Mostrar ou esconder carros
    carros.forEach(carro => {
      if (categoria === 'todos' || carro.dataset.categoria === categoria) {
        carro.style.display = 'block';
      } else {
        carro.style.display = 'none';
      }
    });
  });
});

// ======== RESERVA DE VEÍCULO ========
const botoesReserva = document.querySelectorAll('.reservar');

botoesReserva.forEach(botao => {
  botao.addEventListener('click', () => {
    const card = botao.closest('.carro-card');
    const data = card.querySelector('.data-reserva').value;
    const nomeCarro = card.querySelector('h3').textContent;

    if (!data) {
      alert('Por favor, selecione uma data para reserva.');
      return;
    }

    alert(`Reserva realizada com sucesso!\n\nVeículo: ${nomeCarro}\nData: ${data}`);
  });
});
