document.addEventListener('DOMContentLoaded', () => {
    const inputSuceso = document.getElementById('nuevo-suceso');
    const btnAgregar = document.getElementById('btn-agregar-log');
    const listaBitacora = document.getElementById('lista-bitacora');

    // Clave para guardar en el navegador
    const STORAGE_KEY = 'zombie_bitacora_logs';

    // Cargar logs al iniciar
    renderLogs();

    // Evento Click
    btnAgregar.addEventListener('click', agregarSuceso);

    // Evento Enter en el input
    inputSuceso.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') agregarSuceso();
    });

    function agregarSuceso() {
        const texto = inputSuceso.value.trim();
        if (!texto) return;

        const fecha = new Date();
        const nuevoLog = {
            texto: texto,
            fecha: fecha.toLocaleString('es-MX', { hour12: true }) // Formato legible
        };

        // Guardar
        const logs = getLogs();
        logs.unshift(nuevoLog); // Agregar al principio
        localStorage.setItem(STORAGE_KEY, JSON.stringify(logs));

        inputSuceso.value = '';
        renderLogs();
    }

    function getLogs() {
        const logsGuardados = localStorage.getItem(STORAGE_KEY);
        return logsGuardados ? JSON.parse(logsGuardados) : [];
    }

    function renderLogs() {
        listaBitacora.innerHTML = '';
        const logs = getLogs();

        if (logs.length === 0) {
            listaBitacora.innerHTML = '<p style="text-align:center; color:#777;">No hay sucesos registrados hoy.</p>';
            return;
        }

        logs.forEach(log => {
            const div = document.createElement('div');
            div.className = 'log-entry';
            div.innerHTML = `
                <div class="log-time">${log.fecha}</div>
                <div class="log-text">${log.texto}</div>
            `;
            listaBitacora.appendChild(div);
        });
    }
});