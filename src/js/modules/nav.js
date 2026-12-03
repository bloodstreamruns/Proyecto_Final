const header = document.querySelector('[data-role="site-header"]');
const boton = document.querySelector('[data-role="nav-toggle"]');
const menu = document.querySelector('[data-role="site-nav"]');

if (header && boton && menu) {
    const alternar = (abierto) => {
        header.classList.toggle('is-open', abierto);
        boton.setAttribute('aria-expanded', String(abierto));
        boton.querySelector('.visually-hidden').textContent = abierto ? 'Cerrar menú' : 'Abrir menú';
    };

    boton.addEventListener('click', () => {
        alternar(boton.getAttribute('aria-expanded') !== 'true');
    });

    menu.addEventListener('click', (evento) => {
        if (evento.target.closest('a')) {
            alternar(false);
        }
    });

    document.addEventListener('keydown', (evento) => {
        if (evento.key === 'Escape' && header.classList.contains('is-open')) {
            alternar(false);
            boton.focus();
        }
    });
}