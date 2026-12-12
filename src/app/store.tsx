import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { ORDENES } from "../data/demo";
import type { EstadoOrden, Orden, Rol } from "../domain/types";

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
}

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
      cambiarEstado: (oid, e) => setOrdenes((xs) => xs.map((o) => (o.id === oid ? { ...o, estado: e } : o))),
      agregarFoto: (oid, cuando) =>
        setOrdenes((xs) => xs.map((o) => (o.id === oid ? (cuando === "antes" ? { ...o, fotosAntes: o.fotosAntes + 1 } : { ...o, fotosDespues: o.fotosDespues + 1 }) : o))),
      sinInternet: offline || simular,
      simularSinInternet: simular,
      setSimularSinInternet,
      aviso,
      avisar,
    }),
    [rol, ordenes, offline, simular, aviso, avisar],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
