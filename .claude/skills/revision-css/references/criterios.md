# Criterios de revisión de CSS

Léelo antes de reportar. Los umbrales son **heurísticas de revisión**, no
reglas del lenguaje: preséntalos como tales y justifica con el código.

## 1. Especificidad

Especificidad = (ids, clases/atributos/pseudoclases, elementos/pseudoelementos).
Señala:
- Cualquier selector con `#id` en CSS de componente.
- Selectores de más de ~3 niveles de combinadores (`.a .b .c .d`) o anidamiento
  (Sass/CSS nesting) de más de ~3 niveles.
- Selectores encadenados que solo existen para ganar a otra regla
  (`.btn.btn.btn`, `.card .card__title.title`, `div.card`).
- Selectores atados a la estructura del DOM (`ul > li > a`) cuando una clase lo resolvería.

Cómo comprobarlo: busca la regla que está siendo sobrescrita (misma propiedad,
mismo elemento) y cita ambas. Si no la encuentras, "a confirmar".

Excepciones: `:where()` tiene especificidad 0; `:is()`/`:not()` toman la del
argumento más específico. Selectores de estado (`.btn:hover`, `.is-open`) no
son un problema por sí solos.

## 2. `!important`

Para cada uno indica **qué lo fuerza**: otra regla del mismo archivo (cítala),
un estilo inline en el marcado, o CSS externo (librería, CSS global) que no
puedes ver → "a confirmar".
Excepciones habituales y legítimas: utilidades (`.sr-only`, `.hidden`),
`@media print`, sobrescribir estilos inline que no se pueden cambiar.
Recomendación mínima: bajar el `!important` y resolver el orden/especificidad
de la regla que pisa, o usar `@layer` si el proyecto ya lo usa.

## 3. Valores mágicos

Categorías: colores (hex, rgb[a], hsl[a], nombres), espaciados (margin,
padding, gap), `font-size`, `border-radius`, `box-shadow`, `z-index`.
- Si el archivo de tokens tiene un valor igual o equivalente: **Media**, cita
  el token real (`#1a73e8` → `var(--color-primary)`).
- Si no hay token equivalente: **Baja**, proponer uno (marcado "propuesto").
- Si el valor aparece 3+ veces: sube un nivel de prioridad.
- `z-index`: señala números altos o arbitrarios (p. ej. 999, 9999) y
  compáralos con la escala del proyecto si existe.
No marques: `0`, `100%`, `auto`, `1`/`0.5` en opacidad, `1px` en bordes,
`inherit`, `currentColor`, ni valores dentro de la definición de un token.
Nota: comprueba que el valor realmente coincide (mismo color, misma unidad)
antes de decir que "equivale" a un token.

## 4. Duplicación

- Misma declaración (propiedad y valor) repetida en 3+ reglas → candidata a
  clase compartida, variable o selector agrupado.
- Bloques casi idénticos que difieren en 1-2 propiedades → base común +
  modificadores.
- Declaraciones redundantes dentro de una regla (propiedad repetida, longhand
  que repite el shorthand).
No unifiques cosas que coinciden por casualidad pero cambian por motivos
distintos; en ese caso, mejor tokens que clases compartidas.

## 5. Estilos sin usar

Para cada clase/id/etiqueta de los selectores, búscala en el marcado del
componente (`class`, `className`, `id`, helpers como `clsx`/`classnames`, y
clases construidas con plantillas).
- No aparece en ningún sitio → "sin usar probable".
- Clases generadas dinámicamente (`` `btn--${variant}` ``) → "a confirmar",
  lista las variantes que sí puedes inferir.
- Clases que añade JS externo, librerías o estados (`.is-open`, `.active`)
  → "a confirmar" salvo que veas que nadie las añade.
Sin marcado disponible: no reportes esta categoría, solo indica que no se pudo
comprobar. Si el CSS lo usan otros componentes, avísalo: no puedes saberlo
desde un solo archivo.
