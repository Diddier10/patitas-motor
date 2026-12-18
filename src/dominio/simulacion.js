const Recepcion = require('./Recepcion');
const Editor = require('./Editor');

const llegadasManana = [
  { horaLlegada: '8:00', minutoLlegada: 480, mascota: 'Toby', tipo: 'General', motivo: 'Control de vacunas' },
  { horaLlegada: '8:05', minutoLlegada: 485, mascota: 'Max', tipo: 'General', motivo: 'Revisión de piel' },
  { horaLlegada: '8:10', minutoLlegada: 490, mascota: 'Luna', tipo: 'Urgencia', motivo: 'Intoxicación' },
  { horaLlegada: '8:20', minutoLlegada: 500, mascota: 'Simón', tipo: 'General', motivo: 'Corte de uñas' },
  { horaLlegada: '8:25', minutoLlegada: 505, mascota: 'Kira', tipo: 'Urgencia', motivo: 'Herida en pata' },
  { horaLlegada: '8:40', minutoLlegada: 520, mascota: 'Nala', tipo: 'General', motivo: 'Desparasitación' },
  { horaLlegada: '9:00', minutoLlegada: 540, mascota: 'Rocky', tipo: 'Urgencia', motivo: 'Dificultad para respirar' },
];

function formatoHora(minutos) {
  const hora = Math.floor(minutos / 60);
  const minuto = minutos % 60;
  return `${hora}:${String(minuto).padStart(2, '0')}`;
}

function simularManana() {
  const recepcion = new Recepcion();
  const editor = new Editor();
  const pendientes = [...llegadasManana].sort((a, b) => a.minutoLlegada - b.minutoLlegada);
  const atendidos = [];
  const correccion = [];
  let reloj = pendientes[0].minutoLlegada;
  let turnoActual = null;
  let finAtencion = null;
  let errorCorregido = false;

  while (pendientes.length > 0 || turnoActual !== null || !recepcion.estaVacia()) {
    while (pendientes.length > 0 && pendientes[0].minutoLlegada <= reloj) {
      recepcion.registrarLlegada(pendientes.shift());
    }

    if (turnoActual !== null && finAtencion <= reloj) {
      const atencion = {
        fecha: turnoActual.horaAtencion,
        motivo: turnoActual.motivo,
        veterinario: 'Dra. Ríos',
        costo: turnoActual.tipo === 'Urgencia' ? 85000 : 60000,
      };

      if (!errorCorregido) {
        editor.agregar('Max', atencion);
        correccion.push(`Registro equivocado: ${atencion.motivo} quedó en Max.`);
        correccion.push(`Deshacer: ${editor.deshacer()}.`);
        editor.agregar(turnoActual.mascota, atencion);
        correccion.push(`Registro correcto: ${atencion.motivo} quedó en ${turnoActual.mascota}.`);
        errorCorregido = true;
      } else {
        editor.agregar(turnoActual.mascota, atencion);
      }

      turnoActual.atencion = atencion;
      atendidos.push(turnoActual);
      turnoActual = null;
      finAtencion = null;
    }

    if (turnoActual === null && !recepcion.estaVacia()) {
      turnoActual = recepcion.llamarSiguiente();
      turnoActual.horaAtencion = formatoHora(reloj);
      turnoActual.minutoAtencion = reloj;
      turnoActual.minutosEspera = reloj - turnoActual.minutoLlegada;
      finAtencion = reloj + 20;
      continue;
    }

    if (turnoActual === null && pendientes.length > 0) {
      reloj = Math.max(reloj, pendientes[0].minutoLlegada);
      continue;
    }

    if (turnoActual !== null) {
      reloj = finAtencion;
    }
  }

  const promedios = { Urgencia: 0, General: 0 };
  const cantidades = { Urgencia: 0, General: 0 };
  for (const turno of atendidos) {
    promedios[turno.tipo] += turno.minutosEspera;
    cantidades[turno.tipo] += 1;
  }
  for (const tipo of Object.keys(promedios)) {
    promedios[tipo] = cantidades[tipo] === 0 ? 0 : promedios[tipo] / cantidades[tipo];
  }

  return { atendidos, promedios, editor, correccion };
}

module.exports = { llegadasManana, formatoHora, simularManana };

if (require.main === module) {
  const resultado = simularManana();
  console.log('Orden de atención:');
  for (const turno of resultado.atendidos) {
    console.log(`${turno.horaAtencion} ${turno.mascota} (${turno.tipo}), llegó ${turno.horaLlegada}, espera ${turno.minutosEspera} min`);
  }
  console.log(`Promedio urgencias: ${resultado.promedios.Urgencia} min`);
  console.log(`Promedio generales: ${resultado.promedios.General} min`);
  console.log('Corrección:', resultado.correccion.join(' '));
}
