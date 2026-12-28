import { SITE_CONFIG } from '../data/siteContent';

export function ProcessSection() {
  return (
    <section id="processo" className="border-t border-line py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="max-w-[600px]">
          <p className="mb-4 text-xs font-medium tracking-wide text-accent sm:text-[13px]">
            {SITE_CONFIG.processSection.kicker}
          </p>
          <h2 className="font-serif text-[clamp(1.85rem,3vw,2.75rem)] font-medium leading-[1.15] tracking-[-0.015em] text-ink">
            {SITE_CONFIG.processSection.headline}
          </h2>
          <p className="mt-4 text-base leading-[1.7] text-ink-secondary">
            {SITE_CONFIG.processSection.subtitle}
          </p>
        </div>

        {/* Linha do tempo responsiva */}
        <div className="relative mt-14">
          {/* Trilho horizontal sutil apenas no desktop */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute left-0 right-0 top-[21px] h-[1px] bg-line-strong"
          />

          <ol className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {SITE_CONFIG.processSteps.map((step) => (
              <li
                key={step.number}
                className="relative flex flex-col border-t border-line pt-6 lg:border-t-0 lg:pt-0"
              >
                <div className="relative z-10 inline-flex h-[42px] w-[42px] items-center justify-center rounded-full border border-line-strong bg-canvas text-xs font-semibold tabular-nums text-ink">
                  {step.number}
                </div>

                <h3 className="mt-5 font-serif text-xl font-medium tracking-tight text-ink">
                  {step.title}
                </h3>

                <p className="mt-2.5 text-sm leading-[1.68] text-muted">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
