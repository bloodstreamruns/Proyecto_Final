import { iniciarFormulario } from '../modules/validacion.js';

const formulario = document.querySelector('[data-role="formulario"]');

if (formulario) {
    iniciarFormulario(formulario);
}