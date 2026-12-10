# 03 · Sistema de marca — Piola (H0)

Estado: v0.1 · Nombre elegido por el usuario: **Piola**. Verificaciones pendientes: INDECOPI (clases 9, 35, 42), dominios y usuarios en redes.

## Concepto
Piola es la cuerda fina de obra; «qué piola» es «qué bien hecho». El logo es **una sola cuerda** de trazo parejo (6 u, extremos redondos) que dibuja la «p» y termina en un **nodo limón**: el punto donde la señal llega a la cámara. Tagline: **«Todo bien tendido.»**

## Dónde vive cada cosa
| Qué | Archivo |
|---|---|
| Tokens (color, tipografía, radios, sombras, movimiento, degradados, patrones) — única fuente de verdad | `src/brand/tokens.css` |
| Geometría del logo (una sola, SVG como texto) | `src/brand/logo-defs.ts` |
| Componente `<Logo variant tone animated />` | `src/brand/Logo.tsx` |
| Pares de contraste obligatorios + función WCAG | `src/brand/contrast.ts` |
| Voz, microcopy, significados de color | `src/brand/content.ts` |
| Guía navegable | ruta `/marca` (`src/routes/Marca.tsx`) |
| Exportar SVG/PNG a `public/brand/` | `npm run marca:assets` |
| Validar contraste AA en consola | `npm run marca:contraste` |

## Decisiones
- **Color**: tinta (confianza técnica) · mar (conexión activa) · limón (lo que hay que ver; nunca como texto sobre claro) · papel (fondo cálido a pleno sol) · ají (por vencer) · coral (error) · selva (listo). Los componentes usan solo tokens **semánticos** (`bg`, `text`, `primary`…); los primitivos viven únicamente en `tokens.css` (`@theme static`).
- **Contraste**: 23 pares × 2 temas validados (texto principal AAA, secundario ≥ 4,5:1, bordes y foco ≥ 3:1). La página `/marca` los recalcula en vivo.
- **Tipografía** (libres, OFL, autoalojadas con Fontsource): Bricolage Grotesque (títulos) · Figtree (texto y cifras tabulares, cero normal sin raya).
- **Lenguaje visual**: íconos lucide a 1,75 px con un nodo limón; patrones «cordel» y «nodos»; radios 6/10/16/24/32; sombras en 4 capas teñidas de tinta + glow; vidrio solo para lo que flota.
- **Movimiento**: 4 curvas (asentar, salir, mover, rebote) y 5 duraciones (90–700 ms); `prefers-reduced-motion` lo reduce a 1 ms.
- **Voz**: español peruano, de tú, directo y con oficio. Nunca decimos «certifica» (la plataforma ayuda a organizar, no certifica cumplimiento).

## Aplicaciones entregadas (`public/brand/`)
`piola-principal.svg`, `piola-horizontal.svg`, `piola-icono.svg`, `piola-mono-claro.svg`, `piola-mono-oscuro.svg`, `favicon.svg`, `avatar-1024.png`, `og-1200x630.png`, `apple-touch-icon-180.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`. Encabezado de PDF (maqueta con el logo del instalador, white-label) y firma de correo (HTML con tablas) en `/marca`.

## Verificación hecha
`tsc` y `vite build` limpios · axe-core (WCAG 2.0–2.2 A/AA + buenas prácticas) sin violaciones en claro, oscuro y móvil (390 px) · sin desborde horizontal · sin errores de consola.
