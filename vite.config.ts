import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// VITE_STATIC=1 → versión autocontenida (rutas relativas, sin router) para publicarla como página.
const estatica = process.env.VITE_STATIC === "1";

export default defineConfig({
  base: estatica ? "./" : "/",
  plugins: [react(), tailwindcss()],
  server: { host: true },
});
