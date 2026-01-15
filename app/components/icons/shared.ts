import type { SVGProps } from "react";

export type ThemeMode = "light" | "dark";

export type ThemedSvgProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  mode?: ThemeMode;
  light?: string;
  dark?: string;
  title?: string;
};

export function resolveSvgFill(
  options: Pick<ThemedSvgProps, "mode" | "light" | "dark"> & { fill?: string },
  fallback = "currentColor"
) {
  const baseFill = options.fill ?? fallback;

  if (options.mode === "dark") {
    return options.dark ?? baseFill;
  }

  if (options.mode === "light") {
    return options.light ?? baseFill;
  }

  return baseFill;
}
