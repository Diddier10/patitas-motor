# Patitas Motor

Proyecto educativo para construir el motor de historiales clínicos de Patitas con estructuras de datos implementadas desde cero.

## Día 1 · Listas enlazadas

### MiniReto 1 · El repositorio y el nodo

Se define la clase `Nodo`, que guarda una atención clínica en `dato` y una referencia al nodo siguiente en `siguiente`. La prueba enlaza manualmente tres atenciones de Lola y recorre la cadena con ciclos `while`.

### MiniReto 2 · El historial clínico como lista enlazada

`src/ListaEnlazada.js` implementa inserción al inicio y al final, recorrido con callback y conversión a arreglo.

### MiniReto 3 · Corregir el historial sin romper la cadena

La lista agrega búsqueda por condición, inserción después de un nodo y eliminación del primer dato coincidente. `insertarDespuesDe` devuelve `true` si insertó y `false` si no encontró el nodo; `eliminar` y `buscar` devuelven `null` cuando no hay coincidencia. Los seis casos borde y las otras operaciones se verifican con:

```bash
node pruebas/lista.js
```

## MiniReto 4 · Patitas v0.1

`RegistroClinico` guarda una lista enlazada por nombre de mascota. `reporte.js` carga las atenciones digitalizadas, recorre cada historial para mostrar las atenciones y el costo total, y busca la vacunación registrada.

## Día 2 · MiniReto 5: la sala de espera

`Cola` reutiliza `Nodo` para encolar y desencolar turnos en orden FIFO. La prueba incluye cinco turnos, casos de cola vacía y una medición frente a un arreglo con 100.000 turnos.

### MiniReto 6 · Urgencias primero

`Recepcion` mantiene colas separadas para urgencias y consultas generales. `simulacion.js` procesa las llegadas como eventos, prioriza urgencias y calcula el tiempo de espera individual y promedio.

### MiniReto 7 · Deshacer y rehacer

`Pila` usa nodos para guardar acciones en tiempo constante. `Editor` envuelve `RegistroClinico` y mantiene pilas separadas para deshacer y rehacer las acciones de agregar o eliminar atenciones.

### MiniReto 8 · Patitas v0.2 integrada

La simulación procesa llegadas y prioridades, registra cada atención terminada mediante `Editor`, muestra los historiales actualizados y corrige un registro equivocado con deshacer. `Recepcion` también informa si se intenta llamar con la sala vacía.

## Día 3 · MiniReto 9: el catálogo recursivo

`src/catalogo.js` define el catálogo jerárquico y funciones recursivas para contar servicios, listarlos con sangría y calcular la profundidad. La prueba verifica los nueve servicios originales y agrega Oftalmología para confirmar que el conteo y la profundidad cambian automáticamente.

### MiniReto 10 · Búsqueda y paquetes

El catálogo también busca servicios y sus rutas, calcula paquetes con un descuento único del 10 % y filtra servicios por rango de precio. Las pruebas cubren servicios ausentes y categorías vacías.

### MiniReto 11 · Operaciones recursivas sobre listas

`ListaEnlazada` ofrece versiones recursivas de tamaño, costo total y búsqueda, además de impresión en orden inverso. La prueba las compara con las versiones iterativas usando los historiales de Lola, Toby y Mía, y captura el desbordamiento de pila con 100.000 nodos.

## Ejecutar

Requiere Node.js. Desde la carpeta del proyecto, ejecuta:

```bash
node src/reporte.js
node pruebas/catalogo.js
node pruebas/lista-recursiva.js
node pruebas/lista.js
node pruebas/nodos.js
node pruebas/cola.js
node src/simulacion.js
node pruebas/editor.js
node pruebas/recepcion.js
```

`node src/reporte.js` muestra los historiales de Lola, Toby y Mía. Las otras órdenes ejecutan las pruebas de las listas y del nodo.

## Estructura

- `src/Nodo.js`: clase que representa un nodo.
- `src/ListaEnlazada.js`: lista enlazada con inserción, búsqueda, eliminación y operaciones recursivas.
- `src/Cola.js`: cola FIFO enlazada, basada en `Nodo`.
- `src/Recepcion.js`: dos colas de recepción con prioridad para urgencias.
- `src/simulacion.js`: simulación de llegadas, atención y tiempos de espera.
- `src/Pila.js`: pila LIFO enlazada basada en `Nodo`.
- `src/Editor.js`: acciones reversibles sobre `RegistroClinico`.
- `src/RegistroClinico.js`: registro que compone una lista enlazada por mascota.
- `src/reporte.js`: carga los datos digitalizados y presenta los historiales.
- `pruebas/nodos.js`: creación, enlace y recorrido manual de atenciones.
- `pruebas/lista.js`: casos de inserción, búsqueda, recorrido y eliminación de la lista.
- `pruebas/cola.js`: prueba FIFO, casos vacíos y medición con 100.000 turnos.
- `pruebas/editor.js`: operaciones de pila y secuencia de deshacer/rehacer.
- `pruebas/recepcion.js`: prioridades FIFO y validación de sala vacía.
- `src/catalogo.js`: catálogo jerárquico con funciones recursivas de conteo, listado, profundidad, búsqueda, rutas, paquetes y rangos.
- `pruebas/catalogo.js`: verifica las funciones del catálogo, servicios ausentes, categorías vacías y un cambio dinámico en su estructura.
- `pruebas/lista-recursiva.js`: compara operaciones recursivas/iterativas y reproduce el límite de pila.
- `bitacora.md`: diagramas y notas de los mini retos.
