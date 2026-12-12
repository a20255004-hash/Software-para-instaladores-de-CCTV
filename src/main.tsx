import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, HashRouter } from "react-router-dom";
import "@fontsource-variable/inter-tight/index.css";
import "@fontsource-variable/figtree/index.css";
import "./brand/tokens.css";
import "./brand/brand.css";
import { App } from "./App";

// Versión estática (artefacto publicado): rutas con # y sin servidor. Normal: rutas limpias.
const Router = import.meta.env.VITE_STATIC === "1" ? HashRouter : BrowserRouter;

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Router>
      <App />
    </Router>
  </StrictMode>,
);
