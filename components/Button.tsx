import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Spinner } from "./Spinner";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "tertiary"
  | "destructive";

interface ButtonBase {
  variant?: ButtonVariant;
  loading?: boolean;
  children: ReactNode;
  className?: string;
}

type ButtonProps = ButtonBase &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: string;
  };

const base =
  "inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md px-6 py-3 text-md font-semibold transition-colors duration-200 active:translate-y-px disabled:translate-y-0";

const variants: Record<ButtonVariant, string> = {
  // Paper on red: high contrast; the brand moment for primary actions.
  primary:
    "bg-crimson text-snow hover:bg-crimson-deep disabled:bg-panel disabled:text-snow/50",
  secondary:
    "border border-line bg-night text-snow hover:border-snow disabled:border-line disabled:text-snow/40",
  tertiary:
    "min-h-[44px] rounded-sm text-snow underline decoration-ember decoration-2 underline-offset-4 hover:bg-ember-soft disabled:text-snow/40 disabled:no-underline",
  destructive:
    "bg-danger text-night hover:brightness-95 disabled:bg-panel disabled:text-snow/50",
};

export function Button({
  variant = "primary",
  loading = false,
  href,
  children,
  className = "",
  disabled,
  type = "button",
  ...rest
}: ButtonProps) {
  const classes = `${base} ${variants[variant]} ${className}`.trim();
  const content = (
    <>
      {loading && <Spinner label="Loading" />}
      <span>{children}</span>
    </>
  );

  if (href && !disabled && !loading) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {content}
    </button>
  );
}
