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

function obtenerElemento(identificador) {
    return document.getElementById(identificador);
}

function limpiarCampo() {
    obtenerElemento('amigo').value = '';
    obtenerElemento('resultado').textContent = '';
}

function listarAmigos(listaAModificar, listado) {
    let lista = obtenerElemento(listaAModificar);
    lista.innerHTML = '';
    listado.forEach(amigo => {
        let li = document.createElement('li');
        li.textContent = amigo;
        lista.appendChild(li);
    });
}

function agregarAmigo() {
    let amigo = obtenerElemento('amigo').value;
    console.log(amigo);
    if (amigo === '') {
        alert('Ingrese el nombre de la persona a añadir');
    } else if (listadoAmigos.map(a => a.toLowerCase()).includes(amigo.toLowerCase()) || listadoAmigosSorteados.map(a => a.toLowerCase()).includes(amigo.toLowerCase())) {
        alert('El nombre ya se encuentra en el listado');
    } else {
        listadoAmigos.push(amigo);
        listarAmigos('listaAmigos', listadoAmigos);
        obtenerElemento('btnReiniciar').removeAttribute('disabled');
    }
    limpiarCampo();
}

function sortearAmigo() {
    if (listadoAmigos.length === 0) {
        alert('Agregue al menos un amigo para sortear');
        return;
    }
    let indice = Math.floor(Math.random() * listadoAmigos.length);
    let resultado = obtenerElemento('resultado');
    listadoAmigosSorteados.push(listadoAmigos[indice]);
    listarAmigos('listaAmigosSorteados', listadoAmigosSorteados);
    resultado.textContent = `El amigo secreto es: ${listadoAmigos[indice]}`;
    listadoAmigos.splice(indice, 1); // Eliminar el amigo sorteado de la lista original
    listarAmigos('listaAmigos', listadoAmigos);
}

function reiniciarListas() {
    listadoAmigos = [];
    listadoAmigosSorteados = [];
    obtenerElemento('resultado').textContent = '';
    listarAmigos('listaAmigos', listadoAmigos);
    listarAmigos('listaAmigosSorteados', listadoAmigosSorteados);
    obtenerElemento('btnReiniciar').setAttribute('disabled','true');
    limpiarCampo();
}

document.addEventListener("DOMContentLoaded", function () {
    const entrada = obtenerElemento('amigo');
    if (entrada !== null) {
        entrada.addEventListener("keyup", function (event) {
            if (event.key === 'Enter') {
                agregarAmigo();
            }
        });
    }
});