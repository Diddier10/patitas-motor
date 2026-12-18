const assert = require('node:assert/strict');
const Nodo = require('../src/estructuras/Nodo');
const ListaEnlazada = require('../src/estructuras/ListaEnlazada');
const Cola = require('../src/estructuras/Cola');
const Pila = require('../src/estructuras/Pila');
const RegistroClinico = require('../src/dominio/RegistroClinico');
const Recepcion = require('../src/dominio/Recepcion');
const Editor = require('../src/dominio/Editor');
const catalogoAPI = require('../src/dominio/catalogo');
const { simularManana } = require('../src/dominio/simulacion');

const pruebas = [
  ['Nodo: conserva dato y enlace inicial nulo', () => {
    const nodo = new Nodo('atención');
    assert.equal(nodo.dato, 'atención');
    assert.equal(nodo.siguiente, null);
  }],
  ['ListaEnlazada: inserta y elimina; también permite eliminar lista vacía', () => {
    const lista = new ListaEnlazada();
    assert.equal(lista.eliminar(() => true), null);
    lista.agregarAlFinal('A');
    lista.agregarAlInicio('B');
    assert.deepEqual(lista.aArreglo(), ['B', 'A']);
    assert.equal(lista.eliminar((dato) => dato === 'A'), 'A');
    assert.equal(lista.cola.dato, 'B');
    assert.equal(lista.obtenerTamanio(), 1);
  }],
  ['Cola: respeta FIFO y desencolar vacía devuelve null', () => {
    const cola = new Cola();
    assert.equal(cola.desencolar(), null);
    cola.encolar(1);
    cola.encolar(2);
    assert.equal(cola.desencolar(), 1);
    assert.equal(cola.desencolar(), 2);
    assert.equal(cola.final, null);
  }],
  ['Pila: respeta LIFO y desapilar vacía devuelve null', () => {
    const pila = new Pila();
    assert.equal(pila.desapilar(), null);
    pila.apilar('A');
    pila.apilar('B');
    assert.equal(pila.desapilar(), 'B');
    assert.equal(pila.desapilar(), 'A');
  }],
  ['RegistroClinico: crea historial y devuelve null para mascota ausente', () => {
    const registro = new RegistroClinico();
    assert.equal(registro.obtenerHistorial('Lola'), null);
    registro.registrarAtencion('Lola', { costo: 10 });
    assert.equal(registro.obtenerHistorial('Lola').costoTotal(), 10);
  }],
  ['Recepcion: da prioridad a urgencia y soporta sala vacía', () => {
    const recepcion = new Recepcion();
    const log = console.log;
    console.log = () => {};
    try { assert.equal(recepcion.llamarSiguiente(), null); } finally { console.log = log; }
    recepcion.registrarLlegada({ mascota: 'General', tipo: 'General' });
    recepcion.registrarLlegada({ mascota: 'Urgencia', tipo: 'Urgencia' });
    assert.equal(recepcion.llamarSiguiente().mascota, 'Urgencia');
    assert.equal(recepcion.llamarSiguiente().mascota, 'General');
  }],
  ['Editor: deshace y rehace; pilas vacías no fallan', () => {
    const editor = new Editor();
    assert.equal(editor.deshacer(), null);
    assert.equal(editor.rehacer(), null);
    editor.agregar('Lola', { id: 'A' });
    assert.equal(editor.deshacer(), 'Agregar A');
    assert.equal(editor.registroClinico.obtenerHistorial('Lola').obtenerTamanio(), 0);
    assert.equal(editor.rehacer(), 'Agregar A');
    assert.equal(editor.registroClinico.obtenerHistorial('Lola').obtenerTamanio(), 1);
  }],
  ['Catálogo: encuentra ruta, precio de paquete y ausencia', () => {
    const { catalogo, buscarServicio, rutaDeServicio, precioPaquete } = catalogoAPI;
    assert.equal(buscarServicio(catalogo, 'Gata').precio, 280000);
    assert.deepEqual(rutaDeServicio(catalogo, 'Gata'), ['Patitas', 'Cirugías', 'Esterilización', 'Gata']);
    assert.equal(rutaDeServicio(catalogo, 'Peluquería'), null);
    assert.equal(precioPaquete(catalogo.subcategorias.find((c) => c.nombre === 'Cirugías')), 702000);
  }],
  ['Simulación: termina las siete atenciones y corrige el registro', () => {
    const resultado = simularManana();
    assert.equal(resultado.atendidos.length, 7);
    assert.deepEqual(resultado.atendidos.slice(0, 4).map((turno) => turno.mascota), ['Toby', 'Luna', 'Kira', 'Rocky']);
    assert.deepEqual(
      resultado.editor.registroClinico.obtenerHistorial('Max').aArreglo().map((atencion) => atencion.motivo),
      ['Revisión de piel'],
    );
    assert.equal(resultado.editor.registroClinico.obtenerHistorial('Toby').obtenerTamanio(), 1);
  }],
];

let fallas = 0;
for (const [nombre, ejecutar] of pruebas) {
  try {
    ejecutar();
    console.log(`OK - ${nombre}`);
  } catch (error) {
    fallas += 1;
    console.log(`FALLA - ${nombre}: ${error.message}`);
  }
}

console.log(`\nResultado: ${pruebas.length - fallas}/${pruebas.length} pruebas OK`);
if (fallas > 0) process.exitCode = 1;
