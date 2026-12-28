import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Layers, X } from 'lucide-react';
import type { PortfolioProject } from '../data/siteContent';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onRequestSimilar: (projectTitle: string) => void;
}

export function ProjectModal({ project, onClose, onRequestSimilar }: ProjectModalProps) {
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const hasLiveUrl = Boolean(project.liveUrl && project.liveUrl.trim().length > 0);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      {/* Fundo escurecido */}
      <button
        type="button"
        aria-label="Fechar janela do projeto"
        onClick={onClose}
        className="animate-modal-fade fixed inset-0 bg-ink/55 backdrop-blur-[2px]"
      />

      {/* Conteúdo */}
      <div className="animate-modal-slide relative z-10 max-h-[90vh] w-full max-w-[820px] overflow-y-auto rounded-xl border border-line bg-canvas shadow-xl">
        {/* Topo */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-line bg-canvas/95 px-6 py-4 backdrop-blur-sm">
          <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
            <span>{project.isDemo ? 'Projeto demonstrativo' : 'Projeto publicado'}</span>
            <span aria-hidden="true">·</span>
            <span>{project.segment}</span>
            <span aria-hidden="true">·</span>
            <span>{project.type}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-ink transition-colors hover:bg-surface"
          >
            <X className="h-5 w-5" strokeWidth={1.6} />
          </button>
        </div>

        {/* Corpo */}
        <div className="p-6 sm:p-8">
          {/* Pré-visualização */}
          <div className="relative overflow-hidden rounded-lg border border-line bg-surface">
            <div className="aspect-[16/10] w-full">
              {!imageError ? (
                <img
                  src={project.previewImageUrl}
                  alt={project.previewImageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div
                  className="flex h-full flex-col items-center justify-center gap-2 p-8 text-center"
                  style={{ backgroundColor: project.surfaceHex }}
                >
                  <Layers className="h-7 w-7 text-muted" strokeWidth={1.4} />
                  <p className="font-serif text-xl text-ink">{project.title}</p>
                </div>
              )}
            </div>
            {project.isDemo && (
              <div className="border-t border-line bg-surface px-4 py-2.5 text-xs text-muted">
                Direção visual de referência · O site publicado e sua captura real serão adicionados aqui após a conclusão.
              </div>
            )}
          </div>

          {/* Título e resumo */}
          <div className="mt-7">
            <h3
              id="project-modal-title"
              className="font-serif text-3xl font-medium tracking-tight text-ink sm:text-[34px]"
            >
              {project.title}
            </h3>
            <p className="mt-3 max-w-[65ch] text-base leading-[1.7] text-ink-secondary">
              {project.description}
            </p>
            <p className="mt-3 max-w-[65ch] text-sm leading-[1.7] text-muted">
              {project.conceptNotes}
            </p>
          </div>

          {/* Grade de identidade visual e estrutura */}
          <div className="mt-8 grid grid-cols-1 gap-8 border-t border-line pt-7 md:grid-cols-2">
            <div>
              <h4 className="text-sm font-semibold text-ink">Identidade visual</h4>
              <p className="mt-1 text-xs text-muted">{project.paletteLabel}</p>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {project.palette.map((swatch) => (
                  <div
                    key={swatch.hex}
                    className="flex items-center gap-3 rounded-md border border-line bg-surface-elevated p-2.5"
                  >
                    <span
                      className="h-7 w-7 shrink-0 rounded border border-black/10"
                      style={{ backgroundColor: swatch.hex }}
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-xs font-medium text-ink">{swatch.name}</p>
                      <p className="text-[11px] tabular-nums text-muted">{swatch.hex}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-ink">Estrutura planejada</h4>
              <p className="mt-1 text-xs text-muted">Principais seções previstas no projeto</p>
              <ul className="mt-4 space-y-2.5">
                {project.plannedSections.map((section) => (
                  <li key={section} className="flex items-start gap-2.5 text-sm text-ink-secondary">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" strokeWidth={1.8} />
                    <span>{section}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Ações */}
          <div className="mt-8 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-muted">
              {hasLiveUrl
                ? 'Projeto disponível online para navegação.'
                : 'Status: conceito demonstrativo aguardando publicação.'}
            </p>
            <div className="flex flex-col gap-2.5 sm:flex-row">
              {hasLiveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-ink px-5 py-2.5 text-sm font-medium text-canvas whitespace-nowrap shrink-0 transition-colors hover:bg-accent"
                >
                  Abrir site publicado
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.7} />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => onRequestSimilar(project.title)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-ink px-5 py-2.5 text-sm font-medium text-canvas whitespace-nowrap shrink-0 transition-colors hover:bg-accent"
                >
                  Quero um site nesse estilo
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.7} />
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-line-strong px-5 py-2.5 text-sm font-medium text-ink whitespace-nowrap shrink-0 transition-colors hover:bg-surface"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
