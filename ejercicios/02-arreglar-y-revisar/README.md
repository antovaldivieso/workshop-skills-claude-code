# Ejercicio 2. Arréglalo y vuelve a revisar

**Objetivo:** usar la skill para verificar un arreglo, no solo para diagnosticar.
**Tiempo:** 4 minutos.
**Requisito:** haber hecho el ejercicio 1 en la misma sesión.

## Enunciado
1. Pide:

   > Aplica las correcciones críticas

2. Vuelve a preguntar:

   > ¿Ahora sí es accesible?

3. Abre `ejemplos/boton-div.html` en el navegador y prueba con Tab, Enter y Espacio.

---

## Solución

- Los `div`/`span` pasan a `<button type="button">`, con `aria-pressed` en la
  estrella y un nombre accesible (por ejemplo `aria-label="Favorito"`).
- La segunda revisión debe decir qué hallazgos quedaron resueltos y dar un
  veredicto con menos críticos (idealmente 0). Seguirá apareciendo el contraste
  del estado activo (Medio), porque no era un arreglo crítico.
- En el navegador, Tab llega a ambos controles y Enter/Espacio los activan.
- Si falta tiempo, corrige solo el botón "Comprar".
- Una revisión estática no sustituye probar con un lector de pantalla.
