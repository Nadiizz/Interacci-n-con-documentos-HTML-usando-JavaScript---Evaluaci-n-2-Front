// Función para validar todo el formulario
function validarFormulario() {
    limpiarErrores();
    let esValido = true;

    for (let campo in validaciones) {
        const elemento = document.getElementById(campo);
        const valor = elemento.value;

        if (validaciones[campo].requerido && !valor.trim()) {
            mostrarError(campo);
            esValido = false;
            continue;
        }

        if (valor && !validaciones[campo].validar(valor)) {
            mostrarError(campo);
            esValido = false;
        }
    }

    // Validación especial: contraseñas coincidan
    const contrasena = document.getElementById('contrasena').value;
    const repetirContrasena = document.getElementById('repetirContrasena').value;
    
    if (contrasena && repetirContrasena && contrasena !== repetirContrasena) {
        document.getElementById('errorRepetirContrasena').classList.add('show');
        esValido = false;
    }

    return esValido;
}

// Función para enviar formulario
function enviarFormulario() {
    if (!validarFormulario()) {
        alert('Por favor, corrige los errores en el formulario');
        return;
    }

    // Recopilar datos del formulario
    const datosFormulario = {
        nombreCompleto: document.getElementById('nombreCompleto').value,
        rut: document.getElementById('rut').value,
        email: document.getElementById('email').value,
        fechaNacimiento: document.getElementById('fechaNacimiento').value || 'No especificada',
        genero: document.getElementById('genero').value || 'No especificado',
        contrasena: '***'
    };

    // Simular envío
    const mensaje = `Datos enviados correctamente:\n\n` +
                `Nombre: ${datosFormulario.nombreCompleto}\n` +
                `Rut: ${datosFormulario.rut}\n` +
                `Email: ${datosFormulario.email}\n` +
                `Fecha Nacimiento: ${datosFormulario.fechaNacimiento}\n` +
                `Género: ${datosFormulario.genero}`;

    alert(mensaje);

    // Mostrar mensaje de éxito
    document.getElementById('successMessage').classList.add('show');
    setTimeout(() => {
        document.getElementById('successMessage').classList.remove('show');
    }, 3000);
}

// Función para cancelar formulario
function cancelarFormulario() {
    document.getElementById('registroForm').reset();
    limpiarErrores();
    document.getElementById('successMessage').classList.remove('show');
    actualizarCurriculumUI();
}

// UI personalizada para input file
const curriculumInput = document.getElementById('curriculum');
const curriculumName = document.getElementById('curriculumName');
const curriculumClear = document.getElementById('curriculumClear');

function actualizarCurriculumUI() {
    if (!curriculumInput || !curriculumName || !curriculumClear) return;
    const archivo = curriculumInput.files && curriculumInput.files[0];

    if (archivo) {
        curriculumName.textContent = archivo.name;
        curriculumClear.classList.add('show');
        return;
    }

    curriculumName.textContent = 'Ningún archivo seleccionado';
    curriculumClear.classList.remove('show');
}

if (curriculumInput) {
    curriculumInput.addEventListener('change', actualizarCurriculumUI);
}

if (curriculumClear) {
    curriculumClear.addEventListener('click', () => {
        curriculumInput.value = '';
        actualizarCurriculumUI();
    });
}

actualizarCurriculumUI();

// Agregar validación en tiempo real
const campos = ['nombreCompleto', 'rut', 'email', 'contrasena', 'repetirContrasena'];
campos.forEach(campo => {
    document.getElementById(campo).addEventListener('blur', function() {
        if (this.value && !validaciones[campo].validar(this.value)) {
            mostrarError(campo);
        } else {
            document.getElementById('error' + campo.charAt(0).toUpperCase() + campo.slice(1)).classList.remove('show');
        }
    });
});
