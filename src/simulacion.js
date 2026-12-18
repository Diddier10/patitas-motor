const Recepcion = require('./Recepcion');

const DURACION_CONSULTA = 20;

function convertirHoraAMinutos(hora) {
  const [horas, minutos] = hora.split(':').map(Number);
  return horas * 60 + minutos;
}

function formatearHora(minutosTotales) {
  const horas = Math.floor(minutosTotales / 60);
  const minutos = minutosTotales % 60;
  return `${String(horas).padStart(2, '0')}:${String(minutos).padStart(2, '0')}`;
}

const llegadas = [
  { hora: '08:00', mascota: 'Toby', tipo: 'General', motivo: 'Control de vacunas' },
  { hora: '08:05', mascota: 'Max', tipo: 'General', motivo: 'Revisión de piel' },
  { hora: '08:10', mascota: 'Luna', tipo: 'Urgencia', motivo: 'Intoxicación' },
  { hora: '08:20', mascota: 'Simón', tipo: 'General', motivo: 'Corte de uñas' },
  { hora: '08:25', mascota: 'Kira', tipo: 'Urgencia', motivo: 'Herida en pata' },
  { hora: '08:40', mascota: 'Nala', tipo: 'General', motivo: 'Desparasitación' },
  { hora: '09:00', mascota: 'Rocky', tipo: 'Urgencia', motivo: 'Dificultad para respirar' },
].map((turno) => ({ ...turno, horaLlegada: convertirHoraAMinutos(turno.hora) }));

const recepcion = new Recepcion();
const turnosAtendidos = [];
let indiceLlegada = 0;
let reloj = 0;
let horaFinAtencion = null;

while (
  indiceLlegada < llegadas.length ||
  !recepcion.estaVacia() ||
  horaFinAtencion !== null
) {
  if (horaFinAtencion === null) {
    while (
      indiceLlegada < llegadas.length &&
      llegadas[indiceLlegada].horaLlegada <= reloj
    ) {
      recepcion.registrarLlegada(llegadas[indiceLlegada]);
      indiceLlegada += 1;
    }

    if (recepcion.estaVacia()) {
      if (indiceLlegada >= llegadas.length) {
        break;
      }

      reloj = llegadas[indiceLlegada].horaLlegada;
      while (
        indiceLlegada < llegadas.length &&
        llegadas[indiceLlegada].horaLlegada <= reloj
      ) {
        recepcion.registrarLlegada(llegadas[indiceLlegada]);
        indiceLlegada += 1;
      }
    }

    const turno = recepcion.llamarSiguiente();
    if (turno !== null) {
      turnosAtendidos.push({
        ...turno,
        horaAtencion: reloj,
        esperaMinutos: reloj - turno.horaLlegada,
      });
      horaFinAtencion = reloj + DURACION_CONSULTA;
    }
  }

  if (horaFinAtencion === null) {
    continue;
  }

  const horaSiguienteLlegada =
    indiceLlegada < llegadas.length
      ? llegadas[indiceLlegada].horaLlegada
      : Infinity;

  if (horaSiguienteLlegada < horaFinAtencion) {
    reloj = horaSiguienteLlegada;
    while (
      indiceLlegada < llegadas.length &&
      llegadas[indiceLlegada].horaLlegada <= reloj
    ) {
      recepcion.registrarLlegada(llegadas[indiceLlegada]);
      indiceLlegada += 1;
    }
  } else {
    // Si una llegada coincide con el fin de la consulta, se registra al volver al ciclo.
    reloj = horaFinAtencion;
    horaFinAtencion = null;
  }
}

const resumenEspera = {
  Urgencia: { cantidad: 0, totalMinutos: 0 },
  General: { cantidad: 0, totalMinutos: 0 },
};

console.log('Patitas v0.2 · Simulación de recepción');
console.log('Mascota | Tipo | Llegada | Atención | Espera');

for (const turno of turnosAtendidos) {
  console.log(
    `${turno.mascota} | ${turno.tipo} | ${turno.hora} | ${formatearHora(turno.horaAtencion)} | ${turno.esperaMinutos} min`,
  );

  resumenEspera[turno.tipo].cantidad += 1;
  resumenEspera[turno.tipo].totalMinutos += turno.esperaMinutos;
}

for (const tipo of ['Urgencia', 'General']) {
  const resumen = resumenEspera[tipo];
  const promedio = resumen.cantidad === 0 ? 0 : resumen.totalMinutos / resumen.cantidad;
  console.log(
    `Espera promedio ${tipo.toLowerCase()}: ${promedio.toLocaleString('es-CO', { maximumFractionDigits: 2 })} minutos`,
  );
}
