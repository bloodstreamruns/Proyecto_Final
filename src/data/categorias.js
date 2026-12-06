// Categorías del catálogo. El campo "id" se usa como data-categoria en las tarjetas de producto.
const categorias = [
    {
        id: "frenos",
        nombre: "Frenos",
        descripcion: "Discos y pastillas de freno.",
        imagen: "/src/assets/img/productos/categoria-frenos.svg",
        alt: "Icono de disco de freno"
    },
    {
        id: "motor",
        nombre: "Motor",
        descripcion: "Bujías, filtros, aceite, bomba de agua, tensores y más.",
        imagen: "/src/assets/img/productos/categoria-motor.svg",
        alt: "Icono de motor"
    },
    {
        id: "suspension",
        nombre: "Suspensión",
        descripcion: "Balineras y amortiguadores.",
        imagen: "/src/assets/img/productos/categoria-suspension.svg",
        alt: "Icono de resorte de suspensión"
    },
    {
        id: "electrico",
        nombre: "Eléctrico y sensores",
        descripcion: "Sensores y bobinas de encendido.",
        imagen: "/src/assets/img/productos/categoria-electrico.svg",
        alt: "Icono de batería"
    }
];

export default categorias;