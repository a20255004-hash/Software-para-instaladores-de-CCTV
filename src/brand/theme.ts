import { useCallback, useEffect, useState } from "react";

export type ThemeChoice = "system" | "light" | "dark";
const KEY = "piola-theme";

function read(): ThemeChoice {
  try {
    const v = localStorage.getItem(KEY);
    return v === "light" || v === "dark" ? v : "system";
  } catch {
    return "system";
  }
}

function apply(choice: ThemeChoice) {
  const root = document.documentElement;
  if (choice === "system") delete root.dataset.theme;
  else root.dataset.theme = choice;
}

const systemDark = () => window.matchMedia("(prefers-color-scheme: dark)").matches;

/** Tema claro/oscuro con "seguir al sistema" por defecto. */
export function useTheme() {
  const [choice, setChoiceState] = useState<ThemeChoice>(read);
  const [sysDark, setSysDark] = useState<boolean>(systemDark);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const on = () => setSysDark(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  const setChoice = useCallback((next: ThemeChoice) => {
    apply(next); // síncrono: los hijos que leen estilos ya ven el tema nuevo
    try {
      if (next === "system") localStorage.removeItem(KEY);
      else localStorage.setItem(KEY, next);
    } catch {
      /* modo privado: no pasa nada */
    }
    setChoiceState(next);
  }, []);

  const resolved: "light" | "dark" = choice === "system" ? (sysDark ? "dark" : "light") : choice;
  return { choice, resolved, setChoice };
}
