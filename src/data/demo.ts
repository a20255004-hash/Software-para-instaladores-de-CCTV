/** Datos ficticios de demostración: Seguridad Andina S.A.C. y sus clientes. Nada aquí es real. */
import type { Acta, Cliente, Contrato, Cuota, Equipo, ItemCatalogo, ItemKit, Orden } from "../domain/types";

export const EMPRESA = { nombre: "Seguridad Andina S.A.C.", ruc: "20123456789", ciudad: "Lima" };

export const CLIENTES: Cliente[] = [
  {
    id: "c1",
    nombre: "Inversiones Rímac S.A.C.",
    ruc: "20512345678",
    contacto: "Patricia Valdivia",
    telefono: "987 654 321",
    sitios: [
      { id: "s1", nombre: "Sede San Isidro", direccion: "Av. Camino Real 456", distrito: "San Isidro", sistemas: ["cctv", "accesos"], camaras: 16, garantiaVence: "2027-01-08", kitLey: { estado: "por_renovar", dias: 38 } },
      { id: "s2", nombre: "Almacén Callao", direccion: "Av. Argentina 2210", distrito: "Callao", sistemas: ["cctv", "alarma"], camaras: 8, garantiaVence: "2027-06-20", kitLey: { estado: "al_dia", dias: 214 } },
    ],
  },
  {
    id: "c2",
    nombre: "Ferretería Los Andes",
    ruc: "10412345678",
    contacto: "Jorge Palomino",
    telefono: "954 123 877",
    sitios: [{ id: "s3", nombre: "Local Comas", direccion: "Av. Túpac Amaru 3480", distrito: "Comas", sistemas: ["cctv", "alarma"], camaras: 6, garantiaVence: "2026-12-30", kitLey: { estado: "pendiente", dias: 0 } }],
  },
  {
    id: "c3",
    nombre: "Colegio Santa Rosa de Lima",
    ruc: "20456789012",
    contacto: "Hna. Teresa Cárdenas",
    telefono: "991 220 045",
    sitios: [{ id: "s4", nombre: "Campus principal", direccion: "Jr. Huancavelica 780", distrito: "Cercado de Lima", sistemas: ["cctv", "accesos"], camaras: 24, garantiaVence: "2027-03-15", kitLey: { estado: "al_dia", dias: 301 } }],
  },
  {
    id: "c4",
    nombre: "Clínica Dental Sonríe",
    ruc: "20567890123",
    contacto: "Dr. Álvaro Mendoza",
    telefono: "945 778 130",
    sitios: [{ id: "s5", nombre: "Consultorio Miraflores", direccion: "Calle Schell 345", distrito: "Miraflores", sistemas: ["cctv", "accesos", "alarma"], camaras: 4, garantiaVence: "2027-01-19", kitLey: { estado: "por_renovar", dias: 52 } }],
  },
  {
    id: "c5",
    nombre: "Residencial Los Cedros",
    contacto: "Junta de propietarios",
    telefono: "976 332 018",
    sitios: [{ id: "s6", nombre: "Condominio Surco", direccion: "Av. Caminos del Inca 1020", distrito: "Santiago de Surco", sistemas: ["cctv", "accesos"], camaras: 32, garantiaVence: "2027-09-02", kitLey: { estado: "al_dia", dias: 120 } }],
  },
];

const CHECK_INSTALACION = ["Verificar puntos de cámara con el cliente", "Tender y rotular el cableado UTP", "Montar y apuntar las cámaras", "Configurar el grabador y los discos", "Probar acceso remoto desde el celular", "Retirar escombros y cables sobrantes"];
const CHECK_MANT = ["Limpiar lentes y carcasas", "Revisar fuente y conectores", "Verificar la grabación de los últimos 7 días", "Actualizar el firmware", "Anotar novedades en el acta"];

const lista = (xs: string[], hechos: number) => xs.map((t, i) => ({ id: `${i}`, texto: t, hecho: i < hechos }));

export const ORDENES: Orden[] = [
  { id: "o1", codigo: "OT-0482", tipo: "instalacion", titulo: "Instalar 16 cámaras domo 4 MP", clienteId: "c1", sitioId: "s1", tecnico: "Luis Huamán", hora: "08:30", dia: "hoy", estado: "en_curso", checklist: lista(CHECK_INSTALACION, 3), fotosAntes: 3, fotosDespues: 1 },
  { id: "o2", codigo: "OT-0483", tipo: "mantenimiento", titulo: "Mantenimiento trimestral de cámaras", clienteId: "c4", sitioId: "s5", tecnico: "Luis Huamán", hora: "13:00", dia: "hoy", estado: "programada", checklist: lista(CHECK_MANT, 0), fotosAntes: 0, fotosDespues: 0 },
  { id: "o3", codigo: "OT-0484", tipo: "reparacion", titulo: "Cámara 5 sin imagen", clienteId: "c2", sitioId: "s3", tecnico: "Diego Paredes", hora: "10:00", dia: "hoy", estado: "en_camino", checklist: lista(["Diagnosticar fuente y cable", "Reemplazar el equipo dañado", "Verificar imagen y grabación"], 0), fotosAntes: 0, fotosDespues: 0 },
  { id: "o4", codigo: "OT-0485", tipo: "instalacion", titulo: "Control de acceso en 3 puertas", clienteId: "c3", sitioId: "s4", tecnico: "Diego Paredes", hora: "09:00", dia: "manana", estado: "programada", checklist: lista(["Replantear con el administrador", "Instalar cerraduras y lectores", "Configurar usuarios y horarios", "Capacitar al personal"], 0), fotosAntes: 0, fotosDespues: 0 },
  { id: "o5", codigo: "OT-0481", tipo: "mantenimiento", titulo: "Mantenimiento de alarma y sirenas", clienteId: "c1", sitioId: "s2", tecnico: "Luis Huamán", hora: "15:00", dia: "ayer", estado: "por_firmar", checklist: lista(CHECK_MANT, 5), fotosAntes: 2, fotosDespues: 2 },
  { id: "o6", codigo: "OT-0479", tipo: "instalacion", titulo: "Instalar 32 cámaras y barrera vehicular", clienteId: "c5", sitioId: "s6", tecnico: "Diego Paredes", hora: "08:00", dia: "ayer", estado: "cerrada", checklist: lista(CHECK_INSTALACION, 6), fotosAntes: 6, fotosDespues: 6 },
];

export const CATALOGO: ItemCatalogo[] = [
  { id: "k1", categoria: "Cámaras", nombre: "Cámara domo IP 4 MP, IR 30 m", unidad: "und", costo: 168, margen: 38 },
  { id: "k2", categoria: "Cámaras", nombre: "Cámara bala IP 4 MP, exterior IP67", unidad: "und", costo: 182, margen: 38 },
  { id: "k3", categoria: "Grabación", nombre: "NVR 16 canales PoE, 2 bahías", unidad: "und", costo: 780, margen: 30 },
  { id: "k4", categoria: "Grabación", nombre: "Disco duro 8 TB videovigilancia", unidad: "und", costo: 420, margen: 25 },
  { id: "k5", categoria: "Red y energía", nombre: "Cable UTP Cat6 exterior, caja 305 m", unidad: "caja", costo: 410, margen: 28 },
  { id: "k6", categoria: "Red y energía", nombre: "Switch PoE 16 puertos gestionable", unidad: "und", costo: 540, margen: 30 },
  { id: "k7", categoria: "Alarmas", nombre: "Panel de alarma 8 zonas con comunicador", unidad: "und", costo: 260, margen: 40 },
  { id: "k8", categoria: "Accesos", nombre: "Lector facial con control de puerta", unidad: "und", costo: 690, margen: 35 },
  { id: "k9", categoria: "Mano de obra", nombre: "Instalación y configuración por punto", unidad: "punto", costo: 55, margen: 55 },
  { id: "k10", categoria: "Mano de obra", nombre: "Capacitación y entrega con acta", unidad: "global", costo: 120, margen: 60 },
];

export const MESES = [
  { mes: "Jul", monto: 18400 },
  { mes: "Ago", monto: 22100 },
  { mes: "Set", monto: 19800 },
  { mes: "Oct", monto: 26300 },
  { mes: "Nov", monto: 24700 },
  { mes: "Dic", monto: 31200 },
];

/** Fecha fija de la demostración, para que los plazos no cambien de un día para otro. */
export const HOY = new Date("2026-12-12T12:00:00-05:00");
export const diasHasta = (iso: string): number => Math.round((new Date(`${iso}T12:00:00-05:00`).getTime() - HOY.getTime()) / 86_400_000);
export const fechaLarga = (d: Date): string => new Intl.DateTimeFormat("es-PE", { weekday: "long", day: "numeric", month: "long" }).format(d);

export const sumarMeses = (iso: string, n: number): string => {
  const d = new Date(`${iso}T12:00:00-05:00`);
  d.setMonth(d.getMonth() + n);
  return d.toISOString().slice(0, 10);
};
export const fechaCorta = (iso: string): string => new Intl.DateTimeFormat("es-PE", { day: "numeric", month: "short", year: "numeric" }).format(new Date(`${iso}T12:00:00-05:00`)).replace(".", "");

export const EQUIPOS: Equipo[] = [
  { id: "e1", clienteId: "c1", sitioId: "s1", sistema: "cctv", tipo: "Cámara domo IP 4 MP", marca: "Hikvision", modelo: "DS-2CD2143G2-I", cantidad: 16, serie: "K12345678", instalado: "2026-01-08", garantiaVence: "2027-01-08" },
  { id: "e2", clienteId: "c1", sitioId: "s1", sistema: "cctv", tipo: "Grabador NVR 16 canales PoE", marca: "Hikvision", modelo: "DS-7616NI-Q2/16P", cantidad: 1, serie: "NVR8812004", instalado: "2026-01-08", garantiaVence: "2027-01-08" },
  { id: "e3", clienteId: "c1", sitioId: "s1", sistema: "accesos", tipo: "Lector facial con control de puerta", marca: "ZKTeco", modelo: "SpeedFace-V5L", cantidad: 2, serie: "ZK-7730912", instalado: "2026-01-10", garantiaVence: "2027-01-10" },
  { id: "e4", clienteId: "c1", sitioId: "s2", sistema: "alarma", tipo: "Panel de alarma 8 zonas", marca: "DSC", modelo: "PowerSeries Neo", cantidad: 1, serie: "DSC-2209981", instalado: "2026-06-20", garantiaVence: "2027-06-20" },
  { id: "e5", clienteId: "c2", sitioId: "s3", sistema: "cctv", tipo: "Cámara bala IP 4 MP exterior", marca: "Dahua", modelo: "IPC-HFW2441S-S", cantidad: 6, serie: "DH-4C0A111", instalado: "2025-12-30", garantiaVence: "2026-12-30" },
  { id: "e6", clienteId: "c2", sitioId: "s3", sistema: "alarma", tipo: "Sirena y sensores perimetrales", marca: "DSC", modelo: "PG9901", cantidad: 5, serie: "DSC-5530021", instalado: "2025-12-30", garantiaVence: "2026-12-30" },
  { id: "e7", clienteId: "c3", sitioId: "s4", sistema: "cctv", tipo: "Cámara domo IP 4 MP", marca: "Dahua", modelo: "IPC-HDBW2441E-S", cantidad: 24, serie: "DH-9A22001", instalado: "2026-03-15", garantiaVence: "2027-03-15" },
  { id: "e8", clienteId: "c3", sitioId: "s4", sistema: "accesos", tipo: "Control de acceso biométrico", marca: "ZKTeco", modelo: "InBio460", cantidad: 3, serie: "ZK-4410233", instalado: "2026-03-18", garantiaVence: "2027-03-18" },
  { id: "e9", clienteId: "c4", sitioId: "s5", sistema: "cctv", tipo: "Cámara domo IP 4 MP", marca: "Hikvision", modelo: "DS-2CD2143G2-I", cantidad: 4, serie: "K98123450", instalado: "2026-01-19", garantiaVence: "2027-01-19" },
  { id: "e10", clienteId: "c4", sitioId: "s5", sistema: "alarma", tipo: "Panel de alarma con comunicador", marca: "DSC", modelo: "PowerSeries Neo", cantidad: 1, serie: "DSC-2210044", instalado: "2026-01-19", garantiaVence: "2027-01-19" },
  { id: "e11", clienteId: "c5", sitioId: "s6", sistema: "cctv", tipo: "Cámara bala IP 4 MP exterior", marca: "Hikvision", modelo: "DS-2CD2043G2-I", cantidad: 32, serie: "K55001220", instalado: "2026-09-02", garantiaVence: "2027-09-02" },
  { id: "e12", clienteId: "c5", sitioId: "s6", sistema: "accesos", tipo: "Barrera vehicular con lector", marca: "Nice", modelo: "WIDEL-RFID", cantidad: 2, serie: "NC-300811", instalado: "2026-09-04", garantiaVence: "2027-09-04" },
];

export const ACTAS: Acta[] = [
  { id: "a1", ordenId: "o5", fecha: "2026-12-11", firmada: false },
  { id: "a2", ordenId: "o6", fecha: "2026-12-11", firmada: true, recibidoPor: "Marisol Quiroz (administradora)", dni: "40123987" },
];

export const CONTRATOS: Contrato[] = [
  { id: "ct1", clienteId: "c5", sitioId: "s6", nombre: "Mantenimiento mensual · 32 cámaras y barrera", cuota: 1800, cadaMeses: 1, proxVisita: "2026-12-18", alcance: ["Limpieza de lentes y carcasas", "Prueba de grabación y discos", "Revisión de barrera y lectores", "Reporte mensual al administrador"], ordenesHasta: "2027-03-18" },
  { id: "ct2", clienteId: "c3", sitioId: "s4", nombre: "Mantenimiento trimestral · campus principal", cuota: 1200, cadaMeses: 3, proxVisita: "2027-01-12", alcance: ["Limpieza y ajuste de cámaras", "Actualización de firmware", "Prueba de lectores y horarios", "Informe al director"] },
  { id: "ct3", clienteId: "c4", sitioId: "s5", nombre: "Mantenimiento trimestral · consultorio", cuota: 450, cadaMeses: 3, proxVisita: "2026-12-12", alcance: ["Limpieza de lentes", "Prueba del panel de alarma", "Revisión de baterías"], ordenesHasta: "2027-12-12" },
  { id: "ct4", clienteId: "c1", sitioId: "s2", nombre: "Mantenimiento semestral · alarma y sirenas", cuota: 380, cadaMeses: 6, proxVisita: "2027-06-11", alcance: ["Prueba de sensores y sirenas", "Cambio de baterías si corresponde", "Revisión del comunicador"] },
];

export const CUOTAS: Cuota[] = [
  { id: "q1", contratoId: "ct1", clienteId: "c5", concepto: "Mantenimiento · noviembre", monto: 1800, vence: "2026-11-10", pagada: false },
  { id: "q2", contratoId: "ct1", clienteId: "c5", concepto: "Mantenimiento · diciembre", monto: 1800, vence: "2026-12-20", pagada: false },
  { id: "q3", contratoId: "ct2", clienteId: "c3", concepto: "Mantenimiento · noviembre", monto: 1200, vence: "2026-11-30", pagada: false },
  { id: "q4", contratoId: "ct2", clienteId: "c3", concepto: "Mantenimiento · diciembre", monto: 1200, vence: "2026-12-30", pagada: false },
  { id: "q5", contratoId: "ct3", clienteId: "c4", concepto: "Mantenimiento · diciembre", monto: 450, vence: "2026-12-15", pagada: false },
  { id: "q6", contratoId: "ct3", clienteId: "c4", concepto: "Mantenimiento · noviembre", monto: 450, vence: "2026-11-15", pagada: true },
  { id: "q7", contratoId: "ct4", clienteId: "c1", concepto: "Mantenimiento · diciembre", monto: 380, vence: "2026-12-05", pagada: true },
  { id: "q8", clienteId: "c2", concepto: "Saldo de instalación OT-0484", monto: 2150, vence: "2026-12-05", pagada: false },
];

export const ITEMS_KIT: ItemKit[] = [
  { id: "k1", titulo: "Responsable y encargados identificados", detalle: "Quién decide sobre las imágenes y quién las maneja." },
  { id: "k2", titulo: "Carteles de zona videovigilada colocados", detalle: "Visibles antes de entrar al área grabada." },
  { id: "k3", titulo: "Política de privacidad de videovigilancia entregada", detalle: "Finalidad, plazo de conservación y derechos de las personas." },
  { id: "k4", titulo: "Registro de retención y eliminación al día", detalle: "Cuándo se borran las grabaciones y quién lo verifica." },
  { id: "k5", titulo: "Procedimiento para derechos ARCO publicado", detalle: "Cómo pedir acceso, rectificación, cancelación u oposición." },
  { id: "k6", titulo: "Revisión anual con un abogado en datos personales", detalle: "Las plantillas son referenciales: las debe validar un especialista." },
];
