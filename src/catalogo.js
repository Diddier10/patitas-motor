const catalogo = {
  nombre: 'Patitas',
  servicios: [],
  subcategorias: [
    {
      nombre: 'Consultas',
      servicios: [
        { nombre: 'Consulta general', precio: 60000 },
        { nombre: 'Consulta a domicilio', precio: 90000 },
      ],
      subcategorias: [
        {
          nombre: 'Especializada',
          servicios: [
            { nombre: 'Dermatología', precio: 110000 },
            { nombre: 'Cardiología', precio: 130000 },
          ],
          subcategorias: [],
        },
      ],
    },
    {
      nombre: 'Cirugías',
      servicios: [],
      subcategorias: [
        {
          nombre: 'Esterilización',
          servicios: [
            { nombre: 'Gata', precio: 280000 },
            { nombre: 'Perra', precio: 350000 },
          ],
          subcategorias: [],
        },
        {
          nombre: 'Limpieza dental',
          servicios: [{ nombre: 'Con anestesia', precio: 150000 }],
          subcategorias: [],
        },
      ],
    },
    {
      nombre: 'Vacunas',
      servicios: [
        { nombre: 'Rabia', precio: 45000 },
        { nombre: 'Triple felina', precio: 85000 },
      ],
      subcategorias: [],
    },
  ],
};

function contarServicios(categoria) {
  if (categoria.subcategorias.length === 0) {
    return categoria.servicios.length;
  }

  let total = categoria.servicios.length;
  for (const subcategoria of categoria.subcategorias) {
    total += contarServicios(subcategoria);
  }

  return total;
}

function listarCatalogo(categoria, nivel = 0) {
  const sangria = ' '.repeat(nivel * 2);
  console.log(`${sangria}${categoria.nombre}`);

  for (const servicio of categoria.servicios) {
    const precio = servicio.precio.toLocaleString('es-CO');
    console.log(`${sangria}  - ${servicio.nombre}: $${precio}`);
  }

  for (const subcategoria of categoria.subcategorias) {
    listarCatalogo(subcategoria, nivel + 1);
  }
}

function profundidad(categoria) {
  if (categoria.subcategorias.length === 0) {
    return 1;
  }

  let mayorProfundidadHija = 0;
  for (const subcategoria of categoria.subcategorias) {
    const profundidadHija = profundidad(subcategoria);
    if (profundidadHija > mayorProfundidadHija) {
      mayorProfundidadHija = profundidadHija;
    }
  }

  return mayorProfundidadHija + 1;
}

function buscarServicio(categoria, nombre) {
  for (const servicio of categoria.servicios) {
    if (servicio.nombre === nombre) {
      return servicio;
    }
  }

  for (const subcategoria of categoria.subcategorias) {
    const encontrado = buscarServicio(subcategoria, nombre);
    if (encontrado !== null) {
      return encontrado;
    }
  }

  return null;
}

function buscarRuta(categoria, nombre, rutaAnterior) {
  const rutaActual = [...rutaAnterior, categoria.nombre];

  for (const servicio of categoria.servicios) {
    if (servicio.nombre === nombre) {
      return [...rutaActual, servicio.nombre];
    }
  }

  for (const subcategoria of categoria.subcategorias) {
    const rutaEncontrada = buscarRuta(subcategoria, nombre, rutaActual);
    if (rutaEncontrada !== null) {
      return rutaEncontrada;
    }
  }

  return null;
}

function rutaDeServicio(categoria, nombre) {
  return buscarRuta(categoria, nombre, []);
}

function sumarPrecios(categoria) {
  let total = 0;
  for (const servicio of categoria.servicios) {
    total += servicio.precio;
  }

  for (const subcategoria of categoria.subcategorias) {
    total += sumarPrecios(subcategoria);
  }

  return total;
}

function precioPaquete(categoria) {
  const totalSinDescuento = sumarPrecios(categoria);
  return Math.round(totalSinDescuento * 0.9);
}

function agregarServiciosEnRango(categoria, min, max, resultado) {
  for (const servicio of categoria.servicios) {
    if (servicio.precio >= min && servicio.precio <= max) {
      resultado.push(servicio);
    }
  }

  for (const subcategoria of categoria.subcategorias) {
    agregarServiciosEnRango(subcategoria, min, max, resultado);
  }

  return resultado;
}

function serviciosEnRango(categoria, min, max) {
  return agregarServiciosEnRango(categoria, min, max, []);
}

module.exports = {
  catalogo,
  contarServicios,
  listarCatalogo,
  profundidad,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
  serviciosEnRango,
};
