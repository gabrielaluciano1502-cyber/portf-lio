import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteContent';

interface HeaderProps {
  onNavigateQuote: () => void;
}

export function Header({ onNavigateQuote }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  const handleQuoteClick = () => {
    setMobileMenuOpen(false);
    onNavigateQuote();
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
        scrolled || mobileMenuOpen
          ? 'border-b border-line bg-canvas/95 backdrop-blur-md'
          : 'border-b border-transparent bg-canvas/80 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-[1200px] items-center justify-between gap-8 px-6 lg:px-8">
        {/* Zona 1: Marca (elemento único, sem subtítulos ou badges acoplados) */}
        <a
          href="#inicio"
          className="font-serif text-xl font-medium tracking-tight text-ink whitespace-nowrap shrink-0 transition-opacity duration-200 hover:opacity-75"
        >
          {SITE_CONFIG.brandName}
        </a>

        {/* Zona 2: Navegação desktop */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-muted"
        >
          {SITE_CONFIG.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-ink after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-ink after:transition-all after:duration-200 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zona 3: Ação principal desktop */}
        <div className="hidden md:flex items-center shrink-0">
          <button
            type="button"
            onClick={handleQuoteClick}
            className="rounded-md bg-ink px-4 py-2 text-sm font-medium text-canvas whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-accent"
          >
            Solicitar orçamento
          </button>
        </div>

        {/* Botão de menu compacto no celular */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="menu-mobile"
          aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
          className="flex md:hidden h-11 w-11 items-center justify-center rounded-md text-ink transition-colors hover:bg-surface"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" strokeWidth={1.6} /> : <Menu className="h-5 w-5" strokeWidth={1.6} />}
        </button>
      </div>

      {/* Menu mobile expandido */}
      {mobileMenuOpen && (
        <div
          id="menu-mobile"
          className="border-t border-line bg-canvas px-6 pb-6 pt-4 md:hidden"
        >
          <nav aria-label="Navegação móvel" className="flex flex-col divide-y divide-line">
            {SITE_CONFIG.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="flex min-h-[48px] items-center text-base font-medium text-ink transition-colors hover:text-accent"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-5">
            <button
              type="button"
              onClick={handleQuoteClick}
              className="flex min-h-[48px] w-full items-center justify-center rounded-md bg-ink px-5 py-3 text-sm font-medium text-canvas transition-colors hover:bg-accent"
            >
              Solicitar orçamento
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
