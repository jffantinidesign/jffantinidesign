import { NextResponse } from "next/server";
import { validateContacto } from "@/lib/forms";
import { getClientIp, isRateLimited } from "@/lib/rate-limit";

// Tamaño máximo del payload: el formulario más largo entra holgado en 8 KB.
const MAX_BODY_BYTES = 8 * 1024;
// Tiempo mínimo de completado (ms): por debajo de esto es casi seguro un bot.
const MIN_ELAPSED_MS = 2000;

export async function POST(request: Request) {
  const ip = getClientIp(request);

  if (isRateLimited(ip, "contacto")) {
    return NextResponse.json(
      { ok: false, error: "Demasiados intentos. Probá de nuevo en unos minutos." },
      { status: 429 },
    );
  }

  // Límite de tamaño (defensa ante payloads gigantes).
  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > MAX_BODY_BYTES) {
    return NextResponse.json({ ok: false, error: "Payload demasiado grande." }, { status: 413 });
  }

  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Datos inválidos." }, { status: 400 });
  }

  const { ok, errors, value } = validateContacto(data);

  // Honeypot: si el campo oculto viene relleno, es un bot. Respondemos ok sin
  // reenviar nada (no le damos pistas de que lo detectamos).
  if (value.website) {
    return NextResponse.json({ ok: true });
  }

  // Verificación de tiempo mínimo de completado.
  const elapsedMs = Number(data.elapsedMs);
  if (Number.isFinite(elapsedMs) && elapsedMs < MIN_ELAPSED_MS) {
    return NextResponse.json({ ok: true }); // silencioso, como el honeypot
  }

  if (!ok) {
    // No reflejamos los datos crudos del usuario en la respuesta (anti-XSS).
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  const url = process.env.GOOGLE_SHEETS_CONTACTO_URL;
  if (!url) {
    console.error("GOOGLE_SHEETS_CONTACTO_URL no está configurada.");
    return NextResponse.json(
      { ok: false, error: "El formulario no está disponible en este momento." },
      { status: 503 },
    );
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        tipo: "contacto",
        fecha: new Date().toISOString(),
        nombre: value.nombre,
        email: value.email,
        telefono: value.telefono,
        tipoConsulta: value.tipoConsulta,
        productoInteres: value.productoInteres,
        mensaje: value.mensaje,
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!res.ok) throw new Error(`Apps Script respondió ${res.status}`);

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Error reenviando el formulario de contacto:", err);
    return NextResponse.json(
      { ok: false, error: "No pudimos enviar tu consulta. Probá de nuevo en un rato." },
      { status: 502 },
    );
  }
}
