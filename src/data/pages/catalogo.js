import productos from '../productos.js';
import categorias from '../categorias.js';

const etiqueta = (n) => `${n} ${n === 1 ? 'repuesto' : 'repuestos'}`;

// Cada categoría con sus repuestos, para armar una sección por categoría.
const secciones = categorias.map((categoria) => {
    const lista = productos.filter((producto) => producto.categoria === categoria.id);
    return { ...categoria, productos: lista, total: lista.length, etiqueta: etiqueta(lista.length) };
});

export default {
    titulo: "Catálogo",
    descripcion: "Catálogo de repuestos para autos de Atlas Repuestos, organizado por categoría.",
    hero: {
        titulo: "Catálogo de repuestos",
        texto: "Encuentra el repuesto que necesitas por categoría y pide tu cotización."
    },
    categorias: secciones,
    totalProductos: etiqueta(productos.length)
};
