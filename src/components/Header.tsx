"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV } from "@/lib/site";
import { BotonPedido } from "@/components/pedido/PedidoDrawer";
import { Miniatura } from "@/components/Miniatura";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);

  // Sombra sutil al scrollear (§9).
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Cerrar los menús al cambiar de ruta.
  useEffect(() => {
    setMobileOpen(false);
    setProductsOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={`header-fade sticky top-0 z-40 bg-dark/95 backdrop-blur transition-shadow duration-200 ${
        scrolled ? "shadow-sm" : ""
      }`}
    >
      <div className="container-app flex items-center justify-between gap-4 py-3">
        <Link href="/" aria-label="Fantini — Inicio" className="block w-32 shrink-0 sm:w-40">
          <Image
            // Variante sin "Materia y diseño": en el header ese texto quedaba
            // ilegible. El sello "Materia y diseño" va grande en el hero de Inicio.
            src="/brand/logo/Fantini-Isologotipo-sinMyD-hueso.svg"
            alt="Fantini"
            width={160}
            height={53}
            className="h-auto w-full"
            priority
          />
        </Link>

        {/* Nav desktop */}
        <nav aria-label="Principal" className="hidden items-center gap-1 md:ml-auto md:flex">
          {NAV.map((item) =>
            "children" in item && item.children ? (
              <div
                key={item.href}
                className="relative"
                onMouseEnter={() => setProductsOpen(true)}
                onMouseLeave={() => setProductsOpen(false)}
              >
                <Link
                  href={item.href}
                  aria-expanded={productsOpen}
                  aria-haspopup="true"
                  className={`flex items-center gap-1 rounded-[var(--radius)] px-3 py-2 font-mono text-sm font-medium uppercase tracking-wide transition-colors hover:text-surface ${
                    isActive(item.href) ? "text-surface" : "text-bg"
                  }`}
                >
                  {item.label}
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </Link>
                {productsOpen && (
                  <div className="absolute left-0 top-full min-w-52 rounded-[var(--radius)] border border-border bg-bg py-2 shadow-md">
                    <Link
                      href={item.href}
                      className="block px-4 py-2 text-sm text-text hover:bg-surface hover:text-accent"
                    >
                      Galería virtual
                    </Link>
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className={`group flex items-center justify-between gap-4 pr-4 text-sm transition-colors hover:bg-surface hover:text-accent ${
                          "thumb" in child ? "py-1 pl-8 text-text-muted" : "sub" in child ? "py-2 pl-8 text-text-muted" : "py-2 pl-4 text-text"
                        }`}
                      >
                        {child.label}
                        {/* Miniatura a la derecha, centrada con el nombre. */}
                        {"thumb" in child && (
                          <Miniatura
                            src={child.thumb}
                            fondo="bg-surface/55 transition-colors group-hover:bg-bg/80"
                          />
                        )}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-[var(--radius)] px-3 py-2 font-mono text-sm font-medium uppercase tracking-wide transition-colors hover:text-surface ${
                  isActive(item.href) ? "text-surface" : "text-bg"
                }`}
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-1 md:contents">
        <BotonPedido />
        {/* Botón hamburguesa (mobile) */}
        <button
          type="button"
          aria-label="Abrir menú"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          onClick={() => setMobileOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-[var(--radius)] text-bg md:hidden"
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
            {mobileOpen ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
        </div>
      </div>

      {/* Nav mobile */}
      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Principal (móvil)"
          className="border-t border-bg/10 bg-dark md:hidden"
        >
          <ul className="container-app flex flex-col gap-1 py-4">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`block rounded-[var(--radius)] px-2 py-2.5 text-base font-medium ${
                    isActive(item.href) ? "text-surface" : "text-bg"
                  }`}
                >
                  {item.label}
                </Link>
                {"children" in item && item.children && (
                  <ul className="ml-4 border-l border-bg/20">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          className={`flex max-w-64 items-center justify-between gap-4 pr-3 text-sm text-bg/70 hover:text-surface ${
                            "thumb" in child ? "py-1 pl-7" : "sub" in child ? "py-2 pl-7" : "py-2 pl-3"
                          }`}
                        >
                          {child.label}
                          {/* Sobre el negro del menú móvil, baldosa crema (hueso de la marca). */}
                          {"thumb" in child && <Miniatura src={child.thumb} fondo="bg-bg" />}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
