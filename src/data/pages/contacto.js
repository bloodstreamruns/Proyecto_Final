export default {
    titulo: "Contacto",
    descripcion: "Escríbenos o visítanos. Atlas Repuestos atiende consultas de talleres y particulares en San Pedro Sula.",
    hero: {
        titulo: "Contáctanos",
        texto: "Cuéntanos qué repuesto buscas o cualquier duda que tengas y te respondemos lo antes posible."
    },
    formulario: {
        titulo: "Envíanos un mensaje",
        boton: "Enviar mensaje",
        confirmacion: "¡Gracias! Recibimos tu mensaje y te responderemos pronto."
    },
    campos: [
        { id: "nombre", etiqueta: "Nombre completo", requerido: true, autocompletar: "name", minlength: 3 },
        { id: "correo", etiqueta: "Correo electrónico", tipo: "email", requerido: true, autocompletar: "email" },
        { id: "telefono", etiqueta: "Teléfono (opcional)", tipo: "tel", autocompletar: "tel", inputmode: "tel" },
        { id: "asunto", etiqueta: "Asunto", requerido: true, minlength: 3 },
        { id: "mensaje", etiqueta: "Mensaje", textarea: true, requerido: true, minlength: 10, filas: 6 }
    ]
};
