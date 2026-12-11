# 03 · Sistema de marca — Piola (H0)

Estado: v0.2 · Nombre elegido por el usuario: **Piola**. Logo elegido: **«el ojo»** (ronda 9, opción 3). Paleta elegida: **«Grafito y naranja seguridad»** (ronda 10, opción 2). Verificaciones pendientes: INDECOPI (clases 9, 35, 42), dominios, usuarios en redes y que el símbolo sea original (dos círculos que se cruzan es una forma muy común; conviene una búsqueda de similitud antes de registrar).

## Regla de oro: solo fondos claros
La plataforma web **no tiene modo oscuro ni fondos oscuros**. Se eliminaron el interruptor de tema, el bloque `[data-theme="dark"]` y las superficies invertidas. El grafito es texto, trazo y lente del logo; el naranja es relleno de botón y marca; el fondo es siempre papel.

## Concepto
Dos anillos —el trabajo en campo y el control en oficina— se cruzan; donde se cruzan nace una **lente** con un **punto REC** en el centro. «Todo a la vista» es lo que ve el cliente en su pantalla y lo que ve el instalador en la suya. «Piola», en el Perú, es «bien hecho y sin vueltas». Tagline: **«Todo a la vista.»**

## Dónde vive cada cosa
| Qué | Archivo |
|---|---|
| Tokens (color, tipografía, radios, sombras, movimiento, degradados, patrones) — única fuente de verdad | `src/brand/tokens.css` |
| Geometría del logo (una sola, SVG como texto) | `src/brand/logo-defs.ts` |
| Palabra «piola» convertida a trazos (Inter Tight 700) | `scripts/wordmark-paths.py` (ya pegada en `logo-defs.ts`) |
| Componente `<Logo variant tone animated />` | `src/brand/Logo.tsx` |
| Pares de contraste obligatorios + función WCAG | `src/brand/contrast.ts` |
| Voz, microcopy, significados de color | `src/brand/content.ts` |
| Guía navegable | ruta `/marca` (`src/routes/Marca.tsx`) |
| Exportar SVG/PNG a `public/brand/` | `npm run marca:assets` |
| Validar contraste AA en consola | `npm run marca:contraste` |
| Exploraciones de logo y paletas (histórico) | `docs/exploraciones/` |

## Decisiones
- **Color**: grafito `#1c1f24` (oficio) · naranja seguridad `#ff6a13` (la acción) · ámbar `#ffc247` (punto REC, lo que vence) · papel `#f5f4f1` (todos los fondos) · rojo (error) · selva (listo). Los componentes usan solo tokens **semánticos** (`bg`, `text`, `primary`…); los primitivos viven únicamente en `tokens.css` (`@theme static`).
- **El naranja nunca es texto sobre claro** (2,6:1). Es relleno de botón con texto grafito (5,8:1) y gráfico. Los enlaces y acentos de texto usan naranja 700 `#a63b05` (5,9:1 sobre el fondo); los avisos, ámbar 700.
- **Contraste**: 23 pares validados (texto principal AAA, secundario ≥ 4,5:1, bordes y foco ≥ 3:1). La página `/marca` los recalcula en vivo.
- **Tipografía** (libres, OFL, autoalojadas con Fontsource): Inter Tight 700 (títulos y logotipo) · Figtree (texto y cifras tabulares, cero normal sin raya).
- **Lenguaje visual**: íconos lucide a 1,75 px con un punto naranja (como el punto REC); patrones «anillos» y «nodos»; radios 6/10/16/24/32; sombras en 4 capas teñidas de grafito + glow naranja; vidrio claro solo para lo que flota.
- **Movimiento**: 4 curvas (asentar, salir, mover, rebote) y 5 duraciones (90–700 ms); `prefers-reduced-motion` lo reduce a 1 ms. El logo animado dibuja los anillos, llena la lente y enciende el punto REC.
- **Voz**: español peruano, de tú, directo y con oficio. Nunca decimos «certifica» (la plataforma ayuda a organizar, no certifica cumplimiento).

## Aplicaciones entregadas (`public/brand/`)
`piola-horizontal.svg`, `piola-principal.svg` (vertical), `piola-simbolo.svg`, `piola-icono.svg`, `piola-mono-grafito.svg`, `piola-mono-blanco.svg` (solo sobre naranja o color), `favicon.svg`, `avatar-1024.png`, `og-1200x630.png`, `apple-touch-icon-180.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`. Encabezado de PDF (maqueta con el logo del instalador, white-label) y firma de correo (HTML con tablas) en `/marca`.

## Verificación hecha
`tsc` y `vite build` (normal y estático) limpios · contraste AA: 23/23 pares · axe-core (WCAG 2.0–2.2 A/AA) sin violaciones en escritorio y móvil (390 px) · sin desborde horizontal · sin errores de consola.
