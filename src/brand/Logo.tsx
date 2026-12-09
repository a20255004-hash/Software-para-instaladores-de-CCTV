import type { CSSProperties } from "react";
import {
  CSS_PALETTE,
  horizontal,
  icon,
  monoPalette,
  principal,
  wordmark,
  type SvgParts,
} from "./logo-defs";

export type LogoVariant = "principal" | "wordmark" | "horizontal" | "icon";
/** auto = sigue el tema · light = tinta sobre fondo claro · dark = papel sobre fondo oscuro · mono = un solo color (currentColor) */
export type LogoTone = "auto" | "light" | "dark" | "mono";

interface Props {
  variant?: LogoVariant;
  tone?: LogoTone;
  /** la cuerda se dibuja sola y el nodo se enciende */
  animated?: boolean;
  /** ancho CSS; el alto sale de la proporción */
  width?: number | string;
  className?: string;
  style?: CSSProperties;
  title?: string;
}

const PAPER = "var(--color-papel-100)";

function build(variant: LogoVariant, tone: LogoTone, animated: boolean): SvgParts {
  const base =
    tone === "mono"
      ? monoPalette("currentColor")
      : tone === "light"
        ? { ...CSS_PALETTE, ink: "var(--color-tinta-900)", nodeEdge: "var(--color-tinta-900)" }
        : tone === "dark"
          ? { ...CSS_PALETTE, ink: PAPER, nodeEdge: "var(--color-limon-500)" }
          : CSS_PALETTE;
  switch (variant) {
    case "principal":
      return principal(base, animated);
    case "wordmark":
      return wordmark(base, animated);
    case "horizontal":
      return horizontal(base, PAPER, animated);
    case "icon":
      return icon(base, PAPER, { animate: animated });
  }
}

export function Logo({
  variant = "principal",
  tone = "auto",
  animated = false,
  width,
  className,
  style,
  title = "Piola",
}: Props) {
  const parts = build(variant, tone, animated);
  return (
    <svg
      viewBox={parts.viewBox}
      role="img"
      aria-label={title}
      width={width}
      className={className}
      style={{ aspectRatio: `${parts.w} / ${parts.h}`, height: "auto", ...style }}
    >
      <title>{title}</title>
      <g dangerouslySetInnerHTML={{ __html: parts.inner }} />
    </svg>
  );
}
