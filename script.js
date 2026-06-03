// Usamos prompt-sync para pruebas en consola con Node.js
const prompt = require("prompt-sync")();

// Pedir número al usuario
let entrada = prompt("Ingresa un número: ");

// Convertir a número
let numero = Number(entrada);

// Validar si es un número
if (isNaN(numero)) {
  console.log("Error: no ingresaste un número válido.");
} else {
  console.log("Ingresaste el número:", numero);
}
