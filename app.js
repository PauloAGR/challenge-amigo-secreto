/*
En este desafío, desarrollarás una aplicación que permita a los usuarios ingresar nombres de amigos en una lista para luego realizar un sorteo aleatorio y determinar quién es el "amigo secreto".
El usuario deberá agregar nombres mediante un campo de texto y un botón "Adicionar". Los nombres ingresados se mostrarán en una lista visible en la página, y al finalizar, un botón "Sortear Amigo" seleccionará uno de los nombres de forma aleatoria, mostrando el resultado en pantalla.

Fucionalidades:
Agregar nombres: Los usuarios escribirán el nombre de un amigo en un campo de texto y lo agregarán a una lista visible al hacer clic en "Adicionar".

Validar entrada: Si el campo de texto está vacío, el programa mostrará una alerta pidiendo un nombre válido.

Visualizar la lista: Los nombres ingresados aparecerán en una lista debajo del campo de entrada.

Sorteo aleatorio: Al hacer clic en el botón "Sortear Amigo", se seleccionará aleatoriamente un nombre de la lista y se mostrará en la página.
*/

// Lista de amigos disponibles para el sorteo
let listadoAmigos = [];
// Lista de amigos que ya han sido sorteados
let listadoAmigosSorteados = [];

// Función auxiliar para obtener elementos del DOM por id
const obtenerElemento = id => document.getElementById(id);

// Limpia el campo de entrada de nombre
function limpiarCampo() {
    obtenerElemento('amigo').value = '';
}

// Muestra la lista de amigos con botón para eliminar cada uno
function listarAmigos(idLista, listado) {
    const lista = obtenerElemento(idLista);
    lista.innerHTML = listado.map((amigo, idx) => `
        <li style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <span>${amigo}</span>
            <button onclick="eliminarIntegrante('${idLista}', ${idx})" style="background:#fe652b;color:#fff;border:none;border-radius:8px;padding:2px 8px;cursor:pointer;">Eliminar</button>
        </li>`).join('');
}
// Elimina un integrante de la lista correspondiente
function eliminarIntegrante(idLista, idx) {
    if (idLista === 'listaAmigos') {
        listadoAmigos.splice(idx, 1);
        listarAmigos('listaAmigos', listadoAmigos);
        // Deshabilita botones si la lista queda vacía
        if (!listadoAmigos.length) {
            obtenerElemento('btnSortear').setAttribute('disabled', 'true');
        }
    } else if (idLista === 'listaAmigosSorteados') {
        listadoAmigosSorteados.splice(idx, 1);
        listarAmigos('listaAmigosSorteados', listadoAmigosSorteados);
    }
    // Si ambas listas están vacías, deshabilita reiniciar
    if (!listadoAmigos.length && !listadoAmigosSorteados.length) {
        obtenerElemento('btnReiniciar').setAttribute('disabled', 'true');
    }
}

// Agrega un nuevo amigo a la lista si el nombre es válido y no está repetido
function agregarAmigo() {
    const amigo = obtenerElemento('amigo').value.trim();
    if (!amigo) {
        alert('Ingrese el nombre de la persona a añadir');
        limpiarCampo();
        return;
    }
    // Normaliza el nombre para evitar duplicados por mayúsculas/minúsculas
    const nombreNormalizado = amigo.toLowerCase();
    const existe = [...listadoAmigos, ...listadoAmigosSorteados].some(a => a.toLowerCase() === nombreNormalizado);
    if (existe) {
        alert('El nombre ya se encuentra en el listado');
    } else {
        listadoAmigos.push(amigo);
        listarAmigos('listaAmigos', listadoAmigos);
        obtenerElemento('btnReiniciar').removeAttribute('disabled');
        obtenerElemento('btnSortear').removeAttribute('disabled');
    }
    limpiarCampo();
}

// Realiza el sorteo de un amigo aleatorio y actualiza las listas
function sortearAmigo() {
    if (!listadoAmigos.length) {
        alert('Agregue al menos un amigo para sortear');
        return;
    }
    // Selecciona un índice aleatorio
    const indice = Math.floor(Math.random() * listadoAmigos.length);
    const nombreSorteado = listadoAmigos[indice];
    // Mueve el nombre sorteado a la lista de sorteados
    listadoAmigosSorteados.push(nombreSorteado);
    listarAmigos('listaAmigosSorteados', listadoAmigosSorteados);
    obtenerElemento('resultado').textContent = `El amigo secreto es: ${nombreSorteado}`;
    listadoAmigos.splice(indice, 1);
    listarAmigos('listaAmigos', listadoAmigos);
    // Deshabilita el botón si ya no quedan amigos
    if (!listadoAmigos.length) {
        obtenerElemento('btnSortear').setAttribute('disabled', 'true');
    }
}

// Reinicia todas las listas y limpia la interfaz
function reiniciarListas() {
    listadoAmigos = [];
    listadoAmigosSorteados = [];
    obtenerElemento('resultado').textContent = '';
    listarAmigos('listaAmigos', listadoAmigos);
    listarAmigos('listaAmigosSorteados', listadoAmigosSorteados);
    obtenerElemento('btnReiniciar').setAttribute('disabled', 'true');
    obtenerElemento('btnSortear').setAttribute('disabled', 'true');
    limpiarCampo();
}

// Permite agregar amigos presionando Enter en el campo de texto
document.addEventListener('DOMContentLoaded', () => {
    const entrada = obtenerElemento('amigo');
    if (entrada) {
        entrada.addEventListener('keyup', e => {
            if (e.key === 'Enter') agregarAmigo();
        });
    }
});