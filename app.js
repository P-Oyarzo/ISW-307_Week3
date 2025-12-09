// Alert Controller Functions
let currentAlertCallback = null;

function showAlert(title, message, inputs = [], callback, isDanger = false) {
    const overlay = document.getElementById('alertOverlay');
    const alertTitle = document.getElementById('alertTitle');
    const alertMessage = document.getElementById('alertMessage');
    const alertInputs = document.getElementById('alertInputs');
    const confirmBtn = document.getElementById('confirmBtn');

    alertTitle.textContent = title;
    alertMessage.textContent = message;

    // Clear previous inputs
    alertInputs.innerHTML = '';

    // Add input fields
    inputs.forEach(input => {
        const inputGroup = document.createElement('div');
        inputGroup.className = 'input-group';

        const label = document.createElement('label');
        label.textContent = input.label;

        const inputField = document.createElement('input');
        inputField.type = input.type || 'text';
        inputField.name = input.name;
        inputField.placeholder = input.placeholder || '';
        inputField.required = input.required || false;

        inputGroup.appendChild(label);
        inputGroup.appendChild(inputField);
        alertInputs.appendChild(inputGroup);
    });

    // Set button style
    confirmBtn.className = 'alert-btn alert-btn-confirm';
    if (isDanger) {
        confirmBtn.classList.add('danger');
    }

    // Store callback
    currentAlertCallback = callback;

    // Show overlay
    overlay.classList.add('active');
}

function closeAlert() {
    const overlay = document.getElementById('alertOverlay');
    overlay.classList.remove('active');
    currentAlertCallback = null;
}

function confirmAlert() {
    const alertInputs = document.getElementById('alertInputs');
    const inputs = alertInputs.querySelectorAll('input');
    const values = {};

    // Collect input values
    inputs.forEach(input => {
        values[input.name] = input.value;
    });

    // Validate required fields
    for (let input of inputs) {
        if (input.required && !input.value.trim()) {
            input.focus();
            input.style.borderColor = 'var(--danger-color)';
            setTimeout(() => {
                input.style.borderColor = '';
            }, 2000);
            return;
        }
    }

    // Execute callback
    if (currentAlertCallback) {
        currentAlertCallback(values);
    }

    closeAlert();
}

// Set up confirm button
document.getElementById('confirmBtn').addEventListener('click', confirmAlert);

// Action Sheet Functions
function showActionSheet(title, buttons) {
    const overlay = document.getElementById('actionSheetOverlay');
    const actionSheetTitle = document.getElementById('actionSheetTitle');
    const actionSheetButtons = document.getElementById('actionSheetButtons');

    actionSheetTitle.textContent = title;

    // Clear previous buttons
    actionSheetButtons.innerHTML = '';

    // Add buttons
    buttons.forEach(button => {
        const btn = document.createElement('button');
        btn.className = 'action-sheet-btn';
        if (button.role === 'danger') {
            btn.classList.add('danger');
        } else if (button.role === 'warning') {
            btn.classList.add('warning');
        }

        if (button.icon) {
            const icon = document.createElement('span');
            icon.className = 'icon';
            icon.textContent = button.icon;
            btn.appendChild(icon);
        }

        const text = document.createElement('span');
        text.textContent = button.text;
        btn.appendChild(text);

        btn.addEventListener('click', () => {
            if (button.handler) {
                button.handler();
            }
            closeActionSheet();
        });

        actionSheetButtons.appendChild(btn);
    });

    overlay.classList.add('active');
}

function closeActionSheet() {
    const overlay = document.getElementById('actionSheetOverlay');
    overlay.classList.remove('active');
}

// Close on overlay click
document.getElementById('actionSheetOverlay').addEventListener('click', (e) => {
    if (e.target.id === 'actionSheetOverlay') {
        closeActionSheet();
    }
});

document.getElementById('alertOverlay').addEventListener('click', (e) => {
    if (e.target.id === 'alertOverlay') {
        closeAlert();
    }
});

// Logger Functions
function addLog(message, type = 'info') {
    const statusLog = document.getElementById('statusLog');
    const emptyLog = statusLog.querySelector('.log-empty');

    if (emptyLog) {
        emptyLog.remove();
    }

    const logEntry = document.createElement('div');
    logEntry.className = `log-entry ${type}`;

    const time = new Date().toLocaleTimeString('es-ES');
    logEntry.innerHTML = `
        <strong>${time}</strong><br>
        ${message}
    `;

    statusLog.insertBefore(logEntry, statusLog.firstChild);

    // Keep only last 10 entries
    while (statusLog.children.length > 10) {
        statusLog.removeChild(statusLog.lastChild);
    }
}

// Application Functions
function showDeleteAccountAlert() {
    showAlert(
        'Borrar Cuenta',
        'Esta acción es irreversible. Para confirmar, escribe tu contraseña y la palabra "BORRAR".',
        [
            {
                name: 'password',
                label: 'Contraseña',
                type: 'password',
                placeholder: 'Ingresa tu contraseña',
                required: true
            },
            {
                name: 'confirmation',
                label: 'Confirmación',
                type: 'text',
                placeholder: 'Escribe "BORRAR"',
                required: true
            }
        ],
        (values) => {
            if (values.confirmation.toUpperCase() === 'BORRAR') {
                addLog('✓ Cuenta eliminada exitosamente. Contraseña verificada.', 'error');
                setTimeout(() => {
                    addLog('Sesión cerrada por eliminación de cuenta', 'warning');
                }, 1000);
            } else {
                addLog('✗ Error: Confirmación incorrecta. Debes escribir "BORRAR"', 'error');
            }
        },
        true
    );
}

function showChangePasswordAlert() {
    showAlert(
        'Cambiar Contraseña',
        'Ingresa tu contraseña actual y la nueva contraseña.',
        [
            {
                name: 'currentPassword',
                label: 'Contraseña Actual',
                type: 'password',
                placeholder: 'Contraseña actual',
                required: true
            },
            {
                name: 'newPassword',
                label: 'Nueva Contraseña',
                type: 'password',
                placeholder: 'Nueva contraseña',
                required: true
            },
            {
                name: 'confirmPassword',
                label: 'Confirmar Contraseña',
                type: 'password',
                placeholder: 'Confirma la nueva contraseña',
                required: true
            }
        ],
        (values) => {
            if (values.newPassword !== values.confirmPassword) {
                addLog('✗ Error: Las contraseñas no coinciden', 'error');
            } else if (values.newPassword.length < 6) {
                addLog('✗ Error: La contraseña debe tener al menos 6 caracteres', 'error');
            } else {
                addLog('✓ Contraseña cambiada exitosamente', 'success');
            }
        }
    );
}

function showTransferAlert() {
    showAlert(
        'Transferir Fondos',
        'Ingresa los detalles de la transferencia.',
        [
            {
                name: 'account',
                label: 'Número de Cuenta',
                type: 'text',
                placeholder: 'Ej: 1234567890',
                required: true
            },
            {
                name: 'amount',
                label: 'Monto',
                type: 'number',
                placeholder: '0.00',
                required: true
            },
            {
                name: 'password',
                label: 'Contraseña de Confirmación',
                type: 'password',
                placeholder: 'Tu contraseña',
                required: true
            }
        ],
        (values) => {
            if (parseFloat(values.amount) <= 0) {
                addLog('✗ Error: El monto debe ser mayor a 0', 'error');
            } else {
                addLog(`✓ Transferencia de $${values.amount} a cuenta ${values.account} completada`, 'success');
            }
        }
    );
}

function showActionSheet() {
    showActionSheet('Opciones de Cuenta', [
        {
            text: 'Editar Perfil',
            icon: '👤',
            handler: () => {
                addLog('Navegando a edición de perfil...', 'info');
            }
        },
        {
            text: 'Configuración de Privacidad',
            icon: '🔒',
            handler: () => {
                addLog('Abriendo configuración de privacidad...', 'info');
            }
        },
        {
            text: 'Notificaciones',
            icon: '🔔',
            handler: () => {
                addLog('Configurando notificaciones...', 'info');
            }
        },
        {
            text: 'Desactivar Cuenta',
            icon: '⏸️',
            role: 'warning',
            handler: () => {
                addLog('Iniciando proceso de desactivación...', 'warning');
            }
        },
        {
            text: 'Cerrar Sesión',
            icon: '🚪',
            role: 'danger',
            handler: () => {
                addLog('Cerrando sesión...', 'error');
                setTimeout(() => {
                    addLog('Sesión cerrada exitosamente', 'success');
                }, 500);
            }
        }
    ]);
}

// Initialize
addLog('Sistema de confirmaciones seguras iniciado', 'success');
