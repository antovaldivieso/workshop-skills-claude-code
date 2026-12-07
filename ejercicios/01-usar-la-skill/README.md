# Ejercicio 1. Usar la skill sobre un componente

**Objetivo:** invocar una skill de dos maneras (automática y manual) y leer su informe.
**Tiempo:** 5 minutos.

## Preparación
1. Abre Claude Code en la raíz de este repositorio.
2. Comprueba que las skills están cargadas: escribe `/skills` y busca
   `revision-a11y` y `revision-a11y-liviana`. Si no aparecen, ejecuta `/reload-skills`.

## Enunciado
1. **Invocación automática.** Escribe, sin mencionar ninguna skill:

   > ¿Este componente es accesible? `ejemplos/boton-div.html`

   Observa si Claude indica que está usando una skill y cuál.
2. **Invocación manual.** Escribe:

   > /revision-a11y-liviana ejemplos/modal-sin-foco.html

3. Compara el informe con `ejemplos/FALLAS.md`. ¿Qué hallazgos esperados faltan?
   ¿Hay alguno que la skill reporte y no esté en la lista?

## Qué deberías ver
- El nombre de la skill aparece en la salida cuando se activa.
- Un veredicto con conteo por severidad y hallazgos ordenados de Crítico a Bajo.
- Cada hallazgo cita código real y trae un arreglo breve.

---

## Solución

- En el paso 1 debería activarse `revision-a11y-liviana`: la pregunta es breve
  y coincide con frases de su `description` ("¿este componente es accesible?").
  Si se activa `revision-a11y`, ver el ejercicio 3.
- `boton-div.html`: hallazgos críticos esperados, `div` y `span` con `onclick`
  sin teclado, rol ni nombre accesible.
- `modal-sin-foco.html`: críticos y altos esperados, sin gestión de foco,
  sin Escape, sin `role="dialog"`, `outline: none`.
- Es normal que el informe no coincida al 100 % con `FALLAS.md`. El modelo es
  probabilístico: lo importante es que no falten los críticos.
- La revisión es estática: ninguna skill reemplaza probar con un lector de
  pantalla real.
