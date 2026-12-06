// Productos del catálogo (ejemplos iniciales, reemplazar con el inventario real).
// Campos: id, nombre, marca, compatibilidad, categoria (id de categorias.js), imagen, alt.
// Para usar una foto real: guardarla en src/assets/img/productos/ y cambiar el campo "imagen".
const productos = [
    {
        id: "pastillas-freno",
        nombre: "Pastillas de freno delanteras",
        marca: "Marca por definir",
        compatibilidad: "Toyota Corolla 2008-2014",
        categoria: "frenos",
        imagen: "/src/assets/img/productos/pastillas-freno.svg",
        alt: "Pastillas de freno delanteras"
    },
    {
        id: "disco-freno",
        nombre: "Disco de freno ventilado",
        marca: "Marca por definir",
        compatibilidad: "Honda Civic 2006-2011",
        categoria: "frenos",
        imagen: "/src/assets/img/productos/disco-freno.svg",
        alt: "Disco de freno ventilado"
    },
    {
        id: "liquido-frenos",
        nombre: "Líquido de frenos DOT 4",
        marca: "Marca por definir",
        compatibilidad: "Universal",
        categoria: "frenos",
        imagen: "/src/assets/img/productos/liquido-frenos.svg",
        alt: "Botella de líquido de frenos DOT 4"
    },
    {
        id: "filtro-aceite",
        nombre: "Filtro de aceite",
        marca: "Marca por definir",
        compatibilidad: "Nissan Sentra 2010-2016",
        categoria: "motor",
        imagen: "/src/assets/img/productos/filtro-aceite.svg",
        alt: "Filtro de aceite"
    },
    {
        id: "bujia",
        nombre: "Bujía",
        marca: "Marca por definir",
        compatibilidad: "Toyota Corolla 2008-2014",
        categoria: "motor",
        imagen: "/src/assets/img/productos/bujia.svg",
        alt: "Bujía"
    },
    {
        id: "correa-distribucion",
        nombre: "Correa de distribución",
        marca: "Marca por definir",
        compatibilidad: "Hyundai Accent 2012-2018",
        categoria: "motor",
        imagen: "/src/assets/img/productos/correa-distribucion.svg",
        alt: "Correa de distribución"
    },
    {
        id: "amortiguador",
        nombre: "Amortiguador trasero",
        marca: "Marca por definir",
        compatibilidad: "Honda Civic 2006-2011",
        categoria: "suspension",
        imagen: "/src/assets/img/productos/amortiguador.svg",
        alt: "Amortiguador trasero"
    },
    {
        id: "rotula",
        nombre: "Rótula de suspensión",
        marca: "Marca por definir",
        compatibilidad: "Nissan Sentra 2010-2016",
        categoria: "suspension",
        imagen: "/src/assets/img/productos/rotula.svg",
        alt: "Rótula de suspensión"
    },
    {
        id: "terminal-direccion",
        nombre: "Terminal de dirección",
        marca: "Marca por definir",
        compatibilidad: "Toyota Hilux 2005-2015",
        categoria: "suspension",
        imagen: "/src/assets/img/productos/terminal-direccion.svg",
        alt: "Terminal de dirección"
    },
    {
        id: "bateria",
        nombre: "Batería 12V",
        marca: "Marca por definir",
        compatibilidad: "Universal para autos de pasajeros",
        categoria: "electrico",
        imagen: "/src/assets/img/productos/bateria.svg",
        alt: "Batería de 12 voltios"
    },
    {
        id: "foco",
        nombre: "Foco para faro delantero",
        marca: "Marca por definir",
        compatibilidad: "Universal",
        categoria: "electrico",
        imagen: "/src/assets/img/productos/foco.svg",
        alt: "Foco para faro delantero"
    },
    {
        id: "fusibles",
        nombre: "Juego de fusibles",
        marca: "Marca por definir",
        compatibilidad: "Universal",
        categoria: "electrico",
        imagen: "/src/assets/img/productos/fusibles.svg",
        alt: "Juego de fusibles de cuchilla"
    },
    {
        id: "zapatas-freno",
        nombre: "Zapatas de freno traseras",
        marca: "Marca por definir",
        compatibilidad: "Toyota Hilux 2005-2015",
        categoria: "frenos",
        imagen: "/src/assets/img/productos/zapatas-freno.svg",
        alt: "Zapatas de freno traseras"
    },
    {
        id: "filtro-aire",
        nombre: "Filtro de aire",
        marca: "Marca por definir",
        compatibilidad: "Hyundai Accent 2012-2018",
        categoria: "motor",
        imagen: "/src/assets/img/productos/filtro-aire.svg",
        alt: "Filtro de aire de motor"
    },
    {
        id: "aceite-motor",
        nombre: "Aceite de motor 5W-30",
        marca: "Marca por definir",
        compatibilidad: "Universal",
        categoria: "motor",
        imagen: "/src/assets/img/productos/aceite-motor.svg",
        alt: "Envase de aceite de motor 5W-30"
    },
    {
        id: "filtro-combustible",
        nombre: "Filtro de combustible",
        marca: "Marca por definir",
        compatibilidad: "Nissan Sentra 2010-2016",
        categoria: "motor",
        imagen: "/src/assets/img/productos/filtro-combustible.svg",
        alt: "Filtro de combustible"
    },
    {
        id: "resorte-suspension",
        nombre: "Resorte de suspensión",
        marca: "Marca por definir",
        compatibilidad: "Honda Civic 2006-2011",
        categoria: "suspension",
        imagen: "/src/assets/img/productos/resorte-suspension.svg",
        alt: "Resorte de suspensión"
    },
    {
        id: "buje-suspension",
        nombre: "Buje de suspensión",
        marca: "Marca por definir",
        compatibilidad: "Toyota Corolla 2008-2014",
        categoria: "suspension",
        imagen: "/src/assets/img/productos/buje-suspension.svg",
        alt: "Buje de suspensión"
    },
    {
        id: "rele",
        nombre: "Relé 12V",
        marca: "Marca por definir",
        compatibilidad: "Universal",
        categoria: "electrico",
        imagen: "/src/assets/img/productos/rele.svg",
        alt: "Relé de 12 voltios"
    },
    {
        id: "alternador",
        nombre: "Alternador",
        marca: "Marca por definir",
        compatibilidad: "Toyota Corolla 2008-2014",
        categoria: "electrico",
        imagen: "/src/assets/img/productos/alternador.svg",
        alt: "Alternador"
    }
];

export default productos;
