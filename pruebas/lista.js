const assert = require('node:assert/strict');
const ListaEnlazada = require('../src/estructuras/ListaEnlazada');

function verificarLista(lista, valoresEsperados, nombreCaso) {
  assert.equal(lista.obtenerTamanio(), valoresEsperados.length, `${nombreCaso}: tamanio`);
  assert.equal(lista.estaVacia(), valoresEsperados.length === 0, `${nombreCaso}: estaVacia`);
  assert.deepEqual(lista.aArreglo(), valoresEsperados, `${nombreCaso}: orden de datos`);

  if (valoresEsperados.length === 0) {
    assert.equal(lista.cabeza, null, `${nombreCaso}: cabeza vacía`);
    assert.equal(lista.cola, null, `${nombreCaso}: cola vacía`);
  } else {
    assert.equal(lista.cabeza.dato, valoresEsperados[0], `${nombreCaso}: dato de cabeza`);
    assert.equal(lista.cola.dato, valoresEsperados[valoresEsperados.length - 1], `${nombreCaso}: dato de cola`);
    assert.equal(lista.cola.siguiente, null, `${nombreCaso}: cola termina en null`);

    if (valoresEsperados.length === 1) {
      assert.equal(lista.cabeza, lista.cola, `${nombreCaso}: cabeza y cola apuntan al mismo nodo`);
    }
  }
}

// Caso 1: agregar al final de una lista vacía.
{
  const lista = new ListaEnlazada();
  lista.agregarAlFinal('A');
  verificarLista(lista, ['A'], 'Final en lista vacía');
}

// Caso 2: agregar al inicio de una lista vacía.
{
  const lista = new ListaEnlazada();
  lista.agregarAlInicio('A');
  verificarLista(lista, ['A'], 'Inicio en lista vacía');
}

// Caso 3: agregar al inicio cuando hay un nodo.
{
  const lista = new ListaEnlazada();
  lista.agregarAlFinal('A');
  verificarLista(lista, ['A'], 'Preparación para inicio con un nodo');
  lista.agregarAlInicio('B');
  verificarLista(lista, ['B', 'A'], 'Inicio con un nodo');
}

// Caso 4: agregar al final cuando hay un nodo.
{
  const lista = new ListaEnlazada();
  lista.agregarAlFinal('A');
  verificarLista(lista, ['A'], 'Preparación para final con un nodo');
  lista.agregarAlFinal('B');
  verificarLista(lista, ['A', 'B'], 'Final con un nodo');
}

// Caso 5: agregar al final cuando hay varios nodos.
{
  const lista = new ListaEnlazada();
  lista.agregarAlFinal('A');
  verificarLista(lista, ['A'], 'Preparación 1 para final con varios nodos');
  lista.agregarAlFinal('B');
  verificarLista(lista, ['A', 'B'], 'Preparación 2 para final con varios nodos');
  lista.agregarAlFinal('C');
  verificarLista(lista, ['A', 'B', 'C'], 'Final con varios nodos');
}

// Caso 6: agregar al inicio cuando hay varios nodos.
{
  const lista = new ListaEnlazada();
  lista.agregarAlFinal('A');
  verificarLista(lista, ['A'], 'Preparación 1 para inicio con varios nodos');
  lista.agregarAlFinal('B');
  verificarLista(lista, ['A', 'B'], 'Preparación 2 para inicio con varios nodos');
  lista.agregarAlInicio('C');
  verificarLista(lista, ['C', 'A', 'B'], 'Inicio con varios nodos');
}

// El callback recibe cada dato en el mismo orden del recorrido.
const listaRecorrido = new ListaEnlazada();
listaRecorrido.agregarAlFinal('A');
listaRecorrido.agregarAlFinal('B');
const datosRecorridos = [];
listaRecorrido.recorrer((dato) => datosRecorridos.push(dato));
assert.deepEqual(datosRecorridos, ['A', 'B'], 'recorrer ejecuta el callback en orden');

// Caso 7: eliminar en una lista vacía.
{
  const lista = new ListaEnlazada();
  assert.equal(lista.eliminar((dato) => dato === 'A'), null, 'Eliminar en lista vacía devuelve null');
  verificarLista(lista, [], 'Eliminar en lista vacía');
}

// Caso 8: eliminar el único nodo.
{
  const lista = new ListaEnlazada();
  lista.agregarAlFinal('A');
  verificarLista(lista, ['A'], 'Preparación para eliminar el único nodo');
  assert.equal(lista.eliminar((dato) => dato === 'A'), 'A', 'Eliminar el único nodo devuelve su dato');
  verificarLista(lista, [], 'Eliminar el único nodo');
}

// Caso 9: eliminar la cabeza.
{
  const lista = new ListaEnlazada();
  lista.agregarAlFinal('A');
  verificarLista(lista, ['A'], 'Preparación 1 para eliminar la cabeza');
  lista.agregarAlFinal('B');
  verificarLista(lista, ['A', 'B'], 'Preparación 2 para eliminar la cabeza');
  lista.agregarAlFinal('C');
  verificarLista(lista, ['A', 'B', 'C'], 'Preparación 3 para eliminar la cabeza');
  assert.equal(lista.eliminar((dato) => dato === 'A'), 'A', 'Eliminar la cabeza devuelve su dato');
  verificarLista(lista, ['B', 'C'], 'Eliminar la cabeza');
}

// Caso 10: eliminar la cola.
{
  const lista = new ListaEnlazada();
  lista.agregarAlFinal('A');
  verificarLista(lista, ['A'], 'Preparación 1 para eliminar la cola');
  lista.agregarAlFinal('B');
  verificarLista(lista, ['A', 'B'], 'Preparación 2 para eliminar la cola');
  lista.agregarAlFinal('C');
  verificarLista(lista, ['A', 'B', 'C'], 'Preparación 3 para eliminar la cola');
  assert.equal(lista.eliminar((dato) => dato === 'C'), 'C', 'Eliminar la cola devuelve su dato');
  verificarLista(lista, ['A', 'B'], 'Eliminar la cola');
}

// También se verifica que eliminar un nodo intermedio no corte la cadena.
{
  const lista = new ListaEnlazada();
  lista.agregarAlFinal('A');
  verificarLista(lista, ['A'], 'Preparación 1 para eliminar un nodo intermedio');
  lista.agregarAlFinal('B');
  verificarLista(lista, ['A', 'B'], 'Preparación 2 para eliminar un nodo intermedio');
  lista.agregarAlFinal('C');
  verificarLista(lista, ['A', 'B', 'C'], 'Preparación 3 para eliminar un nodo intermedio');
  assert.equal(lista.eliminar((dato) => dato === 'B'), 'B', 'Eliminar un nodo intermedio devuelve su dato');
  verificarLista(lista, ['A', 'C'], 'Eliminar un nodo intermedio');
}

// Caso 11: eliminar un dato que no existe no modifica las referencias.
{
  const lista = new ListaEnlazada();
  lista.agregarAlFinal('A');
  verificarLista(lista, ['A'], 'Preparación 1 para eliminar dato inexistente');
  lista.agregarAlFinal('B');
  verificarLista(lista, ['A', 'B'], 'Preparación 2 para eliminar dato inexistente');
  const cabezaAntes = lista.cabeza;
  const colaAntes = lista.cola;
  assert.equal(lista.eliminar((dato) => dato === 'X'), null, 'Dato inexistente devuelve null');
  assert.equal(lista.cabeza, cabezaAntes, 'Dato inexistente conserva cabeza');
  assert.equal(lista.cola, colaAntes, 'Dato inexistente conserva cola');
  verificarLista(lista, ['A', 'B'], 'Eliminar dato inexistente');
}

// Caso 12: insertar después de la cola actualiza la cola.
{
  const lista = new ListaEnlazada();
  lista.agregarAlFinal('A');
  verificarLista(lista, ['A'], 'Preparación 1 para insertar después de la cola');
  lista.agregarAlFinal('B');
  verificarLista(lista, ['A', 'B'], 'Preparación 2 para insertar después de la cola');
  assert.equal(lista.insertarDespuesDe((dato) => dato === 'B', 'C'), true, 'Inserta después de la cola');
  verificarLista(lista, ['A', 'B', 'C'], 'Insertar después de la cola');
}

// Buscar devuelve el primer dato que cumple la condición o null si no existe.
{
  const lista = new ListaEnlazada();
  lista.agregarAlFinal('A');
  verificarLista(lista, ['A'], 'Preparación 1 para buscar');
  lista.agregarAlFinal('B');
  verificarLista(lista, ['A', 'B'], 'Preparación 2 para buscar');
  assert.equal(lista.buscar((dato) => dato === 'B'), 'B', 'Buscar encuentra el dato');
  verificarLista(lista, ['A', 'B'], 'Buscar dato existente');
  assert.equal(lista.buscar((dato) => dato === 'X'), null, 'Buscar sin coincidencia devuelve null');
  verificarLista(lista, ['A', 'B'], 'Buscar dato inexistente');
}

assert.equal(
  listaRecorrido.insertarDespuesDe((dato) => dato === 'X', 'C'),
  false,
  'Insertar después de una condición inexistente devuelve false',
);
verificarLista(listaRecorrido, ['A', 'B'], 'Inserción sin condición coincidente');

console.log('Inserciones, búsqueda y casos borde verificados correctamente.');
