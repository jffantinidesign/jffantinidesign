"use client";

import { useState } from "react";
import { envios, modelosPedibles, type ModeloPedible } from "@/lib/content";
import { agregarItem, calcularPedido, formatoNumero, parseM2, quitarItem } from "@/lib/pedido";
import { usePedido } from "@/components/pedido/usePedido";
import { IconoCamion } from "@/components/pedido/AgregarAlPedido";
import { Miniatura } from "@/components/Miniatura";

const inputCls =
  "rounded-[var(--radius)] border border-border bg-bg px-3 py-2 text-sm text-text outline-none transition-[border-color,box-shadow] duration-200 focus:border-accent focus:shadow-[0_0_0_3px_rgb(60_22_10/0.12)]";

/**
 * Armado del pedido dentro del formulario de Contacto (tipo "Presupuesto"):
 * todos los modelos con su campo de m². Comparte la lista con la calculadora
 * de las fichas y el panel del header, así que lo que ya estaba sumado aparece
 * cargado y lo que se carga acá queda en el pedido.
 */
export function ArmadoPedido({ error }: { error?: string }) {
  const items = usePedido();
  // Lo que la persona va escribiendo (ej. "12," a medio tipear) antes de ser número.
  const [borradores, setBorradores] = useState<Record<string, string>>({});

  function onCambio(m: ModeloPedible, texto: string) {
    const limpio = texto.replace(/[^\d.,]/g, "").slice(0, 12);
    const k = `${m.tipo}-${m.slug}`;
    setBorradores((b) => ({ ...b, [k]: limpio }));
    const m2 = parseM2(limpio);
    if (m2 !== null) {
      agregarItem({ tipo: m.tipo, slug: m.slug, nombre: m.nombre, href: m.href, m2, datos: m.datos });
    } else {
      quitarItem(m.tipo, m.slug);
    }
  }

  function fila(m: ModeloPedible, i: number) {
    const k = `${m.tipo}-${m.slug}`;
    const item = items.find((it) => it.tipo === m.tipo && it.slug === m.slug);
    const valor = borradores[k] ?? (item ? String(item.m2).replace(".", ",") : "");
    const c = item ? calcularPedido(item.datos, item.m2) : null;
    return (
      <li
        key={k}
        className={`pedido-fade-up flex items-center gap-3 rounded-[var(--radius)] border px-3 py-2.5 transition-[border-color,background-color] duration-300 ${
          item ? "border-accent/40 bg-bg" : "border-border bg-bg/60"
        }`}
        style={{ animationDelay: `${i * 40}ms` }}
      >
        <Miniatura src={`/images/menu/${m.tipo}-${m.slug}.webp`} className="h-11 w-11" />
        <div className="min-w-0 flex-1">
          <label htmlFor={`armado-${k}`} className="block text-sm font-semibold text-text">
            {m.nombre}
          </label>
          <p className="min-h-4 text-xs text-text-muted">
            {c ? (
              <span key={`${c.pallets}-${c.bajoMinimo}`} className="pedido-fade-up inline-block">
                {formatoNumero(c.pallets)} {c.pallets === 1 ? "pallet" : "pallets"} · {formatoNumero(c.m2Final)} m² ·{" "}
                {formatoNumero(c.piezas)} piezas
                {c.bajoMinimo && <span className="text-accent"> · mínimo 1 pallet</span>}
              </span>
            ) : (
              `1 pallet = ${formatoNumero(m.datos.m2Pallet)} m²`
            )}
          </p>
        </div>
        <div className="flex items-center gap-1.5">
          <input
            id={`armado-${k}`}
            type="text"
            inputMode="decimal"
            autoComplete="off"
            placeholder="0"
            value={valor}
            onChange={(e) => onCambio(m, e.target.value)}
            onBlur={() =>
              setBorradores((b) => {
                const resto = { ...b };
                delete resto[k];
                return resto;
              })
            }
            className={`${inputCls} w-20 text-right`}
          />
          <span className="text-sm text-text">m²</span>
        </div>
      </li>
    );
  }

  const totalPallets = items.reduce((t, it) => t + calcularPedido(it.datos, it.m2).pallets, 0);

  return (
    <fieldset
      tabIndex={-1}
      data-error={error ? "" : undefined}
      className={`rounded-[var(--radius)] border bg-surface/50 p-4 outline-none transition-colors duration-300 sm:p-5 ${
        error ? "border-accent" : "border-border"
      }`}
    >
      <legend className="px-1 text-sm font-medium text-text">
        Armá tu pedido <span className="text-accent">*</span>
      </legend>
      <p className="text-sm text-text-muted">
        Poné los m² de cada modelo que necesitás. Se entrega por pallet completo y te lo calculamos al instante.
      </p>

      <div className="mt-4 grid grid-cols-1 gap-5">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-text-muted">Celosías</p>
          <ul className="mt-2 space-y-2">{modelosPedibles.celosias.map(fila)}</ul>
        </div>
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-text-muted">Tejas</p>
          <ul className="mt-2 space-y-2">{modelosPedibles.tejas.map((m, i) => fila(m, i + 5))}</ul>
        </div>
      </div>

      <div aria-live="polite" className="mt-4 min-h-5 text-sm">
        {error ? (
          <p className="text-accent">{error}</p>
        ) : items.length > 0 ? (
          <p key={`${items.length}-${totalPallets}`} className="pedido-fade-up text-text">
            Tu pedido: <strong>{items.length} {items.length === 1 ? "modelo" : "modelos"}</strong> ·{" "}
            <strong>
              {formatoNumero(totalPallets)} {totalPallets === 1 ? "pallet" : "pallets"}
            </strong>
          </p>
        ) : null}
      </div>

      <p className="mt-3 flex items-start gap-2 text-sm text-text">
        <IconoCamion />
        <span>{envios.texto}</span>
      </p>
    </fieldset>
  );
}
