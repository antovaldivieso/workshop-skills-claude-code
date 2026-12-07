# Checklist: semántica HTML

## Estructura
- Se usan landmarks: `<header>`, `<nav>`, `<main>` (uno por página),
  `<footer>`, `<aside>`; `<nav>` repetidos llevan `aria-label`.
- Los títulos siguen jerarquía sin saltos (h1 → h2 → h3) y se eligen por
  estructura, no por tamaño.
- Las listas son `<ul>` / `<ol>` / `<dl>`, no filas de `<div>`.
- `<html lang="...">` está declarado; los fragmentos en otro idioma llevan
  su propio `lang`.

## Botones y enlaces
- `<a href>` navega; `<button>` ejecuta una acción. No se intercambian.
- No hay `<a>` sin `href` actuando como botón.
- El texto del enlace tiene sentido fuera de contexto (evita "clic aquí").

## Formularios
- Cada campo tiene `<label for>` o está envuelto en `<label>`.
- Campos relacionados (radios, casillas) están en `<fieldset>` con `<legend>`.
- `type` correcto (`email`, `tel`, `number`) y `autocomplete` donde aplique.
- Obligatorios: atributo `required` o `aria-required`, y se indica con texto,
  no solo con un asterisco de color.
- Los errores identifican el campo y dicen cómo corregirlo, y se asocian con
  `aria-describedby`.

## Imágenes y medios
- Imagen informativa: `alt` que transmite la función o el contenido.
- Imagen decorativa: `alt=""`.
- Imagen que es un enlace o botón: el `alt` describe el destino o la acción.
- Video y audio tienen subtítulos o transcripción.

## Tablas
- Las tablas de datos usan `<th scope="col|row">` y `<caption>` si aportan.
- No se usan tablas para maquetar.

## Otros
- El título de página (`<title>`) describe el contenido.
- El zoom no está bloqueado (`user-scalable=no`, `maximum-scale=1`).
