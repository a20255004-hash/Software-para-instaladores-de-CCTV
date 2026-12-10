/** Contenido de la guía de marca de Piola: voz, significados de color y piezas aplicadas. */

export const TAGLINE = "Todo bien tendido.";
export const DESCRIPTOR = "El sistema para quienes instalan cámaras, alarmas y accesos.";

export const CONCEPT = {
  titulo: "Piola es la cuerda que lo amarra todo",
  texto:
    "En el Perú, «piola» es la cuerda fina que nunca falta en obra. Y «qué piola» es decir que algo está bien hecho, sin vueltas. Tu trabajo es tender cables, y hacerlo bien se nota. Así nació el logo: una sola cuerda de trazo parejo que dibuja la «p» y termina en un nodo limón, el punto donde la señal llega a la cámara.",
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
    id: "tinta",
    nombre: "Tinta",
    rol: "Confianza técnica",
    significado:
      "Verde petróleo profundo. Es el cuerpo del logo, el texto y las superficies de marca.",
    pasos: ["950", "900", "800", "700", "600", "500", "400", "300", "200", "100"],
  },
  {
    id: "mar",
    nombre: "Mar",
    rol: "Conexión activa",
    significado: "Turquesa de señal. Enlaces, datos en vivo y todo lo que está conectado.",
    pasos: ["900", "800", "700", "600", "500", "400", "300", "200", "100"],
  },
  {
    id: "limon",
    nombre: "Limón",
    rol: "Lo que hay que ver",
    significado:
      "Amarillo verdoso de chaleco reflectivo. Acción principal y nodo del logo. Nunca como texto sobre fondo claro.",
    pasos: ["700", "600", "500", "400", "300", "200", "100"],
  },
  {
    id: "papel",
    nombre: "Papel",
    rol: "Descanso a pleno sol",
    significado:
      "Blanco cálido de plano impreso. Fondos que no encandilan cuando trabajas en la azotea.",
    pasos: ["50", "100", "200", "300", "400", "500", "600"],
  },
];

export const ESTADOS: readonly Familia[] = [
  {
    id: "aji",
    nombre: "Ají",
    rol: "Por vencer",
    significado: "Naranja de aviso: garantías que vencen, cuotas por vencer, kits por renovar.",
    pasos: ["900", "700", "600", "500", "300", "100"],
  },
  {
    id: "coral",
    nombre: "Coral",
    rol: "Error o peligro",
    significado: "Rojo cálido. Solo para errores y acciones que no se pueden deshacer.",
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
    uso: "Algo está conectado o activo: cámara en línea, orden en curso, indicadores en vivo.",
  },
  {
    token: "--gradient-marea",
    nombre: "Marea",
    uso: "Superficies de marca con profundidad: cabeceras, tarjeta de resumen, la imagen para compartir.",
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
    nombre: "Bricolage Grotesque",
    rol: "Títulos y momentos de marca",
    detalle: "Grotesca con carácter y buena presencia a tamaños grandes. Peso 700, tracking −0,02 em.",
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

export const EMAIL_SIGNATURE_HTML = `<table cellpadding="0" cellspacing="0" role="presentation" style="font-family:Arial,Helvetica,sans-serif;color:#0c2b2d;font-size:14px;line-height:1.4">
  <tr>
    <td style="padding-right:14px;border-right:3px solid #c8f031;vertical-align:top">
      <div style="font-size:22px;font-weight:700;letter-spacing:-0.5px;color:#0c2b2d">piola<span style="color:#c8f031;background:#0c2b2d;border-radius:50%;display:inline-block;width:8px;height:8px;margin-left:2px"></span></div>
      <div style="font-size:12px;color:#2f6568">Todo bien tendido.</div>
    </td>
    <td style="padding-left:14px;vertical-align:top">
      <div style="font-weight:700">Rosa Quispe</div>
      <div style="color:#2f6568">Soporte al instalador</div>
      <div style="margin-top:6px"><a href="mailto:hola@piola.example" style="color:#0a6663;text-decoration:underline">hola@piola.example</a> · +51 987 654 321</div>
    </td>
  </tr>
</table>`;
