import productos from '../productos.js';
import categorias from '../categorias.js';
import entradas from '../entradas.js';
import { pasos } from './como-comprar.js';

const data = {
    titulo: "Repuestos para autos",
    descripcion: "Atlas Repuestos, emprendimiento familiar dedicado a la venta de repuestos para autos.",
    etiqueta: "Emprendimiento familiar",
    hero: {
        titulo: "Repuestos para tu auto, con atención de familia",
        texto: "Encuentra piezas para mantener tu vehículo en marcha y pide tu cotización en línea."
    },
    acciones: [
        { texto: "Ver catálogo", href: "catalogo.html", clase: "btn-accent" },
        { texto: "Solicitar cotización", href: "cotizaciones.html", clase: "btn-claro" }
    ],
    ventajas: {
        titulo: "Por qué elegir Atlas",
        items: [
            {
                titulo: "Asesoría para la pieza correcta",
                texto: "Confirmamos la compatibilidad con tu vehículo antes de cerrar la compra."
            },
            {
                titulo: "Cotización en línea",
                texto: "Pide el precio de tu repuesto desde el formulario, sin salir de casa."
            },
            {
                titulo: "Trato de familia",
                texto: "Te atendemos de forma directa, de persona a persona."
            }
        ]
    },
    secciones: {
        categorias: { titulo: "Categorías de repuestos" },
        productos: { titulo: "Productos destacados", enlace: "Ver todo el catálogo" },
        pasos: { titulo: "Comprar es sencillo", enlace: "Ver los pasos completos" },
        novedades: { titulo: "Novedades", enlace: "Ir al blog" }
    },
    categorias,
    productosDestacados: productos.slice(0, 4),
    entradasRecientes: entradas.slice(0, 3),
    pasos,
    cta: {
        titulo: "¿Buscas un repuesto?",
        texto: "Cuéntanos qué necesita tu auto y te respondemos con precio y disponibilidad.",
        acciones: [
            { texto: "Solicitar cotización", href: "cotizaciones.html", clase: "btn-accent" },
            { texto: "Contactarnos", href: "contacto.html", clase: "btn-claro" }
        ]
    }
};

export default data;
