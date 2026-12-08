const sitio = {
    nombre: "Atlas Repuestos",
    eslogan: "Repuestos para autos",
    descripcion: "Emprendimiento familiar dedicado a la venta de repuestos para autos.",
    colorTema: "#053f52",
    anio: new Date().getFullYear(),
    telefono: "9251-9209",
    correo: "atlasrepuestossps@gmail.com",
    direccion: "Bo. Paz Barahona 3 Avenida, entre 15 y 16 Calle S, San Pedro Sula, Cortés",
    horarios: [
        { dias: "Lunes a viernes", horas: "8 a.m. – 5 p.m." },
        { dias: "Sábado", horas: "8 a.m. – 1 p.m." },
        { dias: "Domingo", horas: "Cerrado" }
    ]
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