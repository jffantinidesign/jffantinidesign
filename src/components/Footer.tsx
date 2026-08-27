import Link from "next/link";
import { NAV, CONTACT, whatsappLink } from "@/lib/site";
import { footer } from "@/lib/content";

export function Footer() {
  return (
    <footer className="bg-dark text-white/85">
      <div className="container-app grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        {/* Marca */}
        <div>
          <div className="flex h-12 w-40 items-center justify-center rounded-[var(--radius)] border border-white/20 text-xs text-white/60">
            Logo Tejas Fantini
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">{footer.tagline}</p>
        </div>

        {/* Navegación */}
        <nav aria-label="Pie de página">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-white">Navegación</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-white/70 transition-colors hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contacto */}
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-white">Contacto</h2>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            <li>{CONTACT.address}</li>
            <li>
              <a href={`tel:${CONTACT.phoneDisplay.replace(/\s/g, "")}`} className="hover:text-white">
                {CONTACT.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                WhatsApp: {CONTACT.whatsappDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${CONTACT.email}`} className="hover:text-white">
                {CONTACT.email}
              </a>
            </li>
          </ul>
        </div>

        {/* Redes + horarios */}
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-white">Seguinos</h2>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            <li>
              <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                Instagram {CONTACT.instagramHandle}
              </a>
            </li>
            <li>
              <a href={CONTACT.instagramLadrillos} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                Fantini Ladrillos Cerámicos
              </a>
            </li>
          </ul>
          <h2 className="mt-6 text-sm font-semibold uppercase tracking-wide text-white">Horarios</h2>
          <p className="mt-3 text-sm text-white/70">{CONTACT.horarios}</p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-app py-6 text-xs text-white/60">{footer.legal}</div>
      </div>
    </footer>
  );
}
