document.addEventListener('DOMContentLoaded', inicializarDashboard);

// --- TAREA 1: ZOMBIES ---
const zombieCircle = document.getElementById('zombie-alarm-circle');
const zombieStatusText = document.getElementById('zombie-alarm-status');
const zombieBar = document.getElementById('bar-zombies');
const zombieText = document.getElementById('text-zombies');

function updateZombies(cantidad) {
    const maxZombies = 100;
    let color, texto;

    if (cantidad === 0) {
        color = '#70FFA4'; // Verde
        texto = "Área Segura";
    } else if (cantidad <= 20) {
        color = '#fff538'; // Amarillo
        texto = "Peligro (Zombies cerca)";
    } else {
        color = '#FF8F8F'; // Rojo
        texto = "¡PELIGRO CRÍTICO!";
    }

    zombieCircle.style.backgroundColor = color;
    zombieStatusText.textContent = texto;
    zombieStatusText.style.color = (cantidad > 20) ? 'red' : 'black';
    
    const porcentaje = Math.min((cantidad / maxZombies) * 100, 100);
    zombieBar.style.width = porcentaje + '%';
    zombieBar.style.backgroundColor = color;
    zombieText.textContent = cantidad;
}

// --- TAREA 2: AGUA ---
function updateAgua(litros, capacidadMax) {
    const porcentaje = (litros / capacidadMax) * 100;
    const barra = document.getElementById('bar-agua');
    const textoDiv = document.getElementById('text-agua');
    const msgDiv = document.getElementById('agua-status-msg');
    
    let color, mensaje;

    if (porcentaje <= 20) {
        color = '#ADD8E6'; // Azul Claro
        mensaje = "Nivel Crítico de agua";
    } else if (porcentaje <= 60) {
        color = '#87CEEB'; // Azul Cielo
        mensaje = "Nivel medio del agua";
    } else {
        color = '#000080'; // Azul Marino
        mensaje = "Nivel Bueno para consumo";
    }

    barra.style.width = porcentaje + '%';
    barra.style.backgroundColor = color;
    textoDiv.textContent = `${litros}L`;
    msgDiv.textContent = mensaje;
}

// --- TAREA 3: COMIDA ---
function updateComida(kilos, capacidadMax) {
    const porcentaje = (kilos / capacidadMax) * 100;
    const barra = document.getElementById('bar-comida');
    const textoDiv = document.getElementById('text-comida');
    const msgDiv = document.getElementById('comida-status-msg');
    
    let color, mensaje;

    if (porcentaje <= 20) {
        color = '#dc3545'; // Rojo
        mensaje = "La comida está por agotarse";
    } else if (porcentaje <= 60) {
        color = '#ffc107'; // Amarillo
        mensaje = "Nivel medio de comida";
    } else {
        color = '#28a745'; // Verde
        mensaje = "Nivel Bueno de alimentos";
    }

    barra.style.width = porcentaje + '%';
    barra.style.backgroundColor = color;
    textoDiv.textContent = `${kilos}k`;
    msgDiv.textContent = mensaje;
}

// --- TAREA 4: REGISTRO (Modificado) ---
const inputNombre = document.getElementById('input-nombre');
const inputOficio = document.getElementById('input-oficio');
const tablaBody = document.getElementById('tabla-supervivientes-body');
let estadoSeleccionadoForm = 'Sano'; 
let indiceSeleccionado = -1; // -1 significa que no hay nadie seleccionado

// Toggle botones formulario
document.getElementById('btn-set-sano').addEventListener('click', () => setEstadoInput('Sano'));
document.getElementById('btn-set-infectado').addEventListener('click', () => setEstadoInput('Infectado'));

function setEstadoInput(estado) {
    estadoSeleccionadoForm = estado;
    document.getElementById('btn-set-sano').classList.toggle('active', estado === 'Sano');
    document.getElementById('btn-set-infectado').classList.toggle('active', estado === 'Infectado');
}

// Datos de prueba
let supervivientes = [
    { nombre: "Gabriel Alvarado", oficio: "Ingeniero", estado: "Sano" },
    { nombre: "Dael Muñoz", oficio: "Medico", estado: "Infectado" }
];

function renderTabla() {
    tablaBody.innerHTML = '';
    supervivientes.forEach((p, index) => {
        const row = document.createElement('tr');
        
        // Si este índice es el seleccionado, le ponemos la clase CSS
        if (index === indiceSeleccionado) {
            row.classList.add('selected-row');
        }

        const letra = p.estado === 'Sano' ? 'S' : 'I';
        const claseColor = p.estado === 'Sano' ? 'status-s' : 'status-i';
        
        // Creamos el HTML interno
        row.innerHTML = `
            <td>
                <div class="status-box ${claseColor}" onclick="toggleEstado(event, ${index})">
                    ${letra}
                </div>
            </td>
            <td>${p.nombre}</td>
            <td>${p.oficio}</td>
        `;
        
        // Evento para seleccionar la fila completa
        row.addEventListener('click', () => {
            if (indiceSeleccionado === index) {
                indiceSeleccionado = -1; // Deseleccionar si ya estaba seleccionado
            } else {
                indiceSeleccionado = index; // Seleccionar nuevo
            }
            renderTabla();
        });

        tablaBody.appendChild(row);
    });
}

// Función para cambiar estado sin borrar (click directo en la S o I)
window.toggleEstado = function(event, index) {
    event.stopPropagation(); // Evita que se seleccione la fila al hacer click en el estado
    
    // Invertir estado
    if (supervivientes[index].estado === 'Sano') {
        supervivientes[index].estado = 'Infectado';
    } else {
        supervivientes[index].estado = 'Sano';
    }
    renderTabla();
};

document.getElementById('btn-confirmar').addEventListener('click', () => {
    const nombre = inputNombre.value;
    const oficio = inputOficio.value;
    if(nombre && oficio) {
        supervivientes.push({ nombre, oficio, estado: estadoSeleccionadoForm });
        inputNombre.value = '';
        inputOficio.value = '';
        indiceSeleccionado = -1; // Reset selección al agregar
        renderTabla();
    } else {
        alert("Por favor llena nombre y oficio.");
    }
});

document.getElementById('btn-cancelar').addEventListener('click', () => {
    inputNombre.value = '';
    inputOficio.value = '';
    indiceSeleccionado = -1;
    renderTabla();
});

// MODIFICADO: Borrar Específico
document.getElementById('btn-borrar').addEventListener('click', () => {
    if (indiceSeleccionado > -1) {
        // Borrar el elemento seleccionado
        const eliminado = supervivientes[indiceSeleccionado].nombre;
        supervivientes.splice(indiceSeleccionado, 1);
        indiceSeleccionado = -1; // Reset selección
        alert(`Se eliminó a ${eliminado}`);
        renderTabla();
    } else {
        alert("Primero selecciona un superviviente de la lista (haz click en la fila) para borrarlo.");
    }
});

function inicializarDashboard() {
    updateZombies(25);
    updateAgua(55, 100);
    updateComida(15, 100);
    renderTabla();
}