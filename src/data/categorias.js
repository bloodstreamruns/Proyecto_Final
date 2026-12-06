// Categorías del catálogo. El campo "id" se usa como data-categoria en las tarjetas de producto.
const categorias = [
    {
        id: "frenos",
        nombre: "Frenos",
        descripcion: "Pastillas, discos y líquido de frenos.",
        imagen: "/src/assets/img/productos/categoria-frenos.svg",
        alt: "Icono de disco de freno"
    },
    {
        id: "motor",
        nombre: "Motor",
        descripcion: "Filtros, bujías y correas.",
        imagen: "/src/assets/img/productos/categoria-motor.svg",
        alt: "Icono de motor"
    },
    {
        id: "suspension",
        nombre: "Suspensión",
        descripcion: "Amortiguadores, rótulas y terminales.",
        imagen: "/src/assets/img/productos/categoria-suspension.svg",
        alt: "Icono de resorte de suspensión"
    },
    {
        id: "electrico",
        nombre: "Eléctrico",
        descripcion: "Baterías, focos y fusibles.",
        imagen: "/src/assets/img/productos/categoria-electrico.svg",
        alt: "Icono de batería"
    }
];

export default categorias;
