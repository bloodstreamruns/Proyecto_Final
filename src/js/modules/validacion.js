const obtenerMensaje = (control) => {
    const valor = control.value.trim();

    if (control.required && valor === '') {
        return control.tagName === 'SELECT' ? 'Selecciona una opción de la lista.' : 'Este campo es obligatorio.';
    }

    if (valor === '') {
        return '';
    }

    if (control.validity.badInput) {
        return 'Escribe un valor numérico válido.';
    }

    if (control.validity.typeMismatch) {
        return control.type === 'email'
            ? 'Escribe un correo válido, por ejemplo nombre@correo.com.'
            : 'El valor escrito no es válido.';
    }

    if (control.minLength > 0 && valor.length < control.minLength) {
        return `Escribe al menos ${control.minLength} caracteres.`;
    }

    if (control.validity.rangeUnderflow) {
        return `El valor mínimo es ${control.min}.`;
    }

    if (control.validity.rangeOverflow) {
        return `El valor máximo es ${control.max}.`;
    }

    if (control.validity.stepMismatch) {
        return 'Escribe un número entero.';
    }

    return '';
};

const mostrarError = (control, mensaje) => {
    const campo = control.closest('[data-role="campo"]');
    const error = campo.querySelector('[data-role="campo-error"]');

    error.textContent = mensaje ? `Error: ${mensaje}` : '';
    control.setAttribute('aria-invalid', String(Boolean(mensaje)));
    campo.classList.toggle('tiene-error', Boolean(mensaje));
};

const validarControl = (control) => {
    const mensaje = obtenerMensaje(control);
    mostrarError(control, mensaje);
    return mensaje === '';
};

const mostrarConfirmacion = (confirmacion) => {
    confirmacion.textContent = '';
    confirmacion.hidden = false;
    requestAnimationFrame(() => {
        confirmacion.textContent = confirmacion.dataset.mensaje;
    });
};

export const iniciarFormulario = (formulario) => {
    if (!formulario) {
        return;
    }

    const controles = [...formulario.querySelectorAll('[data-role="campo-control"]')];
    const confirmacion = formulario.querySelector('[data-role="confirmacion"]');

    formulario.setAttribute('novalidate', '');

    controles.forEach((control) => {
        control.addEventListener('blur', () => validarControl(control));

        control.addEventListener('input', () => {
            if (confirmacion) {
                confirmacion.hidden = true;
            }

            if (control.getAttribute('aria-invalid') === 'true') {
                validarControl(control);
            }
        });
    });

    formulario.addEventListener('submit', (evento) => {
        evento.preventDefault();

        const invalidos = controles.filter((control) => !validarControl(control));

        if (invalidos.length > 0) {
            if (confirmacion) {
                confirmacion.hidden = true;
            }
            invalidos[0].focus();
            return;
        }

        formulario.reset();
        controles.forEach((control) => mostrarError(control, ''));

        if (confirmacion) {
            mostrarConfirmacion(confirmacion);
        }
    });
};
