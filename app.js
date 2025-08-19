// Array para almacenar la lista de amigos.
let amigos = [];

/**
 * @description Añade un nuevo amigo a la lista desde el campo de entrada.
 * Realiza validaciones para asegurar que el nombre no esté vacío y no esté duplicado.
 */
function agregarAmigo() {
    // Obtenemos la referencia al campo de entrada y limpiamos el valor.
    const nombreInput = document.getElementById('amigo');
    const nombre = nombreInput.value.trim();

    // Validamos si el campo de entrada está vacío.
    if (nombre === '') {
        alert('Por favor, escribe un nombre válido.');
        return; // Detiene la ejecución de la función.
    }

    // Validamos si el nombre ya existe en la lista (insensible a mayúsculas/minúsculas).
    if (amigos.some(amigo => amigo.toLowerCase() === nombre.toLowerCase())) {
        alert('Este nombre ya ha sido añadido. Por favor, introduce un nombre diferente.');
        nombreInput.value = ''; // Limpia el campo.
        return;
    }

    // Agregamos el nuevo nombre al array.
    amigos.push(nombre);

    // Actualizamos la lista visible en el HTML.
    const listaAmigos = document.getElementById('listaAmigos');
    listaAmigos.innerHTML = amigos.map(amigo => `<li>${amigo}</li>`).join('');

    // Limpiamos el campo de entrada y devolvemos el foco para facilitar la adición de más nombres.
    nombreInput.value = '';
    nombreInput.focus();
}

/**
 * @description Realiza el sorteo para seleccionar un amigo secreto de la lista.
 * Muestra el resultado en la pantalla.
 */
function sortearAmigo() {
    // Validamos que haya al menos 2 amigos para realizar el sorteo.
    if (amigos.length < 2) {
        alert('Debes agregar al menos dos amigos para poder realizar el sorteo.');
        return;
    }

    // Generamos un índice aleatorio dentro del rango del array de amigos.
    const indiceAleatorio = Math.floor(Math.random() * amigos.length);
    const amigoSecreto = amigos[indiceAleatorio];

    // Mostramos el resultado en el elemento designado.
    const resultadoElemento = document.getElementById('resultado');
    resultadoElemento.textContent = `¡El amigo secreto es: ${amigoSecreto}!`;
}