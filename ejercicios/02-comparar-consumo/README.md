# Ejercicio 2. Comparar el consumo de contexto de las dos skills

**Objetivo:** medir cuánto contexto ocupa cada skill **después de invocarla**,
no solo en reposo, y entender por qué la versión liviana gasta menos.
**Tiempo:** 8 minutos.

## Por qué importa
Una skill cuesta contexto en dos momentos:

1. **En reposo:** cada skill añade su `name` y `description` al listado en
   cada turno, se use o no.
2. **Al invocarse:** el contenido de `SKILL.md` entra a la conversación y se
   queda ahí durante los turnos siguientes. Los archivos de apoyo se leen
   solo si `SKILL.md` los referencia y Claude decide abrirlos.

Con `/context` verás ambos números.

## Enunciado
Usa **el mismo ejemplo** en cada medición: `ejemplos/formulario-sin-etiquetas.html`.
Haz cada medición en una sesión nueva (`/clear` o una terminal nueva) para
que no se mezclen.

### Medición A. Reposo
1. Sesión nueva en la raíz del repo. Ejecuta `/context`.
2. Anota la fila **Skills** (tokens del listado).

### Medición B. Después de invocar `revision-a11y`
1. Sesión nueva. Escribe:

   > /revision-a11y ejemplos/formulario-sin-etiquetas.html

2. Cuando termine el informe, ejecuta `/context`.
3. Anota el total de **Messages** y el total usado.

### Medición C. Después de invocar `revision-a11y-liviana`
1. Sesión nueva (`/clear`). Escribe:

   > /revision-a11y-liviana ejemplos/formulario-sin-etiquetas.html

2. Cuando termine, ejecuta `/context` y anota los mismos valores.
3. Fíjate si Claude abrió archivos de `references/` (la salida de herramientas
   lo muestra) y cuáles.

### Completa la tabla

| Medición | Skills (reposo) | Messages tras invocar | Total |
|---|---|---|---|
| A. Reposo | | n/a | |
| B. `revision-a11y` | | | |
| C. `revision-a11y-liviana` | | | |

Calcula la diferencia entre B y C en la columna Messages.

---

## Solución

No hay cifras fijas: dependen del modelo, de la versión de Claude Code y del
informe generado. Lo que sí debes observar:

- **Reposo:** ambas skills pesan parecido en el listado. Sus `description`
  tienen longitud similar, así que la liviana **no** ahorra en reposo.
- **Tras invocar:** `revision-a11y` carga todo su checklist (cerca de 145
  líneas) desde la invocación. `revision-a11y-liviana` carga su `SKILL.md`
  corto y, además, las referencias que Claude decida leer. Para este
  formulario esperas ver sobre todo `semantica.md` y `aria.md`; no
  `contraste.md` ni `teclado-foco.md`.
- Por eso la diferencia suele crecer cuanto menos categorías aplican al
  componente. Si el componente toca las cuatro categorías, la diferencia
  baja, porque se leen todas las referencias.
- El informe de salida también cuenta en Messages. La skill manual pide un
  informe más extenso (secciones "Lo que está bien" y "No verificado"), lo
  que añade tokens.
- Ten presente que el contenido de la skill se queda en la conversación
  durante los turnos siguientes: el ahorro se acumula en sesiones largas.

**Conclusión para el chapter:** la carga bajo demanda no reduce el costo del
listado en reposo. Reduce el costo de cada invocación. Dónde poner el detalle
(en `SKILL.md` o en archivos de apoyo) es la principal palanca.
