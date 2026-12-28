import { useState } from 'react';
import { Compass } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteContent';

export function AboutSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="sobre"
      className="border-t border-line bg-surface/65 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Espaço reservado para foto pessoal ou elemento gráfico editorial */}
          <div className="order-2 lg:order-1 lg:col-span-5">
            <figure>
              <div className="aspect-[3/4] w-full overflow-hidden rounded-xl border border-line bg-surface-deep">
                {!imageError ? (
                  <img
                    src={SITE_CONFIG.about.photoUrl}
                    alt={SITE_CONFIG.about.photoAlt}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover object-center"
                  />
                ) : (
                  <div className="flex h-full flex-col items-center justify-center gap-3 p-8 text-center">
                    <Compass className="h-8 w-8 text-muted" strokeWidth={1.3} />
                    <p className="font-serif text-lg text-ink">
                      Espaço para retrato pessoal
                    </p>
                    <p className="max-w-[220px] text-xs text-muted">
                      Substitua pela sua foto profissional no arquivo de configuração.
                    </p>
                  </div>
                )}
              </div>
              {SITE_CONFIG.about.isWorkspacePlaceholder && (
                <figcaption className="mt-3 text-xs text-muted">
                  {SITE_CONFIG.about.caption}
                </figcaption>
              )}
            </figure>
          </div>

          {/* Apresentação */}
          <div className="order-1 lg:order-2 lg:col-span-7">
            <p className="mb-4 text-xs font-medium tracking-wide text-accent sm:text-[13px]">
              {SITE_CONFIG.about.kicker}
            </p>
            <h2 className="font-serif text-[clamp(1.85rem,3vw,2.65rem)] font-medium leading-[1.18] tracking-[-0.015em] text-ink">
              {SITE_CONFIG.about.headline}
            </h2>

            <div className="mt-8 space-y-5 max-w-[60ch] text-base leading-[1.75] text-ink-secondary sm:text-[17px]">
              {SITE_CONFIG.about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-line pt-7 sm:grid-cols-2">
              <div>
                <p className="text-sm font-semibold text-ink">Abordagem estruturada</p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  Olhar de Engenharia de Produção aplicado à organização, clareza e eficiência de cada projeto.
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold text-ink">Foco em negócios reais</p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  Soluções adaptadas ao porte, à rotina e à identidade de pequenos e médios estabelecimentos.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
