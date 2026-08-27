"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV } from "@/lib/site";
import { Button } from "@/components/Button";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";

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
      className={`sticky top-0 z-40 bg-bg/95 backdrop-blur transition-shadow duration-200 ${
        scrolled ? "shadow-sm" : ""
      }`}
    >
      <div className="container-app flex items-center justify-between gap-4 py-3">
        <Link href="/" aria-label="Tejas Fantini — Inicio" className="block w-32 shrink-0 sm:w-40">
          <ImagePlaceholder ratio="3/1" label="Logo Tejas Fantini" rounded={false} />
        </Link>

        {/* Nav desktop */}
        <nav aria-label="Principal" className="hidden items-center gap-1 md:flex">
          {NAV.map((item) =>
            "children" in item && item.children ? (
              <div
                key={item.href}
                className="relative"
                onMouseEnter={() => setProductsOpen(true)}
                onMouseLeave={() => setProductsOpen(false)}
              >
                <button
                  type="button"
                  aria-expanded={productsOpen}
                  aria-haspopup="true"
                  onClick={() => setProductsOpen((v) => !v)}
                  className={`flex items-center gap-1 rounded-[var(--radius)] px-3 py-2 text-sm font-medium transition-colors hover:text-accent ${
                    isActive(item.href) ? "text-accent" : "text-text"
                  }`}
                >
                  {item.label}
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>
                {productsOpen && (
                  <div className="absolute left-0 top-full min-w-44 rounded-[var(--radius)] border border-border bg-bg py-2 shadow-md">
                    <Link
                      href={item.href}
                      className="block px-4 py-2 text-sm text-text hover:bg-surface hover:text-accent"
                    >
                      Ver todos
                    </Link>
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block px-4 py-2 text-sm text-text hover:bg-surface hover:text-accent"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-[var(--radius)] px-3 py-2 text-sm font-medium transition-colors hover:text-accent ${
                  isActive(item.href) ? "text-accent" : "text-text"
                }`}
              >
                {item.label}
              </Link>
            ),
          )}
          <Button href="/contacto" className="ml-2">
            Pedir presupuesto
          </Button>
        </nav>

        {/* Botón hamburguesa (mobile) */}
        <button
          type="button"
          aria-label="Abrir menú"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          onClick={() => setMobileOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-[var(--radius)] text-text md:hidden"
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
            {mobileOpen ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {/* Nav mobile */}
      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Principal (móvil)"
          className="border-t border-border bg-bg md:hidden"
        >
          <ul className="container-app flex flex-col gap-1 py-4">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`block rounded-[var(--radius)] px-2 py-2.5 text-base font-medium ${
                    isActive(item.href) ? "text-accent" : "text-text"
                  }`}
                >
                  {item.label}
                </Link>
                {"children" in item && item.children && (
                  <ul className="ml-4 border-l border-border">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          className="block px-3 py-2 text-sm text-text-muted hover:text-accent"
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
            <li className="mt-3">
              <Button href="/contacto" className="w-full">
                Pedir presupuesto
              </Button>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
