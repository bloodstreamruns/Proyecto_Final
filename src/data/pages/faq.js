const data = {
    titulo: "Preguntas frecuentes",
    descripcion: "Respuestas a las preguntas más comunes sobre compras, envíos y garantías en Atlas Repuestos.",
    hero: {
        titulo: "Preguntas frecuentes",
        texto: "Respuestas rápidas a las dudas más comunes."
    },
    grupos: [
        {
            id: "compras",
            titulo: "Compras",
            preguntas: [
                {
                    pregunta: "¿Cómo sé si un repuesto es compatible con mi auto?",
                    respuesta: "Indícanos marca, modelo y año de tu vehículo y, si lo tienes, el número de parte o el código de la pieza original. Con esos datos confirmamos la compatibilidad antes de cerrar la compra."
                },
                {
                    pregunta: "¿Cómo hago un pedido?",
                    respuesta: "Revisa el catálogo, elige el repuesto y solicita tu cotización desde el formulario. Te respondemos con precio y disponibilidad, y coordinamos el pago y la entrega. Los pasos completos están en la página Cómo comprar."
                },
                {
                    pregunta: "¿Puedo pedir un repuesto que no aparece en el catálogo?",
                    respuesta: "Sí. El catálogo muestra solo una parte de lo que manejamos. Envía los datos de tu vehículo y de la pieza por el formulario de cotizaciones y la buscamos."
                },
                {
                    pregunta: "¿Cómo se coordina el pago?",
                    respuesta: "Al confirmar tu cotización te indicamos las formas de pago disponibles y los pasos para completarlo."
                }
            ]
        },
        {
            id: "envios",
            titulo: "Envíos",
            preguntas: [
                {
                    pregunta: "¿Hacen envíos?",
                    respuesta: "Coordinamos la entrega de tus repuestos según tu ubicación. Al cotizar te confirmamos si podemos enviarlos a tu zona y de qué manera."
                },
                {
                    pregunta: "¿Puedo recoger mi pedido en el local?",
                    respuesta: "Sí. Si prefieres recogerlo, indícalo al solicitar tu cotización y te avisamos cuando esté listo."
                },
                {
                    pregunta: "¿Cuánto tarda en llegar mi pedido?",
                    respuesta: "Depende de si el repuesto está en existencia y de tu ubicación. Te damos una fecha estimada al confirmar la cotización."
                }
            ]
        },
        {
            id: "garantias",
            titulo: "Garantías",
            preguntas: [
                {
                    pregunta: "¿Los repuestos tienen garantía?",
                    respuesta: "Sí, ofrecemos garantía contra defectos de fabricación. El alcance y el plazo dependen del repuesto y te los informamos al cotizar."
                },
                {
                    pregunta: "¿Qué hago si el repuesto no funciona o no es el correcto?",
                    respuesta: "Contáctanos lo antes posible con tu número de pedido y una descripción o foto del problema. Revisamos tu caso y te indicamos cómo proceder."
                },
                {
                    pregunta: "¿Qué cubre y qué no cubre la garantía?",
                    respuesta: "Cubre defectos de fabricación. No cubre daños por instalación incorrecta, mal uso ni desgaste normal. Consúltanos cualquier duda antes de instalar la pieza."
                }
            ]
        }
    ]
};

export default data;
