# Checklist: teclado y foco

Marca cada incumplimiento que encuentres.

## Acceso y activación
- Todo elemento interactivo se alcanza con Tab y se activa con Enter o Espacio.
- Un `div` o `span` con `onclick` necesita `role`, `tabindex="0"` y manejador
  de `keydown` (Enter y Espacio). Lo mejor es reemplazarlo por `<button>`.
- Los enlaces se activan con Enter y los botones con Enter y Espacio.

## Orden
- El orden de tabulación coincide con el orden visual y lógico.
- No hay `tabindex` positivo. Solo `0` (entra al orden) o `-1` (foco por código).
- El orden del DOM no contradice el orden visual creado con CSS (`order`,
  posicionamiento absoluto).

## Indicador de foco
- No hay `outline: none` ni `outline: 0` sin un reemplazo visible
  (por ejemplo, `:focus-visible` con borde o sombra).
- El indicador tiene contraste suficiente (3:1) contra el fondo.

## Diálogos y modales
- Al abrir, el foco pasa al diálogo (al primer control o al título).
- Mientras está abierto, Tab no sale del diálogo (foco atrapado), o el fondo
  está inerte (`inert`, o `<dialog>` con `showModal()`).
- Escape lo cierra.
- Al cerrar, el foco vuelve al elemento que lo abrió.

## Menús, pestañas y widgets compuestos
- Menú y lista personalizada: flechas para moverse, Escape para cerrar,
  Tab para salir.
- Pestañas: flechas entre pestañas, solo la activa está en el orden de Tab
  (roving tabindex).
- Los menús que se abren con hover también se abren con foco o teclado.

## Trampas y pérdida de foco
- Siempre hay forma de salir del componente con el teclado.
- Si se elimina o se oculta el elemento con foco, el foco se mueve a un
  lugar lógico.
- Los enlaces de salto ("Saltar al contenido") existen en páginas con
  navegación larga.
