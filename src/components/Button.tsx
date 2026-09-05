import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type Variant = "primary" | "ghost" | "dark";

const base =
  "inline-flex items-center justify-center gap-2 rounded-[var(--radius)] px-6 py-3 font-mono text-sm font-semibold uppercase tracking-wide transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60 disabled:pointer-events-none";

const variants: Record<Variant, string> = {
  // Marrón oscuro de marca sobre texto hueso (regla de contraste del manual).
  primary: "bg-accent text-bg hover:bg-accent-hover focus-visible:outline-bg",
  ghost: "border border-border text-text hover:bg-surface",
  dark: "bg-dark text-bg hover:opacity-90 focus-visible:outline-bg",
};

type CommonProps = { variant?: Variant; children: ReactNode; className?: string };

type ButtonProps =
  | (CommonProps & { href: string } & Omit<
        ComponentPropsWithoutRef<typeof Link>,
        "href" | "className" | "children"
      >)
  | (CommonProps & { href?: undefined } & Omit<
        ComponentPropsWithoutRef<"button">,
        "className" | "children"
      >);

export function Button(props: ButtonProps) {
  const { variant = "primary", children, className = "", href, ...rest } = props;
  const cls = `${base} ${variants[variant]} ${className}`;

  if (href !== undefined) {
    return (
      <Link
        href={href}
        className={cls}
        {...(rest as Omit<ComponentPropsWithoutRef<typeof Link>, "href" | "className" | "children">)}
      >
        {children}
      </Link>
    );
  }

  return (
    <button className={cls} {...(rest as ComponentPropsWithoutRef<"button">)}>
      {children}
    </button>
  );
}
