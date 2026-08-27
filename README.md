# Tejas Fantini — Sitio web

Sitio multipágina para **Tejas Fantini** (Juan Fernando Fantini y Cía SRL), fábrica de tejas coloniales cerámicas y celosías en Colonia Caroya, Córdoba.

Reemplaza el WordPress anterior por un sitio estático/SSR en Next.js (sin panel público ni base de datos expuesta), pensado para recibir el branding final cambiando pocos tokens y para migrar de dominio conservando el posicionamiento SEO.

## Stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript** estricto
- **Tailwind v4** (tokens de diseño en `src/app/globals.css`)
- Deploy en **Vercel**
- Formulario → **Google Apps Script → Google Sheets** (sin base de datos propia)

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:3200
npm run build    # build de producción
npm run lint
```

## Variables de entorno

Copiá `.env.example` a `.env.local` y completá. Nunca commitear valores reales (`.env*` está en `.gitignore`).

| Variable | Dónde | Descripción |
|---|---|---|
| `GOOGLE_SHEETS_CONTACTO_URL` | Servidor (Vercel + local) | URL de la app web de Apps Script que recibe el formulario. Ver `google-apps-script/contacto.gs`. |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Cliente (opcional) | Site key de Cloudflare Turnstile, si se activa el CAPTCHA. |
| `TURNSTILE_SECRET_KEY` | Servidor (opcional) | Secret key de Turnstile. |

Sin `GOOGLE_SHEETS_CONTACTO_URL` el formulario responde un 503 controlado (no rompe).

## Zona de branding (⚠️ importante)

**Todos** los colores, fuentes y escalas viven en un solo bloque `@theme` en
[`src/app/globals.css`](src/app/globals.css), más la pareja tipográfica en
[`src/app/layout.tsx`](src/app/layout.tsx). Los valores actuales son
**placeholders** (paleta blanco/rojo/grises, fuentes Fraunces + Inter).

Cuando llegue el manual de marca, se cambian esos tokens y el sitio entero se
actualiza. **No hardcodear colores ni fuentes fuera de ahí.**

Todo el copy está centralizado en [`src/lib/content.ts`](src/lib/content.ts), con
marcadores `[PENDIENTE]` donde faltan datos reales (ver `BRIEF-CLIENTE.md`).

## Estructura

```
src/
  app/            # rutas (App Router), globals.css, sitemap/robots, api/contacto
  components/     # Header, Footer, Button, Section, Card, ImagePlaceholder,
                  # CollectionGrid, Accordion, Reveal, ContactForm, WhatsAppFloat, JsonLd
  lib/            # content.ts (copy), site.ts (datos), forms.ts + rate-limit.ts (form)
google-apps-script/
  contacto.gs     # webhook del formulario (pegar en Google Apps Script)
```

Rutas: `/` · `/nosotros` · `/productos` · `/productos/tejas` · `/productos/celosias` · `/contacto`.
Los slugs son estables: son el destino de los redirects 301 de la migración.

## Seguridad

- Cabeceras HTTP (CSP, HSTS, X-Frame-Options, etc.) en `next.config.ts`.
- Formulario endurecido: validación server-side, honeypot, rate-limit por IP, tiempo mínimo de completado. Turnstile preparado y desactivado.
- Secretos solo por variables de entorno; nada sensible en el repo.
