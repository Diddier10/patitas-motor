const Nodo = require('./Nodo');

class Pila {
  constructor() {
    this.tope = null;
    this.cantidad = 0;
  }

  apilar(dato) {
    const nuevoNodo = new Nodo(dato);
    nuevoNodo.siguiente = this.tope;
    this.tope = nuevoNodo;
    this.cantidad += 1;
  }

  desapilar() {
    if (this.estaVacia()) {
      return null;
    }

    const dato = this.tope.dato;
    this.tope = this.tope.siguiente;
    this.cantidad -= 1;
    return dato;
  }

  verTope() {
    return this.estaVacia() ? null : this.tope.dato;
  }

  estaVacia() {
    return this.tope === null;
  }

  tamanio() {
    return this.cantidad;
  }

  vaciar() {
    this.tope = null;
    this.cantidad = 0;
  }
}

module.exports = Pila;
