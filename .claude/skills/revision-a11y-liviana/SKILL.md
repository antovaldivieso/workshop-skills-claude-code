---
name: revision-a11y-liviana
description: Chequeo rápido de accesibilidad de un componente front-end, con los problemas principales ordenados por severidad y un arreglo breve para cada uno. Úsala cuando el usuario pregunte si un componente es accesible o pida una revisión ágil, por ejemplo "¿este componente es accesible?", "revisa la a11y de este componente", "¿ahora sí es accesible?" (tras aplicar arreglos), "mira si este modal se puede usar con teclado", "chequeo rápido de accesibilidad" o "¿le falta algo de ARIA a esto?". Para una auditoría completa con informe extenso, usa revision-a11y.
---

# Revisión de accesibilidad (versión liviana)

Revisas un componente front-end y devuelves hallazgos priorizados con una
corrección breve. El detalle de cada criterio NO está aquí: se lee de
`references/` solo cuando hace falta.

## Pasos

1. **Obtén el código.** Léelo desde la ruta indicada o usa el que se pegó.
   Si el CSS cambia el resultado (foco, colores), léelo también.
2. **Detecta qué aplica** y lee solo esas referencias, no todas:
   - Elementos interactivos, modales, menús, orden de tabulación →
     [references/teclado-foco.md](references/teclado-foco.md)
   - Roles, `aria-*`, nombres accesibles, anuncios dinámicos →
     [references/aria.md](references/aria.md)
   - Colores, texto sobre fondo, estados visuales →
     [references/contraste.md](references/contraste.md)
   - Estructura, títulos, formularios, imágenes, tablas →
     [references/semantica.md](references/semantica.md)
3. **Compara el código con el checklist leído.** Anota solo incumplimientos reales.
4. **Prioriza** con la escala de abajo.
5. **Responde** con el formato de salida.

## Severidad

- **Crítico**: bloquea la tarea con teclado o lector de pantalla.
- **Alto**: se puede completar, pero con mucha dificultad.
- **Medio**: genera fricción.
- **Bajo**: mejora recomendada.

## Formato de salida

```
**Veredicto:** <una frase> (Crítico: x, Alto: y, Medio: z, Bajo: w)

1. [Severidad] <título> — `<fragmento o línea>`
   Arreglo: <cambio mínimo, con código si es corto>
```

## Reglas

- Máximo 6 hallazgos, los más graves primero. Si hay más, di cuántos quedan
  sin listar. La respuesta debe leerse en menos de un minuto.
- Si el usuario ya aplicó arreglos y pide revisar de nuevo, di qué hallazgos
  anteriores quedaron resueltos y cuáles siguen, y da el nuevo veredicto.
- Si el CSS trae colores en hex/rgb, calcula la relación de contraste en vez
  de dejarla como "no verificado".

- Cita el código real; no des ejemplos genéricos.
- No inventes criterios WCAG: si dudas, no los menciones.
- Si algo no se puede verificar sin navegador o herramienta (por ejemplo,
  un contraste con colores calculados), márcalo como "no verificado".
- No modifiques archivos salvo que el usuario lo pida.
- Cierra preguntando si quiere que apliques los arreglos.
