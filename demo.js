const {
  catalogo,
  listarCatalogo,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
} = require('./src/dominio/catalogo');
const Recepcion = require('./src/dominio/Recepcion');
const Editor = require('./src/dominio/Editor');
const { simularManana } = require('./src/dominio/simulacion');

function dinero(valor) {
  return `$${valor.toLocaleString('es-CO')}`;
}

console.log('1. Catálogo de servicios');
listarCatalogo(catalogo);

console.log('\n2. Simulación de la mañana con urgencias');
const resultado = simularManana();
for (const turno of resultado.atendidos) {
  console.log(`${turno.horaAtencion} | ${turno.mascota} (${turno.tipo}) | llegada ${turno.horaLlegada} | espera ${turno.minutosEspera} min`);
}
console.log(`Promedio urgencias: ${resultado.promedios.Urgencia} min`);
console.log(`Promedio generales: ${resultado.promedios.General} min`);
const salaVacia = new Recepcion();
console.log(`Llamada con sala vacía: ${salaVacia.llamarSiguiente()}`);

console.log('\n3. Corrección con deshacer y rehacer');
console.log(resultado.correccion.join('\n'));
const editorEjemplo = new Editor();
const pruebaAccion = { fecha: '18/12', motivo: 'Registro de demostración', veterinario: 'Dra. Ríos', costo: 0 };
editorEjemplo.agregar('Max', pruebaAccion);
console.log(`Deshacer: ${editorEjemplo.deshacer()}; historial Max = ${editorEjemplo.registroClinico.obtenerHistorial('Max') === null ? 'vacío' : 'con registros'}`);
console.log(`Rehacer: ${editorEjemplo.rehacer()}; historial Max = ${editorEjemplo.registroClinico.obtenerHistorial('Max').obtenerTamanio()} registro`);

console.log('\n4. Historiales finales');
for (const mascota of ['Toby', 'Max', 'Luna', 'Simón', 'Kira', 'Nala', 'Rocky']) {
  const historial = resultado.editor.registroClinico.obtenerHistorial(mascota);
  console.log(`${mascota}:`);
  if (historial === null) {
    console.log('  Sin atenciones');
    continue;
  }
  historial.recorrer((atencion) => {
    console.log(`  ${atencion.fecha} | ${atencion.motivo} | ${atencion.veterinario} | ${dinero(atencion.costo)}`);
  });
}

console.log('\n5. Búsqueda de servicio, ruta y paquete');
const servicio = buscarServicio(catalogo, 'Gata');
console.log(`Servicio: ${servicio.nombre}, ${dinero(servicio.precio)}`);
console.log(`Ruta: ${rutaDeServicio(catalogo, 'Gata').join(' > ')}`);
const cirugias = catalogo.subcategorias.find((categoria) => categoria.nombre === 'Cirugías');
console.log(`Paquete de Cirugías con 10 % de descuento: ${dinero(precioPaquete(cirugias))}`);
