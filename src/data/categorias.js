// Categorías del catálogo. El campo "id" se usa como data-categoria en las tarjetas de producto.
const categorias = [
    {
        id: "frenos",
        nombre: "Frenos",
        descripcion: "Discos y pastillas de freno.",
        icono: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="32" cy="32" r="24"/><circle cx="32" cy="32" r="8"/><circle cx="32" cy="15" r="2.2"/><circle cx="32" cy="49" r="2.2"/><circle cx="15" cy="32" r="2.2"/><circle cx="49" cy="32" r="2.2"/><circle cx="20" cy="20" r="2.2"/><circle cx="44" cy="44" r="2.2"/><circle cx="44" cy="20" r="2.2"/><circle cx="20" cy="44" r="2.2"/></svg>`,
        alt: "Icono de disco de freno"
    },
    {
        id: "motor",
        nombre: "Motor",
        descripcion: "Bujías, filtros, aceite, bomba de agua, termostato, tensores y más.",
        icono: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="M10 28h6v-8h10v-6h14v6h6v8h4v-4h4v20h-4v-4h-4v8H20l-6-6v-6h-4z"/><circle cx="32" cy="36" r="6"/></svg>`,
        alt: "Icono de motor"
    },
    {
        id: "suspension",
        nombre: "Suspensión",
        descripcion: "Balineras, amortiguadores, brazos de control y cremallera de dirección.",
        icono: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="M32 6v8M32 50v8M20 14h24M20 50h24"/><path d="M22 20l20 5-20 5 20 5-20 5 20 5"/></svg>`,
        alt: "Icono de resorte de suspensión"
    },
    {
        id: "electrico",
        nombre: "Eléctrico y sensores",
        descripcion: "Alternadores, sensores, bobinas y switch de encendido.",
        icono: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="M36 6L14 36h15l-4 22 25-32H35z"/></svg>`,
        alt: "Icono de batería"
    }
];

export default categorias;