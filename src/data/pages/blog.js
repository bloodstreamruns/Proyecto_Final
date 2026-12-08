import entradas from '../entradas.js';

export default {
    entradas,
    destacada: entradas.find((entrada) => entrada.post_featured),
    recientes: entradas.filter((entrada) => !entrada.post_featured)
};
