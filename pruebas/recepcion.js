const assert = require('node:assert/strict');
const Recepcion = require('../src/dominio/Recepcion');

const recepcion = new Recepcion();
const mensajes = [];
const logOriginal = console.log;
console.log = (mensaje) => mensajes.push(mensaje);
let resultadoVacio;
try {
  resultadoVacio = recepcion.llamarSiguiente();
} finally {
  console.log = logOriginal;
}

assert.equal(resultadoVacio, null, 'Llamar con la sala vacía devuelve null');
assert.equal(recepcion.estaVacia(), true, 'La sala permanece vacía');
assert.match(mensajes[0], /sala de espera está vacía/, 'La sala vacía muestra un mensaje');

const turnos = [
  { mascota: 'Toby', tipo: 'General' },
  { mascota: 'Max', tipo: 'General' },
  { mascota: 'Luna', tipo: 'Urgencia' },
  { mascota: 'Kira', tipo: 'Urgencia' },
];

for (const turno of turnos) {
  recepcion.registrarLlegada(turno);
}

const orden = [];
let siguiente = recepcion.llamarSiguiente();
while (siguiente !== null) {
  orden.push(siguiente.mascota);
  siguiente = recepcion.llamarSiguiente();
}

assert.deepEqual(orden, ['Luna', 'Kira', 'Toby', 'Max'], 'Urgencias primero y FIFO dentro de cada tipo');
assert.equal(recepcion.estaVacia(), true, 'La sala queda vacía después de atender a todos');

console.log('Recepción: prioridad, orden FIFO y sala vacía verificados.');
