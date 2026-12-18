const assert = require('node:assert/strict');
const ListaEnlazada = require('../src/estructuras/ListaEnlazada');
const RegistroClinico = require('../src/dominio/RegistroClinico');

const atencionesPorMascota = {
  Lola: [
    { fecha: '02/02', motivo: 'Vacunación anual', costo: 85000 },
    { fecha: '15/03', motivo: 'Control de peso', costo: 40000 },
    { fecha: '20/05', motivo: 'Limpieza dental', costo: 150000 },
  ],
  Toby: [
    { fecha: '10/01', motivo: 'Consulta por cojera', costo: 60000 },
    { fecha: '12/01', motivo: 'Radiografía de pata', costo: 120000 },
    { fecha: '05/04', motivo: 'Vacunación anual', costo: 85000 },
  ],
  'Mía': [
    { fecha: '18/02', motivo: 'Esterilización', costo: 280000 },
    { fecha: '25/02', motivo: 'Control posquirúrgico', costo: 0 },
  ],
};

const registro = new RegistroClinico();
for (const [mascota, atenciones] of Object.entries(atencionesPorMascota)) {
  for (const atencion of atenciones) {
    registro.registrarAtencion(mascota, atencion);
  }
}

for (const mascota of Object.keys(atencionesPorMascota)) {
  const lista = registro.obtenerHistorial(mascota);
  assert.equal(lista.tamanioRecursivo(), lista.obtenerTamanio(), `${mascota}: tamaño recursivo e iterativo`);
  assert.equal(lista.costoTotalRecursivo(), lista.costoTotal(), `${mascota}: costo recursivo e iterativo`);

  const condicion = (atencion) => atencion.motivo.includes('Control');
  assert.equal(lista.buscarRecursivo(condicion), lista.buscar(condicion), `${mascota}: búsqueda recursiva e iterativa`);

  const salidaInversa = [];
  const logOriginal = console.log;
  console.log = (dato) => salidaInversa.push(dato);
  try {
    lista.imprimirAlReves();
  } finally {
    console.log = logOriginal;
  }

  assert.deepEqual(
    salidaInversa,
    lista.aArreglo().reverse(),
    `${mascota}: impresión recursiva en orden inverso`,
  );
}

const listaVacia = new ListaEnlazada();
assert.equal(listaVacia.tamanioRecursivo(), 0);
assert.equal(listaVacia.costoTotalRecursivo(), 0);
assert.equal(listaVacia.buscarRecursivo(() => true), null);

const listaGrande = new ListaEnlazada();
for (let indice = 0; indice < 100000; indice += 1) {
  listaGrande.agregarAlFinal({ costo: 0 });
}

let errorDePila = null;
try {
  listaGrande.tamanioRecursivo();
} catch (error) {
  errorDePila = error;
}

assert.equal(errorDePila?.name, 'RangeError', 'La recursión de 100.000 nodos desborda la pila de llamadas');
assert.match(errorDePila.message, /Maximum call stack size exceeded/);

console.log('Lola, Toby y Mía: operaciones iterativas y recursivas coinciden.');
console.log('La impresión recursiva invierte correctamente cada historial.');
console.log(`Lista de 100.000 nodos: ${errorDePila.name}: ${errorDePila.message}`);
