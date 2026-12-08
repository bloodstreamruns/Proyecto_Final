import '../less/style.less';

import './modules/nav.js';
import './modules/catalogo-filtro.js';
import './modules/galeria-lightbox.js';
import './modules/validacion.js';

const paginas = import.meta.glob('./pages/*.js');
const cargarPagina = paginas[`./pages/${document.body.dataset.pagina}.js`];

if (cargarPagina) {
    cargarPagina();
}

