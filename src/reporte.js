const RegistroClinico = require('./RegistroClinico');

const registro = new RegistroClinico();

const atenciones = [
  { mascota: 'Lola', fecha: '02/02', motivo: 'Vacunación anual', veterinario: 'Dra. Ríos', costo: 85000 },
  { mascota: 'Lola', fecha: '15/03', motivo: 'Control de peso', veterinario: 'Dr. Gómez', costo: 40000 },
  { mascota: 'Lola', fecha: '20/05', motivo: 'Limpieza dental', veterinario: 'Dra. Ríos', costo: 150000 },
  { mascota: 'Toby', fecha: '10/01', motivo: 'Consulta por cojera', veterinario: 'Dr. Gómez', costo: 60000 },
  { mascota: 'Toby', fecha: '12/01', motivo: 'Radiografía de pata', veterinario: 'Dr. Gómez', costo: 120000 },
  { mascota: 'Toby', fecha: '05/04', motivo: 'Vacunación anual', veterinario: 'Dra. Ríos', costo: 85000 },
  { mascota: 'Mía', fecha: '18/02', motivo: 'Esterilización', veterinario: 'Dra. Ríos', costo: 280000 },
  { mascota: 'Mía', fecha: '25/02', motivo: 'Control posquirúrgico', veterinario: 'Dra. Ríos', costo: 0 },
];

const especies = new Map([
  ['Lola', 'gata'],
  ['Toby', 'perro'],
  ['Mía', 'gata'],
]);

for (const registroAtencion of atenciones) {
  const { mascota, ...atencion } = registroAtencion;
  registro.registrarAtencion(mascota, atencion);
}

function formatearCosto(costo) {
  return `$${costo.toLocaleString('es-CO')}`;
}

console.log('Patitas v0.1 · Historiales clínicos');

for (const [mascota, historial] of registro.historiales) {
  console.log(`\n${mascota} (${especies.get(mascota)}):`);

  let costoTotal = 0;
  historial.recorrer((atencion) => {
    costoTotal += atencion.costo;
    console.log(
      `  ${atencion.fecha} | ${atencion.motivo} | ${atencion.veterinario} | ${formatearCosto(atencion.costo)}`,
    );
  });

  const vacunacion = historial.buscar((atencion) =>
    atencion.motivo.toLowerCase().includes('vacunación'),
  );

  console.log(`  Número de atenciones: ${historial.obtenerTamanio()}`);
  console.log(`  Costo total: ${formatearCosto(costoTotal)}`);

  if (vacunacion === null) {
    console.log('  Última vacunación: sin registro');
  } else {
    console.log(
      `  Última vacunación: ${vacunacion.fecha} | ${vacunacion.motivo} | ${vacunacion.veterinario} | ${formatearCosto(vacunacion.costo)}`,
    );
  }
}
