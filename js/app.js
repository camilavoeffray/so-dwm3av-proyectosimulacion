'use strict';
const botonSaludo = document.querySelector('#boton-saludo');
const mensaje = document.querySelector('#mensaje');

botonSaludo.addEventListener('click', function () {
    mensaje.textContent = '¡Hola! Este mensaje fue generado con JavaScript.';
});