document.addEventListener('DOMContentLoaded', () => {
  const container = document.querySelector('.container');
  const avatarWrapper = document.querySelector('.avatar-wrapper');
  const cards = document.querySelectorAll('.card');
  const backBtn = document.querySelector('.back-btn'); // dentro de DOMContentLoaded

  // Expansión al pulsar el avatar
  avatarWrapper.addEventListener('click', () => {
    container.classList.toggle('expanded');
  });

  // Tarjetas: abrir/cerrar al pulsar (en móviles)
  cards.forEach(card => {
    card.addEventListener('click', () => {
      if (card.classList.contains('active')) {
        card.classList.remove('active');
      } else {
        cards.forEach(c => c.classList.remove('active'));
        card.classList.add('active');
      }
    });
  });

  // Botón "Volver" en móvil
  if (backBtn) {
    backBtn.addEventListener('click', () => {
      container.classList.remove('expanded');
      // Cerrar cualquier tarjeta abierta
      cards.forEach(c => c.classList.remove('active'));
    });
  }
});