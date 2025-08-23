/*
En este desafío, desarrollarás una aplicación que permita a los usuarios ingresar nombres de amigos en una lista para luego realizar un sorteo aleatorio y determinar quién es el "amigo secreto".
El usuario deberá agregar nombres mediante un campo de texto y un botón "Adicionar". Los nombres ingresados se mostrarán en una lista visible en la página, y al finalizar, un botón "Sortear Amigo" seleccionará uno de los nombres de forma aleatoria, mostrando el resultado en pantalla.

Fucionalidades:
Agregar nombres: Los usuarios escribirán el nombre de un amigo en un campo de texto y lo agregarán a una lista visible al hacer clic en "Adicionar".

Validar entrada: Si el campo de texto está vacío, el programa mostrará una alerta pidiendo un nombre válido.

Visualizar la lista: Los nombres ingresados aparecerán en una lista debajo del campo de entrada.

Sorteo aleatorio: Al hacer clic en el botón "Sortear Amigo", se seleccionará aleatoriamente un nombre de la lista y se mostrará en la página.
*/

let listadoAmigos = [];
let listadoAmigosSorteados = [];


const obtenerElemento = id => document.getElementById(id);


function limpiarCampo() {
    obtenerElemento('amigo').value = '';
}


function listarAmigos(idLista, listado) {
    const lista = obtenerElemento(idLista);
    lista.innerHTML = listado.map(amigo => `<li>${amigo}</li>`).join('');
}


function agregarAmigo() {
    const amigo = obtenerElemento('amigo').value.trim();
    if (!amigo) {
        alert('Ingrese el nombre de la persona a añadir');
        limpiarCampo();
        return;
    }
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


function sortearAmigo() {
    if (!listadoAmigos.length) {
        alert('Agregue al menos un amigo para sortear');
        return;
    }
    const indice = Math.floor(Math.random() * listadoAmigos.length);
    const nombreSorteado = listadoAmigos[indice];
    listadoAmigosSorteados.push(nombreSorteado);
    listarAmigos('listaAmigosSorteados', listadoAmigosSorteados);
    obtenerElemento('resultado').textContent = `El amigo secreto es: ${nombreSorteado}`;
    listadoAmigos.splice(indice, 1);
    listarAmigos('listaAmigos', listadoAmigos);
    if (!listadoAmigos.length) {
        obtenerElemento('btnSortear').setAttribute('disabled', 'true');
    }
}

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


document.addEventListener('DOMContentLoaded', () => {
    const entrada = obtenerElemento('amigo');
    if (entrada) {
        entrada.addEventListener('keyup', e => {
            if (e.key === 'Enter') agregarAmigo();
        });
    }
});