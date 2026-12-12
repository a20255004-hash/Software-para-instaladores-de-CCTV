import { useEffect } from "react";

/**
 * Revela con una entrada suave los elementos [data-reveal] al aparecer en pantalla.
 * Observa el DOM: también cubre contenido que aparece sin cambiar de ruta (p. ej. al cambiar de rol).
 */
export function useReveal() {
  useEffect(() => {
    const vistos = new WeakSet<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            (e.target as HTMLElement).dataset.in = "";
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.05 },
    );
    const armar = () => {
      document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-in])").forEach((el) => {
        if (!vistos.has(el)) {
          vistos.add(el);
          io.observe(el);
        }
      });
    };
    armar();
    const mo = new MutationObserver(armar);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      mo.disconnect();
      io.disconnect();
    };
  }, []);
}
