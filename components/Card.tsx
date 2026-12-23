import type { HTMLAttributes, ReactNode } from "react";

export type CardVariant = "default" | "panel" | "crimson";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  selected?: boolean;
  children: ReactNode;
}

const variants: Record<CardVariant, string> = {
  default: "border-line bg-night",
  panel: "border-transparent bg-panel",
  crimson: "border-transparent bg-crimson text-snow",
};

/* Quiet surfaces, no elevation. Depth comes from borders and
   whitespace. Selected state pairs a red border with a soft
   red wash — never color alone, since callers add a check or label. */
export function Card({
  variant = "default",
  selected = false,
  children,
  className = "",
  ...rest
}: CardProps) {
  const outline = selected ? "border-ember bg-ember-soft/50" : "";
  return (
    <div
      className={`rounded-lg border p-8 ${variants[variant]} ${outline} ${className}`.trim()}
      {...rest}
    >
      {children}
    </div>
  );
}
