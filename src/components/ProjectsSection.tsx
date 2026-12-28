import { useState } from 'react';
import { ArrowUpRight, Layers } from 'lucide-react';
import { SITE_CONFIG, type PortfolioProject } from '../data/siteContent';

type FilterOption = 'todos' | 'cardapio-digital' | 'site-institucional';

const FILTER_OPTIONS: { key: FilterOption; label: string }[] = [
  { key: 'todos', label: 'Todos' },
  { key: 'cardapio-digital', label: 'Cardápio digital' },
  { key: 'site-institucional', label: 'Site institucional' },
];

interface ProjectsSectionProps {
  onSelectProject?: (project: PortfolioProject) => void;
}

export function ProjectsSection({ onSelectProject: _onSelectProject }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('todos');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleProjects =
    activeFilter === 'todos'
      ? SITE_CONFIG.projects
      : SITE_CONFIG.projects.filter((project) => project.filterKey === activeFilter);

  return (
    <section id="projetos" className="border-t border-line py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        {/* Cabeçalho da seção */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[600px]">
            <p className="mb-4 text-xs font-medium tracking-wide text-accent sm:text-[13px]">
              {SITE_CONFIG.projectsSection.kicker}
            </p>
            <h2 className="font-serif text-[clamp(1.85rem,3vw,2.75rem)] font-medium leading-[1.15] tracking-[-0.015em] text-ink">
              {SITE_CONFIG.projectsSection.headline}
            </h2>
            <p className="mt-4 text-base leading-[1.7] text-ink-secondary">
              {SITE_CONFIG.projectsSection.subtitle}
            </p>
          </div>

          {/* Filtro funcional por tipo de projeto */}
          <div
            role="tablist"
            aria-label="Filtrar projetos por tipo"
            className="flex flex-wrap items-center gap-1 rounded-lg bg-surface p-1 self-start lg:self-end"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option.key;
              return (
                <button
                  key={option.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(option.key)}
                  className={`rounded-md px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-all duration-200 sm:text-[13px] ${
                    isActive
                      ? 'bg-canvas text-ink shadow-xs'
                      : 'text-muted hover:text-ink'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Nota discreta sobre os projetos demonstrativos */}
        <p className="mt-6 text-xs leading-relaxed text-muted sm:text-[13px]">
          {SITE_CONFIG.projectsSection.demoNotice}
        </p>

        {/* Grade de projetos */}
        <div
          className={`mt-10 grid grid-cols-1 gap-8 ${
            visibleProjects.length === 1
              ? 'max-w-[540px]'
              : visibleProjects.length === 2
                ? 'md:grid-cols-2'
                : 'md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {visibleProjects.map((project) => {
            const hasImageError = Boolean(failedImages[project.id]);
            return (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-line bg-surface-elevated transition-colors duration-200 hover:border-line-strong"
              >
                {/* Pré-visualização vinculada diretamente ao projeto externo */}
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Abrir projeto demonstrativo ${project.title} em nova aba`}
                  className="relative block aspect-[4/3] w-full overflow-hidden bg-surface focus-visible:outline-offset-[-2px]"
                >
                  {!hasImageError ? (
                    <img
                      src={project.previewImageUrl}
                      alt={project.previewImageAlt}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div
                      className="flex h-full flex-col items-center justify-center gap-2 p-6 text-center"
                      style={{ backgroundColor: project.surfaceHex }}
                    >
                      <Layers className="h-6 w-6 text-muted" strokeWidth={1.4} />
                      <span className="font-serif text-lg text-ink">{project.title}</span>
                    </div>
                  )}

                  {/* Identificação discreta como projeto demonstrativo */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent px-4 pb-3 pt-10">
                    <p className="text-[11px] font-medium tracking-wide text-white/95">
                      Projeto demonstrativo
                    </p>
                  </div>
                </a>

                {/* Conteúdo do card */}
                <div className="flex flex-1 flex-col p-6">
                  {/* Categoria em texto limpo */}
                  <p className="text-xs text-muted">
                    <span>{project.type}</span>
                    <span aria-hidden="true" className="mx-1.5">|</span>
                    <span>{project.segment}</span>
                  </p>

                  <h3 className="mt-2 font-serif text-2xl font-medium tracking-tight text-ink">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-[1.68] text-ink-secondary">
                    {project.description}
                  </p>

                  {/* Ação direta para o projeto externo em nova aba */}
                  <div className="mt-auto pt-6">
                    <div className="border-t border-line pt-4">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-ink whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-accent"
                      >
                        Visualizar projeto
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          strokeWidth={1.7}
                        />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
