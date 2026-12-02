
// ABRIR Y CERRAR EL MENU

let menuBtn = document.getElementById("menuBtn");
let menu = document.getElementById("menu");

menuBtn.addEventListener("click", function() {
    menu.classList.toggle("mostrar");
});


// CONTADOR DE AGUA

let contador = 0;

let sumar = document.getElementById("sumar");
let reiniciar = document.getElementById("reiniciar");
let numero = document.getElementById("contador");
let mensaje = document.getElementById("mensaje");


// AGREGAR UN VASO

sumar.addEventListener("click", function() {

    contador = contador + 1;

    numero.innerHTML = contador;

    mensaje.innerHTML = "¡Muy bien! Sigue cuidando tu salud.";

});


// REINICIAR CONTADOR

reiniciar.addEventListener("click", function() {

    contador = 0;

    numero.innerHTML = contador;

    mensaje.innerHTML = "¡Comienza a registrar tu consumo!";

});
