// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

// Array para almacenar los nombres de los amigos
let listaAmigos = [];

// Función para agregar un amigo a la lista
function agregarAmigo() {
    const input = document.getElementById('amigo');
    const nombre = input.value.trim();
    
    // Validar que el nombre no esté vacío
    if (nombre === '') {
        alert('Por favor, ingresa un nombre válido');
        return;
    }
    
    // Validar que el nombre no esté duplicado
    if (listaAmigos.includes(nombre)) {
        alert('Este nombre ya está en la lista');
        return;
    }
    
    // Agregar el nombre a la lista
    listaAmigos.push(nombre);
    
    // Limpiar el campo de entrada
    input.value = '';
    
    // Actualizar la visualización
    mostrarListaAmigos();
}

// Función para mostrar la lista de amigos como botones
function mostrarListaAmigos() {
    const listaContainer = document.getElementById('listaAmigos');
    listaContainer.innerHTML = '';
    
    listaAmigos.forEach((nombre, index) => {
        // Crear botón para cada amigo
        const botonAmigo = document.createElement('button');
        botonAmigo.className = 'boton-amigo';
        botonAmigo.textContent = nombre;
        botonAmigo.onclick = () => eliminarAmigo(index);
        
        // Crear elemento de lista para contener el botón
        const li = document.createElement('li');
        li.appendChild(botonAmigo);
        listaContainer.appendChild(li);
    });
}

// Función para eliminar un amigo de la lista
function eliminarAmigo(index) {
    listaAmigos.splice(index, 1);
    mostrarListaAmigos();
}

// Función para sortear el amigo secreto
function sortearAmigo() {
    const resultadoContainer = document.getElementById('resultado');
    
    // Validar que haya al menos 1 amigo para hacer el sorteo
    if (listaAmigos.length < 1) {
        alert('Necesitas al menos 1 amigo para hacer el sorteo');
        return;
    }
    
    // Limpiar resultado anterior
    resultadoContainer.innerHTML = '';
    
    // Seleccionar un ganador aleatorio
    const ganador = listaAmigos[Math.floor(Math.random() * listaAmigos.length)];
    
    // Crear botón verde con el ganador
    const botonGanador = document.createElement('button');
    botonGanador.className = 'boton-ganador';
    botonGanador.textContent = `¡${ganador} es el ganador!`;
    
    // Crear elemento de lista para contener el botón
    const li = document.createElement('li');
    li.appendChild(botonGanador);
    resultadoContainer.appendChild(li);
}

// Función para manejar la tecla Enter en el campo de entrada
function manejarEnter(event) {
    if (event.key === 'Enter') {
        agregarAmigo();
    }
}

// Agregar event listener para la tecla Enter
document.addEventListener('DOMContentLoaded', function() {
    const input = document.getElementById('amigo');
    input.addEventListener('keypress', manejarEnter);
});
