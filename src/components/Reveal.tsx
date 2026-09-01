"use client";

import {
  createElement,
  useEffect,
  useRef,
  useState,
  type ElementType,
  type ReactNode,
} from "react";

interface RevealProps {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  /** Retraso en ms para escalonar la aparición de varios elementos. */
  delay?: number;
  /** Dirección de entrada: fade+up (por defecto), o deslizando desde un costado. */
  variant?: "up" | "left" | "right";
}

const baseClass: Record<NonNullable<RevealProps["variant"]>, string> = {
  up: "reveal",
  left: "reveal-left",
  right: "reveal-right",
};

/**
 * Aplica la clase `.reveal` (fade + translate) y le agrega `.is-visible` cuando
 * el elemento entra en viewport, una sola vez. Si el usuario pidió
 * `prefers-reduced-motion`, el CSS deja el contenido visible sin animar.
 */
export function Reveal({ children, as = "div", className = "", delay = 0, variant = "up" }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return createElement(
    as,
    {
      ref,
      className: `${baseClass[variant]} ${visible ? "is-visible" : ""} ${className}`,
      style: delay ? { transitionDelay: `${delay}ms` } : undefined,
    },
    children,
  );
}
