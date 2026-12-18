const Nodo = require('./Nodo');

class ListaEnlazada {
  constructor() {
    this.cabeza = null;
    this.cola = null;
    this.tamanio = 0;
  }

  agregarAlFinal(dato) {
    const nuevoNodo = new Nodo(dato);

    if (this.estaVacia()) {
      this.cabeza = nuevoNodo;
      this.cola = nuevoNodo;
    } else {
      this.cola.siguiente = nuevoNodo;
      this.cola = nuevoNodo;
    }

    this.tamanio += 1;
  }

  agregarAlInicio(dato) {
    const nuevoNodo = new Nodo(dato);

    if (this.estaVacia()) {
      this.cabeza = nuevoNodo;
      this.cola = nuevoNodo;
    } else {
      nuevoNodo.siguiente = this.cabeza;
      this.cabeza = nuevoNodo;
    }

    this.tamanio += 1;
  }

  buscar(condicion) {
    let actual = this.cabeza;

    while (actual !== null) {
      if (condicion(actual.dato)) {
        return actual.dato;
      }

      actual = actual.siguiente;
    }

    return null;
  }

  insertarDespuesDe(condicion, dato) {
    let actual = this.cabeza;

    while (actual !== null && !condicion(actual.dato)) {
      actual = actual.siguiente;
    }

    if (actual === null) {
      return false;
    }

    const nuevoNodo = new Nodo(dato);
    nuevoNodo.siguiente = actual.siguiente;
    actual.siguiente = nuevoNodo;

    if (actual === this.cola) {
      this.cola = nuevoNodo;
    }

    this.tamanio += 1;
    return true;
  }

  eliminar(condicion) {
    let anterior = null;
    let actual = this.cabeza;

    while (actual !== null && !condicion(actual.dato)) {
      anterior = actual;
      actual = actual.siguiente;
    }

    if (actual === null) {
      return null;
    }

    if (anterior === null) {
      this.cabeza = actual.siguiente;
    } else {
      anterior.siguiente = actual.siguiente;
    }

    if (actual === this.cola) {
      this.cola = anterior;
    }

    actual.siguiente = null;
    this.tamanio -= 1;
    return actual.dato;
  }

  recorrer(callback) {
    let actual = this.cabeza;

    while (actual !== null) {
      callback(actual.dato);
      actual = actual.siguiente;
    }
  }

  aArreglo() {
    const datos = [];
    this.recorrer((dato) => datos.push(dato));
    return datos;
  }

  estaVacia() {
    return this.tamanio === 0;
  }

  obtenerTamanio() {
    return this.tamanio;
  }

  tamanioRecursivo() {
    function contarDesde(nodo) {
      if (nodo === null) {
        return 0;
      }

      return 1 + contarDesde(nodo.siguiente);
    }

    return contarDesde(this.cabeza);
  }

  costoTotal() {
    let total = 0;
    let actual = this.cabeza;

    while (actual !== null) {
      total += actual.dato.costo ?? 0;
      actual = actual.siguiente;
    }

    return total;
  }

  costoTotalRecursivo() {
    function sumarDesde(nodo) {
      if (nodo === null) {
        return 0;
      }

      return (nodo.dato.costo ?? 0) + sumarDesde(nodo.siguiente);
    }

    return sumarDesde(this.cabeza);
  }

  buscarRecursivo(condicion) {
    function buscarDesde(nodo) {
      if (nodo === null) {
        return null;
      }

      if (condicion(nodo.dato)) {
        return nodo.dato;
      }

      return buscarDesde(nodo.siguiente);
    }

    return buscarDesde(this.cabeza);
  }

  imprimirAlReves() {
    function imprimirDesde(nodo) {
      if (nodo === null) {
        return;
      }

      imprimirDesde(nodo.siguiente);
      console.log(nodo.dato);
    }

    imprimirDesde(this.cabeza);
  }
}

module.exports = ListaEnlazada;
