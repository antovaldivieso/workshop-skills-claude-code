# Checklist: roles, etiquetas y ARIA

## Regla base
- Si existe un elemento HTML nativo (`button`, `a`, `input`, `select`,
  `dialog`, `details`), úsalo en lugar de `role` + ARIA.
- Sin ARIA es mejor que mal ARIA: un rol incorrecto empeora la experiencia.

## Nombre accesible
- Cada control tiene nombre: texto visible, `<label>`, `aria-labelledby`
  o `aria-label`.
- Botones con solo icono: añade `aria-label` (o texto oculto visualmente)
  y marca el icono decorativo con `aria-hidden="true"`.
- El nombre accesible contiene el texto visible del control.
- Los campos usan `<label for>`; el `placeholder` no es una etiqueta.

## Roles válidos y completos
- `role="tablist"` → hijos `role="tab"`, cada uno con `aria-selected` y
  `aria-controls`; los paneles con `role="tabpanel"`.
- `role="menu"` → hijos `menuitem`. No uses `menu` para navegación de sitio.
- `role="dialog"` → `aria-modal="true"` y `aria-labelledby` con el título.
- `role="listbox"`, `combobox`, `tree`, etc. exigen un patrón completo de
  teclado; si no se implementa, usa elementos nativos.
- No pongas roles que contradigan lo nativo (`role="button"` en `<a href>`,
  `role="heading"` en un `<button>`).

## Estados
- Se actualizan junto con la interfaz: `aria-expanded`, `aria-pressed`,
  `aria-checked`, `aria-selected`, `aria-current`, `aria-disabled`.
- Los valores son cadenas `"true"` / `"false"`, no booleanos vacíos.
- Un campo con error usa `aria-invalid="true"` y `aria-describedby` apuntando
  al mensaje.

## Referencias
- Los `id` usados en `aria-labelledby`, `aria-describedby` y `aria-controls`
  existen en el DOM y son únicos.
- No se oculta con `aria-hidden="true"` un elemento que contiene controles
  enfocables.

## Anuncios dinámicos
- Errores y avisos urgentes: `role="alert"`.
- Estados y confirmaciones: `role="status"` o `aria-live="polite"`.
- La región `aria-live` existe en el DOM antes de que cambie su contenido.
