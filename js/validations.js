// Objeto con reglas de validación
const validaciones = {
    nombreCompleto: {
        requerido: true,
        validar: (valor) => valor.trim().length > 0
    },
    rut: {
        requerido: true,
        validar: validarRut
    },
    email: {
        requerido: true,
        validar: validarEmail
    },
    contrasena: {
        requerido: true,
        validar: validarContrasena
    },
    repetirContrasena: {
        requerido: true,
        validar: (valor) => valor.length > 0
    },
    fechaNacimiento: {
        requerido: false,
        validar: (valor) => !valor || validarFecha(valor)
    },
    curriculum: {
        requerido: false,
        validar: validarCurriculum
    },
    genero: {
        requerido: false,
        validar: () => true
    }
};

// Función para validar Rut 
function validarRut(rut) {
    if (!rut) return false;

    const rutLimpio = rut.replace(/[^0-9kK]/g, '');
    if (rutLimpio.length < 2) return false;

    const cuerpo = rutLimpio.slice(0, -1);
    const dv = rutLimpio.slice(-1).toUpperCase();

    if (!/^\d{7,8}$/.test(cuerpo)) return false;

    let suma = 0;
    let multiplicador = 2;

    for (let i = cuerpo.length - 1; i >= 0; i--) {
        suma += parseInt(cuerpo[i], 10) * multiplicador;
        multiplicador = (multiplicador === 7) ? 2 : multiplicador + 1;
    }

    const resto = 11 - (suma % 11);
    const dvEsperado = (resto === 11) ? '0' : (resto === 10) ? 'K' : String(resto);

    return dv === dvEsperado;
}

// Función para validar Email
function validarEmail(email) {
    if (!email) return false;
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// Función para validar Contraseña
function validarContrasena(contrasena) {
    if (!contrasena) return false;
    
    if (contrasena.length < 8 || contrasena.length > 12) return false;
    
    const tieneMayuscula = /[A-Z]/.test(contrasena);
    const tieneMinuscula = /[a-z]/.test(contrasena);
    const tieneNumero = /\d/.test(contrasena);
    const tieneEspecial = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(contrasena);
    
    return tieneMayuscula && tieneMinuscula && tieneNumero && tieneEspecial;
}

// Función para validar Fecha
function validarFecha(fecha) {
    if (!fecha) return true;
    const partes = fecha.split('-');
    if (partes.length !== 3) return false;
    const fechaObj = new Date(partes[0], partes[1] - 1, partes[2]);
    return fechaObj.getTime() > 0;
}

// Función para validar Curriculum
function validarCurriculum() {
    const archivo = document.getElementById('curriculum').files[0];
    if (!archivo) return true;
    
    const extensionesValidas = ['pdf', 'docx'];
    const nombreArchivo = archivo.name.toLowerCase();
    
    for (let ext of extensionesValidas) {
        if (nombreArchivo.endsWith('.' + ext)) {
            return true;
        }
    }
    return false;
}

// Función para limpiar errores
function limpiarErrores() {
    const errores = document.querySelectorAll('.error-message');
    errores.forEach(error => error.classList.remove('show'));
}

// Función para mostrar error
function mostrarError(nombreCampo) {
    const errorElement = document.getElementById('error' + nombreCampo.charAt(0).toUpperCase() + nombreCampo.slice(1));
    if (errorElement) {
        errorElement.classList.add('show');
    }
}
