"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { usePathname } from "next/navigation";
import { envios, pedidoCopy } from "@/lib/content";
import {
  EVENTO_LLEGADA,
  abrirPedido,
  actualizarM2,
  calcularPedido,
  etiquetaTipo,
  formatoNumero,
  linkPedido,
  parseM2,
  quitarItem,
  vaciarPedido,
  type ItemPedido,
} from "@/lib/pedido";
import { usePedido, usePedidoAbierto } from "@/components/pedido/usePedido";
import { AvisoMinimo, IconoCamion } from "@/components/pedido/AgregarAlPedido";

/** Duración del colapso de una fila al quitarla (coincide con .pedido-row). */
const SALIDA_MS = 380;

const claveItem = (i: Pick<ItemPedido, "tipo" | "slug">) => `${i.tipo}-${i.slug}`;

/**
 * Panel lateral con la lista de pedido: editar m², quitar y enviar por WhatsApp.
 * Queda siempre montado y se anima con data-state (ver .pedido-drawer en globals.css):
 * entra deslizándose desde la derecha, el fondo se desenfoca y los ítems
 * aparecen escalonados; al quitar un ítem su fila se colapsa.
 */
export function PedidoDrawer() {
  const items = usePedido();
  const abierto = usePedidoAbierto();
  const pathname = usePathname();
  const [localidad, setLocalidad] = useState("");
  const [saliendo, setSaliendo] = useState<ReadonlySet<string>>(new Set());
  const panelRef = useRef<HTMLDivElement>(null);

  // Cerrar al navegar.
  useEffect(() => {
    abrirPedido(false);
  }, [pathname]);

  // Escape cierra, foco al panel y sin scroll del fondo mientras está abierto.
  useEffect(() => {
    if (!abierto) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && abrirPedido(false);
    window.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.focus({ preventScroll: true });
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [abierto]);

  function quitar(item: ItemPedido) {
    const k = claveItem(item);
    setSaliendo((s) => new Set(s).add(k));
    window.setTimeout(() => {
      quitarItem(item.tipo, item.slug);
      setSaliendo((s) => {
        const n = new Set(s);
        n.delete(k);
        return n;
      });
    }, SALIDA_MS);
  }

  function vaciar() {
    setSaliendo(new Set(items.map(claveItem)));
    window.setTimeout(() => {
      vaciarPedido();
      setSaliendo(new Set());
    }, SALIDA_MS);
  }

  const visibles = items.filter((i) => !saliendo.has(claveItem(i)));
  const totalPallets = visibles.reduce((t, i) => t + calcularPedido(i.datos, i.m2).pallets, 0);

  return (
    <div className="pedido-drawer fixed inset-0 z-[60]" data-state={abierto ? "open" : "closed"} inert={!abierto}>
      <button
        type="button"
        aria-label="Cerrar pedido"
        tabIndex={-1}
        onClick={() => abrirPedido(false)}
        className="pedido-backdrop absolute inset-0 bg-black/45"
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="pedido-titulo"
        tabIndex={-1}
        className="pedido-panel absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-bg text-text shadow-[-24px_0_60px_-20px_rgb(0_0_0/0.35)] outline-none"
      >
        <div className="pedido-stagger flex items-center justify-between border-b border-border px-6 py-4" style={{ "--i": 0 } as CSSProperties}>
          <div>
            <h2 id="pedido-titulo" className="text-h3 uppercase">
              {pedidoCopy.tituloLista}
            </h2>
            {visibles.length > 0 && (
              <p key={totalPallets} className="pedido-fade-up mt-0.5 font-mono text-xs uppercase tracking-widest text-text-muted">
                {visibles.length} {visibles.length === 1 ? "modelo" : "modelos"} · {formatoNumero(totalPallets)}{" "}
                {totalPallets === 1 ? "pallet" : "pallets"}
              </p>
            )}
          </div>
          <button
            type="button"
            aria-label="Cerrar"
            onClick={() => abrirPedido(false)}
            className="group flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-200 hover:bg-surface"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-6 w-6 transition-transform duration-300 [transition-timing-function:var(--ease-out-expo)] group-hover:rotate-90"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto overflow-x-hidden px-6 py-3">
          {items.length === 0 ? (
            <p className="pedido-stagger py-4 text-text-muted" style={{ "--i": 1 } as CSSProperties}>
              {pedidoCopy.vacio}
            </p>
          ) : (
            <ul>
              {items.map((item, idx) => {
                const c = calcularPedido(item.datos, item.m2);
                const k = claveItem(item);
                return (
                  <li key={k} className="pedido-row" data-leaving={saliendo.has(k) ? "" : undefined}>
                    <div>
                      <div
                        className="pedido-stagger border-b border-border py-4"
                        style={{ "--i": idx + 1 } as CSSProperties}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <Link href={item.href} className="font-semibold decoration-text/30 underline-offset-4 hover:underline">
                            {etiquetaTipo[item.tipo]} {item.nombre}
                          </Link>
                          <button
                            type="button"
                            onClick={() => quitar(item)}
                            className="font-mono text-xs uppercase tracking-widest text-text-muted transition-colors duration-200 hover:text-text"
                          >
                            Quitar
                          </button>
                        </div>
                        <div className="mt-2 flex items-center gap-2">
                          <label className="sr-only" htmlFor={`m2-${k}`}>
                            m² de {item.nombre}
                          </label>
                          <input
                            key={item.m2}
                            id={`m2-${k}`}
                            type="text"
                            inputMode="decimal"
                            autoComplete="off"
                            maxLength={12}
                            defaultValue={String(item.m2).replace(".", ",")}
                            onBlur={(e) => {
                              const v = parseM2(e.target.value);
                              if (v !== null && v !== item.m2) actualizarM2(item.tipo, item.slug, v);
                              // Inválido o igual: vuelve a mostrar el valor guardado.
                              else e.target.value = String(item.m2).replace(".", ",");
                            }}
                            onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
                            className="w-24 rounded-[var(--radius)] border border-border bg-bg px-3 py-2 text-text outline-none transition-[border-color,box-shadow] duration-200 focus:border-accent focus:shadow-[0_0_0_3px_rgb(60_22_10/0.12)]"
                          />
                          <span>m²</span>
                        </div>
                        <p key={`${c.pallets}-${c.piezas}`} className="pedido-fade-up mt-2 text-sm text-text-muted">
                          {formatoNumero(c.pallets)} {c.pallets === 1 ? "pallet" : "pallets"} · {formatoNumero(c.m2Final)} m² ·{" "}
                          {formatoNumero(c.piezas)} piezas
                        </p>
                        {c.bajoMinimo && <AvisoMinimo m2Pallet={item.datos.m2Pallet} className="mt-2" />}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div
            className="pedido-stagger border-t border-border px-6 py-5"
            style={{ "--i": Math.min(items.length + 1, 6) } as CSSProperties}
          >
            <label htmlFor="pedido-localidad" className="text-sm text-text-muted">
              {pedidoCopy.localidad}
            </label>
            <input
              id="pedido-localidad"
              type="text"
              autoComplete="address-level2"
              value={localidad}
              onChange={(e) => setLocalidad(e.target.value)}
              placeholder="Ej. Villa Carlos Paz, Córdoba"
              className="mt-2 w-full rounded-[var(--radius)] border border-border bg-bg px-3 py-2 text-text outline-none transition-[border-color,box-shadow] duration-200 focus:border-accent focus:shadow-[0_0_0_3px_rgb(60_22_10/0.12)]"
            />
            <p className="mt-4 flex items-start gap-2 text-sm text-text">
              <IconoCamion />
              <span>{envios.texto}</span>
            </p>
            <a
              href={linkPedido(visibles, localidad)}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-4 flex w-full items-center justify-center gap-2 rounded-[var(--radius)] bg-accent px-6 py-3 font-mono text-sm font-semibold uppercase tracking-wide text-bg transition-[background-color,transform,box-shadow] duration-300 [transition-timing-function:var(--ease-out-expo)] hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-[0_10px_24px_-10px_rgb(60_22_10/0.7)] active:translate-y-0 active:scale-[0.98]"
            >
              {pedidoCopy.enviar}
              <span aria-hidden="true" className="transition-transform duration-300 [transition-timing-function:var(--ease-out-expo)] group-hover:translate-x-1">
                →
              </span>
            </a>
            <p className="mt-3 text-xs text-text-muted">{pedidoCopy.sinPrecios}</p>
            <button
              type="button"
              onClick={vaciar}
              className="mt-3 font-mono text-xs uppercase tracking-widest text-text-muted transition-colors duration-200 hover:text-text"
            >
              Vaciar pedido
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Botón del header: ícono de pedido con contador (solo si hay ítems).
 * Aparece con un pop y salta cada vez que llega un producto (evento que
 * dispara la animación de "vuelo" de la calculadora).
 */
export function BotonPedido() {
  const items = usePedido();
  const [saltos, setSaltos] = useState(0);

  useEffect(() => {
    const onLlegada = () => setSaltos((n) => n + 1);
    window.addEventListener(EVENTO_LLEGADA, onLlegada);
    return () => window.removeEventListener(EVENTO_LLEGADA, onLlegada);
  }, []);

  if (items.length === 0) return null;
  return (
    <button
      id="boton-pedido"
      type="button"
      onClick={() => abrirPedido()}
      aria-label={`Ver pedido (${items.length} ${items.length === 1 ? "producto" : "productos"})`}
      className="pedido-pop relative flex h-10 w-10 items-center justify-center rounded-full text-bg transition-colors duration-200 hover:bg-bg/10 hover:text-surface"
    >
      <svg
        key={`icono-${saltos}`}
        aria-hidden="true"
        viewBox="0 0 24 24"
        className={`h-6 w-6 ${saltos ? "pedido-wiggle" : ""}`}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      >
        <path d="M9 4h6l1 2h3v14H5V6h3l1-2Z" strokeLinejoin="round" />
        <path d="M9 11h6M9 15h4" />
      </svg>
      <span
        key={`badge-${saltos}-${items.length}`}
        className={`absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-surface px-1 font-mono text-[11px] font-semibold text-text ${
          saltos ? "pedido-bump" : ""
        }`}
      >
        {items.length}
      </span>
    </button>
  );
}
