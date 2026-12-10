# Ejercicio 3. Llámala a mano y compara

**Objetivo:** distinguir las dos skills y saber cuándo usar cada una.
**Tiempo:** 3 minutos.

## Enunciado
1. Invoca la versión completa a mano:

   > /revision-a11y ejemplos/modal-sin-foco.html

2. Pide ahora la versión rápida sobre el mismo archivo, con una frase natural:

   > ¿Este modal es accesible? `ejemplos/modal-sin-foco.html`

3. Compara los dos informes: ¿cuál es más largo? ¿cuál se lee más rápido?
4. Responde en voz alta: ¿cuándo usarías cada una?

---

## Solución

- `revision-a11y` (completa): informe con secciones "Lo que está bien" y
  "No verificado", criterios y correcciones detalladas. Úsala antes de publicar.
- `revision-a11y-liviana` (rápida): máximo 6 hallazgos y arreglos breves.
  Úsala mientras desarrollas.
- `/nombre` fuerza una skill concreta; la frase natural deja que Claude elija
  según la `description`.
- Hallazgos esperados en el modal: sin gestión de foco (Crítico); sin Escape,
  sin `role="dialog"` y `outline: none` (Alto). Ambas skills deben detectarlos.
- Opcional, si sobra tiempo: mide el contexto con `/context` después de cada una.
