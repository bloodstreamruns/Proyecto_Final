import sitio, { menu } from './site.js';
import indexPage from './pages/index.js';
import nosotrosPage from './pages/nosotros.js';
import catalogoPage from './pages/catalogo.js';
import comocomprarPage from './pages/como-comprar.js';
import galeriaPage from './pages/galeria.js';
import blogPage from './pages/blog.js';
import eventosPage from './pages/eventos.js';
import contactoPage from './pages/contacto.js';
import cotizacionesPage from './pages/cotizaciones.js';
import faqPage from './pages/faq.js';

const paginas = {
    '/index.html': indexPage,
    '/nosotros.html': nosotrosPage,
    '/catalogo.html': catalogoPage,
    '/como-comprar.html': comocomprarPage,
    '/galeria.html': galeriaPage,
    '/blog.html': blogPage,
    '/eventos.html': eventosPage,
    '/contacto.html': contactoPage,
    '/cotizaciones.html': cotizacionesPage,
    '/faq.html': faqPage
};

const getPageContext = (pagePath) => {
    const ruta = pagePath === '/' ? '/index.html' : pagePath;
    return {
        sitio,
        menu: menu.map((item) => ({ ...item, activo: `/${item.href}` === ruta })),
        ...(paginas[ruta] ?? {})
    };
};

export default getPageContext;