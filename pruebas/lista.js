const assert = require('node:assert/strict');
const ListaEnlazada = require('../src/ListaEnlazada');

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

console.log('Seis casos de inserción verificados correctamente.');
