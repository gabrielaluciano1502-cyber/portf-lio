import { SITE_CONFIG, buildWhatsAppUrl } from '../data/siteContent';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsappUrl = buildWhatsAppUrl();
  const hasEmail = Boolean(SITE_CONFIG.contact.email.trim());

  return (
    <footer className="border-t border-canvas/15 bg-ink text-canvas">
      <div className="mx-auto max-w-[1200px] px-6 py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Marca e descrição */}
          <div className="lg:col-span-5">
            <a
              href="#inicio"
              className="font-serif text-xl font-medium tracking-tight text-canvas"
            >
              {SITE_CONFIG.brandName}
            </a>
            <p className="mt-3 max-w-[38ch] text-sm leading-[1.7] text-canvas/70">
              {SITE_CONFIG.brandDescription}
            </p>
          </div>

          {/* Navegação */}
          <div className="lg:col-span-3">
            <p className="text-xs font-medium text-canvas/55">Navegação</p>
            <ul className="mt-3.5 space-y-2.5 text-sm text-canvas/80">
              {SITE_CONFIG.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors duration-200 hover:text-canvas"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contato e região */}
          <div className="lg:col-span-4">
            <p className="text-xs font-medium text-canvas/55">Contato e atendimento</p>
            <div className="mt-3.5 space-y-2.5 text-sm text-canvas/80">
              <p>
                {whatsappUrl ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-canvas"
                  >
                    WhatsApp: {SITE_CONFIG.contact.whatsappDisplay}
                  </a>
                ) : (
                  <span className="text-canvas/65">
                    WhatsApp: {SITE_CONFIG.contact.whatsappPlaceholderLabel}
                  </span>
                )}
              </p>
              <p>
                {hasEmail ? (
                  <a
                    href={`mailto:${SITE_CONFIG.contact.email}`}
                    className="transition-colors hover:text-canvas"
                  >
                    {SITE_CONFIG.contact.email}
                  </a>
                ) : (
                  <span className="text-canvas/65">
                    {SITE_CONFIG.contact.emailPlaceholderLabel}
                  </span>
                )}
              </p>
              <p className="pt-1 text-canvas/75">{SITE_CONFIG.serviceArea}</p>
              <p className="text-xs text-canvas/60">{SITE_CONFIG.remoteAvailability}</p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-canvas/15 pt-6 text-xs text-canvas/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {SITE_CONFIG.brandName}. Todos os direitos reservados.
          </p>
          <p>Projetos desenvolvidos sob medida para pequenos e médios negócios.</p>
        </div>
      </div>
    </footer>
  );
}
