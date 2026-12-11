/** Contenido de la guía de marca de Piola: voz, significados de color y piezas aplicadas. */

export const TAGLINE = "Todo a la vista.";
export const DESCRIPTOR = "El sistema para quienes instalan cámaras, alarmas y accesos.";

export const CONCEPT = {
  titulo: "Dos anillos, un ojo, todo a la vista",
  texto:
    "Tu trabajo es que el cliente vea: cámaras que graban, alarmas que avisan, accesos que registran. El logo es eso. Dos anillos —el trabajo en campo y el control en oficina— se cruzan, y donde se cruzan nace una lente con un punto de grabación en el centro. Y «piola», en el Perú, es decir que algo está bien hecho y sin vueltas.",
};

export interface Familia {
  id: string;
  nombre: string;
  rol: string;
  significado: string;
  pasos: readonly string[];
}

export const FAMILIAS: readonly Familia[] = [
  {
    id: "grafito",
    nombre: "Grafito",
    rol: "Oficio y confianza",
    significado:
      "Gris técnico con un punto de azul. Es el texto, el anillo de control y la lente del logo. Nunca como fondo de pantalla: Piola es de fondos claros.",
    pasos: ["950", "900", "800", "700", "600", "500", "400", "300", "200", "100"],
  },
  {
    id: "naranja",
    nombre: "Naranja seguridad",
    rol: "La acción",
    significado:
      "El naranja de conos y chalecos de obra. Botones principales, el anillo de campo y el fondo del ícono. Como fondo lleva texto grafito (5,8:1); nunca como texto sobre fondo claro: para eso, naranja 700.",
    pasos: ["900", "800", "700", "600", "500", "400", "300", "200", "100", "50"],
  },
  {
    id: "ambar",
    nombre: "Ámbar",
    rol: "Luz de piloto",
    significado:
      "El punto REC del logo y todo lo que está por vencer: garantías, cuotas, kits por renovar. Como texto, ámbar 700.",
    pasos: ["800", "700", "600", "500", "400", "300", "200", "100"],
  },
  {
    id: "papel",
    nombre: "Papel",
    rol: "Todos los fondos",
    significado:
      "Blanco cálido de plano impreso. Los fondos son siempre claros: no encandilan a pleno sol en la azotea y se leen bien en cualquier celular.",
    pasos: ["50", "100", "200", "300", "400", "500", "600"],
  },
];

export const ESTADOS: readonly Familia[] = [
  {
    id: "rojo",
    nombre: "Rojo",
    rol: "Error o peligro",
    significado: "Solo para errores y acciones que no se pueden deshacer. Es más frío que el naranja para que nunca se confundan.",
    pasos: ["900", "700", "600", "500", "300", "100"],
  },
  {
    id: "selva",
    nombre: "Selva",
    rol: "Listo",
    significado: "Verde de «terminó bien»: acta firmada, cuota cobrada, kit al día.",
    pasos: ["900", "700", "600", "500", "300", "100"],
  },
];

export const GRADIENTES = [
  {
    token: "--gradient-senal",
    nombre: "Señal",
    uso: "Algo está activo o grabando: cámara en línea, orden en curso, indicadores en vivo.",
  },
  {
    token: "--gradient-calido",
    nombre: "Cálido",
    uso: "Superficies de marca con profundidad: tarjeta de resumen, cabeceras, la imagen para compartir.",
  },
  {
    token: "--gradient-ocaso",
    nombre: "Ocaso",
    uso: "Algo está por vencer: la garantía que cae este mes, la cuota que se atrasa.",
  },
  {
    token: "--gradient-aura",
    nombre: "Aura",
    uso: "Luz suave detrás del héroe y del onboarding. Nunca sobre texto de lectura.",
  },
] as const;

export const TIPOGRAFIA = [
  {
    clase: "font-display",
    nombre: "Inter Tight",
    rol: "Títulos, números grandes y el logotipo",
    detalle: "Grotesca compacta y seria: se lee rápido y rinde con titulares largos. Peso 700, tracking −0,02 em en títulos y −0,035 em en el logotipo.",
    muestra: "Cotiza hoy, instala mañana",
  },
  {
    clase: "font-sans",
    nombre: "Figtree",
    rol: "Texto de lectura e interfaz",
    detalle: "Limpia, redonda y muy legible en celular bajo el sol. Pesos 400 a 700.",
    muestra: "Revisa el checklist antes de salir a la visita.",
  },
  {
    clase: "font-sans cifras",
    nombre: "Figtree · cifras",
    rol: "Cifras, series y códigos",
    detalle: "La misma Figtree con cifras tabulares y cero redondo normal: los montos y los seriales se alinean en columna.",
    muestra: "S/ 12 480,00 · SN 7F3A-0921",
  },
] as const;

export const ESCALA = [
  { token: "text-display", nombre: "Display", uso: "Una vez por pantalla, en la landing", clase: "text-display font-display" },
  { token: "text-h1", nombre: "H1", uso: "Título de pantalla", clase: "text-h1 font-display" },
  { token: "text-h2", nombre: "H2", uso: "Sección", clase: "text-h2 font-display" },
  { token: "text-h3", nombre: "H3", uso: "Tarjeta o bloque", clase: "text-h3 font-display" },
  { token: "text-lead", nombre: "Lead", uso: "Bajada bajo un título", clase: "text-lead" },
  { token: "text-body", nombre: "Cuerpo", uso: "Texto de lectura (16 px mínimo)", clase: "text-body" },
  { token: "text-small", nombre: "Pequeño", uso: "Etiquetas y ayudas", clase: "text-small" },
  { token: "text-micro", nombre: "Micro", uso: "Metadatos, nunca información crítica", clase: "text-micro" },
] as const;

export const TONO = [
  { rasgo: "Cercano, no confianzudo", ejemplo: "Tuteamos. Hablamos como un buen jefe de obra: claro y sin apuro." },
  { rasgo: "Directo", ejemplo: "Una idea por frase. Primero lo que importa, luego el detalle." },
  { rasgo: "Con oficio", ejemplo: "Usamos las palabras de la obra: tendido, visita, acta, garantía." },
] as const;

export const MICROCOPY = [
  { donde: "Estado vacío · Clientes", texto: "Aún no tienes clientes. Agrega el primero y arma su cotización en minutos." },
  { donde: "Éxito · Cotización enviada", texto: "Listo, la cotización salió. Te avisamos apenas la abran." },
  { donde: "Sin internet", texto: "Sin señal, pero sigues en lo tuyo. Guardamos todo y lo subimos cuando vuelvas a tener internet." },
  { donde: "Error genérico", texto: "Algo no cuadró de nuestro lado. Tu trabajo está a salvo; prueba de nuevo en un momento." },
  { donde: "Alerta · Garantía", texto: "La garantía de 4 cámaras de Inversiones Rímac vence en 30 días. ¿Les ofrecemos mantenimiento?" },
  { donde: "Técnico · Visita asignada", texto: "Te asignaron una visita: mañana, 9:00 a. m., San Isidro. Revisa el checklist antes de salir." },
  { donde: "Éxito · Acta firmada", texto: "Acta firmada. Ya puedes cobrar el saldo." },
  { donde: "Cobranza · Cuota vencida", texto: "La cuota 2 de 6 venció hace 5 días. ¿Mandamos un recordatorio por WhatsApp?" },
  { donde: "Kit Ley 29733", texto: "Tu kit de videovigilancia está al día. Renueva en 214 días. Las plantillas son referenciales: que las revise un abogado en protección de datos personales." },
  { donde: "Confirmar borrado", texto: "¿Archivar a «Ferretería Los Andes»? Sus sitios y órdenes se guardan; puedes recuperarlo en 30 días." },
] as const;

export const USAR = [
  "tendido", "visita", "obra", "cotización", "acta", "garantía", "cuota",
  "equipo", "sitio", "al día", "vence", "técnico", "celular", "boleta y factura", "S/ e IGV",
];

export const EVITAR = [
  "«certifica» o «garantizamos el cumplimiento» (la plataforma ayuda a organizar, no certifica)",
  "solución integral, sinergia, disruptivo",
  "Estimado usuario, proceda a…",
  "Error 500 sin explicación",
  "100 % seguro, a prueba de todo",
  "vos, móvil (en Perú: tú y celular)",
  "Culpar a la persona: «ingresaste mal el dato»",
];

export const EMAIL_SIGNATURE_HTML = `<table cellpadding="0" cellspacing="0" role="presentation" style="font-family:Arial,Helvetica,sans-serif;color:#1c1f24;font-size:14px;line-height:1.4">
  <tr>
    <td style="padding-right:14px;border-right:3px solid #ff6a13;vertical-align:top">
      <div style="font-size:22px;font-weight:700;letter-spacing:-0.5px;color:#1c1f24">piola<span style="background:#ffc247;border-radius:50%;display:inline-block;width:8px;height:8px;margin-left:3px"></span></div>
      <div style="font-size:12px;color:#4b535d">Todo a la vista.</div>
    </td>
    <td style="padding-left:14px;vertical-align:top">
      <div style="font-weight:700">Rosa Quispe</div>
      <div style="color:#4b535d">Soporte al instalador</div>
      <div style="margin-top:6px"><a href="mailto:hola@piola.example" style="color:#a63b05;text-decoration:underline">hola@piola.example</a> · +51 987 654 321</div>
    </td>
  </tr>
</table>`;
