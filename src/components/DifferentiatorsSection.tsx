import { SITE_CONFIG } from '../data/siteContent';

export function DifferentiatorsSection() {
  return (
    <section
      id="diferenciais"
      className="border-t border-line bg-surface/65 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Título lateral fixo na leitura desktop */}
          <div className="lg:col-span-5">
            <p className="mb-4 text-xs font-medium tracking-wide text-accent sm:text-[13px]">
              {SITE_CONFIG.differentiatorsSection.kicker}
            </p>
            <h2 className="font-serif text-[clamp(1.85rem,3vw,2.65rem)] font-medium leading-[1.16] tracking-[-0.015em] text-ink">
              {SITE_CONFIG.differentiatorsSection.headline}
            </h2>
            <p className="mt-5 max-w-[40ch] text-base leading-[1.7] text-muted">
              Cada decisão de layout, tipografia e navegação nasce da necessidade real do negócio e de quem vai acessar o site.
            </p>
          </div>

          {/* Lista editorial com divisórias sutis (sem excesso de caixas) */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-line border-y border-line">
              {SITE_CONFIG.differentiators.map((item, index) => (
                <div
                  key={item.id}
                  className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                >
                  <span className="text-xs font-medium tabular-nums text-muted sm:col-span-1">
                    {String(index + 1).padStart(2, '0')}.
                  </span>
                  <h3 className="font-serif text-xl font-medium tracking-tight text-ink sm:col-span-4">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-[1.68] text-ink-secondary sm:col-span-7 sm:text-[15px]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
