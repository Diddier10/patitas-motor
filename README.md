# Patitas Motor v1.0

Motor educativo para gestionar historiales clínicos, turnos de recepción y servicios de la clínica veterinaria Patitas. Las estructuras principales se implementan desde cero en JavaScript, usando nodos enlazados.

## Requisitos

- Node.js instalado. No se requieren dependencias externas.

## Ejecutar

Desde la raíz del repositorio:

```bash
node demo.js
node pruebas/todo.js
```

La demostración presenta el catálogo, la simulación de recepción con prioridad para urgencias, la corrección con deshacer/rehacer, los historiales finales y una búsqueda con ruta y precio de paquete. Las pruebas imprimen `OK` o `FALLA` para cada grupo.

También se pueden ejecutar pruebas por tema, por ejemplo `node pruebas/lista.js`, `node pruebas/cola.js`, `node pruebas/editor.js` y `node pruebas/lista-recursiva.js`.

## Organización del proyecto

```text
demo.js
src/
  estructuras/  Nodo, ListaEnlazada, Cola, Pila
  dominio/      RegistroClinico, Recepcion, Editor, catálogo,
                reporte y simulación
pruebas/        pruebas temáticas y pruebas/todo.js
bitacora.md     diagramas, trazas, complejidades y decisiones
```

## Estructuras

- **Nodo:** contiene un dato y la referencia al siguiente nodo.
- **ListaEnlazada:** conserva cabeza, cola y tamaño; representa el historial cronológico de una mascota.
- **Cola:** nodos unidos con referencias al frente y al final; mantiene el orden FIFO de llegadas.
- **Pila:** enlaza nodos desde el tope; mantiene el orden LIFO para acciones reversibles.
- **Map en RegistroClinico:** asocia cada nombre de mascota con su lista enlazada.
- **Dos colas en Recepcion:** una para urgencias y otra para turnos generales; las urgencias pendientes tienen prioridad y cada fila conserva FIFO.
- **Dos pilas en Editor:** registran acciones para deshacer y rehacer. Una acción nueva borra la pila de rehacer.
- **Catálogo recursivo:** representa categorías anidadas y permite contar, listar, buscar, construir rutas y calcular paquetes.

## Complejidades principales

Sea `n` el número de nodos de una lista, cola o pila, y `h` la altura del catálogo. Las complejidades de catálogo consideran todos sus servicios y categorías (`s` y `c`).

| Estructura / operación | Tiempo | Memoria adicional | Nota |
| --- | --- | --- | --- |
| Nodo: crear | O(1) | O(1) | Una instancia. |
| Lista: agregar al inicio / final | O(1) | O(1) | La lista conserva cabeza y cola. |
| Lista: buscar / eliminar / insertar después | O(n) | O(1) | Puede recorrer hasta el final. |
| Lista: recorrer / costo total | O(n) | O(1) | Recorrido iterativo. |
| Lista: obtener tamaño | O(1) | O(1) | Lee el contador mantenido. |
| Lista: tamaño, costo y búsqueda recursivos | O(n) | O(n) | Un marco pendiente por nodo. |
| Lista: imprimir al revés recursivamente | O(n) | O(n) | La pila de llamadas conserva el orden de regreso. |
| Cola: encolar / desencolar / ver frente | O(1) | O(1) | Operaciones con frente y final. |
| Pila: apilar / desapilar / ver tope | O(1) | O(1) | Operaciones en el tope. |
| Registro: obtener historial por clave | O(1) promedio | O(1) | `Map`; registrar además agrega al final O(1). |
| Recepción: registrar llegada / llamar siguiente | O(1) | O(1) | Cola de su tipo; prioridad fija entre colas. |
| Editor: agregar | O(1) | O(1) | Agrega el dato al historial y registra la acción. |
| Editor: deshacer / rehacer | O(n) peor caso | O(1) auxiliar | Un agregado revertido o una eliminación repetida puede buscar en la lista. |
| Catálogo: contar / listar / buscar / sumar paquete | O(c + s) | O(h) | Recorrido recursivo de categorías y servicios; buscar retorna temprano. |
| Catálogo: servicios en rango | O(c + s) | O(h + r) | `r` es la cantidad de servicios devueltos. |

## Versiones

- **v0.1:** historiales con listas enlazadas y reportes.
- **v0.2:** recepción prioritaria, pila para deshacer/rehacer y simulación.
- **v1.0:** catálogo recursivo, operaciones recursivas de lista y demostración integrada.

La bitácora registra el proceso de los 12 MiniRetos, sus dibujos previos, pruebas manuales, trazas y decisiones de diseño.
