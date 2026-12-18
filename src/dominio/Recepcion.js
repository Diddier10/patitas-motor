const Cola = require('../estructuras/Cola');

class Recepcion {
  constructor() {
    this.urgencias = new Cola();
    this.generales = new Cola();
  }

  registrarLlegada(turno) {
    if (turno.tipo === 'Urgencia') {
      this.urgencias.encolar(turno);
    } else if (turno.tipo === 'General') {
      this.generales.encolar(turno);
    } else {
      throw new Error(`Tipo de turno no reconocido: ${turno.tipo}`);
    }
  }

  llamarSiguiente() {
    if (this.estaVacia()) {
      console.log('La sala de espera está vacía; no hay turnos para llamar.');
      return null;
    }

    if (!this.urgencias.estaVacia()) {
      return this.urgencias.desencolar();
    }

    return this.generales.desencolar();
  }

  estaVacia() {
    return this.urgencias.estaVacia() && this.generales.estaVacia();
  }
}

module.exports = Recepcion;
