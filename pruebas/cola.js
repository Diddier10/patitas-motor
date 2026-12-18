const assert = require('node:assert/strict');
const Cola = require('../src/estructuras/Cola');

const turnos = [
  { mascota: 'Lola', tutor: 'Ana', horaLlegada: '08:00', motivo: 'Control' },
  { mascota: 'Toby', tutor: 'Luis', horaLlegada: '08:05', motivo: 'Vacunación' },
  { mascota: 'Mía', tutor: 'Sara', horaLlegada: '08:10', motivo: 'Control' },
  { mascota: 'Max', tutor: 'Juan', horaLlegada: '08:15', motivo: 'Consulta' },
  { mascota: 'Nina', tutor: 'Eva', horaLlegada: '08:20', motivo: 'Control' },
];

const cola = new Cola();

assert.equal(cola.desencolar(), null, 'Desencolar una cola vacía devuelve null');
assert.equal(cola.frente, null, 'La cola vacía tiene frente null');
assert.equal(cola.final, null, 'La cola vacía tiene final null');
assert.equal(cola.estaVacia(), true, 'La cola empieza vacía');
assert.equal(cola.tamanio(), 0, 'El tamaño inicial es cero');

for (const turno of turnos) {
  cola.encolar(turno);
}

assert.equal(cola.tamanio(), 5, 'Se encolan cinco turnos');
assert.equal(cola.frente.dato, turnos[0], 'frente apunta al primer turno');
assert.equal(cola.final.dato, turnos[4], 'final apunta al último turno');
assert.equal(cola.verFrente(), turnos[0], 'verFrente no quita el turno');
assert.equal(cola.tamanio(), 5, 'verFrente conserva el tamaño');

const turnosAtendidos = [];
while (!cola.estaVacia()) {
  turnosAtendidos.push(cola.desencolar());
}

assert.deepEqual(turnosAtendidos, turnos, 'Los turnos salen en orden FIFO');
assert.equal(cola.tamanio(), 0, 'El tamaño vuelve a cero');
assert.equal(cola.frente, null, 'Al vaciarse, frente vuelve a null');
assert.equal(cola.final, null, 'Al vaciarse, final vuelve a null');
assert.equal(cola.desencolar(), null, 'Desencolar nuevamente una cola vacía devuelve null');

console.log('Cola FIFO: cinco turnos y casos de cola vacía verificados.');

const cantidadTurnos = 100_000;
const turnosMedicion = Array.from({ length: cantidadTurnos }, (_, indice) => ({
  mascota: `Mascota ${indice + 1}`,
  tutor: `Tutor ${indice + 1}`,
  horaLlegada: '09:00',
  motivo: 'Consulta',
}));

const colaMedicion = new Cola();
console.time('Cola enlazada: encolar 100.000 turnos');
for (const turno of turnosMedicion) {
  colaMedicion.encolar(turno);
}
console.timeEnd('Cola enlazada: encolar 100.000 turnos');

console.time('Cola enlazada: desencolar 100.000 turnos');
while (!colaMedicion.estaVacia()) {
  colaMedicion.desencolar();
}
console.timeEnd('Cola enlazada: desencolar 100.000 turnos');

console.time('Arreglo: push de 100.000 turnos');
const colaArreglo = [];
for (const turno of turnosMedicion) {
  colaArreglo.push(turno);
}
console.timeEnd('Arreglo: push de 100.000 turnos');

console.time('Arreglo: shift de 100.000 turnos');
while (colaArreglo.length > 0) {
  colaArreglo.shift();
}
console.timeEnd('Arreglo: shift de 100.000 turnos');
