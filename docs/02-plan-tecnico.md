# Plan técnico del MVP — arquitectura, tablas y pantallas

> Estado: **borrador para tu aprobación**. El nombre y la marca salen de la Fase 0 (`01-estrategia-y-naming.md`); aquí uso `{Marca}` como marcador. Nada de esto se programa hasta que lo apruebes.

---

## 0. Alcance y honestidad

El MVP que pides tiene 10 módulos más extras, marca completa, landing de nivel premium, PWA offline y RLS. Es grande. Propongo **construirlo en hitos desplegables** (sección 9) y que tú revises al cierre de cada uno. El orden prioriza lo que vende: primero el valor (cotizar, ordenar, cobrar lo recurrente), luego el diferenciador (Kit Ley 29733) y al final el pulido.

---

## 1. Stack

| Capa | Elección | Por qué |
|---|---|---|
| UI | **React 19 + TypeScript + Vite** | Pedido. Rápido y con code-splitting por ruta. |
| Estilos | **Tailwind CSS v4** con tokens en `@theme` (variables CSS) | Pedido: ningún color suelto. Los tokens son la única fuente de verdad. |
| Componentes | **Radix UI** (primitivas accesibles) + componentes propios estilo shadcn | Foco, teclado y ARIA resueltos; el aspecto es 100 % de la marca. |
| Rutas | React Router (carga diferida por ruta) | Transiciones entre vistas con `View Transitions API` cuando exista, fallback con `motion`. |
| Datos | **TanStack Query** + `supabase-js` | Caché, reintentos, mutaciones en cola para offline. |
| Formularios | React Hook Form + **Zod** | Validación compartida y mensajes en español. |
| Animación | **`motion`** (+ CSS scroll-driven en la landing) | Respeta `prefers-reduced-motion`. |
| PWA | **vite-plugin-pwa** (Workbox) + **idb-keyval** | Shell precacheado, cola offline en IndexedDB. |
| PDF | **@react-pdf/renderer** (carga diferida) | Se genera en el dispositivo, funciona sin internet, con logo y colores del instalador. |
| Firma | `signature_pad` | Firma táctil a PNG. |
| Backend | **Supabase**: Auth, Postgres con RLS, Storage, `pg_cron` | Pedido. |
| Pruebas | Vitest (lógica), pruebas SQL de RLS, Playwright (móvil) + axe (accesibilidad) | Lo crítico es el dinero, los permisos y la accesibilidad. |
| Despliegue | Vercel o Cloudflare Pages (README cubre ambos) | Estático + Supabase. |

**Modo demo sin Supabase** *(recomendado)*: con `VITE_DEMO=1` la app usa un cliente en memoria (IndexedDB) con datos ficticios, igual a la API real. Sirve para que pruebes en 1 minuto, para las capturas y para el onboarding. Cuesta ~15 % más de trabajo en la capa de datos. **Dime si lo quieres.**

---

## 2. Arquitectura

```
┌────────────── PWA (React) ──────────────┐        ┌──────────── Supabase ────────────┐
│  Shell precacheado (Workbox)            │        │  Auth  (correo + contraseña)      │
│  UI → hooks TanStack Query              │ HTTPS  │  Postgres  + RLS por company_id   │
│  Cola offline (IndexedDB):              │◄──────►│  Storage:  evidence · documents   │
│   · mutaciones  · fotos  · firmas       │        │            · branding             │
│  PDF en el dispositivo                  │        │  pg_cron: visitas y cuotas        │
│  Cifrado local de credenciales (AES-GCM)│        │  Triggers: bitácora, numeración   │
└─────────────────────────────────────────┘        └───────────────────────────────────┘
```

### Multiempresa y permisos (RLS)
- Toda tabla de negocio lleva `company_id`.
- Dos funciones `security definer` y `stable`: `auth_company()` y `auth_role()` leen el perfil del usuario. Las políticas las usan; no se confía en nada que mande el cliente.
- **Matriz de acceso**

| Recurso | Dueño | Administrativo | Técnico |
|---|---|---|---|
| Empresa, plan, usuarios | ✅ | ver | — |
| Clientes y sedes | ✅ | ✅ | solo los de **sus** órdenes, sin datos de facturación |
| Catálogo | ✅ | ✅ | ve nombre y unidad, **no costo ni margen** |
| Cotizaciones, contratos, cuotas | ✅ | ✅ | — |
| Órdenes de trabajo | ✅ | ✅ | **solo las asignadas a él**; puede cambiar estado, checklist, fotos y notas, no reasignar |
| Actas | ✅ | ✅ | crea y firma las de sus órdenes |
| Inventario de equipos | ✅ | ✅ | ve y registra equipos de las sedes de sus órdenes |
| Kit Ley 29733 | ✅ | ✅ | — |
| Bitácora de cambios | ✅ | ver | — |

- Restricción de columnas del técnico con un trigger (`BEFORE UPDATE`) además de las políticas.
- **Bitácora:** un trigger genérico escribe en `audit_log` (quién, qué tabla, qué fila, antes/después). La tabla es de solo inserción: no hay políticas de update ni delete.
- **Storage:** rutas `{company_id}/{entidad}/{id}/…`; políticas por prefijo de empresa. Logos públicos; evidencias y PDFs privados con URL firmada.
- **Documentos firmados inmutables:** acta firmada guarda hash SHA-256 del contenido y un trigger impide editarla.

### Credenciales de equipos (no texto plano)
Por defecto **no se guardan contraseñas**. Si el dueño activa la **bóveda**, la contraseña se cifra **en el navegador** con AES-GCM usando una clave derivada (PBKDF2) de una frase que solo conoce la empresa; Postgres solo ve texto cifrado. La frase vive en memoria durante la sesión. Si se pierde, no se recupera (se avisa claro). Si no quieres esta complejidad, la alternativa es solo un campo "contraseña entregada al cliente: sí/no".

### Offline para el técnico
- **Disponible sin señal:** mis órdenes del día y de mañana, checklist, fotos, firma, notas, cambio de estado, registro de equipos.
- **Cola:** cada acción se guarda en IndexedDB con un `client_uuid` (idempotente) y se envía al volver la señal; en iOS (sin Background Sync) al abrir o enfocar la app.
- **Fotos:** se comprimen en el dispositivo, se suben en segundo plano, hay indicador "pendiente de subir".
- **Conflictos:** última escritura gana por campo, salvo el estado de la orden, que sigue una máquina de estados (no se puede retroceder a algo ya completado). Si hay choque se muestra un aviso, no se pierde nada.
- **Cotizaciones y contratos** son de oficina: solo lectura offline.

### Dinero e IGV
- Montos en `numeric(12,2)`; en TypeScript, aritmética en céntimos enteros. IGV 18 % configurable (se guarda la tasa usada en cada cotización).
- Redondeo: línea a 2 decimales, IGV sobre el subtotal. Pruebas unitarias con casos límite.
- **Calculadora de almacenamiento:** `GB/día por cámara = bitrate (Mbps) × 10,8`. `TB = Σ cámaras × GB/día × días ÷ 1000`, más reserva configurable (RAID/formato, 20 % por defecto) y factor de grabación por movimiento (opcional). Sugiere la combinación de discos comerciales más cercana. Se guarda por sede dentro de la cotización.

### Automatismos (`pg_cron`)
1. **Diario:** genera las órdenes de las visitas que caen en los próximos 60 días (rolling), según contrato.
2. **Diario:** marca cuotas vencidas.
3. **Diario:** actualiza el estado del kit (por renovar a 60 días, vencido).
4. Las alertas de garantía son una vista (`v_garantias_por_vencer`), sin tabla duplicada.

---

## 3. Modelo de datos

Convención: `id uuid`, `company_id`, `created_at`, `updated_at`, `created_by`. Soft delete (`deleted_at`) donde importa. Numeración atómica por empresa/año (`document_counters` + `next_doc_number()`).

**Empresa y acceso**
`companies` (razón social, RUC, logo, acento de marca *del set de tokens*, tasa IGV, vigencia de cotización, condiciones) · `plans` (global) · `profiles` (rol: `owner|admin|technician`) · `invitations` · `audit_log` · `document_counters` · `notifications`

**Clientes y sedes**
`clients` (persona/empresa, RUC/DNI/CE, contacto, WhatsApp) · `client_contacts` · `sites` (dirección, ubigeo, coordenadas, notas de acceso)

**Catálogo**
`catalog_items` (producto/servicio/mano de obra, marca, unidad, **costo**, **precio**, margen derivado, meses de garantía, ¿requiere serie?)

**Cotizador**
`quotes` (estado `draft|sent|accepted|rejected|expired`, tasa IGV usada, subtotal, IGV, total, `public_token` para enlace de aceptación) · `quote_sites` (lista de materiales por sede) · `quote_lines` (cantidad, costo y precio congelados) · `storage_calcs`

**Órdenes y actas**
`checklist_templates` · `work_orders` (tipo `instalacion|mantenimiento|reparacion`, estado `pendiente|programada|en_curso|completada|cancelada`, asignado, ventana horaria, vínculo a cotización/contrato) · `work_order_checklist_items` · `work_order_photos` (`antes|durante|despues`) · `work_order_materials` · `delivery_acts` (firmas PNG, firmante, hash, PDF, bloqueado)

**Inventario**
`equipment` (sede, tipo, marca, modelo, serie, MAC, IP, ubicación dentro de la sede, fecha de instalación, meses de garantía, `warranty_until`, estado, orden de instalación, credencial cifrada opcional)

**Contratos recurrentes**
`maintenance_contracts` (frecuencia, vigencia, precio por cuota, facturación, renovación automática) · `contract_sites` · `contract_visits` (cada visita planificada ↔ su orden) · `contract_installments` (**estado de cobro por cuota**: `pendiente|pagada|vencida|anulada`, fecha y medio de pago, referencia, comprobante)

**Seguimiento comercial**
`follow_ups` (renovación de garantía, cotización pendiente, cuota vencida; estado y responsable)

**Kit Ley 29733**
`compliance_kits` (por sede; estado `borrador|emitido|por_renovar|vencido`, versión, vigencia anual, respuestas del asistente) · `compliance_documents` (cartel, política, registro de conservación, procedimiento ARCO, lista de verificación; versión y PDF) · `compliance_checklist_items` · `compliance_reviews` (renovación anual) · `retention_log` (comprobaciones periódicas del plazo de conservación) · `legal_acknowledgements` (quién aceptó el aviso de "revisar con abogado" y cuándo)

---

## 4. Pantallas

**Navegación:** en móvil, barra flotante inferior con 4 destinos + botón "+" de acción rápida. En escritorio, riel lateral flotante colapsable y paleta de comandos (`Ctrl/⌘ K`). El técnico ve una navegación mínima: **Hoy · Mis órdenes · Equipos · Yo**.

**Públicas**
1. Landing (historia de marca, calculadora de almacenamiento jugable, demo)
2. Precios
3. Ingresar / Registro / Recuperar clave
4. `/c/:token` — cotización o acta para el cliente final (ver, aceptar, descargar)
5. `/marca` — mini brand guide navegable

**Onboarding (3 pasos, primer valor < 5 min)**
1. Tu empresa: nombre, RUC, logo, color de acento
2. Tu primer cliente y su sede (o cargar datos de ejemplo)
3. Primer valor: "Tu primera cotización lista en PDF con tu marca" o "Tu primer Kit Ley 29733"

**Instalador (oficina)**
6. **Panel** (bento): ingresos recurrentes del mes, visitas de la semana, garantías por vencer, cotizaciones pendientes, sedes sin kit
7. Agenda semanal
8. Clientes (lista, detalle con sedes, equipos, órdenes, contratos y kit)
9. Sede (equipos, órdenes, contrato, kit, calculadora)
10. Catálogo (lista, ficha, margen en vivo)
11. Cotizaciones (lista, editor por sede, calculadora de almacenamiento, vista previa PDF, compartir por WhatsApp)
12. Órdenes (lista y tablero, detalle, asignación)
13. Actas (lista, detalle, PDF)
14. Inventario (global, búsqueda por serie, ficha de equipo)
15. Contratos (lista, detalle con visitas y cuotas)
16. Cobranza (cuotas por cobrar y vencidas, marcar pagada)
17. Garantías (por vencer; "ofrecer renovación" crea cotización prellenada)
18. **Kit Ley 29733** (lista por sede con estado; asistente de 5 pasos; documentos con PDF en marca blanca; lista de verificación; renovación anual)
19. Equipo (usuarios, invitaciones, roles)
20. Ajustes (empresa, marca, numeración, IGV, plantillas de checklist, plan)
21. Bitácora de cambios
22. Centro de ayuda y atajos

**Técnico (móvil)**
23. **Hoy** (mis órdenes ordenadas, estado offline visible)
24. Orden: resumen → checklist → fotos antes/después → materiales → cierre
25. Acta con firma del cliente
26. Registrar equipo (escaneo de serie por cámara si el navegador lo permite, o ingreso manual)
27. Perfil

**Estados completos en todas:** carga (skeletons), vacío (ilustración + acción), error (lenguaje humano + salida), éxito (confirmación con siguiente paso).

---

## 5. Kit Ley 29733 de videovigilancia

**Asistente de 5 pasos por sede:** (1) titular y responsable, (2) cámaras y zonas (¿hay audio?), (3) finalidad y plazo de conservación, (4) ARCO y contacto, (5) revisión y emisión.

**Genera:** cartel de zona videovigilada (A4/A3), política de videovigilancia, registro del plazo de conservación, procedimiento ARCO y lista de verificación con **renovación anual**. Todo en **marca blanca** (logo y colores del instalador, sin marca de la plataforma en planes Taller y Cuadrilla).

**Reglas innegociables**
- Aviso visible en el asistente, en cada documento y en el PDF: *"Plantilla referencial. Debe ser revisada por un abogado especialista en protección de datos personales antes de entregarla a clientes."*
- Antes de descargar, el usuario acepta el aviso (se guarda quién y cuándo).
- **Nunca** "certifica", "garantiza cumplimiento" ni "homologa". El lenguaje es *asistente*, *plantilla*, *lista de verificación*.
- Los textos legales viven en plantillas editables y versionadas; las cifras (plazos, tipos de cartel) son **parámetros**, no valores fijos. **Antes de redactar las plantillas contrasto el DS 016-2024-JUS y la directiva de videovigilancia vigente de la autoridad de datos personales**, y marco lo que quede por validar con abogado.

---

## 6. Planes (los defino yo; hipótesis a validar)

Precios en S/ **más IGV**. Prueba de 14 días sin tarjeta. **Sin pasarela de pago en el MVP:** el cobro es manual (transferencia, Yape o Plin); los límites se aplican igual dentro de la app.

| | **Arranque** | **Taller** | **Cuadrilla** |
|---|---|---|---|
| Precio / mes | S/ 69 | S/ 149 | S/ 349 |
| Usuarios | hasta 3 | hasta 10 | hasta 25 (extra S/ 12 c/u) |
| Sedes activas | 25 | 100 | ilimitadas |
| Cotizador, órdenes, actas, inventario | ✅ | ✅ | ✅ |
| Contratos recurrentes y cobranza | — | ✅ | ✅ |
| Kits Ley 29733 activos | 3 | 40 | ilimitados |
| Marca blanca en PDFs y kit | marca discreta "Hecho con {Marca}" | ✅ sin marca de la plataforma | ✅ |
| Bitácora | 90 días | 12 meses | 24 meses |
| Soporte | correo | correo + WhatsApp | prioritario |

Pago anual: 2 meses de regalo. *Ejemplo de retorno:* 3 contratos de S/ 80/mes ya cubren el plan Taller.

---

## 7. Diseño y experiencia (se concreta con la marca)

- **Estilo:** *minimalismo premium técnico* como base, con **glassmorphism sutil solo en superficies flotantes** (navegación, hojas inferiores, menús) y **bento asimétrico** en el panel. Se justifica con la marca elegida en la Fase 0.
- **Landing de nivel Awwwards** (con cuidado de rendimiento móvil): tipografía editorial grande, un motivo de línea continua ("el cable que une todo") que se dibuja con el scroll, secciones con ritmo asimétrico, la calculadora de almacenamiento jugable como momento "wow", prueba de producto real (no mockups genéricos) y cierre con precios.
- **Movimiento:** 120–200 ms en microinteracciones, 280–420 ms en transiciones de vista, curvas con propósito (entrada suave, salida más rápida), contadores animados en el panel. Todo se apaga con `prefers-reduced-motion`.
- **Accesibilidad primero:** contraste AA (validado con script y mostrado en `/marca`), foco visible, teclado completo, etiquetas reales, objetivos táctiles ≥ 44 px, claro/oscuro.
- **Copy:** español peruano natural, sin comentarios técnicos en la interfaz.
- **Íconos:** set propio para el rubro (domo, bala, NVR, switch, cable, disco…) + trazo uniforme para los genéricos.

---

## 8. Estructura del repositorio

```
/                      README.md, .env.example
/docs                  estrategia, plan, decisiones
/supabase
  /migrations          esquema, RLS, triggers, cron
  /seed.sql            datos ficticios (empresa "demo", marcada)
  /tests               pruebas SQL de permisos
/src
  /brand               tokens.css, logos SVG, íconos
  /design              componentes base accesibles
  /features            clientes, catalogo, cotizador, ordenes, actas,
                       inventario, contratos, garantias, kit-ley, panel
  /lib                 dinero/IGV, almacenamiento, offline, pdf, cifrado
  /routes  /i18n  /demo
/tests                 e2e (Playwright + axe)
```

---

## 9. Hitos (cada uno se despliega y se revisa)

| Hito | Contenido |
|---|---|
| **H0 · Marca** | Logos SVG (principal, horizontal, ícono, monocromo, favicon), paleta con contraste AA, tipografía, voz, lenguaje visual, aplicaciones (avatar, OG, encabezado PDF, firma de correo), `tokens.css`, `/marca`. |
| **H1 · Fundaciones** | Proyecto, PWA, shell y navegación, auth, onboarding, migraciones + RLS + bitácora + seed, modo demo. |
| **H2 · Clientes, sedes y catálogo** | Módulos 1 y 2. |
| **H3 · Cotizador** | Módulo 3 completo: listas por sede, IGV, PDF con marca, calculadora de almacenamiento, enlace público. |
| **H4 · Órdenes y técnico móvil** | Módulo 4 con offline, fotos y checklist. |
| **H5 · Actas e inventario** | Módulos 5 y 6, firma, hash, bóveda de credenciales. |
| **H6 · Contratos, cobranza y garantías** | Módulos 7 y 8, `pg_cron`. |
| **H7 · Kit Ley 29733** | Módulo 9 (diferenciador). |
| **H8 · Panel, landing y ayuda** | Módulo 10 + landing + ayuda contextual. |
| **H9 · Calidad y entrega** | Accesibilidad (axe), Lighthouse, pruebas de RLS, README de ejecución y despliegue, lista de la versión 2. |

---

## 10. Módulos extra que propongo (el "11")

**Dentro del MVP (baratos y de alto valor):**
- **Enlace público de cotización/acta** para el cliente (ver y aceptar), con botón de WhatsApp.
- **Centro de seguimientos:** cotizaciones sin respuesta, garantías por ofrecer, cuotas vencidas en una sola lista.
- **Agenda semanal** del equipo.
- **Cobranza** consolidada (ya incluida en 16).

**Versión 2 (lo dejo documentado):** pasarela de pagos y facturación electrónica SUNAT, recordatorios automáticos por WhatsApp/correo, rentabilidad por obra, stock por camioneta, bitácora ARCO completa, portal del cliente con sesión, integración con marcas de DVR/NVR, multiempresa por usuario, app nativa.

---

## 11. Decisiones que necesito de ti

1. **Nombre** (Fase 0): elige finalista.
2. **Modo demo sin Supabase:** ¿sí? (lo recomiendo).
3. **Bóveda de credenciales cifrada** o solo "contraseña entregada: sí/no".
4. **Planes y precios** de la sección 6: ¿los ajusto?
5. **Despliegue:** ¿Vercel, Cloudflare Pages u otro? ¿Tienes ya un proyecto de Supabase o creo las migraciones y tú lo conectas?
6. **Alcance de la landing:** ¿la dejo para el hito H8 (recomendado) o la adelanto como primera entrega visible?

## 12. Riesgos que ya veo

- **Legal:** las plantillas del kit son el punto más delicado; por eso parámetros editables, aviso visible y cero lenguaje de certificación.
- **Offline en iOS:** sin Background Sync; la cola se vacía al abrir la app. Se avisa al técnico.
- **Alcance:** el MVP es amplio; los hitos permiten recortar sin romper.
- **Marca:** el nombre elegido debe pasar la búsqueda en INDECOPI y dominios antes de invertir en identidad impresa.


---

## Actualización (tras H0)
- **Nombre**: Piola (ver `docs/03-marca.md`).
- **Cotizaciones al cliente**: enlace mágico `/c/:token` sin login + PDF con QR. El cliente acepta, rechaza o deja observaciones **por línea**, con versionado; todo queda registrado como *constancia de aceptación* (no es firma digital Ley 27269).
- **Supuestos vigentes** (hasta que el usuario diga lo contrario): modo demo sin Supabase, bóveda de credenciales cifrada en el navegador, despliegue en Vercel, landing en H8.
