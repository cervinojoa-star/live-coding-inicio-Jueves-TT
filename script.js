// Vamos a construir la interactividad paso a paso durante la clase.

console.log("Algo");

const botonSaludoUsuario = document.querySelector("#boton-saludo");
const mensajeSaludoUsario = document.querySelector("#mensaje");/* busqueda del dom */;
const botonCambioTema = document.querySelector("#boton-tema");
const botonLike = document.querySelector("#boton-like");

const nombre = "Joaquín"
const edad = 37;
// Este es un comentario

// Esto es un procedimiento que agregar un metodo de escucha
// a un boton.
botonSaludoUsuario.addEventListener("click", function () { /* Este es otro comentario */
    console.log("El usario presiona el boton Mostrar Saludo");
    mensajeSaludoUsario.innerText = "Hola soy " + nombre + " tengo "+ edad;
})

// 
botonCambioTema.addEventListener("click", function() {
    document.body.classList.toggle("tema-oscuro");
})

let numeroDeLikes = 0;

botonLike.addEventListener("click", function(){
    numeroDeLikes = numeroDeLikes + 1;
    botonLike.textContent = "Me gusta ("+ numeroDeLikes +")" 
});