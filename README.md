# Patitas Motor

Proyecto educativo para construir el motor de historiales clínicos de Patitas con estructuras de datos implementadas desde cero.

## Día 1 · Listas enlazadas

### MiniReto 1 · El repositorio y el nodo

Se define la clase `Nodo`, que guarda una atención clínica en `dato` y una referencia al nodo siguiente en `siguiente`. La prueba enlaza manualmente tres atenciones de Lola y recorre la cadena con ciclos `while`.

### MiniReto 2 · El historial clínico como lista enlazada

`src/ListaEnlazada.js` implementa inserción al inicio y al final, recorrido con callback y conversión a arreglo. Los seis casos de inserción y la función `recorrer` se verifican con:

```bash
node pruebas/lista.js
```

## Ejecutar

Requiere Node.js. Desde la carpeta del proyecto, ejecuta:

```bash
node pruebas/nodos.js
```

La salida muestra las tres atenciones en orden cronológico, el costo total y el efecto de perder el primer enlace.

## Estructura

- `src/Nodo.js`: clase que representa un nodo.
- `src/ListaEnlazada.js`: lista enlazada con referencias a cabeza y cola.
- `pruebas/nodos.js`: creación, enlace y recorrido manual de atenciones.
- `pruebas/lista.js`: casos de inserción y recorrido de la lista.
- `bitacora.md`: diagramas y notas de los mini retos.
