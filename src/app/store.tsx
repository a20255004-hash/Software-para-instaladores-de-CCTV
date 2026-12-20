import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { ACTAS, CATALOGO, CLIENTES, CONTRATOS, CUOTAS, HOY, ITEMS_KIT, ORDENES, diasHasta, sumarMeses } from "../data/demo";
import type { Acta, Contrato, Cuota, EstadoOrden, ItemCatalogo, Orden, Rol } from "../domain/types";

interface Store {
  rol: Rol;
  setRol: (r: Rol) => void;
  ordenes: Orden[];
  /** órdenes que el rol actual puede ver (el técnico solo ve las suyas) */
  visibles: Orden[];
  marcarItem: (ordenId: string, itemId: string) => void;
  cambiarEstado: (ordenId: string, e: EstadoOrden) => void;
  agregarFoto: (ordenId: string, cuando: "antes" | "despues") => void;
  sinInternet: boolean;
  simularSinInternet: boolean;
  setSimularSinInternet: (v: boolean) => void;
  aviso: string;
  avisar: (texto: string) => void;
  catalogo: ItemCatalogo[];
  ajustarCatalogo: (id: string, cambios: Partial<Pick<ItemCatalogo, "costo" | "margen">>) => void;
  agregarCatalogo: (it: Omit<ItemCatalogo, "id">) => void;
  actas: Acta[];
  firmarActa: (ordenId: string, recibidoPor: string, dni: string, firma?: string) => void;
  contratos: Contrato[];
  programarOrdenes: (contratoId: string) => void;
  cuotas: Cuota[];
  pagarCuota: (id: string) => void;
  /** ids de los puntos del kit Ley 29733 ya cumplidos, por sitio */
  kit: Record<string, string[]>;
  alternarKit: (sitioId: string, itemId: string) => void;
  porCobrar: number;
  vencido: number;
}

const kitInicial = (): Record<string, string[]> => {
  const todos = ITEMS_KIT.map((i) => i.id);
  const out: Record<string, string[]> = {};
  for (const c of CLIENTES)
    for (const s of c.sitios) out[s.id] = s.kitLey?.estado === "al_dia" ? todos : s.kitLey?.estado === "por_renovar" ? todos.slice(0, -1) : todos.slice(0, 1);
  return out;
};
const HOY_ISO = HOY.toISOString().slice(0, 10);

const Ctx = createContext<Store | null>(null);

export function useStore(): Store {
  const s = useContext(Ctx);
  if (!s) throw new Error("useStore fuera de <StoreProvider>");
  return s;
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [rol, setRol] = useState<Rol>("dueno");
  const [ordenes, setOrdenes] = useState<Orden[]>(ORDENES);
  const [offline, setOffline] = useState(() => typeof navigator !== "undefined" && !navigator.onLine);
  const [simular, setSimularSinInternet] = useState(false);
  const [aviso, setAviso] = useState("");
  const [catalogo, setCatalogo] = useState<ItemCatalogo[]>(CATALOGO);
  const [actas, setActas] = useState<Acta[]>(ACTAS);
  const [contratos, setContratos] = useState<Contrato[]>(CONTRATOS);
  const [cuotas, setCuotas] = useState<Cuota[]>(CUOTAS);
  const [kit, setKit] = useState<Record<string, string[]>>(kitInicial);
  const t = useRef<number | undefined>(undefined);

  useEffect(() => {
    const on = () => setOffline(false);
    const off = () => setOffline(true);
    window.addEventListener("online", on);
    window.addEventListener("offline", off);
    return () => {
      window.removeEventListener("online", on);
      window.removeEventListener("offline", off);
      window.clearTimeout(t.current);
    };
  }, []);

  const avisar = useCallback((texto: string) => {
    setAviso(texto);
    window.clearTimeout(t.current);
    t.current = window.setTimeout(() => setAviso(""), 3200);
  }, []);

  const value = useMemo<Store>(
    () => ({
      rol,
      setRol,
      ordenes,
      visibles: rol === "tecnico" ? ordenes.filter((o) => o.tecnico === "Luis Huamán") : ordenes,
      marcarItem: (oid, iid) =>
        setOrdenes((xs) => xs.map((o) => (o.id === oid ? { ...o, checklist: o.checklist.map((c) => (c.id === iid ? { ...c, hecho: !c.hecho } : c)) } : o))),
      cambiarEstado: (oid, e) => {
        setOrdenes((xs) => xs.map((o) => (o.id === oid ? { ...o, estado: e } : o)));
        if (e === "por_firmar") setActas((xs) => (xs.some((a) => a.ordenId === oid) ? xs : [...xs, { id: `a-${oid}`, ordenId: oid, fecha: HOY_ISO, firmada: false }]));
      },
      agregarFoto: (oid, cuando) =>
        setOrdenes((xs) => xs.map((o) => (o.id === oid ? (cuando === "antes" ? { ...o, fotosAntes: o.fotosAntes + 1 } : { ...o, fotosDespues: o.fotosDespues + 1 }) : o))),
      sinInternet: offline || simular,
      simularSinInternet: simular,
      setSimularSinInternet,
      aviso,
      avisar,
      catalogo,
      ajustarCatalogo: (id, c) => setCatalogo((xs) => xs.map((x) => (x.id === id ? { ...x, ...c } : x))),
      agregarCatalogo: (it) => setCatalogo((xs) => [...xs, { ...it, id: `k${Date.now()}` }]),
      actas,
      firmarActa: (oid, recibidoPor, dni, firma) => {
        setActas((xs) => xs.map((a) => (a.ordenId === oid ? { ...a, firmada: true, recibidoPor, dni, firma, fecha: HOY_ISO } : a)));
        setOrdenes((xs) => xs.map((o) => (o.id === oid ? { ...o, estado: "cerrada" } : o)));
      },
      contratos,
      programarOrdenes: (id) => setContratos((xs) => xs.map((c) => (c.id === id ? { ...c, ordenesHasta: sumarMeses(c.proxVisita, 12) } : c))),
      cuotas,
      pagarCuota: (id) => setCuotas((xs) => xs.map((q) => (q.id === id ? { ...q, pagada: true } : q))),
      kit,
      alternarKit: (sid, iid) => setKit((k) => ({ ...k, [sid]: (k[sid] ?? []).includes(iid) ? (k[sid] ?? []).filter((x) => x !== iid) : [...(k[sid] ?? []), iid] })),
      porCobrar: cuotas.filter((q) => !q.pagada).reduce((n, q) => n + q.monto, 0),
      vencido: cuotas.filter((q) => !q.pagada && diasHasta(q.vence) < 0).reduce((n, q) => n + q.monto, 0),
    }),
    [rol, ordenes, offline, simular, aviso, avisar, catalogo, actas, contratos, cuotas, kit],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
