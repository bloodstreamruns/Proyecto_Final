const lugar = "Atlas Repuestos, Bo. Paz Barahona, San Pedro Sula";

const entradasBlog = [
    {
        id: "bateria-alternador",
        titulo: "Revisa el alternador y la batería antes de viajar",
        fecha: "2026-12-01",
        resumen: "Si el carro tarda en arrancar o las luces bajan al ralentí, puede que el alternador no esté cargando bien la batería. Revísalo antes de salir de viaje.",
        imagen: "/src/assets/img/productos/alternador.jpg",
        alt: "Alternador de un vehículo",
        enlace: "catalogo.html#electrico"
    },
    {
        id: "cambio-aceite",
        titulo: "¿Cuándo cambiar el aceite?",
        fecha: "2026-11-20",
        resumen: "Revisa el manual del vehículo y verifica el nivel con frecuencia. Cambiar el aceite y el filtro a tiempo protege las piezas internas del motor.",
        imagen: "/src/assets/img/productos/filtro-aceite.jpg",
        alt: "Filtro de aceite",
        enlace: "catalogo.html#motor"
    },
    {
        id: "desgaste-frenos",
        titulo: "Señales de desgaste en los frenos",
        fecha: "2026-11-05",
        resumen: "Ruidos al frenar, vibraciones o un pedal más suave de lo normal indican que las pastillas o los discos necesitan revisión.",
        imagen: "/src/assets/img/productos/pastillas-freno.jpg",
        alt: "Pastillas de freno",
        enlace: "catalogo.html#frenos"
    },
    {
        id: "amortiguadores",
        titulo: "Cómo saber si tus amortiguadores ya cumplieron",
        fecha: "2026-10-18",
        resumen: "Si el carro rebota de más en los baches o se inclina en las curvas, es hora de revisar los amortiguadores para no perder estabilidad.",
        imagen: "/src/assets/img/productos/amortiguador.jpg",
        alt: "Amortiguador de suspensión",
        enlace: "catalogo.html#suspension"
    },
    {
        id: "filtro-aire",
        titulo: "El filtro de aire también cuenta",
        fecha: "2026-09-30",
        resumen: "Un filtro sucio hace que el motor trabaje más y gaste más combustible. Conviene revisarlo en cada cambio de aceite.",
        imagen: "/src/assets/img/productos/filtros.jpg",
        alt: "Filtros para vehículo",
        enlace: "catalogo.html#motor"
    }
];

const eventosAtlas = [
    {
        id: "feria-inicio-anio",
        tipo: "Feria",
        titulo: "Feria de repuestos de inicio de año",
        fecha: "2027-01-16",
        lugar: lugar,
        descripcion: "Descuentos en filtros, pastillas de freno y baterías, con asesoría gratuita para elegir el repuesto correcto."
    },
    {
        id: "semana-revision",
        tipo: "Promoción",
        titulo: "Semana de revisión pre-vacaciones",
        fecha: "2026-12-12",
        lugar: lugar,
        descripcion: "Revisa tu vehículo antes de viajar y pregunta por precios especiales en aceite, frenos y suspensión."
    },
    {
        id: "charla-mantenimiento",
        tipo: "Actividad",
        titulo: "Charla de mantenimiento básico",
        fecha: "2026-11-28",
        lugar: lugar,
        descripcion: "Aprende a revisar el nivel de aceite, el estado de los frenos y la batería de tu carro. Entrada gratuita."
    }
];

const textoFecha = (fecha) =>
    new Date(fecha).toLocaleDateString("es-HN", {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC"
    });

// Agrega fechaTexto y ordena de la más reciente a la más antigua.
const prepararLista = (lista) =>
    lista
        .map((item) => ({ ...item, fechaTexto: textoFecha(item.fecha) }))
        .sort((a, b) => b.fecha.localeCompare(a.fecha));

const entradas = prepararLista(entradasBlog);
export const eventos = prepararLista(eventosAtlas);

export default entradas;
