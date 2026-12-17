# Patitas Motor

Proyecto educativo para construir el motor de historiales clínicos de Patitas con estructuras de datos implementadas desde cero.

## Día 1 · Listas enlazadas

### MiniReto 1 · El repositorio y el nodo

Se define la clase `Nodo`, que guarda una atención clínica en `dato` y una referencia al nodo siguiente en `siguiente`. La prueba enlaza manualmente tres atenciones de Lola y recorre la cadena con ciclos `while`.

## Ejecutar

Requiere Node.js. Desde la carpeta del proyecto, ejecuta:

```bash
node pruebas/nodos.js
```

La salida muestra las tres atenciones en orden cronológico, el costo total y el efecto de perder el primer enlace.

## Estructura

- `src/Nodo.js`: clase que representa un nodo.
- `pruebas/nodos.js`: creación, enlace y recorrido manual de atenciones.
- `bitacora.md`: diagramas y notas del MiniReto 1.
