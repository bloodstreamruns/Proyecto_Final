const ruta = "/src/assets/img/galeria/";

const data = {
    titulo: "Galería",
    descripcion: "Galería de imágenes de Atlas Repuestos: local, productos y trabajos.",
    hero: {
        titulo: "Galería",
        texto: "Un vistazo a nuestro local, nuestros productos y nuestro trabajo."
    },
    grupos: [
        {
            id: "local",
            titulo: "Nuestro local",
            descripcion: "El lugar donde te atendemos y donde guardamos los repuestos.",
            alterno: false,
            imagenes: [
                { imagen: `${ruta}fachada-local.svg`, alt: "Fachada del local de Atlas Repuestos con su toldo amarillo", titulo: "Fachada del local" },
                { imagen: `${ruta}otra-fachada.svg`, alt: "Otra vista del local de Atlas Repuestos", titulo: "Otra vista del local" },
                { imagen: `${ruta}rotulo-local.svg`, alt: "Rótulo del local de Atlas Repuestos", titulo: "Rótulo del local" }
            ]
        },
        {
            id: "productos",
            titulo: "Productos",
            descripcion: "Algunas de las piezas que más se piden.",
            alterno: true,
            imagenes: [
                { imagen: `${ruta}bomba-agua.svg`, alt: "Bomba de agua del vehículo", titulo: "Bomba de agua" },
                { imagen: `${ruta}bujias.svg`, alt: "Tres bujías de encendido", titulo: "Bujías" },
                { imagen: `${ruta}filtro-de-aceite.svg`, alt: "Filtro de aceite cilíndrico", titulo: "Filtros de aceite" }
            ]
        },
        {
            id: "trabajo",
            titulo: "Nuestro trabajo",
            descripcion: "Cómo preparamos, asesoramos y entregamos cada pedido.",
            alterno: false,
            imagenes: [
                { imagen: `${ruta}preparacion-de-pedidos.svg`, alt: "Caja de cartón lista para despachar un pedido", titulo: "Preparación de pedidos" },
                { imagen: `${ruta}entrega-de-repuestos.svg`, alt: "Camioneta de reparto cargada con pedidos", titulo: "Entrega de repuestos" },
                { imagen: `${ruta}asesoria-tecnica.svg`, alt: "Llave de mecánico sobre fondo azul", titulo: "Asesoría técnica" }
            ]
        }
    ]
};

export default data;
