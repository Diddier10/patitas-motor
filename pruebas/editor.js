const assert = require('node:assert/strict');
const Editor = require('../src/dominio/Editor');
const Pila = require('../src/estructuras/Pila');

function contenidosPila(pila) {
  const datos = [];
  let actual = pila.tope;

  while (actual !== null) {
    datos.push(actual.dato.descripcion);
    actual = actual.siguiente;
  }

  return datos;
}

function verificarPila(pila, esperado, nombre) {
  assert.equal(pila.tamanio(), esperado.length, `${nombre}: tamaño`);
  assert.equal(pila.estaVacia(), esperado.length === 0, `${nombre}: estado vacío`);
  assert.deepEqual(contenidosPila(pila), esperado, `${nombre}: orden LIFO`);
}

// Casos básicos de la pila, incluido desapilar estando vacía.
{
  const pila = new Pila();
  assert.equal(pila.desapilar(), null, 'Desapilar una pila vacía devuelve null');
  assert.equal(pila.verTope(), null, 'El tope de una pila vacía es null');
  pila.apilar({ descripcion: 'A' });
  pila.apilar({ descripcion: 'B' });
  assert.equal(pila.verTope().descripcion, 'B', 'El último dato apilado queda en el tope');
  assert.equal(pila.desapilar().descripcion, 'B', 'La pila desapila en orden LIFO');
  assert.equal(pila.desapilar().descripcion, 'A', 'La pila devuelve el dato anterior');
  assert.equal(pila.desapilar(), null, 'La pila vacía se mantiene válida');
  verificarPila(pila, [], 'Pila vacía');
}

const editor = new Editor();
assert.equal(editor.deshacer(), null, 'Deshacer sin acciones no produce error');
assert.equal(editor.rehacer(), null, 'Rehacer sin acciones no produce error');

function verificarPaso(nombre, ids, deshacer, rehacer) {
  const historial = editor.registroClinico.obtenerHistorial('Lola');

  if (ids.length === 0) {
    assert.equal(historial, null, `${nombre}: no hay historial`);
  } else {
    assert.notEqual(historial, null, `${nombre}: existe el historial`);
    assert.deepEqual(historial.aArreglo().map((atencion) => atencion.id), ids, `${nombre}: registros`);
    assert.equal(historial.obtenerTamanio(), ids.length, `${nombre}: tamaño del historial`);
    assert.equal(historial.cabeza.dato.id, ids[0], `${nombre}: cabeza`);
    assert.equal(historial.cola.dato.id, ids[ids.length - 1], `${nombre}: cola`);
  }

  verificarPila(editor.pilaDeshacer, deshacer, `${nombre}: deshacer`);
  verificarPila(editor.pilaRehacer, rehacer, `${nombre}: rehacer`);
  console.log(
    `${nombre} | historial [${ids.join(', ')}] | deshacer [${deshacer.join(', ')}] | rehacer [${rehacer.join(', ')}]`,
  );
}

const atencionA = { id: 'A', motivo: 'Consulta A' };
const atencionB = { id: 'B', motivo: 'Consulta B' };
const atencionC = { id: 'C', motivo: 'Consulta C' };

// Paso 1: agregar A.
editor.agregar('Lola', atencionA);
verificarPaso('1 Agregar A', ['A'], ['Agregar A'], []);

// Paso 2: agregar B.
editor.agregar('Lola', atencionB);
verificarPaso('2 Agregar B', ['A', 'B'], ['Agregar B', 'Agregar A'], []);

// Paso 3: eliminar A.
assert.equal(editor.eliminar('Lola', (atencion) => atencion.id === 'A'), atencionA);
verificarPaso('3 Eliminar A', ['B'], ['Eliminar A', 'Agregar B', 'Agregar A'], []);

// Paso 4: deshacer la eliminación de A.
assert.equal(editor.deshacer(), 'Eliminar A');
verificarPaso('4 Deshacer', ['A', 'B'], ['Agregar B', 'Agregar A'], ['Eliminar A']);

// Paso 5: deshacer el agregado de B.
assert.equal(editor.deshacer(), 'Agregar B');
verificarPaso('5 Deshacer', ['A'], ['Agregar A'], ['Agregar B', 'Eliminar A']);

// Paso 6: rehacer el agregado de B.
assert.equal(editor.rehacer(), 'Agregar B');
verificarPaso('6 Rehacer', ['A', 'B'], ['Agregar B', 'Agregar A'], ['Eliminar A']);

// Paso 7: agregar C limpia las acciones que quedaban para rehacer.
editor.agregar('Lola', atencionC);
verificarPaso('7 Agregar C', ['A', 'B', 'C'], ['Agregar C', 'Agregar B', 'Agregar A'], []);

// Paso 8: rehacer no tiene efecto porque la pila se vació en el paso 7.
assert.equal(editor.rehacer(), null);
verificarPaso('8 Rehacer sin efecto', ['A', 'B', 'C'], ['Agregar C', 'Agregar B', 'Agregar A'], []);

console.log('Pila y secuencia de deshacer/rehacer verificadas correctamente.');
