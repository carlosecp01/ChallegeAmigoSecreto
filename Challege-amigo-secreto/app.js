// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

// Array para almacenar los nombres de amigos
const amigos = [];

// Funcion para agregar un nombre al array y actualizar la lista en el HTML
function agregarAmigo() {
    const input = document.getElementById('amigo');
    const nombre = input.value.trim();

    // Validar que no este vacio el campo
    if (nombre === "") {
        alert("Campo vacio. Ingrese un nombre");
        return;
    }

    // Validar que el nombre no este duplicado
    if (amigos.includes(nombre)) {
        alert("Nombre existente. Ingrese un nombre diferente");
        return;
    }

    // Añadir nombre al array
    amigos.push(nombre);

    // Limpiar campo de entrada
    input.value = "";

    // Actualizar la lista visible en HTML
    actualizarLista();
}

// Funcion que actualiza la lista en el HTML mostrando los amigos almacenados
function actualizarLista() {
    const lista = document.getElementById('listaAmigos');
    lista.innerHTML = ""; // Limpiar lista para evitar duplicados

    for (let i = 0; i < amigos.length; i++) {
        const li = document.createElement('li');
        li.textContent = amigos[i];
        lista.appendChild(li);
    }
}

// Funcion para sortear un amigo secreto aleatorio
function sortearAmigo() {
    const resultado = document.getElementById('resultado');

    // Validar que haya amigos para sortear
    if (amigos.length === 0) {
        alert("No hay amigos para sortear. Ingrese nombres");
        return;
    }

    // Generar indice aleatorio
    const indiceAleatorio = Math.floor(Math.random() * amigos.length);

    // Obtener nombre sorteado
    const amigoSorteado = amigos[indiceAleatorio];

    // Mostrar el resultado en el elemento id
    resultado.innerHTML = `<li>El amigo secreto es: <strong>${amigoSorteado}</strong></li>`;
}

