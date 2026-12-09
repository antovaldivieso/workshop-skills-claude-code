# Ejercicio 1. Pregunta y lee

**Objetivo:** ver que una skill se activa sola con una frase natural y leer su informe.
**Tiempo:** 3 minutos.

## Preparación
1. Abre Claude Code en la raíz de este repositorio.
2. Escribe `/skills` y confirma que aparecen `revision-a11y` y
   `revision-a11y-liviana`. Si no, ejecuta `/reload-skills`.

## Enunciado
1. Escribe, sin mencionar ninguna skill:

   > ¿Este componente es accesible? `ejemplos/boton-div.html`

2. Observa qué skill se activa.
3. Lee los hallazgos críticos: ¿qué le pasa al botón "Comprar" y a la estrella?

---

## Solución

- Se activa `revision-a11y-liviana`: la frase coincide con su `description`.
- Críticos esperados: el `div` y el `span` con `onclick` no tienen rol, no se
  alcanzan con Tab y no responden a Enter ni Espacio; la estrella no tiene
  nombre accesible.
- El informe viene ordenado de Crítico a Bajo, con un arreglo breve por hallazgo.
- Puedes comparar con `ejemplos/FALLAS.md`; no tiene que coincidir al 100 %.
