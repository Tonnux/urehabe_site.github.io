/* ========================================
   UREHABE - Sistema de Agendamiento de Citas
   Unidad de Rehabilitación Especializada
   ======================================== */

(function() {
    'use strict';

    // ===== CONFIGURACIÓN =====
    const CONFIG = {
        whatsappNumber: '528332133416',
        openTime: 9,
        closeTime: 18,
        slotDuration: 30,
        closedDays: [0] // 0 = Domingo
    };

    // ===== ELEMENTOS DEL DOM =====
    let modal, form, dateInput, timeSelect, sundayMessage;

    // ===== INICIALIZACIÓN =====
    function init() {
        modal = document.getElementById('booking-modal');
        form = document.getElementById('booking-form');
        dateInput = document.getElementById('booking-date');
        timeSelect = document.getElementById('booking-time');
        sundayMessage = document.getElementById('sunday-message');

        if (!modal || !form) return;

        setMinDate();

        // Botones que abren el modal
        document.querySelectorAll('[data-open-booking]').forEach(btn => {
            btn.addEventListener('click', openModal);
        });

        // Cerrar modal
        document.getElementById('booking-close').addEventListener('click', closeModal);
        modal.addEventListener('click', handleBackdropClick);
        document.addEventListener('keydown', handleEscKey);

        // Cambio de fecha
        dateInput.addEventListener('change', handleDateChange);

        // Envío del formulario
        form.addEventListener('submit', handleSubmit);
    }

    // ===== FECHA MÍNIMA (HOY) =====
    function setMinDate() {
        const today = new Date();
        const yyyy = today.getFullYear();
        const mm = String(today.getMonth() + 1).padStart(2, '0');
        const dd = String(today.getDate()).padStart(2, '0');
        dateInput.min = `${yyyy}-${mm}-${dd}`;
        dateInput.value = '';
    }

    // ===== GENERAR SLOTS DE HORARIO =====
    function generateTimeSlots() {
        const slots = [];
        for (let hour = CONFIG.openTime; hour < CONFIG.closeTime; hour++) {
            for (let min = 0; min < 60; min += CONFIG.slotDuration) {
                const h = String(hour).padStart(2, '0');
                const m = String(min).padStart(2, '0');
                slots.push(`${h}:${m}`);
            }
        }
        return slots;
    }

    // ===== MANEJAR CAMBIO DE FECHA =====
    function handleDateChange() {
        const selectedDate = new Date(dateInput.value + 'T00:00:00');
        const dayOfWeek = selectedDate.getDay();

        timeSelect.innerHTML = '<option value="">Selecciona un horario</option>';

        if (CONFIG.closedDays.includes(dayOfWeek)) {
            timeSelect.disabled = true;
            sundayMessage.classList.remove('hidden');
            return;
        }

        timeSelect.disabled = false;
        sundayMessage.classList.add('hidden');

        const slots = generateTimeSlots();
        slots.forEach(slot => {
            const option = document.createElement('option');
            option.value = slot;
            option.textContent = slot + ' hrs';
            timeSelect.appendChild(option);
        });
    }

    // ===== ABRIR MODAL =====
    function openModal(e) {
        e.preventDefault();
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        document.body.style.overflow = 'hidden';
        
        setTimeout(() => {
            document.getElementById('booking-name').focus();
        }, 100);
    }

    // ===== CERRAR MODAL =====
    function closeModal() {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        document.body.style.overflow = '';
        form.reset();
        timeSelect.innerHTML = '<option value="">Primero selecciona una fecha</option>';
        timeSelect.disabled = true;
        sundayMessage.classList.add('hidden');
    }

    // ===== CLICK EN BACKDROP =====
    function handleBackdropClick(e) {
        if (e.target === modal) {
            closeModal();
        }
    }

    // ===== TECLA ESC =====
    function handleEscKey(e) {
        if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
            closeModal();
        }
    }

    // ===== FORMATEAR FECHA =====
    function formatDate(dateStr) {
        const date = new Date(dateStr + 'T00:00:00');
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        return date.toLocaleDateString('es-MX', options);
    }

    // ===== ENVIAR FORMULARIO =====
    function handleSubmit(e) {
        e.preventDefault();

        const nombre = document.getElementById('booking-name').value.trim();
        const telefono = document.getElementById('booking-phone').value.trim();
        const servicio = document.getElementById('booking-service').value;
        const fecha = dateInput.value;
        const horario = timeSelect.value;
        const comentarios = document.getElementById('booking-comments').value.trim();

        if (!nombre || !telefono || !servicio || !fecha || !horario) {
            alert('Por favor completa todos los campos obligatorios.');
            return;
        }

        let mensaje = `¡Hola! Me gustaría agendar una cita en UREHABE.\n\n`;
        mensaje += `📋 *Datos de la solicitud:*\n`;
        mensaje += `• Nombre: ${nombre}\n`;
        mensaje += `• Teléfono: ${telefono}\n`;
        mensaje += `• Servicio: ${servicio}\n`;
        mensaje += `• Fecha: ${formatDate(fecha)}\n`;
        mensaje += `• Horario preferido: ${horario} hrs\n`;
        
        if (comentarios) {
            mensaje += `• Comentarios: ${comentarios}\n`;
        }
        
        mensaje += `\n_Quedo en espera de confirmación. Gracias._`;

        const whatsappUrl = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(mensaje)}`;
        window.open(whatsappUrl, '_blank');
        closeModal();
    }

    // ===== INICIAR =====
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
