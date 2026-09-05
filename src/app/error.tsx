"use client";

import { useEffect } from "react";
import { Button } from "@/components/Button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // En producción esto llega a los logs de Vercel.
    console.error(error);
  }, [error]);

  return (
    <section className="container-app flex min-h-[60vh] flex-col items-start justify-center py-24">
      <p className="font-mono text-sm font-semibold uppercase tracking-widest text-accent">Algo falló</p>
      <h1 className="mt-3 text-h1 text-text">Se nos cayó una teja</h1>
      <p className="mt-5 max-w-md text-lg text-text-muted">
        Tuvimos un problema para mostrar esta página. Probá de nuevo; si sigue, escribinos y lo
        resolvemos.
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Button onClick={reset}>Reintentar</Button>
        <Button href="/" variant="ghost">
          Volver al inicio
        </Button>
      </div>
    </section>
  );
}
