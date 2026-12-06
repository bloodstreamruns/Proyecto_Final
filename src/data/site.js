const sitio = {
    nombre: "Atlas Repuestos",
    eslogan: "Repuestos para autos",
    descripcion: "Emprendimiento familiar dedicado a la venta de repuestos para autos.",
    colorTema: "#053f52",
    anio: new Date().getFullYear()
};

export const menu = [
    { texto: "Inicio", href: "index.html" },
    { texto: "Nosotros", href: "nosotros.html" },
    { texto: "Catálogo", href: "catalogo.html" },
    { texto: "Cómo comprar", href: "como-comprar.html" },
    { texto: "Galería", href: "galeria.html" },
    { texto: "Blog", href: "blog.html" },
    { texto: "Eventos", href: "eventos.html" },
    { texto: "Contacto", href: "contacto.html" },
    { texto: "FAQ", href: "faq.html" },
    { texto: "Cotizar", href: "cotizaciones.html", destacado: true }
];

export default sitio;