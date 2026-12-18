const assert = require('node:assert/strict');
const {
  catalogo,
  contarServicios,
  listarCatalogo,
  profundidad,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
  serviciosEnRango,
} = require('../src/dominio/catalogo');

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
const cirugias = catalogo.subcategorias.find((categoria) => categoria.nombre === 'Cirugías');
const esterilizacion = cirugias.subcategorias.find((categoria) => categoria.nombre === 'Esterilización');

assert.equal(buscarServicio(consultas, 'Consulta general').precio, 60000, 'Busca un servicio de consultas');
assert.equal(buscarServicio(catalogo, 'Gata').precio, 280000, 'Busca un servicio profundo');
assert.equal(buscarServicio(catalogo, 'Peluquería'), null, 'La búsqueda inexistente devuelve null');

assert.deepEqual(
  rutaDeServicio(catalogo, 'Gata'),
  ['Patitas', 'Cirugías', 'Esterilización', 'Gata'],
  'Devuelve la ruta completa de un servicio profundo',
);
assert.deepEqual(
  rutaDeServicio(catalogo, 'Consulta general'),
  ['Patitas', 'Consultas', 'Consulta general'],
  'Devuelve la ruta de un servicio de primer nivel',
);
assert.equal(rutaDeServicio(catalogo, 'Peluquería'), null, 'La ruta inexistente devuelve null');

assert.equal(precioPaquete(cirugias), 702000, 'Aplica un descuento del 10 % una sola vez a Cirugías');
assert.equal(precioPaquete(consultas), 351000, 'Calcula el paquete de Consultas con sus subcategorías');
assert.equal(precioPaquete(esterilizacion), 567000, 'Calcula un paquete en una categoría profunda');
assert.equal(precioPaquete({ nombre: 'Vacía', servicios: [], subcategorias: [] }), 0, 'Categoría vacía cuesta cero');

assert.deepEqual(
  serviciosEnRango(catalogo, 80000, 150000).map((servicio) => servicio.nombre),
  ['Consulta a domicilio', 'Dermatología', 'Cardiología', 'Con anestesia', 'Triple felina'],
  'El rango inclusivo devuelve los cinco servicios esperados',
);
assert.deepEqual(serviciosEnRango(catalogo, 500000, 600000), [], 'Un rango sin resultados devuelve un arreglo vacío');
assert.deepEqual(
  serviciosEnRango({ nombre: 'Vacía', servicios: [], subcategorias: [] }, 0, 100000),
  [],
  'Una categoría vacía no contiene servicios en ningún rango',
);

console.log('\nBúsquedas, rutas, paquetes y rangos verificados correctamente.');
console.log(`Paquete Cirugías: $${precioPaquete(cirugias).toLocaleString('es-CO')}`);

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
