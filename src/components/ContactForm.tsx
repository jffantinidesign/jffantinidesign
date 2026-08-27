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

type Status = "idle" | "sending" | "success" | "error";
type Errors = Partial<Record<keyof ContactoPayload, string>>;

const inputCls =
  "w-full rounded-[var(--radius)] border border-border bg-bg px-4 py-3 text-sm text-text outline-none transition-colors focus-visible:border-accent";
const labelCls = "block text-sm font-medium text-text";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  // Marca de tiempo de montado: si el envío llega demasiado rápido, es un bot.
  const mountedAt = useRef(Date.now());

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setErrors({});

    const form = e.currentTarget;
    const fd = new FormData(form);
    const data = Object.fromEntries(fd.entries()) as Record<string, string>;

    // Validación en cliente (el server re-valida igual, nunca confiar solo acá).
    const { ok, errors: clientErrors, value } = validateContacto(data);
    if (!ok) {
      setErrors(clientErrors);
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
      form.reset();
    } catch {
      setStatus("error");
    }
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
        <select id="tipoConsulta" name="tipoConsulta" defaultValue="" className={`${inputCls} mt-1.5`}>
          <option value="">Elegí una opción</option>
          {TIPOS_CONSULTA.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      <div className="sm:col-span-2">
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

      <div className="sm:col-span-2">
        <label htmlFor="mensaje" className={labelCls}>
          Mensaje <span className="text-accent">*</span>
        </label>
        <textarea
          id="mensaje"
          name="mensaje"
          required
          rows={5}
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

      {/* [OPCIONAL/RECOMENDADO] Cloudflare Turnstile — dejar preparado, activar
          cuando el cliente lo quiera. Requiere NEXT_PUBLIC_TURNSTILE_SITE_KEY +
          TURNSTILE_SECRET_KEY (server) y verificar el token en /api/contacto.
          <div className="cf-turnstile" data-sitekey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY} /> */}

      <div className="sm:col-span-2">
        <Button type="submit" disabled={status === "sending"} className="w-full sm:w-auto">
          {status === "sending" ? contacto.form.enviando : "Enviar consulta"}
        </Button>
        <p aria-live="polite" className="mt-3 min-h-5 text-sm text-accent">
          {status === "error" ? contacto.form.error : ""}
        </p>
      </div>
    </form>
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
