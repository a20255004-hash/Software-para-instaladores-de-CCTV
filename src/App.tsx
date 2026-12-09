import { Navigate, Route, Routes } from "react-router-dom";
import { Marca } from "./routes/Marca";

export function App() {
  return (
    <Routes>
      <Route path="/marca" element={<Marca />} />
      {/* Hasta que exista la landing (H8), la raíz lleva a la guía de marca. */}
      <Route path="*" element={<Navigate to="/marca" replace />} />
    </Routes>
  );
}
