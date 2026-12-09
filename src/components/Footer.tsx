import Link from "next/link";
import Image from "next/image";
import { NAV, CONTACT, DEVELOPER, whatsappLink } from "@/lib/site";
import { footer } from "@/lib/content";
import { sinPendiente } from "@/lib/pendiente";

export function Footer() {
  return (
    <footer className="bg-dark text-bg/85">
      <div className="container-app grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        {/* Marca */}
        <div>
          <Image
            src="/brand/logo/Fantini-Isologotipo-hueso.svg"
            alt="Fantini"
            width={160}
            height={53}
            className="h-auto w-40"
          />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-bg/70">{footer.tagline}</p>
          <Image
            src="/brand/sellos/Fantini-1955-hueso.svg"
            alt="Desde 1955"
            width={96}
            height={96}
            className="mt-6 h-16 w-16 opacity-90"
          />
        </div>

        {/* Navegación */}
        <nav aria-label="Pie de página">
          <h2 className="font-mono text-sm font-semibold uppercase tracking-wide text-bg">Navegación</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-bg/70 transition-colors hover:text-bg">
                  {item.label}
                </Link>
                {/* Categorías de producto siempre en el HTML (el submenú del header
                    solo se monta al abrirlo, y los buscadores no lo ven). */}
                {"children" in item && item.children && (
                  <ul className="mt-2 space-y-2 pl-4">
                    {item.children
                      .filter((child) => !("sub" in child))
                      .map((child) => (
                        <li key={child.href}>
                          <Link href={child.href} className="text-bg/60 transition-colors hover:text-bg">
                            {child.label}
                          </Link>
                        </li>
                      ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>

        {/* Contacto */}
        <div>
          <h2 className="font-mono text-sm font-semibold uppercase tracking-wide text-bg">Contacto</h2>
          <ul className="mt-4 space-y-2 text-sm text-bg/70">
            <li>{CONTACT.address}</li>
            <li>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="hover:text-bg">
                WhatsApp: {CONTACT.whatsappDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${CONTACT.email}`} className="hover:text-bg">
                {CONTACT.email}
              </a>
            </li>
          </ul>
        </div>

        {/* Redes + horarios */}
        <div>
          <h2 className="font-mono text-sm font-semibold uppercase tracking-wide text-bg">Seguinos</h2>
          <ul className="mt-4 space-y-2 text-sm text-bg/70">
            <li>
              <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-bg">
                Instagram {CONTACT.instagramHandle}
              </a>
            </li>
            <li>
              <a href={CONTACT.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-bg">
                Facebook Fantini Tejas Coloniales
              </a>
            </li>
          </ul>
          <h2 className="mt-6 font-mono text-sm font-semibold uppercase tracking-wide text-bg">Horarios</h2>
          <p className="mt-3 text-sm text-bg/70">{sinPendiente(CONTACT.horarios)}</p>
        </div>
      </div>

      <div className="border-t border-bg/10">
        <div className="container-app flex flex-col gap-2 pt-6 pb-24 text-xs sm:flex-row sm:items-center sm:justify-between sm:pb-6 sm:pr-24 text-bg/60">
          <p>{footer.legal}</p>
          {/* Crédito del desarrollador: enlace follow (sin nofollow) a propósito. */}
          <p>
            Diseño y desarrollo:{" "}
            <a href={DEVELOPER.url} target="_blank" rel="noopener" className="transition-colors hover:text-bg">
              {DEVELOPER.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
