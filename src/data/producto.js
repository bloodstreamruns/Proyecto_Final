// Productos del catálogo (ejemplos iniciales, reemplazar con el inventario real).
// Campos: id, nombre, marca, compatibilidad, categoria (id de categorias.js), imagen, alt.
const productos = [
    {
        id: "pastillas-freno-delanteras",
        nombre: "Pastillas de freno delanteras",
        marca: "Marca por definir",
        compatibilidad: "Toyota Corolla 2008-2014",
        categoria: "frenos",
        imagen: "/src/assets/img/productos/producto-ejemplo.svg",
        alt: "Pastillas de freno delanteras"
    },
    {
        id: "filtro-aceite",
        nombre: "Filtro de aceite",
        marca: "Marca por definir",
        compatibilidad: "Nissan Sentra 2010-2016",
        categoria: "motor",
        imagen: "/src/assets/img/productos/producto-ejemplo.svg",
        alt: "Filtro de aceite"
    },
    {
        id: "amortiguador-trasero",
        nombre: "Amortiguador trasero",
        marca: "Marca por definir",
        compatibilidad: "Honda Civic 2006-2011",
        categoria: "suspension",
        imagen: "/src/assets/img/productos/producto-ejemplo.svg",
        alt: "Amortiguador trasero"
    },
    {
        id: "bateria-12v",
        nombre: "Batería 12V",
        marca: "Marca por definir",
        compatibilidad: "Universal para autos de pasajeros",
        categoria: "electrico",
        imagen: "/src/assets/img/productos/producto-ejemplo.svg",
        alt: "Batería de 12 voltios"
    }
];

export default productos;