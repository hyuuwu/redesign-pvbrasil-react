import { Link } from "react-router-dom";
import { CONTACT, formatPhone, whatsappLink } from "../data/contact";
import { NAV_LINKS } from "./navLinks";

const ICON_PATHS = {
  Instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
    </>
  ),
  Facebook: <path d="M15 8h-2a2 2 0 0 0-2 2v11M8 13h6" />,
};

function SocialIcon({ name }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICON_PATHS[name]}
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="w-full border-t border-outline-variant bg-surface-container-lowest">
      <div className="mx-auto grid max-w-container-max gap-10 px-margin-mobile py-14 md:px-margin-desktop sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-4">
          <Link to="/" className="w-fit opacity-80 transition-opacity hover:opacity-100">
            <img alt="PV Brasil Importação Logo" className="h-16 w-auto object-contain" src="/images/logo.png" />
          </Link>
          <p className="max-w-xs font-body-md text-sm text-on-surface-variant">
            Distribuidora e atacadista de eletrônicos, informática e telefonia na Bahia.
          </p>
          <ul className="flex gap-3" aria-label="Redes sociais">
            {CONTACT.social.map((item) => (
              <li key={item.name}>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.name}
                  title={item.name}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-outline-variant text-on-surface-variant transition-colors hover:border-electric-cyan hover:text-electric-cyan"
                >
                  <SocialIcon name={item.name} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Rodapé">
          <h2 className="mb-4 font-label-sm text-label-sm uppercase tracking-widest text-electric-cyan">Navegação</h2>
          <ul className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <li key={link.path}>
                <Link to={link.path} className="font-body-md text-sm text-on-surface-variant transition-colors hover:text-electric-cyan">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-4 font-label-sm text-label-sm uppercase tracking-widest text-electric-cyan">Contato</h2>
          <ul className="flex flex-col gap-2 font-body-md text-sm text-on-surface-variant">
            <li>
              <a href={whatsappLink(CONTACT.whatsappRetail)} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-electric-cyan">
                Varejo: {formatPhone(CONTACT.whatsappRetail)}
              </a>
            </li>
            <li>
              <a href={whatsappLink(CONTACT.whatsappWholesale)} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-electric-cyan">
                Atacado: {formatPhone(CONTACT.whatsappWholesale)}
              </a>
            </li>
            <li>
              <a href={`mailto:${CONTACT.email}`} className="break-all transition-colors hover:text-electric-cyan">
                {CONTACT.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="mb-4 font-label-sm text-label-sm uppercase tracking-widest text-electric-cyan">Endereço</h2>
          <address className="font-body-md text-sm not-italic text-on-surface-variant">
            <a href={CONTACT.mapsUrl} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-electric-cyan">
              {CONTACT.address.street}<br />
              {CONTACT.address.district}
            </a>
          </address>
          <ul className="mt-4 flex flex-col gap-1 font-body-md text-sm text-on-surface-variant">
            {CONTACT.hours.map((slot) => (
              <li key={slot.days}>
                {slot.days}: <span className="text-on-surface">{slot.time ?? "Fechado"}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-outline-variant/60">
        <p className="mx-auto max-w-container-max px-margin-mobile py-6 font-label-sm text-label-sm text-slate-gray md:px-margin-desktop">
          © {new Date().getFullYear()} PV Brasil Atacado LTDA. Todos os direitos reservados. {/* e feito por luiz, obv*/}
        </p>
      </div>
    </footer>
  );
}
