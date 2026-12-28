import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Monitor } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../data/siteContent';

interface HeroSectionProps {
  onOpenContact: () => void;
}

export function HeroSection({ onOpenContact }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <section
      id="inicio"
      className="relative pt-[68px] pb-16 sm:pb-24 lg:pb-28"
    >
      <div className="mx-auto max-w-[1200px] px-6 pt-10 sm:pt-14 lg:px-8 lg:pt-20">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Coluna de apresentação */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="mb-5 text-xs font-medium tracking-wide text-muted sm:text-[13px]">
              {SITE_CONFIG.hero.audienceNote}
            </p>

            <h1 className="font-serif text-[clamp(2.25rem,4.1vw,3.5rem)] font-medium leading-[1.12] tracking-[-0.02em] text-ink">
              {SITE_CONFIG.hero.headline}
            </h1>

            <p className="mt-6 max-w-[54ch] text-base leading-[1.7] text-ink-secondary sm:text-[17px]">
              {SITE_CONFIG.hero.subheadline}
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <a
                href="#projetos"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-ink px-6 py-3 text-sm font-medium text-canvas whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-accent"
              >
                {SITE_CONFIG.hero.primaryCta}
                <ArrowDownRight className="h-4 w-4" strokeWidth={1.7} />
              </a>

              {whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md border border-line-strong bg-transparent px-6 py-3 text-sm font-medium text-ink whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-ink hover:bg-surface"
                >
                  {SITE_CONFIG.hero.secondaryCta}
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.7} />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md border border-line-strong bg-transparent px-6 py-3 text-sm font-medium text-ink whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-ink hover:bg-surface"
                >
                  {SITE_CONFIG.hero.secondaryCta}
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.7} />
                </button>
              )}
            </div>

            <div className="mt-10 border-t border-line pt-5 text-xs text-muted sm:text-[13px]">
              <span>{SITE_CONFIG.hero.regionNote}</span>
            </div>
          </div>

          {/* Coluna visual: dispositivos em ambiente de estúdio */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[300px] overflow-hidden rounded-xl border border-line bg-surface sm:min-h-[380px] lg:min-h-[460px]">
              {!imageError ? (
                <img
                  src={SITE_CONFIG.hero.imageUrl}
                  alt={SITE_CONFIG.hero.imageAlt}
                  referrerPolicy="no-referrer"
                  loading="eager"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.02]"
                />
              ) : (
                <div className="flex h-full min-h-[340px] flex-col items-center justify-center gap-3 bg-gradient-to-br from-surface to-surface-deep p-8 text-center">
                  <Monitor className="h-8 w-8 text-muted" strokeWidth={1.4} />
                  <p className="font-serif text-lg text-ink">
                    Presença digital responsiva
                  </p>
                  <p className="max-w-xs text-xs text-muted">
                    Experiência pensada para computadores, tablets e celulares.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
