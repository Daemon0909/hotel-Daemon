let baseDeDatos = [];

// EL DICCIONARIO DE PRECIOS
const precios = {
    "Sencilla": 500,
    "Doble": 900,
    "Suite": 2000
};

window.onload = function() {
    let datosGuardados = localStorage.getItem('reservasHotelAngel');
    if (datosGuardados) {
        baseDeDatos = JSON.parse(datosGuardados);
        renderizarLista();
        calcularTotal(); // <--- ¡NUEVO! Calculamos al abrir
    }
};

function hacerReserva() {
    let nombre = document.getElementById('nombreUsuario').value;
    let habitacion = document.getElementById('tipoHabitacion').value;
    
    if (nombre === "") {
        alert("⚠️ Escribe un nombre por favor.");
        return; 
    }

    // --- MAGIA NUEVA: BUSCAMOS EL PRECIO ---
    // Le decimos: "Oye objeto 'precios', dame el valor de 'habitacion'"
    let precioHabitacion = precios[habitacion]; 

    let fechaActual = new Date().toLocaleTimeString();

    // Guardamos el precio en la reserva también
    let nuevaReserva = { 
        nombre: nombre, 
        habitacion: habitacion, 
        precio: precioHabitacion, // <--- ¡GUARDAMOS EL DINERO!
        fecha: fechaActual 
    };

    baseDeDatos.push(nuevaReserva);
    guardarEnStorage();
    renderizarLista();
    calcularTotal(); // <--- ¡NUEVO! Recalculamos la suma
    
    document.getElementById('nombreUsuario').value = "";
}

function borrarReserva(index) {
    baseDeDatos.splice(index, 1);
    guardarEnStorage();
    renderizarLista();
    calcularTotal(); // <--- ¡NUEVO! Si borramos, restamos el dinero
}

function guardarEnStorage() {
    localStorage.setItem('reservasHotelAngel', JSON.stringify(baseDeDatos));
}

function renderizarLista() {
    let lista = document.getElementById('listaHistorial');
    lista.innerHTML = ""; 

    baseDeDatos.forEach(function(reserva, index) {
        let nuevoElemento = document.createElement('li');
        
        // Ahora mostramos también el precio en la lista
        nuevoElemento.innerHTML = `
            ${reserva.fecha} - <b>${reserva.nombre}</b> 
            (${reserva.habitacion} - $${reserva.precio}) 
            <button onclick="borrarReserva(${index})" class="boton-borrar">🗑️</button>
        `;

        lista.appendChild(nuevoElemento);
    });
}

// --- FUNCIÓN DEL CONTADOR ---
function calcularTotal() {
    let total = 0;

    // Recorremos todas las reservas y sumamos los precios
    baseDeDatos.forEach(function(reserva) {
        // Esto es como decir: total = total + precio
        total += reserva.precio;
    });

    // Escribimos el total en el HTML
    document.getElementById('totalDinero').innerText = total;
}