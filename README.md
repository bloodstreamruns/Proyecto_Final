# Atlas Repuestos

Sitio web de Atlas Repuestos, emprendimiento familiar de venta de repuestos para autos. Construido con Vite, LESS y Handlebars.

## Arranque

```
npm install
npm run dev
npm run build
```

## Flujo de trabajo

1. Crear rama desde `dev`: `feat/<nombre>-<tema>`, por ejemplo `feat/luis-galeria`.
2. Antes de abrir el PR: `git pull --rebase origin dev`.
3. Abrir PR hacia `dev`. Lo aprueba otra persona del equipo.
4. Si necesitas cambiar un archivo que no es tuyo, abre un issue o pídeselo al coordinador.

## Archivos compartidos (solo el coordinador)

`vite.config.js`, `package.json`, `package-lock.json`, `src/less/style.less`, `src/less/base/`, `src/less/layout/`, `src/components/layout/`, `src/data/index.js`, `src/data/site.js`, `src/js/main.js`, `src/js/modules/nav.js`.

## Reparto

| Área | Archivos propios |
|---|---|
| Catálogo | `ProductCard`, `CategoryCard`, `productos.js`, `categorias.js`, `catalogo-filtro.js`, `product-card.less`, `category-card.less`, `pages/catalogo.less`, `img/productos/` |
| Galería y FAQ | `GalleryItem`, `FaqItem`, `galeria-lightbox.js`, `gallery.less`, `faq.less`, `img/galeria/` |
| Blog y eventos | `BlogCard`, `EventCard`, `entradas.js`, `blog-card.less`, `event-card.less`, `pages/eventos.less`, `img/blog/`, `img/eventos/` |
| Contacto y cotizaciones | `FormField`, `validacion.js`, `form.less`, `js/pages/contacto.js`, `js/pages/cotizaciones.js` |
| Nosotros, cómo comprar e inicio | `TeamCard`, `StepCard`, `team-card.less`, `step-card.less`, `pages/home.less` |

Cada persona también es dueña de su `.html` y de su archivo en `src/data/pages/`.

## Convenciones

- **Parciales:** `{{>ui/ProductCard campo="valor"}}`. Los de layout se llaman `{{>layout/Header}}`.
- **Datos:** el contenido de cada página va en `src/data/pages/<pagina>.js`. Las listas compartidas (`productos.js`, etc.) se importan ahí y se exponen como propiedad.
- **JS:** el script de una página va en `src/js/pages/<pagina>.js` y se carga solo, según `data-pagina` del `<body>`. Los módulos de `modules/` deben verificar que su elemento exista antes de actuar.
- **LESS:** solo tokens de `base/variables.less` (colores, `@space`, `@radius`, `@font-size`). Sin hex sueltos. Media queries con `.mq(tablet, { ... })`, siempre mobile-first.
- **Color:** el amarillo `@accent-color` no es legible como texto sobre fondo claro. Usa `@accent-text-color`, o amarillo como fondo con texto oscuro.
- **Secciones oscuras:** aplica el mixin `.on-dark()` para que enlaces y foco se vean sobre petróleo.
- **Accesibilidad:** una sola `h1` por página (ya está en `PageHero`), `alt` en toda imagen, campos de formulario con `label`.