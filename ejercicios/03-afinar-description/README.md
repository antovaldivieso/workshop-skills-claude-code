# Ejercicio 3. Afinar la `description` para que la skill se active bien

**Objetivo:** ver que la `description` decide cuándo se activa una skill y
corregir una activación equivocada.
**Tiempo:** 7 minutos.

## Contexto
Claude decide si carga una skill leyendo su `description`. Este repo tiene
dos skills parecidas con matices distintos a propósito:

- `revision-a11y`: auditoría **completa**, informe detallado.
- `revision-a11y-liviana`: chequeo **rápido**, hallazgos breves.

## Enunciado
1. Prueba estas cuatro frases, cada una en una sesión nueva, con
   `ejemplos/menu-desplegable.html`. Anota qué skill se activa:

   | Frase | Skill esperada | Skill que se activó |
   |---|---|---|
   | "¿Este menú es accesible?" | liviana | |
   | "Revisa la a11y de este componente" | liviana | |
   | "Necesito una auditoría de accesibilidad completa de este componente, con informe detallado" | manual | |
   | "Haz un informe WCAG a fondo de este componente" | manual | |

2. Si alguna no coincide, edita la `description` de la skill que debía
   activarse: añade la frase tal como la diría una persona, al principio.
   Los cambios se detectan en la sesión; si no, `/reload-skills`.
3. Repite la frase que falló.
4. Crea una frase propia que active la skill equivocada y corrígela
   diferenciando mejor las dos descripciones.

## Reglas para una buena `description`
- Dice **qué hace** y **cuándo usarla**, en ese orden.
- Incluye frases reales del usuario entre comillas.
- Lo más importante va al inicio.
- Indica cuándo **no** usarla, o a qué skill derivar.
- Solo usa los campos `name` y `description` en el frontmatter: así el
  archivo funciona igual en otros agentes que leen el formato.

---

## Solución

- Con las descriptions actuales, las dos primeras frases deben activar la
  liviana y las dos últimas la manual. Si hay una excepción, es normal que
  algunas frases ambiguas se resuelvan por el matiz "rápido" frente a "completo".
- Cuando dos skills compiten, la causa más común es que ambas usan las
  mismas palabras clave. La solución es diferenciar el **alcance** ("rápido"
  frente a "completo y detallado"), no repetir más palabras.
- Ejemplo de ajuste para una frase como "revisa la a11y de este componente"
  que cae en la manual: añadir ese texto literal a la `description` de la
  liviana y quitar "revisión" genérica de la manual.
- Si una skill no se activa nunca, prueba con `/nombre`; si funciona así, el
  problema es la `description`, no el archivo.
- Verificación de errores de frontmatter: `claude --debug` o
  `claude plugin validate .claude/skills`.
