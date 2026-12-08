const dialogo = document.querySelector('[data-role="lightbox"]');
const botones = Array.from(document.querySelectorAll('[data-role="galeria-abrir"]'));

if (dialogo && botones.length && typeof dialogo.showModal === 'function') {
    const imagen = dialogo.querySelector('[data-role="lightbox-imagen"]');
    const titulo = dialogo.querySelector('[data-role="lightbox-titulo"]');
    const contador = dialogo.querySelector('[data-role="lightbox-contador"]');
    const anterior = dialogo.querySelector('[data-role="lightbox-anterior"]');
    const siguiente = dialogo.querySelector('[data-role="lightbox-siguiente"]');
    const cerrar = dialogo.querySelector('[data-role="lightbox-cerrar"]');
    let actual = 0;

    const mostrar = (indice) => {
        actual = (indice + botones.length) % botones.length;
        const miniatura = botones[actual].querySelector('img');
        imagen.src = miniatura.currentSrc || miniatura.src;
        imagen.alt = miniatura.alt;
        titulo.textContent = botones[actual].dataset.titulo;
        contador.textContent = `${actual + 1} de ${botones.length}`;
    };

    botones.forEach((boton, indice) => {
        boton.addEventListener('click', () => {
            mostrar(indice);
            dialogo.showModal();
        });
    });

    anterior.addEventListener('click', () => mostrar(actual - 1));
    siguiente.addEventListener('click', () => mostrar(actual + 1));
    cerrar.addEventListener('click', () => dialogo.close());

    dialogo.addEventListener('click', (evento) => {
        if (evento.target === dialogo) {
            dialogo.close();
        }
    });

    dialogo.addEventListener('keydown', (evento) => {
        if (evento.key === 'ArrowLeft') {
            mostrar(actual - 1);
        }
        if (evento.key === 'ArrowRight') {
            mostrar(actual + 1);
        }
    });
}
