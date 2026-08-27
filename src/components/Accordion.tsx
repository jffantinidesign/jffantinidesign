"use client";

import { useId, useState, type ReactNode } from "react";

export interface AccordionItem {
  titulo: string;
  contenido: ReactNode;
}

interface AccordionProps {
  items: AccordionItem[];
  /** Índice abierto por defecto (null = todos cerrados). */
  defaultOpen?: number | null;
}

/** Acordeón accesible para specs/usos de producto (ref. clayimports). */
export function Accordion({ items, defaultOpen = 0 }: AccordionProps) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const baseId = useId();

  return (
    <div className="divide-y divide-border border-y border-border">
      {items.map((item, i) => {
        const isOpen = open === i;
        const btnId = `${baseId}-btn-${i}`;
        const panelId = `${baseId}-panel-${i}`;
        return (
          <div key={item.titulo}>
            <h3 className="m-0">
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-4 py-5 text-left text-h3 text-text transition-colors hover:text-accent"
              >
                <span>{item.titulo}</span>
                <span
                  aria-hidden="true"
                  className={`shrink-0 text-accent transition-transform duration-200 ${
                    isOpen ? "rotate-45" : ""
                  }`}
                >
                  {/* "+" que rota a "×" al abrir */}
                  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              hidden={!isOpen}
              className="pb-6 text-sm leading-relaxed text-text-muted"
            >
              {item.contenido}
            </div>
          </div>
        );
      })}
    </div>
  );
}
