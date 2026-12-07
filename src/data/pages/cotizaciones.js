import productos from '../productos.js';

export default {
    titulo: "Cotizaciones",
    descripcion: "Pide el precio de un repuesto para tu auto. Indícanos tu vehículo, el repuesto y la cantidad.",
    hero: {
        titulo: "Pide tu cotización",
        texto: "Dinos qué repuesto necesitas y para qué vehículo, y te enviamos el precio."
    },
    formulario: {
        titulo: "Datos de tu cotización",
        boton: "Solicitar cotización",
        confirmacion: "¡Gracias! Recibimos tu solicitud y te enviaremos la cotización pronto."
    },
    campos: [
        { id: "nombre", etiqueta: "Nombre completo", requerido: true, autocompletar: "name", minlength: 3 },
        { id: "contacto", etiqueta: "Teléfono o correo para responderte", requerido: true, minlength: 8 },
        { id: "vehiculo", etiqueta: "Vehículo", ayuda: "Marca, modelo y año. Por ejemplo: Toyota Corolla 2012.", requerido: true, minlength: 4 },
        {
            id: "repuesto",
            etiqueta: "Repuesto",
            requerido: true,
            seleccione: "Selecciona un repuesto",
            opciones: productos.map((producto) => ({ valor: producto.id, texto: producto.nombre }))
        },
        { id: "cantidad", etiqueta: "Cantidad", tipo: "number", requerido: true, min: 1, max: 99, inputmode: "numeric" }
    ]
};
