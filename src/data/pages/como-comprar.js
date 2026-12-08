export const pasos = [
    {
        numero: 1,
        titulo: "Encuentra tu repuesto",
        texto: "Busca en el catálogo por categoría o cuéntanos qué pieza necesitas.",
        enlace: "catalogo.html",
        enlaceTexto: "Ir al catálogo"
    },
    {
        numero: 2,
        titulo: "Confirma la compatibilidad",
        texto: "Dinos marca, modelo y año de tu vehículo para asegurar que la pieza sea la correcta."
    },
    {
        numero: 3,
        titulo: "Solicita tu cotización",
        texto: "Llena el formulario y te respondemos con precio y disponibilidad.",
        enlace: "cotizaciones.html",
        enlaceTexto: "Pedir cotización"
    },
    {
        numero: 4,
        titulo: "Confirma y paga",
        texto: "Al aceptar la cotización te indicamos las formas de pago disponibles."
    },
    {
        numero: 5,
        titulo: "Recibe tu pedido",
        texto: "Coordinamos el envío a tu zona o la recogida en el local."
    }
];

const data = {
    titulo: "Cómo comprar",
    descripcion: "Pasos para comprar repuestos en Atlas Repuestos.",
    hero: {
        titulo: "Cómo comprar",
        texto: "Del pedido a la entrega, estos son los pasos para comprar con nosotros."
    },
    pasosIntro: {
        titulo: "Del pedido a la entrega",
        texto: "Cinco pasos para tener tu repuesto sin complicaciones."
    },
    pasos,
    preparar: {
        titulo: "Ten a la mano",
        texto: "Con estos datos tu cotización sale más rápido y sin errores.",
        items: [
            "Marca, modelo y año de tu vehículo",
            "El número de parte o el código de la pieza original, si lo tienes",
            "Una foto de la pieza, si la tienes",
            "Tu ubicación, si necesitas envío"
        ]
    },
    ayuda: {
        titulo: "¿Tienes dudas?",
        texto: "Revisa las respuestas a las preguntas más comunes o escríbenos y te ayudamos."
    },
    cta: {
        titulo: "¿Listo para cotizar?",
        texto: "Cuéntanos qué repuesto necesitas y te respondemos con precio y disponibilidad.",
        acciones: [
            { texto: "Solicitar cotización", href: "cotizaciones.html", clase: "btn-accent" },
            { texto: "Ver catálogo", href: "catalogo.html", clase: "btn-claro" }
        ]
    }
};

export default data;
