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
