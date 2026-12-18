---
name: revision-css
description: Revisa el CSS de un componente y devuelve hallazgos accionables con veredicto y prioridad. Úsala cuando pidan "revisa el CSS de este componente", "¿tengo demasiada especificidad aquí?", "¿por qué uso tanto !important?", "busca valores mágicos o estilos duplicados" o "¿hay CSS sin usar en Card.css?".
---

# Revisión de CSS de un componente

Revisas el CSS de un componente y devuelves hallazgos concretos, no consejos
genéricos. **Solo reportas y recomiendas: no modifiques ningún archivo sin
aprobación explícita.**

## Entrada

Una frase natural y la ruta del CSS. Si falta la ruta, pídela (o usa el CSS
pegado). Busca y lee, si existen, junto al CSS o en la raíz del proyecto:

- **Tokens**: `tokens.css`, `variables.css`, `:root { --… }` o similar.
  Si no hay, dilo y no inventes nombres de variables: propón nombres nuevos
  marcados como "propuesto".
- **Marcado**: el HTML/JSX/TSX/plantilla del componente (mismo nombre base o
  el que el CSS importe/use). Si no hay, omite la comprobación de estilos sin
  usar e indícalo.

## Pasos

1. Lee el CSS completo con números de línea, más tokens y marcado si existen.
2. Lee [references/criterios.md](references/criterios.md) para los umbrales,
   excepciones y cómo comprobar cada categoría. Léelo siempre antes de
   reportar: evita falsos positivos.
3. Revisa las cinco categorías:
   - Especificidad excesiva y qué obliga a escalarla.
   - `!important` y qué lo fuerza (otra regla, estilo inline, librería externa).
   - Valores mágicos sin variable (color, espaciado, fuente, radio, sombra, z-index).
   - Duplicación (declaraciones o bloques repetidos unificables).
   - Selectores sin usar frente al marcado.
4. Verifica cada hallazgo contra el código antes de incluirlo. Si algo depende
   de contexto que no ves (CSS global, JS que añade clases, librería), reportalo
   como **"a confirmar"**, no como error.
5. Prioriza y responde con el formato de abajo.

## Prioridad

- **Alta**: rompe mantenibilidad o fuerza guerras de especificidad
  (`!important` encadenados, ids, selectores que solo ganan por especificidad).
- **Media**: valores mágicos que ya existen como token, duplicación clara.
- **Baja**: estilo, valores únicos sin token, posible código sin usar a confirmar.

## Formato de salida

```
## Veredicto
<Aprobado | Aprobado con cambios | Requiere cambios> — 1-2 frases con el motivo.
Resumen: N hallazgos (A alta, M media, B baja). Archivos leídos: …

## Hallazgos
### 1. [Alta] <título corto> — <categoría>
- **Dónde**: archivo:línea
- **Fragmento**: (código real, copiado)
- **Motivo**: por qué es un problema aquí
- **Cambio mínimo**: qué hacer; código solo si es corto

## Fuera de alcance / a confirmar
<lo que no pudiste verificar y por qué>
```

Reglas del informe:
- Orden: Alta, Media, Baja. Agrupa casos repetidos en un solo hallazgo con
  las líneas afectadas en lugar de repetirlos.
- Fragmentos copiados del archivo, nunca reescritos de memoria.
- Si una categoría no tiene hallazgos, dilo en una línea.
- Cierra preguntando si quieren que apliques algún cambio.

## Límites

- No cites umbrales ni "buenas prácticas" que no estén en `criterios.md` o que
  no puedas justificar con el propio código.
- No propongas un token que ya exista con otro nombre: usa el real.
- No cambies selectores si no has comprobado el marcado que los usa.
