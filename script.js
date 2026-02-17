function reservarHabitacion() {
    // Esto es lo que pasa cuando nos llaman
    alert('¡Hola Angel! Tu habitación de lujo está lista. 🛎️✨');
    
    // Podemos hacer más cosas, como preguntar el nombre
    let nombre = prompt("¿A nombre de quién ponemos la reserva?");
    
    if (nombre) {
        alert("Perfecto, Sr/a " + nombre + ". ¡Le esperamos!");
    } else {
        alert("No se preocupe, le esperamos igual.");
    }
}