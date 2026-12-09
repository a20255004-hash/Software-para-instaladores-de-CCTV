import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "@fontsource-variable/bricolage-grotesque/index.css";
import "@fontsource-variable/figtree/index.css";
import "@fontsource-variable/geist-mono/index.css";
import "./brand/tokens.css";
import "./brand/brand.css";
import { App } from "./App";
import { Marca } from "./routes/Marca";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {import.meta.env.VITE_STATIC === "1" ? (
      <Marca />
    ) : (
      <BrowserRouter>
        <App />
      </BrowserRouter>
    )}
  </StrictMode>,
);
