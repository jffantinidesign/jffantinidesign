"use client";

import { useRef, useState } from "react";
import {
  validateContacto,
  TIPOS_CONSULTA,
  PRODUCTOS_INTERES,
  CONTACTO_LIMITS,
  type ContactoPayload,
} from "@/lib/forms";
import { contacto } from "@/lib/content";
import { Button } from "@/components/Button";
import { linkPedido, mensajePedido, type ItemPedido } from "@/lib/pedido";
import { usePedido } from "@/components/pedido/usePedido";
import { ArmadoPedido } from "@/components/pedido/ArmadoPedido";

type Status = "idle" | "sending" | "success" | "whatsapp" | "error";
type Errors = Partial<Record<keyof ContactoPayload | "pedido", string>>;

/** El formulario se reemplaza por el cartel de éxito (más bajo): llevarlo a la vista. */
function mostrarResultado() {
  requestAnimationFrame(() =>
    document.getElementById("form")?.scrollIntoView({ behavior: "smooth", block: "center" }),
  );
}

/** Lleva al primer campo con error (el botón queda lejos en el formulario de presupuesto). */
function enfocarError(form: HTMLFormElement) {
  requestAnimationFrame(() => {
    const campo = form.querySelector<HTMLElement>('[aria-invalid="true"], fieldset[data-error]');
    campo?.scrollIntoView({ behavior: "smooth", block: "center" });
    campo?.focus({ preventScroll: true });
  });
}

/** "Producto de interés" deducido del pedido (en Presupuesto no se pregunta). */
function productoDelPedido(items: ItemPedido[]): string {
  const tejas = items.some((i) => i.tipo === "teja");
  const celosias = items.some((i) => i.tipo === "celosia");
  return tejas && celosias ? "Ambos" : tejas ? "Tejas" : celosias ? "Celosías" : "";
}

const inputCls =
  "w-full rounded-[var(--radius)] border border-border bg-bg px-4 py-3 text-sm text-text outline-none transition-colors focus-visible:border-accent";
const labelCls = "block text-sm font-medium text-text";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const items = usePedido();
  // null = todavía no eligió: si ya tiene un pedido armado, arranca en Presupuesto.
  const [tipoElegido, setTipoElegido] = useState<string | null>(null);
  const tipo = tipoElegido ?? (items.length > 0 ? "Presupuesto" : "");
  const esPresupuesto = tipo === "Presupuesto";
  const [linkWhatsApp, setLinkWhatsApp] = useState("");
  // Marca de tiempo de montado: si el envío llega demasiado rápido, es un bot.
  const mountedAt = useRef(Date.now());

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setErrors({});

    const form = e.currentTarget;
    const fd = new FormData(form);
    const data = Object.fromEntries(fd.entries()) as Record<string, string>;

    // Presupuesto: el "mensaje" es el pedido armado y sale por WhatsApp.
    if (esPresupuesto) {
      const contactoPedido = {
        nombre: data.nombre?.trim(),
        email: data.email?.trim(),
        telefono: data.telefono?.trim(),
        comentarios: data.comentarios,
      };
      data.mensaje = mensajePedido(items, data.localidad, contactoPedido).slice(0, CONTACTO_LIMITS.mensaje);
      data.productoInteres = productoDelPedido(items);
      const { errors: clientErrors, value } = validateContacto(data);
      const errs: Errors = { ...clientErrors };
      if (items.length === 0) errs.pedido = "Cargá los m² de al menos un modelo.";
      if (Object.keys(errs).length > 0) {
        setErrors(errs);
        setStatus("idle");
        enfocarError(form);
        return;
      }
      // WhatsApp se abre dentro del mismo click (si no, el navegador lo bloquea).
      const link = linkPedido(items, data.localidad, contactoPedido);
      window.open(link, "_blank", "noopener,noreferrer");
      setLinkWhatsApp(link);
      setStatus("whatsapp");
      mostrarResultado();
      // También queda registrado en la planilla de contactos. Si falla no se
      // avisa: el pedido ya salió por WhatsApp.
      fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...value, elapsedMs: Date.now() - mountedAt.current }),
      }).catch(() => {});
      return;
    }

    // Validación en cliente (el server re-valida igual, nunca confiar solo acá).
    const { ok, errors: clientErrors, value } = validateContacto(data);
    if (!ok) {
      setErrors(clientErrors);
      enfocarError(form);
      setStatus("idle");
      return;
    }

    try {
      const res = await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...value, elapsedMs: Date.now() - mountedAt.current }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus("success");
      mostrarResultado();
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "whatsapp") {
    return (
      <div role="status" aria-live="polite" className="pedido-fade-up rounded-[var(--radius)] border border-border bg-surface p-8 text-center">
        <p className="text-h3 text-text">{contacto.form.exitoWhatsApp}</p>
        <p className="mt-3 text-sm text-text-muted">{contacto.form.exitoWhatsAppAyuda}</p>
        <a
          href={linkWhatsApp}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center justify-center gap-2 rounded-[var(--radius)] bg-accent px-6 py-3 font-mono text-sm font-semibold uppercase tracking-wide text-bg transition-colors duration-200 hover:bg-accent-hover"
        >
          <IconoWhatsApp /> Abrir WhatsApp de nuevo
        </a>
      </div>
    );
  }

  if (status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-[var(--radius)] border border-border bg-surface p-8 text-center"
      >
        <p className="text-h3 text-text">{contacto.form.exito}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid grid-cols-1 gap-5 sm:grid-cols-2">
      {/* Honeypot: oculto para humanos, tentador para bots. */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">No completar</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <Field label="Nombre" name="nombre" error={errors.nombre} required maxLength={CONTACTO_LIMITS.nombre} autoComplete="name" className="sm:col-span-1" />
      <Field label="Email" name="email" type="email" error={errors.email} required maxLength={CONTACTO_LIMITS.email} autoComplete="email" className="sm:col-span-1" />
      <Field label="Teléfono" name="telefono" type="tel" error={errors.telefono} maxLength={CONTACTO_LIMITS.telefono} autoComplete="tel" className="sm:col-span-1" />

      <div className="sm:col-span-1">
        <label htmlFor="tipoConsulta" className={labelCls}>
          Tipo de consulta
        </label>
        <select
          id="tipoConsulta"
          name="tipoConsulta"
          value={tipo}
          onChange={(e) => {
            setTipoElegido(e.target.value);
            setErrors({});
          }}
          className={`${inputCls} mt-1.5`}
        >
          <option value="">Elegí una opción</option>
          {TIPOS_CONSULTA.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      {esPresupuesto ? (
        <div key="presupuesto" className="pedido-fade-up grid grid-cols-1 gap-5 sm:col-span-2">
          <ArmadoPedido error={errors.pedido} />
          <div>
            <label htmlFor="localidad" className={labelCls}>
              Localidad / provincia de entrega
            </label>
            <input
              id="localidad"
              name="localidad"
              type="text"
              maxLength={120}
              autoComplete="address-level2"
              placeholder="Ej. Villa Carlos Paz, Córdoba"
              className={`${inputCls} mt-1.5`}
            />
          </div>
          <div>
            <label htmlFor="comentarios" className={labelCls}>
              Comentarios <span className="font-normal text-text-muted">(opcional)</span>
            </label>
            <textarea
              id="comentarios"
              name="comentarios"
              rows={3}
              maxLength={600}
              placeholder="Color (natural o negro), fecha estimada de obra, lo que quieras sumar…"
              className={`${inputCls} mt-1.5 resize-y`}
            />
          </div>
        </div>
      ) : (
        <div key="consulta" className={`grid grid-cols-1 gap-5 sm:col-span-2 ${tipo ? "pedido-fade-up" : ""}`}>
          <div >
            <label htmlFor="productoInteres" className={labelCls}>
              Producto de interés
            </label>
            <select id="productoInteres" name="productoInteres" defaultValue="" className={`${inputCls} mt-1.5`}>
              <option value="">Elegí una opción</option>
              {PRODUCTOS_INTERES.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>
    
          <div >
            <label htmlFor="mensaje" className={labelCls}>
              Mensaje <span className="text-accent">*</span>
            </label>
            <textarea
              id="mensaje"
              name="mensaje"
              required
              rows={5}
              placeholder={
                tipo === "Asesoramiento"
                  ? "Contanos tu proyecto: qué querés resolver, dónde va, medidas aproximadas…"
                  : "Contanos en qué te podemos ayudar."
              }
              maxLength={CONTACTO_LIMITS.mensaje}
              aria-invalid={!!errors.mensaje}
              aria-describedby={errors.mensaje ? "mensaje-error" : undefined}
              className={`${inputCls} mt-1.5 resize-y`}
            />
            {errors.mensaje && (
              <p id="mensaje-error" className="mt-1 text-sm text-accent">
                {errors.mensaje}
              </p>
            )}
          </div>
        </div>
      )}

      {/* [OPCIONAL/RECOMENDADO] Cloudflare Turnstile — dejar preparado, activar
          cuando el cliente lo quiera. Requiere NEXT_PUBLIC_TURNSTILE_SITE_KEY +
          TURNSTILE_SECRET_KEY (server) y verificar el token en /api/contacto.
          <div className="cf-turnstile" data-sitekey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY} /> */}

      <div className="sm:col-span-2">
        <Button type="submit" disabled={status === "sending"} className="w-full sm:w-auto">
          {status === "sending" ? (
            contacto.form.enviando
          ) : esPresupuesto ? (
            <>
              <IconoWhatsApp /> Enviar pedido por WhatsApp
            </>
          ) : (
            "Enviar consulta"
          )}
        </Button>
        <p aria-live="polite" className="mt-3 min-h-5 text-sm text-accent">
          {status === "error" ? contacto.form.error : ""}
        </p>
      </div>
    </form>
  );
}

function IconoWhatsApp() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.87 9.87 0 0 0 4.74 1.21c5.46 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm4.52 11.99c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.13-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.84-.2-.49-.4-.42-.56-.43h-.48c-.16 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.13.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.47-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.29Z" />
    </svg>
  );
}

function Field({
  label,
  name,
  error,
  required,
  type = "text",
  maxLength,
  autoComplete,
  className = "",
}: {
  label: string;
  name: string;
  error?: string;
  required?: boolean;
  type?: string;
  maxLength?: number;
  autoComplete?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={name} className={labelCls}>
        {label} {required && <span className="text-accent">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        maxLength={maxLength}
        autoComplete={autoComplete}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        className={`${inputCls} mt-1.5`}
      />
      {error && (
        <p id={`${name}-error`} className="mt-1 text-sm text-accent">
          {error}
        </p>
      )}
    </div>
  );
}
