/**
 * Rate limiting en memoria, por IP, para las API routes de formularios.
 * No persiste entre instancias serverless frías, pero frena el abuso básico
 * dentro de una instancia "tibia" sin depender de infraestructura externa.
 */

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;

const hits = new Map<string, number[]>();

/** `scope` separa el conteo por formulario para que usar mucho uno no le coma
 * los intentos al otro. */
export function isRateLimited(ip: string, scope: string): boolean {
  const key = `${scope}:${ip}`;
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  return recent.length > MAX_REQUESTS;
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || "unknown";
}
