# Checklist: contraste y color

## Umbrales (WCAG 2.x, nivel AA)
- Texto normal: al menos **4.5:1**.
- Texto grande (≥ 24 px, o ≥ 18.66 px en negrita): al menos **3:1**.
- Componentes de interfaz y gráficos con significado (borde de un campo,
  icono, indicador de foco): al menos **3:1** contra los colores adyacentes.
- El texto decorativo, los elementos deshabilitados y los logotipos están
  exentos.

## Qué revisar
- Texto gris claro sobre blanco (patrón frecuente de falla: `#999` sobre
  `#fff` ronda 2.8:1).
- Texto sobre imágenes o degradados: se evalúa el peor punto.
- Estados `:hover`, `:focus`, `:active` y deshabilitado, cada uno por separado.
- Modo oscuro, si existe.
- Placeholders: también cuentan como texto.
- La información no depende solo del color (errores, estados, gráficos):
  añade texto, icono o patrón.
- Los enlaces dentro de párrafos se distinguen por algo más que el color
  (por ejemplo, subrayado).

## Cómo calcularlo
Luminancia relativa de cada color sRGB:

    canal = valor/255
    lineal = canal <= 0.03928 ? canal/12.92 : ((canal+0.055)/1.055) ** 2.4
    L = 0.2126*R + 0.7152*G + 0.0722*B
    contraste = (L_claro + 0.05) / (L_oscuro + 0.05)

Si los colores vienen de variables CSS o del tema y no puedes resolverlos,
marca el punto como "no verificado".
