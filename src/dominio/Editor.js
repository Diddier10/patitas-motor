const Pila = require('../estructuras/Pila');
const RegistroClinico = require('./RegistroClinico');

function etiquetaAtencion(atencion) {
  return atencion.id ?? atencion.motivo ?? atencion.fecha ?? 'atención';
}

class Editor {
  constructor(registroClinico = new RegistroClinico()) {
    this.registroClinico = registroClinico;
    this.pilaDeshacer = new Pila();
    this.pilaRehacer = new Pila();
  }

  agregar(mascota, atencion) {
    this.registroClinico.registrarAtencion(mascota, atencion);
    this.pilaRehacer.vaciar();
    this.pilaDeshacer.apilar({
      tipo: 'agregar',
      mascota,
      atencion,
      descripcion: `Agregar ${etiquetaAtencion(atencion)}`,
    });
    return atencion;
  }

  eliminar(mascota, condicion) {
    const historial = this.registroClinico.obtenerHistorial(mascota);
    if (historial === null) {
      return null;
    }

    let anterior = null;
    let actual = historial.cabeza;
    while (actual !== null && !condicion(actual.dato)) {
      anterior = actual;
      actual = actual.siguiente;
    }

    if (actual === null) {
      return null;
    }

    const atencion = actual.dato;
    historial.eliminar((dato) => dato === atencion);
    this.pilaRehacer.vaciar();
    this.pilaDeshacer.apilar({
      tipo: 'eliminar',
      mascota,
      atencion,
      nodoAnterior: anterior,
      descripcion: `Eliminar ${etiquetaAtencion(atencion)}`,
    });
    return atencion;
  }

  deshacer() {
    const accion = this.pilaDeshacer.desapilar();
    if (accion === null) {
      return null;
    }

    if (accion.tipo === 'agregar') {
      this._eliminarPorReferencia(accion.mascota, accion.atencion);
    } else {
      const historial = this.registroClinico.obtenerHistorial(accion.mascota);
      if (accion.nodoAnterior === null) {
        historial.agregarAlInicio(accion.atencion);
      } else {
        const insertado = historial.insertarDespuesDe(
          (dato) => dato === accion.nodoAnterior.dato,
          accion.atencion,
        );
        if (!insertado) {
          throw new Error('No se pudo restaurar la atención eliminada.');
        }
      }
    }

    this.pilaRehacer.apilar(accion);
    return accion.descripcion;
  }

  rehacer() {
    const accion = this.pilaRehacer.desapilar();
    if (accion === null) {
      return null;
    }

    if (accion.tipo === 'agregar') {
      this.registroClinico.registrarAtencion(accion.mascota, accion.atencion);
    } else {
      const resultado = this._eliminarPorReferencia(accion.mascota, accion.atencion);
      if (resultado === null) {
        throw new Error('No se pudo repetir la atención eliminada.');
      }
      accion.nodoAnterior = resultado.nodoAnterior;
    }

    this.pilaDeshacer.apilar(accion);
    return accion.descripcion;
  }

  _eliminarPorReferencia(mascota, atencion) {
    const historial = this.registroClinico.obtenerHistorial(mascota);
    if (historial === null) {
      return null;
    }

    let anterior = null;
    let actual = historial.cabeza;
    while (actual !== null && actual.dato !== atencion) {
      anterior = actual;
      actual = actual.siguiente;
    }

    if (actual === null) {
      return null;
    }

    historial.eliminar((dato) => dato === atencion);
    return { atencion, nodoAnterior: anterior };
  }
}

module.exports = Editor;
