import { useId, type CSSProperties } from "react";
import { CSS_PALETTE, horizontal, icono, monoPalette, principal, simbolo, type SvgParts } from "./logo-defs";

export type LogoVariant = "principal" | "horizontal" | "simbolo" | "icon";
/** color = versión de marca · mono = un solo color (currentColor, para fondos de color o grabados) */
export type LogoTone = "color" | "mono";

interface Props {
  variant?: LogoVariant;
  tone?: LogoTone;
  /** los anillos se dibujan solos y el punto REC se enciende */
  animated?: boolean;
  /** ancho CSS; el alto sale de la proporción */
  width?: number | string;
  className?: string;
  style?: CSSProperties;
  title?: string;
}

function build(variant: LogoVariant, tone: LogoTone, animated: boolean, id: string): SvgParts {
  const pal = tone === "mono" ? monoPalette("currentColor") : CSS_PALETTE;
  switch (variant) {
    case "principal":
      return principal(pal, id, animated);
    case "horizontal":
      return horizontal(pal, id, animated);
    case "simbolo":
      return simbolo(pal, id, animated);
    case "icon":
      return icono(
        tone === "mono"
          ? { plate: "var(--color-naranja-500)", ringL: "var(--color-grafito-900)", ringR: "var(--color-grafito-900)", lens: "none", dot: "var(--color-grafito-900)" }
          : { plate: "var(--color-naranja-500)", ringL: "var(--color-grafito-900)", ringR: "var(--color-papel-50)", lens: "var(--color-grafito-900)", dot: "var(--color-ambar-500)" },
        id,
        animated,
      );
  }
}

/** Logo de Piola. Contenido SVG estático generado desde logo-defs.ts (nada viene de usuarios). */
export function Logo({ variant = "horizontal", tone = "color", animated = false, width = "100%", className, style, title = "Piola" }: Props) {
  const id = `ojo-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const parts = build(variant, tone, animated, id);
  return (
    <svg
      viewBox={parts.viewBox}
      role="img"
      aria-label={title}
      width={typeof width === "number" ? width : undefined}
      className={className}
      style={{ width: typeof width === "number" ? undefined : width, height: "auto", display: "block", ...style }}
      dangerouslySetInnerHTML={{ __html: parts.inner }}
    />
  );
}
