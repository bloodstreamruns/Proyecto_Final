const catalogo = document.querySelector('[data-role="catalogo"]');

if (catalogo) {
    const enlaces = catalogo.querySelectorAll('[data-filtro]');
    const secciones = catalogo.querySelectorAll('[data-seccion]');
    const lista = catalogo.querySelector('[data-role="catalogo-lista"]');
    const estado = catalogo.querySelector('[data-role="catalogo-estado"]');

    // Si una foto de categoría no existe todavía, se oculta en vez de mostrar el icono roto.
    catalogo.querySelectorAll('.category-card-img img').forEach((img) => {
        const ocultar = () => { img.style.display = 'none'; };
        if (img.complete && img.naturalWidth === 0) ocultar();
        img.addEventListener('error', ocultar);
    });

    const existe = (id) => id === 'todas' || [...secciones].some((seccion) => seccion.dataset.seccion === id);

    const filtrar = (categoria, desplazar) => {
        let visibles = 0;

        secciones.forEach((seccion) => {
            const mostrar = categoria === 'todas' || seccion.dataset.seccion === categoria;
            seccion.hidden = !mostrar;
            if (mostrar) visibles += seccion.querySelectorAll('[data-categoria]').length;
        });

        let nombre = '';
        enlaces.forEach((enlace) => {
            const activo = enlace.dataset.filtro === categoria;
            enlace.classList.toggle('is-active', activo);
            if (activo) {
                enlace.setAttribute('aria-current', 'true');
                nombre = enlace.querySelector('.category-card-nombre').textContent.trim();
            } else {
                enlace.removeAttribute('aria-current');
            }
        });

        if (estado) {
            const cantidad = visibles === 1 ? '1 repuesto' : `${visibles} repuestos`;
            estado.textContent = categoria === 'todas'
                ? `${cantidad} en ${secciones.length} categorías.`
                : `${cantidad} en ${nombre}.`;
        }

        if (desplazar && lista) {
            lista.scrollIntoView({ block: 'start' });
        }
    };

    enlaces.forEach((enlace) => {
        enlace.addEventListener('click', (evento) => {
            evento.preventDefault();
            const categoria = enlace.dataset.filtro;
            history.replaceState(null, '', `#${categoria}`);
            filtrar(categoria, true);
        });
    });

    const desdeHash = () => {
        const id = window.location.hash.slice(1);
        return existe(id) ? id : 'todas';
    };

    window.addEventListener('hashchange', () => filtrar(desdeHash(), true));

    const inicial = desdeHash();
    filtrar(inicial, inicial !== 'todas');
}
