const assert = require('node:assert/strict');
const {
  catalogo,
  contarServicios,
  listarCatalogo,
  profundidad,
} = require('../src/catalogo');

function obtenerLineasCatalogo() {
  const lineas = [];
  const logOriginal = console.log;
  console.log = (linea) => lineas.push(linea);

  try {
    listarCatalogo(catalogo);
  } finally {
    console.log = logOriginal;
  }

  return lineas;
}

assert.equal(contarServicios(catalogo), 9, 'El catálogo original contiene nueve servicios');
assert.equal(profundidad(catalogo), 3, 'El catálogo original tiene tres niveles');

const lineasOriginales = obtenerLineasCatalogo();
assert.ok(lineasOriginales.includes('Patitas'));
assert.ok(lineasOriginales.includes('  Consultas'));
assert.ok(lineasOriginales.includes('    Especializada'));
assert.ok(lineasOriginales.includes('      - Dermatología: $110.000'));

console.log('Catálogo original: 9 servicios, profundidad 3');
console.log(lineasOriginales.join('\n'));

const consultas = catalogo.subcategorias.find((categoria) => categoria.nombre === 'Consultas');
const especializada = consultas.subcategorias.find((categoria) => categoria.nombre === 'Especializada');
especializada.subcategorias.push({
  nombre: 'Oftalmología',
  servicios: [{ nombre: 'Evaluación oftalmológica', precio: 120000 }],
  subcategorias: [],
});

assert.equal(contarServicios(catalogo), 10, 'El servicio nuevo actualiza el conteo');
assert.equal(profundidad(catalogo), 4, 'La subcategoría nueva aumenta la profundidad');

const lineasActualizadas = obtenerLineasCatalogo();
assert.ok(lineasActualizadas.includes('      Oftalmología'));
assert.ok(lineasActualizadas.includes('        - Evaluación oftalmológica: $120.000'));

console.log('\nCatálogo con Oftalmología: 10 servicios, profundidad 4');
console.log(lineasActualizadas.join('\n'));
console.log('Conteo, listado jerárquico y profundidad verificados correctamente.');
