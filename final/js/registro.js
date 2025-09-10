
        let esMenorDeEdad = false;
        let permisoParental = false;

        // Función para validar email
        function validarEmail(email) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return emailRegex.test(email);
        }

        // Función para calcular edad
        function calcularEdad(fechaNacimiento) {
            const hoy = new Date();
            const nacimiento = new Date(fechaNacimiento);
            let edad = hoy.getFullYear() - nacimiento.getFullYear();
            const mes = hoy.getMonth() - nacimiento.getMonth();
            
            if (mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate())) {
                edad--;
            }
            return edad;
        }

        // Función para mostrar error
        function mostrarError(inputId, mensaje) {
            const input = document.getElementById(inputId);
            const errorDiv = document.getElementById(inputId + '-error');
            const successDiv = document.getElementById(inputId + '-success');
            
            input.classList.add('error');
            input.classList.remove('success');
            errorDiv.textContent = mensaje;
            errorDiv.style.display = 'block';
            successDiv.style.display = 'none';
        }

        // Función para mostrar éxito
        function mostrarExito(inputId, mensaje = '') {
            const input = document.getElementById(inputId);
            const errorDiv = document.getElementById(inputId + '-error');
            const successDiv = document.getElementById(inputId + '-success');
            
            input.classList.remove('error');
            input.classList.add('success');
            errorDiv.style.display = 'none';
            if (mensaje) {
                successDiv.textContent = mensaje;
                successDiv.style.display = 'block';
            }
        }

        // Función para limpiar validación
        function limpiarValidacion(inputId) {
            const input = document.getElementById(inputId);
            const errorDiv = document.getElementById(inputId + '-error');
            const successDiv = document.getElementById(inputId + '-success');
            
            input.classList.remove('error', 'success');
            errorDiv.style.display = 'none';
            successDiv.style.display = 'none';
        }

        // Validaciones en tiempo real
        document.getElementById('email').addEventListener('input', function() {
            const email = this.value;
            
            if (email === '') {
                limpiarValidacion('email');
                return;
            }
            
            if (!email.includes('@')) {
                mostrarError('email', 'El correo debe contener @');
            } else if (!validarEmail(email)) {
                mostrarError('email', 'Formato de correo inválido');
            } else {
                mostrarExito('email', 'Correo válido');
            }
        });

        document.getElementById('fechaNacimiento').addEventListener('change', function() {
            const fecha = this.value;
            
            if (fecha === '') {
                limpiarValidacion('fechaNacimiento');
                return;
            }
            
            const edad = calcularEdad(fecha);
            
            if (edad < 0) {
                mostrarError('fechaNacimiento', 'Fecha de nacimiento inválida');
                esMenorDeEdad = false;
            } else if (edad >= 18) {
                mostrarExito('fechaNacimiento', 'Edad válida');
                esMenorDeEdad = false;
            } else {
                mostrarError('fechaNacimiento', `Eres menor de edad (${edad} años)`);
                esMenorDeEdad = true;
            }
        });

        document.getElementById('password').addEventListener('input', function() {
            const password = this.value;
            
            if (password === '') {
                limpiarValidacion('password');
                return;
            }
            
            if (password.length < 6) {
                mostrarError('password', 'La contraseña debe tener al menos 6 caracteres');
            } else {
                mostrarExito('password', 'Contraseña válida');
            }
            
            // Revalidar confirmación si ya se escribió
            const confirmPassword = document.getElementById('confirm-password').value;
            if (confirmPassword !== '') {
                if (password !== confirmPassword) {
                    mostrarError('confirm-password', 'Las contraseñas no coinciden');
                } else {
                    mostrarExito('confirm-password', 'Contraseñas coinciden');
                }
            }
        });

        document.getElementById('confirm-password').addEventListener('input', function() {
            const confirmPassword = this.value;
            const password = document.getElementById('password').value;
            
            if (confirmPassword === '') {
                limpiarValidacion('confirm-password');
                return;
            }
            
            if (password !== confirmPassword) {
                mostrarError('confirm-password', 'Las contraseñas no coinciden');
            } else {
                mostrarExito('confirm-password', 'Contraseñas coinciden');
            }
        });

        // Funciones para el modal de edad
        function permitirRegistro() {
            permisoParental = true;
            document.getElementById('ageModal').style.display = 'none';
            mostrarExito('fechaNacimiento', 'Registro autorizado por padres');
            // Aquí continuaría el proceso de registro
            alert('Registro completado con autorización parental');
        }

        function denegarRegistro() {
            document.getElementById('ageModal').style.display = 'none';
            mostrarError('fechaNacimiento', 'Se requiere autorización parental');
        }

        // Manejo del formulario
        document.getElementById('registroForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const nombre = document.getElementById('username').value;
            const apellido = document.getElementById('apellido').value;
            const email = document.getElementById('email').value;
            const fechaNacimiento = document.getElementById('fechaNacimiento').value;
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirm-password').value;
            
            let errores = false;
            
            // Validar nombre
            if (nombre.trim() === '') {
                mostrarError('username', 'El nombre es obligatorio');
                errores = true;
            } else {
                mostrarExito('username');
            }
            
            // Validar apellido
            if (apellido.trim() === '') {
                mostrarError('apellido', 'El apellido es obligatorio');
                errores = true;
            } else {
                mostrarExito('apellido');
            }
            
            // Validar email
            if (!validarEmail(email)) {
                if (!email.includes('@')) {
                    mostrarError('email', 'El correo debe contener @');
                } else {
                    mostrarError('email', 'Formato de correo inválido');
                }
                errores = true;
            } else {
                mostrarExito('email');
            }
            
            // Validar fecha de nacimiento
            if (fechaNacimiento === '') {
                mostrarError('fechaNacimiento', 'La fecha de nacimiento es obligatoria');
                errores = true;
            }
            
            // Validar contraseñas
            if (password.length < 6) {
                mostrarError('password', 'La contraseña debe tener al menos 6 caracteres');
                errores = true;
            }
            
            if (password !== confirmPassword) {
                mostrarError('confirm-password', 'Las contraseñas no coinciden');
                errores = true;
            }
            
            // Si hay errores, no continuar
            if (errores) {
                return;
            }
            
            // Si es menor de edad y no tiene permiso, mostrar modal
            if (esMenorDeEdad && !permisoParental) {
                document.getElementById('ageModal').style.display = 'block';
                return;
            }
            
            // Si todo está bien, proceder con el registro
            alert('¡Registro exitoso!');
            // Aquí irías a la página de inicio
            // window.location.href = '../html/inicio.html';
        });
    