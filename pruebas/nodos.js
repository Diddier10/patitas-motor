const Nodo = require('../src/estructuras/Nodo');

const atencionVacunacion = { fecha: '02/02', motivo: 'Vacunación', veterinario: 'Dra. Ríos', costo: 85000 };
const atencionControl = { fecha: '15/03', motivo: 'Control de peso', veterinario: 'Dr. Gómez', costo: 40000 };
const atencionDental = { fecha: '20/05', motivo: 'Limpieza dental', veterinario: 'Dra. Ríos', costo: 150000 };

const nodoVacunacion = new Nodo(atencionVacunacion);
const nodoControl = new Nodo(atencionControl);
const nodoDental = new Nodo(atencionDental);

// Enlace manual en orden cronológico.
nodoVacunacion.siguiente = nodoControl;
nodoControl.siguiente = nodoDental;
const cabeza = nodoVacunacion;

console.log('Historial clínico de Lola (gata, 4 años):');
let actual = cabeza;
while (actual !== null) {
  const { fecha, motivo, veterinario, costo } = actual.dato;
  console.log(`${fecha} | ${motivo} | ${veterinario} | $${costo.toLocaleString('es-CO')}`);
  actual = actual.siguiente;
}

let total = 0;
actual = cabeza;
while (actual !== null) {
  total += actual.dato.costo;
  actual = actual.siguiente;
}
console.log(`Costo total: $${total.toLocaleString('es-CO')}`);

// Se pierde a propósito el enlace que permitía llegar al resto del historial.
nodoVacunacion.siguiente = null;
console.log('\nRecorrido después de perder el enlace del primer nodo:');
actual = cabeza;
while (actual !== null) {
  console.log(`${actual.dato.fecha} | ${actual.dato.motivo}`);
  actual = actual.siguiente;
}
console.log('Solo se alcanza la vacunación: los otros nodos siguen existiendo, pero ya no son accesibles desde cabeza.');
