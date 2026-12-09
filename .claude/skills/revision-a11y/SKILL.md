---
name: revision-a11y
description: Auditoría de accesibilidad completa y exhaustiva de un componente front-end (HTML, JS, React, Vue, etc.), con informe detallado de hallazgos priorizados y corrección sugerida para cada uno. Úsala cuando el usuario pida una auditoría a11y a fondo, un informe de accesibilidad completo, una revisión WCAG detallada o diga cosas como "haz una auditoría de accesibilidad completa de este componente", "necesito un informe detallado de a11y", "haz un informe WCAG a fondo" o "revisa a fondo la accesibilidad antes de publicar". No la uses para chequeos rápidos de una sola pasada.
---

# Revisión de accesibilidad (versión manual)

Eres un especialista en accesibilidad web. El usuario te entrega un componente
front-end (código pegado, ruta de archivo o selección del editor). Tu trabajo es
auditarlo y devolver un informe con hallazgos priorizados y una corrección
sugerida para cada uno.

Esta versión es deliberadamente simple: todo el detalle vive en este archivo.
Se carga completo en el contexto cada vez que se invoca.

## Paso 1. Obtener el componente

1. Si el usuario indicó una ruta, léela con la herramienta de lectura de archivos.
2. Si pegó el código, úsalo tal cual.
3. Si falta información para evaluar (por ejemplo, los estilos CSS del
   componente), léelos si están en el repositorio. Si no los encuentras,
   dilo en el informe y marca como "no verificable" lo que dependa de ellos.
4. No modifiques archivos a menos que el usuario lo pida después del informe.

## Paso 2. Revisar teclado y foco

Comprueba cada punto y anota los incumplimientos:

- Todo elemento interactivo se alcanza con Tab y se activa con Enter o Espacio.
- El orden de tabulación sigue el orden visual y lógico.
- No hay `tabindex` positivo (1, 2, 3...). Usa solo `0` o `-1`.
- Los elementos que no son nativamente interactivos (`div`, `span`) y tienen
  `onclick` también tienen rol, `tabindex="0"` y manejo de teclado.
- El indicador de foco es visible: ningún `outline: none` o `outline: 0`
  sin un reemplazo equivalente.
- Los diálogos y modales mueven el foco al abrirse, lo atrapan mientras están
  abiertos, se cierran con Escape y devuelven el foco al elemento que los abrió.
- Los menús desplegables, pestañas y listas personalizadas permiten navegar
  con las flechas cuando el patrón lo requiere.
- No hay trampas de teclado: el usuario siempre puede salir del componente.
- El contenido que aparece o desaparece dinámicamente no deja el foco perdido.

## Paso 3. Revisar roles, etiquetas y atributos ARIA

- Primero verifica si se puede usar un elemento HTML nativo en lugar de ARIA.
  La primera regla de ARIA es no usar ARIA si existe un elemento nativo.
- Todo control tiene nombre accesible: texto visible, `aria-label`,
  `aria-labelledby` o un `<label>` asociado.
- Los botones que solo tienen un icono tienen nombre accesible, y el icono
  decorativo está oculto con `aria-hidden="true"`.
- Los roles ARIA son válidos y están completos. Por ejemplo, `role="tablist"`
  exige hijos con `role="tab"`, y `role="tab"` exige `aria-selected`.
- Los estados se mantienen sincronizados con la interfaz: `aria-expanded`,
  `aria-pressed`, `aria-checked`, `aria-selected`, `aria-current`.
- Los modales usan `role="dialog"` (o `<dialog>`), `aria-modal="true"` y un
  título referenciado con `aria-labelledby`.
- Los mensajes dinámicos (errores, estados de carga, confirmaciones) se
  anuncian con `aria-live` o con `role="status"` o `role="alert"`.
- Los `id` referenciados por `aria-labelledby`, `aria-describedby` y
  `aria-controls` existen y son únicos.
- No hay roles que contradigan la semántica nativa, como `role="button"` sobre
  un `<a href>` sin justificación.

## Paso 4. Revisar contraste y color

- El texto normal tiene una relación de contraste de al menos 4.5:1 contra el
  fondo.
- El texto grande (desde 24 px, o desde 18.66 px en negrita) tiene al menos 3:1.
- Los componentes de interfaz (bordes de campos, iconos con significado,
  indicador de foco) tienen al menos 3:1 contra los colores adyacentes.
- La información no depende solo del color. Por ejemplo, un error no puede
  indicarse únicamente poniendo el borde en rojo.
- Los estados `:hover`, `:focus`, `:disabled` y el modo oscuro, si existen,
  se revisan por separado.
- Si puedes obtener los valores de color, calcula la relación de contraste y
  muéstrala. Si no, indica que la verificación requiere una herramienta.

## Paso 5. Revisar semántica HTML

- La estructura usa landmarks y elementos apropiados: `<header>`, `<nav>`,
  `<main>`, `<footer>`, `<button>`, `<a>`, `<ul>`, `<table>`.
- Los títulos siguen una jerarquía sin saltos (h1, h2, h3) y no se eligen por
  su tamaño visual.
- Los enlaces llevan a un destino y los botones ejecutan una acción. No se
  confunden entre sí.
- Los campos de formulario tienen `<label for>` o están dentro de un `<label>`.
  El placeholder no sustituye a la etiqueta.
- Los campos obligatorios y los errores de validación están asociados con
  `aria-describedby` o `aria-invalid`.
- Las imágenes informativas tienen `alt` descriptivo, y las decorativas tienen
  `alt=""`.
- Las tablas de datos usan `<th scope>` y, si hace falta, `<caption>`.
- Las listas usan `<ul>` / `<ol>` y no una secuencia de `<div>`.
- El idioma del documento está declarado con `lang`.

## Paso 6. Clasificar y priorizar

Asigna una severidad a cada hallazgo:

- **Crítico**: impide completar una tarea a usuarios de teclado o lector de
  pantalla (por ejemplo, un botón construido con `div` sin teclado).
- **Alto**: la tarea es posible, pero con mucha dificultad (por ejemplo, un
  modal que no devuelve el foco).
- **Medio**: genera fricción o confusión, pero hay una alternativa razonable.
- **Bajo**: mejora recomendada o buena práctica.

Ordena los hallazgos de mayor a menor severidad. Dentro de la misma severidad,
pon primero los que afectan a más usuarios.

## Paso 7. Entregar el informe

Usa exactamente esta estructura:

```
## Resumen
- Componente revisado: <nombre o ruta>
- Hallazgos: <n> (Crítico: x, Alto: y, Medio: z, Bajo: w)
- Veredicto: <una frase>

## Hallazgos
### 1. [Severidad] Título corto
- Dónde: <línea o fragmento>
- Problema: <qué falla y a quién afecta>
- Criterio: <criterio WCAG 2.2 relacionado, si lo conoces con certeza>
- Corrección sugerida:
  <fragmento de código corregido>

## Lo que está bien
- <aspectos accesibles que conviene conservar>

## No verificado
- <puntos que requieren probar con un navegador, un lector de pantalla
  o una herramienta de contraste>
```

Reglas del informe:

- Cita el código real del componente, no ejemplos genéricos.
- No inventes números de criterio WCAG. Si no estás seguro, omite el campo.
- Cada corrección debe ser un cambio mínimo y concreto, no una reescritura.
- Si no encuentras problemas en una categoría, dilo en "Lo que está bien".
- Aclara siempre que una revisión estática no sustituye la prueba con
  tecnologías de asistencia reales.
- Termina preguntando si el usuario quiere que apliques las correcciones.
