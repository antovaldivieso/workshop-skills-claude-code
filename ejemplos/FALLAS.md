# Fallas conocidas de los ejemplos (solución del docente)

Este archivo está separado del código a propósito: así las skills no leen las
respuestas cuando revisan un componente. Úsalo para comparar el informe de
la skill con lo esperado.

## `modal-sin-foco.html`
- Crítico: el foco no pasa al modal al abrirlo; no hay gestión de foco.
- Alto: no cierra con Escape; el foco no vuelve al botón "Eliminar cuenta".
- Alto: sin `role="dialog"`, `aria-modal` ni `aria-labelledby`; el título es un `div`.
- Alto: `outline: none` en todos los botones (foco invisible).
- Medio: el botón "×" no tiene nombre accesible.
- Medio: falta `lang` en `<html>`.

## `boton-div.html`
- Crítico: "Comprar" es un `div` con `onclick`: sin teclado, sin rol, sin foco.
- Crítico: el favorito es un `span` con `onclick`, sin nombre accesible ni estado.
- Medio: el estado "activo" solo se indica con color (`#d4a000` sobre blanco, ~2.4:1).
- Medio: falta `aria-pressed` en el favorito.

## `formulario-sin-etiquetas.html`
- Crítico: los campos solo tienen `placeholder`, sin `<label>`.
- Alto: el error de correo no está asociado al campo ni se anuncia (falta
  `aria-describedby`, `aria-invalid` y `role="alert"`).
- Alto: el error se indica por color (`red` / borde rojo) y texto sin asociación.
- Medio: el campo de correo usa `type="text"` en lugar de `type="email"`.
- Medio: no hay `autocomplete`; el encabezado es un `h3` sin `h1`/`h2` previos.
- Bajo: el botón de envío es `<input type="submit">` (válido, pero `<button>` es más flexible).

## `menu-desplegable.html`
- Crítico: el menú solo se abre con `:hover`; inaccesible con teclado.
- Crítico: el botón es un `div` y los ítems son `li` con `onclick`, sin foco.
- Alto: faltan `aria-expanded`, `aria-haspopup` y roles o elementos nativos.
- Medio: sin soporte de Escape ni de navegación con flechas.

## `tarjeta-bajo-contraste.html`
- Alto: `.etiqueta` (`#9aa0a6` sobre blanco, ~2.6:1) y `.detalle` (`#aaa`, ~2.3:1)
  no llegan a 4.5:1.
- Alto: `.precio` (`#f4b400`, ~1.9:1) no llega a 3:1 ni siendo texto grande.
- Alto: el enlace `#8ab4f8` sobre blanco (~2:1) y sin subrayado; `outline: none` en `:focus`.
- Alto: la imagen no tiene `alt`.
- Medio: `.oferta` blanco sobre `#34a853` (~3.1:1) falla para texto pequeño.
- Medio: sin `lang`; jerarquía de títulos (h4 sin h1).
