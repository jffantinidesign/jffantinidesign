"use client";

import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { envios, pedidoCopy, type DatosPedido } from "@/lib/content";
import {
  EVENTO_LLEGADA,
  abrirPedido,
  agregarItem,
  calcularPedido,
  formatoNumero,
  linkPedido,
  M2_MAX,
  parseM2,
  superaMaximo,
  type ItemPedido,
  type TipoProducto,
} from "@/lib/pedido";
import { Section } from "@/components/Section";
import { usePedido } from "@/components/pedido/usePedido";

interface Props {
  tipo: TipoProducto;
  slug: string;
  nombre: string;
  href: string;
  /** Foto de la pieza (fondo negro): es la que "vuela" al ícono del pedido. */
  img: string;
  datos: DatosPedido;
}

/** Pallets que se dibujan como cuadraditos; el resto se resume en "+N". */
const MAX_PALLETS_VISIBLES = 12;
/** Cuánto dura el estado "Agregado ✓" del botón. */
const CONFIRMACION_MS = 1800;

/**
 * Calculadora de la ficha del modelo: m² → pallets completos → piezas.
 * Suma el modelo a la lista de pedido (la foto de la pieza vuela hasta el
 * ícono del header) o abre WhatsApp con solo este modelo.
 */
export function AgregarAlPedido({ tipo, slug, nombre, href, img, datos }: Props) {
  const items = usePedido();
  const enPedido = items.find((i) => i.tipo === tipo && i.slug === slug);
  const [valor, setValor] = useState("");
  const [confirmado, setConfirmado] = useState(false);
  const [mostrarAviso, setMostrarAviso] = useState(false);
  const botonRef = useRef<HTMLButtonElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const ultimoAgregado = useRef(0);
  const inputId = useId();

  useEffect(() => () => window.clearTimeout(timer.current), []);

  // Acepta coma decimal ("12,5") y punto de miles ("1.000"); tope M2_MAX.
  const m2 = parseM2(valor);
  const calculo = m2 !== null ? calcularPedido(datos, m2) : null;
  const item: ItemPedido | null = m2 !== null ? { tipo, slug, nombre, href, m2, datos } : null;

  function agregar(e: { timeStamp: number }) {
    // Guarda inmediata contra doble click (el estado `confirmado` llega un render tarde).
    const ahora = e.timeStamp;
    if (!item || confirmado || ahora - ultimoAgregado.current < 600) return;
    ultimoAgregado.current = ahora;
    agregarItem(item);
    setConfirmado(true);
    setMostrarAviso(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setConfirmado(false), CONFIRMACION_MS);
    if (botonRef.current) volarAlPedido(botonRef.current.getBoundingClientRect(), img, tipo === "teja");
  }

  const etiqueta = confirmado ? "Agregado" : enPedido ? pedidoCopy.actualizar : pedidoCopy.agregar;

  return (
    <Section background="surface" aria-labelledby={`${inputId}-titulo`}>
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-start">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-text-muted">{pedidoCopy.kicker}</p>
          <h2 id={`${inputId}-titulo`} className="mt-2 text-h2 text-text">
            {pedidoCopy.titulo}
          </h2>
          <p className="mt-4 max-w-md text-text">{pedidoCopy.ayuda}</p>
          <p className="mt-2 max-w-md text-sm text-text-muted">
            1 pallet = {formatoNumero(datos.piezasPallet)} piezas ≈ {formatoNumero(datos.m2Pallet)} m² ·{" "}
            {formatoNumero(datos.piezasM2)} piezas por m²
          </p>
          <p className="mt-6 flex max-w-md items-start gap-3 text-sm text-text">
            <IconoCamion />
            <span>{envios.texto}</span>
          </p>
        </div>

        <div className="rounded-[var(--radius)] bg-bg p-6 shadow-[0_18px_40px_-24px_rgb(23_17_17/0.45)] sm:p-8">
          <label htmlFor={inputId} className="font-mono text-xs font-semibold uppercase tracking-widest text-text-muted">
            m² de {tipo === "teja" ? "techo" : "superficie"} · {nombre}
          </label>
          <div className="mt-3 flex items-center gap-3">
            <input
              id={inputId}
              type="text"
              inputMode="decimal"
              autoComplete="off"
              placeholder="Ej. 12"
              value={valor}
              onChange={(e) => {
                setValor(e.target.value.replace(/[^\d.,]/g, "").slice(0, 12));
                setMostrarAviso(false);
                // Si cambia los m² después de agregar, el botón vuelve a estar listo.
                setConfirmado(false);
              }}
              onKeyDown={(e) => e.key === "Enter" && agregar(e)}
              className="w-full max-w-40 rounded-[var(--radius)] border border-border bg-bg px-4 py-3 text-lg text-text outline-none transition-[border-color,box-shadow] duration-200 focus:border-accent focus:shadow-[0_0_0_4px_rgb(60_22_10/0.12)]"
            />
            <span className="text-lg text-text">m²</span>
          </div>

          <div aria-live="polite" className="mt-5 min-h-16 text-sm text-text">
            {calculo ? (
              <div key={`${calculo.pallets}-${calculo.bajoMinimo}`} className="pedido-fade-up">
                <p>
                  Se entrega por pallet completo:{" "}
                  <strong>
                    {formatoNumero(calculo.pallets)} {calculo.pallets === 1 ? "pallet" : "pallets"} = {formatoNumero(calculo.m2Final)} m² (
                    {formatoNumero(calculo.piezas)} piezas)
                  </strong>
                </p>
                {calculo.bajoMinimo && (
                  <AvisoMinimo m2Pallet={datos.m2Pallet} className="mt-3" />
                )}
              </div>
            ) : superaMaximo(valor) ? (
              <p className="pedido-fade-up text-accent">
                Para más de {formatoNumero(M2_MAX)} m² escribinos directo y lo vemos juntos.
              </p>
            ) : valor ? (
              <p className="text-text-muted">Revisá el número: por ejemplo 12 o 12,5.</p>
            ) : (
              <p className="text-text-muted">Ingresá los m² y te calculamos los pallets.</p>
            )}
            {/* Un cuadradito por pallet: los nuevos aparecen con un pop. */}
            {calculo && (
              <div aria-hidden="true" className="mt-3 flex flex-wrap items-center gap-1.5">
                {Array.from({ length: Math.min(calculo.pallets, MAX_PALLETS_VISIBLES) }, (_, i) => (
                  <span
                    key={i}
                    className="pedido-pop block h-3.5 w-3.5 rounded-[4px] bg-accent/85 shadow-[inset_0_-2px_0_rgb(0_0_0/0.25)]"
                    style={{ "--i": i % 6 } as CSSProperties}
                  />
                ))}
                {calculo.pallets > MAX_PALLETS_VISIBLES && (
                  <span className="pedido-fade-up font-mono text-xs text-text-muted">
                    +{calculo.pallets - MAX_PALLETS_VISIBLES}
                  </span>
                )}
              </div>
            )}
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <button
              ref={botonRef}
              type="button"
              onClick={agregar}
              disabled={!item}
              aria-live="polite"
              className={`relative inline-flex min-w-52 items-center justify-center gap-2 overflow-hidden rounded-[var(--radius)] px-6 py-3 font-mono text-sm font-semibold uppercase tracking-wide text-bg transition-[background-color,transform,box-shadow] duration-300 [transition-timing-function:var(--ease-out-expo)] hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-10px_rgb(60_22_10/0.7)] active:translate-y-0 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-60 ${
                confirmado ? "bg-dark" : "bg-accent hover:bg-accent-hover"
              }`}
            >
              <span key={etiqueta} className="pedido-roll inline-flex items-center gap-2">
                {confirmado ? (
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="pedido-check h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4.5 12.5l5 5 10-11" />
                  </svg>
                ) : (
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                )}
                {etiqueta}
              </span>
            </button>
            <a
              href={item ? linkPedido([item]) : undefined}
              aria-disabled={!item}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center justify-center gap-2 rounded-[var(--radius)] border border-border px-6 py-3 font-mono text-sm font-semibold uppercase tracking-wide text-text transition-[background-color,border-color,transform] duration-300 [transition-timing-function:var(--ease-out-expo)] hover:-translate-y-0.5 hover:border-text/40 hover:bg-surface active:translate-y-0 active:scale-[0.97] ${
                item ? "" : "pointer-events-none opacity-60"
              }`}
            >
              {pedidoCopy.consultarSolo}
            </a>
          </div>

          {(mostrarAviso || enPedido) && (
            <p key={mostrarAviso ? "agregado" : `en-${enPedido?.m2}`} className="pedido-fade-up mt-4 text-sm text-text">
              {mostrarAviso ? "Listo, quedó en tu pedido. " : `Ya tenés ${formatoNumero(enPedido!.m2)} m² en tu pedido. `}
              <button
                type="button"
                onClick={() => abrirPedido()}
                className="font-semibold underline decoration-text/30 underline-offset-4 transition-[text-decoration-color] duration-200 hover:decoration-text"
              >
                {pedidoCopy.verPedido} ({items.length}) →
              </button>
            </p>
          )}
        </div>
      </div>
    </Section>
  );
}

/**
 * La foto de la pieza sale del botón y vuela en arco hasta el ícono del pedido
 * del header (X e Y con curvas distintas dibujan la curva). Al llegar avisa
 * con EVENTO_LLEGADA para que el contador salte. Sin animación si el usuario
 * pidió movimiento reducido.
 */
function volarAlPedido(origen: DOMRect, img: string, ampliar: boolean) {
  const avisar = () => window.dispatchEvent(new Event(EVENTO_LLEGADA));
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    requestAnimationFrame(avisar);
    return;
  }
  // El ícono del header recién se monta con el primer producto: esperar un frame.
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      const destino = document.getElementById("boton-pedido")?.getBoundingClientRect();
      if (!destino) return avisar();

      const size = 64;
      const x0 = origen.left + origen.width / 2 - size / 2;
      const y0 = origen.top + origen.height / 2 - size / 2;
      const dx = destino.left + destino.width / 2 - size / 2 - x0;
      const dy = destino.top + destino.height / 2 - size / 2 - y0;

      const ejeX = document.createElement("div");
      ejeX.setAttribute("aria-hidden", "true");
      Object.assign(ejeX.style, { position: "fixed", left: `${x0}px`, top: `${y0}px`, zIndex: "70", pointerEvents: "none" });
      const pieza = document.createElement("div");
      Object.assign(pieza.style, {
        width: `${size}px`,
        height: `${size}px`,
        borderRadius: "14px",
        background: `var(--color-pieza) url("${img}") center / ${ampliar ? "175%" : "contain"} no-repeat`,
        boxShadow: "0 14px 30px -10px rgb(0 0 0 / 0.55)",
      });
      ejeX.appendChild(pieza);
      document.body.appendChild(ejeX);

      const duracion = 820;
      ejeX.animate([{ transform: "translateX(0)" }, { transform: `translateX(${dx}px)` }], {
        duration: duracion,
        easing: "cubic-bezier(0.55, 0, 0.75, 0.35)",
        fill: "forwards",
      });
      const vuelo = pieza.animate(
        [
          { transform: "translateY(0) scale(0.6) rotate(0deg)", opacity: 0 },
          { transform: "translateY(-12px) scale(1.08) rotate(-6deg)", opacity: 1, offset: 0.16 },
          { transform: `translateY(${dy}px) scale(0.28) rotate(8deg)`, opacity: 0.85 },
        ],
        { duration: duracion, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" },
      );
      // Fin del vuelo. El timeout es el respaldo: con la pestaña en segundo
      // plano el navegador pausa las animaciones y onfinish no llega a tiempo.
      let terminado = false;
      const terminar = () => {
        if (terminado) return;
        terminado = true;
        ejeX.remove();
        avisar();
      };
      vuelo.onfinish = terminar;
      window.setTimeout(terminar, duracion + 250);
    }),
  );
}

/** Aviso cuando se piden menos m² que un pallet: se ajusta al mínimo. */
export function AvisoMinimo({ m2Pallet, className = "" }: { m2Pallet: number; className?: string }) {
  return (
    <p
      role="note"
      className={`pedido-fade-up flex items-start gap-2 rounded-[10px] border border-accent/25 bg-accent/[0.07] px-3 py-2 text-sm text-accent ${className}`}
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="mt-0.5 h-4 w-4 shrink-0">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 11v5M12 7.5v.5" strokeLinecap="round" />
      </svg>
      <span>
        El pedido mínimo es <strong>1 pallet ({formatoNumero(m2Pallet)} m²)</strong>. Te lo calculamos con el mínimo.
      </span>
    </p>
  );
}

export function IconoCamion({ className = "mt-0.5 h-5 w-5 shrink-0" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className}>
      <path d="M2 6h11v10H2zM13 9h4.5l3.5 3.5V16h-8" strokeLinejoin="round" />
      <circle cx="6" cy="17.5" r="1.8" fill="var(--color-bg)" />
      <circle cx="17" cy="17.5" r="1.8" fill="var(--color-bg)" />
    </svg>
  );
}
