# Bitácora · Día 1

## MiniReto 1 · La consulta cero: el repositorio y el nodo

### Antes de programar: forma del nodo

Un nodo guarda la atención en `dato` y la referencia al siguiente nodo en `siguiente`. Como todavía no se ha enlazado con otra atención, `siguiente` empieza en `null`.

```text
┌───────────────────────────────┐
│ Nodo                          │
│ dato: atención clínica        │
│ siguiente: null               │
└───────────────────────────────┘
```

### Antes de enlazar: historial cronológico de Lola

La flecha representa la referencia `siguiente`. `cabeza` conserva la referencia al primer nodo.

```text
cabeza
  │
  ▼
[02/02 Vacunación | $85.000] ──siguiente──▶ [15/03 Control de peso | $40.000] ──siguiente──▶ [20/05 Limpieza dental | $150.000] ──siguiente──▶ null
```

### Recorrido y costo

El ciclo `while` comienza en `cabeza`, imprime la atención actual y avanza usando `actual = actual.siguiente` hasta que `actual` es `null`. Un segundo ciclo sigue los mismos enlaces y acumula los costos. El total de las tres atenciones es **$275.000**.

### Experimento: perder un enlace

Después de imprimir el historial completo y calcular el total, la prueba asigna `null` a `nodoVacunacion.siguiente`:

```text
cabeza
  │
  ▼
[02/02 Vacunación | $85.000] ──siguiente──▶ null

[15/03 Control de peso | $40.000] ──siguiente──▶ [20/05 Limpieza dental | $150.000] ──siguiente──▶ null
```

El recorrido iniciado en `cabeza` ahora solo imprime la vacunación, porque esa referencia ya no conduce al nodo de control. Los otros nodos aún existen en memoria, pero sin una referencia que parta de `cabeza` ya no forman parte de la cadena accesible desde ella.

## MiniReto 2 · El historial clínico como lista enlazada

### Antes de programar: inserciones y referencias que cambian

En una lista vacía, ambas referencias (`cabeza` y `cola`) pasan a señalar el nodo nuevo. Al agregar al final de una lista no vacía, el nodo que era `cola` enlaza al nodo nuevo y `cola` se actualiza. Al agregar al inicio, el nodo nuevo enlaza a la antigua `cabeza` y `cabeza` se actualiza. `tamanio` aumenta una vez en cada operación.

#### Agregar al final: lista vacía

```text
cabeza ──┐
         ▼
      [nuevo | null]
         ▲
         │
        cola
tamanio = 1
```

#### Agregar al inicio: lista vacía

```text
cabeza ──┐
         ▼
      [nuevo | null]
         ▲
         │
        cola
tamanio = 1
```

#### Agregar al final: un nodo

```text
cabeza ──▶ [A | siguiente] ──▶ [nuevo | null]
                                  ▲
                                  │
                                 cola
tamanio: 1 → 2
```

#### Agregar al inicio: un nodo

```text
cabeza
  │
  ▼
[nuevo | siguiente] ──▶ [A | null]
                            ▲
                            │
                           cola
tamanio: 1 → 2
```

#### Agregar al final: varios nodos

```text
cabeza ──▶ [A] ──▶ [B] ──▶ [nuevo | null]
                              ▲
                              │
                             cola
tamanio: n → n + 1
```

#### Agregar al inicio: varios nodos

```text
cabeza
  │
  ▼
[nuevo] ──▶ [A] ──▶ [B | null]
                        ▲
                        │
                       cola
tamanio: n → n + 1
```

### Complejidad de las operaciones

| Método | Complejidad | Motivo |
| --- | --- | --- |
| `agregarAlFinal(dato)` | O(1) | Usa la referencia `cola`; no recorre los nodos. |
| `agregarAlInicio(dato)` | O(1) | Actualiza las referencias del primer nodo directamente. |
| `recorrer(callback)` | O(n) | Visita una vez cada nodo. |
| `aArreglo()` | O(n) | Recorre todos los nodos para copiar sus datos. |
| `estaVacia()` | O(1) | Consulta `tamanio`. |
| `obtenerTamanio()` | O(1) | Devuelve `tamanio`. |

### Casos de prueba

`pruebas/lista.js` comprueba agregar al final y al inicio en una lista vacía, agregar al inicio y al final con un nodo, y agregar al final y al inicio con varios nodos. En cada inserción revisa las referencias `cabeza` y `cola`, el tamaño y el orden de `aArreglo()`.

## MiniReto 3 · Corregir el historial sin romper la cadena

### Antes de programar: eliminar nodos

En cada dibujo, `X` es el nodo que se elimina. La referencia anterior debe saltarlo, o `cabeza` debe avanzar cuando se elimina el primero. Si se elimina el último, la referencia `cola` pasa al nodo anterior.

#### Eliminar la cabeza

```text
Antes:   cabeza ──▶ [X] ──▶ [B] ──▶ [C | null]
                                      ▲
                                      │
                                     cola
Después: cabeza ─────────▶ [B] ──▶ [C | null]
                                      ▲
                                      │
                                     cola
```

#### Eliminar un nodo intermedio

```text
Antes:   cabeza ──▶ [A] ──▶ [X] ──▶ [C | null]
                                       ▲
                                       │
                                      cola
Después: cabeza ──▶ [A] ─────────▶ [C | null]
                                       ▲
                                       │
                                      cola
```

#### Eliminar la cola

```text
Antes:   cabeza ──▶ [A] ──▶ [B] ──▶ [X | null]
                                       ▲
                                       │
                                      cola
Después: cabeza ──▶ [A] ──▶ [B | null]
                            ▲
                            │
                           cola
```

### Complejidad de las operaciones

| Método | Complejidad | Motivo |
| --- | --- | --- |
| `buscar(condicion)` | O(n) | Puede revisar todos los nodos hasta encontrar el primero que cumple. |
| `insertarDespuesDe(condicion, dato)` | O(n) | Recorre para encontrar el nodo; enlazarlo después cuesta O(1). |
| `eliminar(condicion)` | O(n) | Recorre para hallar el nodo y conservar su referencia anterior; ajustar enlaces cuesta O(1). |

Eliminar la cola de una lista simplemente enlazada requiere recorrerla porque cada nodo solo conoce al siguiente. Para actualizar `cola`, primero hay que encontrar el nodo cuyo `siguiente` apunta a la cola actual; no existe un enlace directo hacia el nodo anterior.

## MiniReto 4 · Patitas v0.1

### Lista enlazada frente a arreglo

La comparación considera una lista simplemente enlazada que conserva referencias a `cabeza` y `cola`, y un arreglo dinámico de JavaScript. Para buscar, se compara una atención por su contenido; para eliminar, se elimina la primera atención.

| Operación | Lista enlazada | Arreglo | Motivo |
| --- | --- | --- | --- |
| Agregar al final | O(1) | O(1) amortizado | La lista enlaza desde `cola`; el arreglo puede necesitar ampliar su espacio ocasionalmente. |
| Agregar al inicio | O(1) | O(n) | La lista mueve `cabeza`; el arreglo desplaza sus elementos. |
| Acceder a la atención número k | O(n) | O(1) | La lista avanza nodo por nodo; el arreglo calcula la posición directamente. |
| Buscar una atención | O(n) | O(n) | Ambas revisan elementos hasta encontrar una coincidencia. |
| Eliminar la primera atención | O(1) | O(n) | La lista mueve `cabeza`; el arreglo desplaza los elementos restantes. |

El costo amortizado del arreglo al agregar al final contempla que, en ocasiones, debe reservar más espacio y copiar sus elementos; esas ampliaciones no ocurren en cada inserción. En la lista, cada atención necesita guardar también la referencia al siguiente nodo.

### Registro y reporte

`RegistroClinico` usa un `Map` cuya clave es el nombre de la mascota y cuyo valor es su `ListaEnlazada`. El reporte recorre cada lista para imprimir las atenciones y acumular el total. Usa `buscar` para localizar la vacunación; en los datos de esta entrega hay una sola vacunación registrada por mascota, por lo que esa búsqueda coincide con la última registrada. Mía aparece con **sin registro** de vacunación.

## Día 2 · MiniReto 5: la sala de espera

### Antes de programar: estado de la cola

Después de encolar a Lola, Toby y Mía en ese orden, y desencolar una vez (Lola), el estado queda así:

```text
frente ──▶ [Toby] ──▶ [Mía | null]
                         ▲
                         │
                        final
tamanio = 2
```

Cuando la cola queda vacía, ambas referencias vuelven a `null`:

```text
frente = null
final = null
tamanio = 0
```

### Complejidad esperada

| Operación | Cola enlazada | Arreglo (`push` / `shift`) |
| --- | --- | --- |
| Encolar | O(1) | O(1) amortizado con `push` |
| Desencolar | O(1) | O(n) con `shift` |
| Ver frente | O(1) | O(1) en el índice 0 |
| Consultar si está vacía | O(1) | O(1) consultando `length` |
| Consultar tamaño | O(1) | O(1) consultando `length` |

La cola enlazada cambia sus referencias `frente` y `final` sin mover los otros turnos. `shift()` entrega el primer elemento del arreglo, pero debe desplazar los elementos restantes para ocupar el índice cero.

### Medición de 100.000 turnos

La prueba usa `console.time` por separado para encolar y desencolar los mismos 100.000 objetos. En esta ejecución, los tiempos observados fueron:

| Implementación | Encolar | Desencolar |
| --- | ---: | ---: |
| Cola enlazada | 5.659 ms | 2.12 ms |
| Arreglo con `push` / `shift` | 4.817 ms | 10.871 s |

Los tiempos cambian según el equipo y la carga del sistema; esta ejecución ilustra la diferencia de costo del `shift()`. En esta medición el arreglo agregó los datos rápidamente con `push`, pero retirar cada elemento del frente fue mucho más lento, porque va desplazando los restantes. La cola enlazada agregó y retiró cada turno con operaciones O(1).

## MiniReto 6 · Urgencias primero

### Cálculo manual antes de programar

Cada consulta ocupa el consultorio durante 20 minutos. Si una llegada coincide con el momento en que queda libre, se registra primero y luego se elige el siguiente turno.

| Hora | Evento y decisión |
| --- | --- |
| 08:00 | Llega Toby (general) y comienza de inmediato; termina a las 08:20. |
| 08:05 | Llega Max (general); espera. |
| 08:10 | Llega Luna (urgencia); espera en la cola prioritaria. |
| 08:20 | Llega Simón (general). Se registra antes de llamar; comienza Luna, termina a las 08:40. |
| 08:25 | Llega Kira (urgencia); espera detrás de Luna. |
| 08:40 | Llega Nala (general). Se registra antes de llamar; comienza Kira, termina a las 09:00. |
| 09:00 | Llega Rocky (urgencia). Se registra antes de llamar; comienza Rocky, termina a las 09:20. |
| 09:20 | No quedan urgencias; comienza Max, termina a las 09:40. |
| 09:40 | Comienza Simón, termina a las 10:00. |
| 10:00 | Comienza Nala, termina a las 10:20. |

### Orden y espera calculados a mano

| Orden | Mascota | Tipo | Llegada | Inicio de atención | Espera |
| ---: | --- | --- | --- | --- | ---: |
| 1 | Toby | General | 08:00 | 08:00 | 0 min |
| 2 | Luna | Urgencia | 08:10 | 08:20 | 10 min |
| 3 | Kira | Urgencia | 08:25 | 08:40 | 15 min |
| 4 | Rocky | Urgencia | 09:00 | 09:00 | 0 min |
| 5 | Max | General | 08:05 | 09:20 | 75 min |
| 6 | Simón | General | 08:20 | 09:40 | 80 min |
| 7 | Nala | General | 08:40 | 10:00 | 80 min |

Espera promedio de urgencias: `(10 + 15 + 0) / 3 = 8,33 minutos`. Espera promedio de consultas generales: `(0 + 75 + 80 + 80) / 4 = 58,75 minutos`.

### Traza de las dos colas durante la simulación

Los turnos se muestran desde el frente hacia el final. Cuando una llegada coincide con el fin de una consulta, primero se encola y luego se llama al siguiente:

| Hora | Urgencias después de registrar | Generales después de registrar | Turno llamado |
| --- | --- | --- | --- |
| 08:00 | `[]` | `[]` | Toby; llega y comienza de inmediato. |
| 08:05 | `[]` | `[Max]` | Toby sigue en consulta. |
| 08:10 | `[Luna]` | `[Max]` | Toby sigue en consulta. |
| 08:20 | `[Luna]` | `[Max, Simón]` | Luna; las generales esperan. |
| 08:25 | `[Kira]` | `[Max, Simón]` | Luna sigue en consulta. |
| 08:40 | `[Kira]` | `[Max, Simón, Nala]` | Kira; las generales esperan. |
| 09:00 | `[Rocky]` | `[Max, Simón, Nala]` | Rocky; las generales esperan. |
| 09:20 | `[]` | `[Max, Simón, Nala]` | Max; ya no hay urgencias. |
| 09:40 | `[]` | `[Simón, Nala]` | Simón. |
| 10:00 | `[]` | `[Nala]` | Nala. |

### Comparación con el programa

El reporte de `node src/simulacion.js` coincide con el orden, las horas de inicio y las esperas del cálculo manual: Toby, Luna, Kira, Rocky, Max, Simón y Nala; promedios de **8,33 minutos** para urgencias y **58,75 minutos** para generales. No se observó discrepancia que requiriera corrección.

## MiniReto 7 · Deshacer y rehacer

### Decisión: pila enlazada

`Pila` reutiliza `Nodo` y guarda el tope en la cabeza de la cadena. Así, `apilar` enlaza un nodo nuevo al tope y `desapilar` avanza el tope al siguiente; ninguna operación desplaza otros datos y ambas son O(1). `verTope`, `estaVacia` y `tamanio` también consultan referencias o un contador en O(1). Se eligen nodos para mantener las operaciones en tiempo constante sin depender de la ampliación interna de un arreglo.

### Traza manual de las acciones del editor

Las pilas se muestran con el **tope a la izquierda**. El historial es el de la mascota Lola. “Eliminar A” elimina el primer registro agregado.

| Paso | Acción | Historial después del paso | Pila deshacer (tope primero) | Pila rehacer (tope primero) |
| ---: | --- | --- | --- | --- |
| 1 | Agregar A | `[A]` | `[agregar A]` | `[]` |
| 2 | Agregar B | `[A, B]` | `[agregar B, agregar A]` | `[]` |
| 3 | Eliminar A | `[B]` | `[eliminar A, agregar B, agregar A]` | `[]` |
| 4 | Deshacer eliminación | `[A, B]` | `[agregar B, agregar A]` | `[eliminar A]` |
| 5 | Deshacer agregado B | `[A]` | `[agregar A]` | `[agregar B, eliminar A]` |
| 6 | Rehacer agregado B | `[A, B]` | `[agregar B, agregar A]` | `[eliminar A]` |
| 7 | Agregar C | `[A, B, C]` | `[agregar C, agregar B, agregar A]` | `[]` |
| 8 | Rehacer sin acciones disponibles | `[A, B, C]` | `[agregar C, agregar B, agregar A]` | `[]` |

El paso 7 vacía la pila de rehacer porque se ejecuta una acción nueva después de deshacer. Por eso el paso 8 no modifica el historial. Deshacer o rehacer con su pila vacía devuelve `null` y no altera el registro.

### Complejidad del editor

| Operación | Complejidad | Motivo |
| --- | --- | --- |
| `apilar(dato)` | O(1) | Enlaza un nodo nuevo al tope. |
| `desapilar()` | O(1) | Avanza el tope a su siguiente nodo. |
| `verTope()` | O(1) | Lee el dato del nodo tope. |
| `estaVacia()` / `tamanio()` | O(1) | Consultan una referencia y un contador. |
| `vaciar()` | O(1) | Descarta la referencia al tope y reinicia el contador. |
| `Editor.agregar()` | O(1) | La lista agrega al final con su referencia `cola`; las pilas se actualizan en O(1). |
| `Editor.eliminar()` | O(n) | Busca la atención y guarda la referencia anterior para poder restaurarla. |
| `Editor.deshacer()` / `rehacer()` | O(n) | El cambio de pila cuesta O(1), pero restaurar o quitar una atención de la lista puede requerir recorrerla. |

`pruebas/editor.js` comprueba la secuencia indicada, los estados de ambas pilas y el historial después de cada acción. También verifica que deshacer y rehacer con pilas vacías no produzcan errores.

## MiniReto 8 · Integración Patitas v0.2

### Registro y corrección de una atención

Al terminar la consulta de Toby (08:20), se simula que su control de vacunas se registra por error en el historial de Max. El editor deshace ese agregado; la verificación confirma que el historial equivocado quedó vacío. Luego la atención se registra en Toby y la nueva acción limpia la pila de rehacer.

| Momento | Historial Toby | Historial Max | Pila deshacer (tope primero) | Pila rehacer (tope primero) |
| --- | --- | --- | --- | --- |
| Antes del error | `[]` | `[]` | `[]` | `[]` |
| Registro equivocado | `[]` | `[Toby 08:00]` | `[Agregar Toby-08:00]` | `[]` |
| Después de deshacer | `[]` | `[]` | `[]` | `[Agregar Toby-08:00]` |
| Registro correcto | `[Toby 08:00]` | `[]` | `[Agregar Toby-08:00]` | `[]` |

La atención queda guardada cuando termina cada consulta. Al final se comprueba que las siete atenciones terminaron en el historial de su propia mascota. La validación de sala vacía llama a `Recepcion.llamarSiguiente()`, que devuelve `null` y muestra un mensaje sin lanzar un error.

### Estructuras de Patitas v0.2

| Estructura | Principio | Uso en Patitas | Complejidad de operaciones principales |
| --- | --- | --- | --- |
| `Nodo` | Enlace secuencial | Guarda un dato y la referencia al siguiente nodo. | Leer o cambiar `siguiente`: O(1). |
| `ListaEnlazada` | Secuencial | Mantiene el historial clínico de cada mascota. | Agregar al inicio/final: O(1); recorrer, buscar o eliminar por condición: O(n); acceder por posición: O(n). |
| `RegistroClinico` (`Map`) | Índice por clave | Encuentra la lista de una mascota por su nombre. | Consultar o crear historial: O(1) promedio; agregar atención al final: O(1). |
| `Cola` | FIFO | Conserva el orden de llegada de turnos del mismo tipo. | Encolar, desencolar, consultar frente y tamaño: O(1). |
| `Recepcion` | Prioridad con dos colas FIFO | Atiende primero urgencias y conserva FIFO en cada grupo. | Registrar llegada y llamar siguiente: O(1). |
| `Pila` | LIFO | Guarda acciones pendientes de deshacer y rehacer. | Apilar, desapilar, consultar tope y vaciar: O(1). |
| `Editor` | Acciones reversibles con pilas LIFO | Agrega o elimina atenciones y revierte/reaplica la acción. | Agregar: O(1); eliminar, deshacer o rehacer: O(n) en el peor caso por búsqueda en la lista. |
| Simulación | Secuencia de eventos | Procesa llegadas y finales de consulta en orden temporal. | O(e), donde `e` es el número de llegadas y finales procesados. |

## Día 3 · MiniReto 9: el catálogo recursivo

### Diseño antes de programar

#### `contarServicios(categoria)`

- **Caso base:** si no hay subcategorías, devolver la cantidad de servicios locales.
- **Reducción:** resolver `contarServicios` para cada subcategoría hija, que tiene menos niveles debajo.
- **Combinación:** sumar los servicios locales y los resultados de todas las hijas.

#### `listarCatalogo(categoria, nivel)`

- **Caso base:** si la lista de subcategorías está vacía, no hay más llamadas recursivas; ya se imprimieron la categoría y sus servicios.
- **Reducción:** llamar la función para cada subcategoría con `nivel + 1`.
- **Combinación:** imprimir primero la categoría actual y sus servicios, con sangría basada en `nivel`, y luego las hijas.

#### `profundidad(categoria)`

- **Caso base:** una categoría sin subcategorías tiene profundidad 1.
- **Reducción:** calcular la profundidad de cada subcategoría.
- **Combinación:** tomar la profundidad máxima de las hijas y sumar 1 por la categoría actual.

### Traza de llamadas: `contarServicios(Cirugías)`

En la versión original, Cirugías no tiene servicios locales. Sus hijas son Esterilización (dos servicios) y Limpieza dental (un servicio). La pila se expande hacia las hijas y luego combina los resultados al regresar:

| Orden | Llamada o retorno | Servicios locales | Resultado |
| ---: | --- | ---: | ---: |
| 1 | Llamar `contarServicios(Cirugías)` | 0 | Espera a sus dos hijas. |
| 2 | Llamar `contarServicios(Esterilización)` | 2 | Caso base: devuelve 2. |
| 3 | Llamar `contarServicios(Limpieza dental)` | 1 | Caso base: devuelve 1. |
| 4 | Retornar de `contarServicios(Cirugías)` | 0 | Combina `0 + 2 + 1` y devuelve 3. |

### Catálogo y crecimiento

El catálogo original contiene **9 servicios** y su profundidad es **3** niveles (Patitas → Consultas → Especializada es la rama más profunda). La prueba añade en memoria una subcategoría Oftalmología dentro de Especializada, con un servicio de ejemplo de **$120.000**. Entonces el conteo debe pasar a **10** y la profundidad a **4**; las funciones recorren el nuevo nodo sin cambios en el código recursivo.

### Costo y uso de memoria

Sea `C` la cantidad de categorías, `S` la cantidad de servicios y `H` la altura máxima del árbol:

| Función | Tiempo | Pila recursiva |
| --- | --- | --- |
| `contarServicios` | O(C), porque consulta la longitud de servicios en cada categoría y visita cada categoría una vez. | O(H) |
| `listarCatalogo` | O(C + S), porque visita las categorías y muestra cada servicio. | O(H) |
| `profundidad` | O(C), porque visita cada categoría una vez. | O(H) |

## MiniReto 10 · Buscar servicios y calcular paquetes

### Diseño recursivo

#### `buscarServicio(categoria, nombre)`

- **Caso base:** si un servicio local coincide, devolverlo de inmediato; si no quedan servicios ni subcategorías, devolver `null`.
- **Reducción:** revisar las subcategorías una por una llamando recursivamente a la misma función.
- **Combinación:** devolver en seguida el primer resultado distinto de `null`; si ninguna rama lo encuentra, devolver `null`.

#### `rutaDeServicio(categoria, nombre)`

- **Caso base:** si el nombre coincide con un servicio local, devolver la ruta actual más el nombre del servicio; si se agotan las ramas, devolver `null`.
- **Reducción:** bajar a cada subcategoría y añadir su nombre a la ruta acumulada.
- **Combinación:** retornar la primera ruta encontrada, o `null` cuando ninguna rama contiene el servicio.

#### `sumarPrecios(categoria)` y `precioPaquete(categoria)`

- **Caso base:** una categoría sin subcategorías devuelve la suma de sus precios locales (cero si está vacía).
- **Reducción:** sumar recursivamente el subtotal de cada subcategoría.
- **Combinación:** `sumarPrecios` agrega los precios locales y los subtotales hijos. Después, `precioPaquete` multiplica el total combinado por `0,9` una sola vez.

#### `serviciosEnRango(categoria, min, max)`

- **Caso base:** una categoría sin subcategorías solo aporta sus servicios locales dentro del rango inclusivo.
- **Reducción:** visitar recursivamente cada subcategoría.
- **Combinación:** agregar a un mismo resultado los servicios locales que cumplen y los de todas las ramas hijas.

### Trazas de llamadas

| Función y entrada | Descenso de la pila | Resultado al regresar |
| --- | --- | --- |
| `buscarServicio(Patitas, 'Gata')` | Patitas → Cirugías → Esterilización | Esterilización encuentra Gata y devuelve el objeto; la búsqueda termina sin visitar Limpieza dental ni Vacunas. |
| `rutaDeServicio(Patitas, 'Gata')` | Patitas → Cirugías → Esterilización | Gata coincide; cada nivel conserva su nombre y devuelve `['Patitas', 'Cirugías', 'Esterilización', 'Gata']`. |
| `sumarPrecios(Cirugías)` | Cirugías → Esterilización; luego Cirugías → Limpieza dental | Esterilización devuelve `$630.000`; Limpieza dental devuelve `$150.000`; Cirugías combina ambos y devuelve `$780.000`. |
| `agregarServiciosEnRango(Patitas, 80000, 150000)` | Patitas visita Consultas, Cirugías y Vacunas, descendiendo por cada subcategoría | Combina Consulta a domicilio, Dermatología, Cardiología, Con anestesia y Triple felina en un solo arreglo. |

### Complejidad de estas búsquedas y cálculos

Sea `C` el número de categorías, `S` el número de servicios y `H` la altura máxima:

| Función | Tiempo en el peor caso | Memoria auxiliar |
| --- | --- | --- |
| `buscarServicio` | O(C + S); termina antes si encuentra una coincidencia. | O(H) para las llamadas. |
| `rutaDeServicio` | O(C × H) por las copias de ruta construidas durante la búsqueda. | O(H²) en las rutas temporales más la pila de llamadas. |
| `sumarPrecios` / `precioPaquete` | O(C + S) | O(H) para las llamadas. |
| `serviciosEnRango` | O(C + S) | O(H) para las llamadas y O(R) para los `R` resultados. |

### Error común: descontar en cada llamada

El paquete de Cirugías suma **$780.000** antes del descuento: Esterilización cuesta `$280.000 + $350.000 = $630.000` y Limpieza dental cuesta `$150.000`. El cálculo correcto aplica el 10 % al total combinado una sola vez: `$780.000 × 0,9 = $702.000`.

Si cada llamada recursiva aplica su propio descuento, Esterilización devuelve `$630.000 × 0,9 = $567.000`, Limpieza dental devuelve `$150.000 × 0,9 = $135.000`, y Cirugías vuelve a descontar el subtotal: `($567.000 + $135.000) × 0,9 = $631.800`. El resultado es incorrecto porque se descuentan varias veces los mismos precios al regresar por las ramas.

### Verificaciones

`rutaDeServicio(catalogo, 'Gata')` devuelve `Patitas → Cirugías → Esterilización → Gata`; una búsqueda de `Peluquería` devuelve `null`. El rango `$80.000–$150.000` incluye cinco servicios. Las pruebas también comprueban categorías vacías y el paquete de Cirugías de **$702.000**.

## MiniReto 11 · Recursión sobre la lista enlazada

### Diseño de los métodos

Cada método auxiliar recibe el nodo actual. `null` es el caso base porque ya no quedan nodos por procesar.

| Método | Caso base | Reducción | Combinación |
| --- | --- | --- | --- |
| `tamanioRecursivo` | `nodo === null` devuelve 0. | Llama con `nodo.siguiente`. | Suma 1 al tamaño de la lista restante. |
| `costoTotalRecursivo` | `nodo === null` devuelve 0. | Llama con `nodo.siguiente`. | Suma el costo actual al total restante. |
| `buscarRecursivo(condicion)` | `nodo === null` devuelve `null`. | Si no coincide, llama con `nodo.siguiente`. | Devuelve el primer dato coincidente o el resultado de la llamada siguiente. |
| `imprimirAlReves` | `nodo === null` retorna sin imprimir. | Llama primero con `nodo.siguiente`. | Imprime el dato al regresar, por eso el último nodo aparece primero. |

### Traza de `imprimirAlReves`

Para tres atenciones `[A, B, C]`, las llamadas bajan hasta `null`; las impresiones ocurren durante el regreso:

```text
Llamar imprimir(A) → imprimir(B) → imprimir(C) → imprimir(null)
Regresar: imprimir(C) → imprimir(B) → imprimir(A)
Salida: C, B, A
```

La pila de llamadas conserva pendientes las operaciones `imprimir(A)` e `imprimir(B)` mientras baja por los enlaces. Esa pila implícita reemplaza una pila o un arreglo explícitos, pero usa memoria proporcional a la cantidad de nodos.

### Comparación de tiempo y memoria

Sea `n` el número de nodos. Se compara `tamanioRecursivo` con `obtenerTamanio`, y `costoTotalRecursivo` con el recorrido iterativo `costoTotal`.

| Operación | Iterativa: tiempo / memoria | Recursiva: tiempo / memoria |
| --- | --- | --- |
| Tamaño | O(1) / O(1), porque `obtenerTamanio` lee el contador. | O(n) / O(n) por las llamadas pendientes. |
| Costo total | O(n) / O(1). | O(n) / O(n). |
| Búsqueda | O(n) peor caso / O(1). | O(n) peor caso / O(n) de pila. |
| Imprimir al revés | O(n) / O(n) usando un arreglo o pila explícitos. | O(n) / O(n) de pila de llamadas. |

### Prueba de 100.000 nodos y decisión

`pruebas/lista-recursiva.js` crea 100.000 atenciones y captura `RangeError: Maximum call stack size exceeded` al ejecutar `tamanioRecursivo()`. La función necesita mantener una llamada pendiente por nodo; la memoria de pila crece como O(n) y supera el límite del entorno. La versión iterativa no crea esos marcos de llamada y procesa la lista sin ese desbordamiento.

| Operación | Versión oficial en Patitas v1.0 | Motivo |
| --- | --- | --- |
| Tamaño | `obtenerTamanio()` iterativa | Lee el contador en O(1) y no recorre ni usa pila recursiva. |
| Costo total | `costoTotal()` iterativa | O(n) de tiempo y O(1) de memoria. |
| Búsqueda | `buscar()` iterativa | O(n) de tiempo, O(1) de memoria y retorno temprano. |
| Imprimir al revés | `imprimirAlReves()` recursiva para historiales cortos | Resuelve el ejercicio sin estructura auxiliar explícita; para historiales grandes conviene una variante iterativa con arreglo o pila explícitos para evitar `RangeError`. |

`pruebas/lista-recursiva.js` compara las versiones con los historiales de Lola, Toby y Mía, e incluye el caso límite de 100.000 nodos.

## Cierre del producto · MiniReto 12 · Patitas v1.0

### Resumen de los 12 MiniRetos

| MiniReto | Resultado incorporado | Estructura o decisión |
| --- | --- | --- |
| 1. El repositorio y el nodo | Proyecto inicial, clase `Nodo` y recorrido manual de las atenciones de Lola. | Nodo con `dato` y referencia `siguiente`. |
| 2. El historial clínico como lista enlazada | Inserción al inicio/final, recorrido y tamaño. | Lista simplemente enlazada con cabeza y cola para agregar en O(1). |
| 3. Corregir el historial sin romper la cadena | Búsqueda, inserción posterior y eliminación con casos borde. | Recorrido con anterior/actual, conservando la cadena y la cola. |
| 4. Patitas v0.1: historiales completos | Registro por mascota, reportes, vacunación y comparación con arreglo. | `Map` indexa historiales; cada valor es una lista enlazada. |
| 5. La sala de espera: una cola de turnos | Encolar, desencolar, frente y comparación con `Array.shift`. | Cola de nodos FIFO con frente y final. |
| 6. Urgencias primero | Simulación por eventos, prioridad y esperas. | Dos colas FIFO separadas por tipo; urgencias se consultan primero. |
| 7. Deshacer y rehacer: la pila | Pila LIFO y acciones reversibles con la secuencia requerida. | Pila enlazada y dos pilas para historial de acciones. |
| 8. Patitas v0.2: recepción completa | Turnos, historiales, corrección de registro y reporte integrados. | Composición de recepción, editor, registro, colas, pilas y listas. |
| 9. Catálogo de servicios anidado | Conteo, listado jerárquico y profundidad recursiva. | Árbol de categorías con recursión por subcategorías. |
| 10. Buscar y calcular paquetes | Búsqueda, ruta, rango y precio de paquete con descuento único. | Recursión con retorno temprano; suma completa antes del descuento. |
| 11. El historial, de forma recursiva | Tamaño, costo, búsqueda e impresión inversa recursivos; prueba de límite. | Se conservan versiones iterativas oficiales para operar historiales grandes con memoria constante. |
| 12. Patitas v1.0: lanzamiento | Demostración única, pruebas integradas, documentación y organización final. | Módulos separados en `estructuras/` y `dominio/`; `demo.js` compone el producto. |

### Selección de estructuras para los problemas

- **Historial clínico:** lista enlazada simple porque permite agregar al final en O(1), insertar/eliminar enlazando nodos y recorrer atenciones en orden. Se mantiene un contador para consultar tamaño en O(1).
- **Índice de mascotas:** `Map` porque relaciona directamente el nombre con su historial, con acceso promedio O(1).
- **Sala de espera:** dos colas FIFO basadas en nodos, de modo que cada llegada conserva su orden y la política de urgencias se aplica comprobando primero esa cola.
- **Deshacer y rehacer:** dos pilas LIFO; la acción más reciente se revierte primero y cualquier acción nueva invalida la pila de rehacer.
- **Catálogo:** objetos anidados y recursión, ya que cada subcategoría tiene la misma forma que la categoría que la contiene y no se conoce de antemano la profundidad.
- **Demostración y pruebas:** módulos pequeños con `require`, una demostración reproducible y aserciones manuales que informan `OK` o `FALLA`.

### Verificación de lanzamiento

Desde la raíz se ejecutan `node demo.js` y `node pruebas/todo.js`. Las pruebas agrupadas por MiniReto siguen disponibles dentro de `pruebas/`. La versión final se organiza en `src/estructuras/` y `src/dominio/`; no requiere paquetes externos.
