// Ventanas con las capturas completas de cada trabajo.
// Cada botón "Ver proyecto" lleva en data-modal el id de su <dialog>.

const openButtons = document.querySelectorAll('[data-modal]');
const modals = document.querySelectorAll('.screens-modal');

// Abrir la ventana del trabajo
openButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const modal = document.getElementById(button.dataset.modal);
    if (!modal) return;

    modal.showModal();
    modal.scrollTop = 0;
  });
});

modals.forEach((modal) => {
  // Cerrar con el botón "Cerrar" (la tecla Esc ya la gestiona el navegador)
  const closeButton = modal.querySelector('.screens-modal__close');
  closeButton.addEventListener('click', () => {
    modal.close();
  });

  // Cerrar al pinchar fuera, en el fondo oscuro
  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      modal.close();
    }
  });
});
