import { Button } from "@/components/Button";

export default function NotFound() {
  return (
    <section className="container-app flex min-h-[60vh] flex-col items-start justify-center py-24">
      <p className="font-mono text-sm font-semibold uppercase tracking-widest text-accent">Error 404</p>
      <h1 className="mt-3 text-h1 text-text">Esta página no existe</h1>
      <p className="mt-5 max-w-md text-lg text-text-muted">
        La dirección que buscás cambió de lugar o nunca estuvo acá. Volvé al inicio y seguimos.
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Button href="/">Volver al inicio</Button>
        <Button href="/productos" variant="ghost">
          Ver productos
        </Button>
      </div>
    </section>
  );
}
