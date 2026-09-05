# Pendiente: tipografía de títulos (Degular → General Sans)

## Qué pasó

El manual de marca especifica **Degular** para títulos, pero los únicos
archivos que tenemos (`Recursos/Fuentes/DegularDemo-*.otf`, y el ZIP más
completo que pasó Francisco después) son cortes **demo/trial** de la
fundición. Confirmado con inspección directa de la tabla `cmap` de esos
`.otf`: **no incluyen ningún glyph acentuado** (á, é, í, ó, ú, ñ, ü, ¿, ¡).
Por eso los títulos con tildes/ñ se veían con una tipografía distinta en
esas letras sueltas (el navegador cae al fallback).

## Qué se hizo (2026-09-05)

Mientras se resuelve la licencia, se reemplazó Degular por **General Sans**
(Fontshare, licencia libre para uso comercial, sin costo) en el slot de
`font-display` / títulos:

- `src/app/fonts/GeneralSans-{Regular,Medium,Semibold}.woff2` (nuevos)
- `src/app/layout.tsx` — `fontHeading` carga estos archivos, variable CSS
  `--font-heading`
- `src/app/globals.css` — `--font-display` apunta a `--font-heading`
- Los `DegularDemo-*.otf` originales **se dejaron** en `src/app/fonts/` y
  en `Recursos/Fuentes/` sin usar, por si se resuelve la licencia y hay
  que volver atrás.
- PP Fraktion Mono y PP Telegraf (cuerpo de texto, kickers, nav, CTA)
  **no cambiaron** — esos sí traen todos los acentos.

Se verificó con un chequeo de `cmap` que General Sans sí trae los glyphs
acentuados completos antes de adoptarlo.

## Qué falta resolver con Jere

1. **¿Tienen (o van a comprar) la licencia retail completa de Degular?**
   Si la consiguen, es un cambio de un solo lugar (`layout.tsx` +
   `globals.css`, mismo patrón que General Sans) volver a Degular.
2. Si no van a comprar la licencia: **¿General Sans queda como definitiva,
   o prefieren evaluar otra alternativa libre** (Switzer, Cabinet Grotesk,
   Manrope — todas con acentos completos)?
3. Confirmar que el cambio visual de Degular a General Sans en los
   títulos es aceptable para la identidad ("Materia y Diseño"), ya que
   las proporciones y el carácter de la letra no son idénticos.
