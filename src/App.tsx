import { Navigate, Route, Routes } from "react-router-dom";
import { Shell } from "./app/Shell";
import { StoreProvider } from "./app/store";
import { Bienvenida } from "./routes/Bienvenida";
import { Marca } from "./routes/Marca";
import { Clientes } from "./routes/app/Clientes";
import { Cotizador } from "./routes/app/Cotizador";
import { Inicio } from "./routes/app/Inicio";
import { Ordenes, OrdenDetalle } from "./routes/app/Ordenes";
import { Mas } from "./routes/app/Otros";
import { Actas, ActaDetalle } from "./routes/app/Actas";
import { Catalogo } from "./routes/app/Catalogo";
import { Cobranza } from "./routes/app/Cobranza";
import { Contratos } from "./routes/app/Contratos";
import { Equipos } from "./routes/app/Equipos";
import { KitLey } from "./routes/app/KitLey";

export function App() {
  return (
    <StoreProvider>
      <Routes>
        <Route path="/marca" element={<Marca />} />
        <Route path="/bienvenida" element={<Bienvenida />} />
        <Route path="/app" element={<Shell />}>
          <Route index element={<Inicio />} />
          <Route path="ordenes" element={<Ordenes />} />
          <Route path="ordenes/:id" element={<OrdenDetalle />} />
          <Route path="cotizador" element={<Cotizador />} />
          <Route path="clientes" element={<Clientes />} />
          <Route path="catalogo" element={<Catalogo />} />
          <Route path="actas" element={<Actas />} />
          <Route path="actas/:ordenId" element={<ActaDetalle />} />
          <Route path="equipos" element={<Equipos />} />
          <Route path="contratos" element={<Contratos />} />
          <Route path="cobranza" element={<Cobranza />} />
          <Route path="kit-ley" element={<KitLey />} />
          <Route path="mas" element={<Mas />} />
        </Route>
        {/* Hasta que exista la landing (H8), la raíz lleva a la plataforma de demostración. */}
        <Route path="*" element={<Navigate to="/app" replace />} />
      </Routes>
    </StoreProvider>
  );
}
