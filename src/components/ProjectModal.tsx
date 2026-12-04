import { useEffect } from 'react';
import { ArrowRight, MapPin, ShieldCheck, X } from 'lucide-react';
import { type PortfolioProject, type ServiceId } from '../data/nexoraData';
import { ResilientImage } from './ResilientImage';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onQuoteSimilar: (serviceId: ServiceId, projectTitle: string) => void;
}

export function ProjectModal({
  project,
  onClose,
  onQuoteSimilar,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/70 p-4 backdrop-blur-[2px] sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-slate-200 bg-white/95 px-6 py-4 backdrop-blur-sm">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
            <span className="font-semibold text-[#0E7490]">Ficha Técnica</span>
            <span aria-hidden="true">·</span>
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-[family-name:var(--font-mono)] tabular-nums">
              {project.year}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ficha técnica"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-[#0F172A]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <h3
            id="project-modal-title"
            className="text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl"
          >
            {project.title}
          </h3>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-600">
            <span>
              Cliente: <strong className="text-[#0F172A]">{project.client}</strong>
            </span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-[#0E7490]" aria-hidden="true" />
              {project.location}
            </span>
          </div>

          <div className="mt-6 aspect-[4/3] w-full overflow-hidden rounded-lg border border-slate-200 bg-slate-100 sm:aspect-[16/10]">
            <ResilientImage
              src={project.image}
              alt={project.imageAlt}
              fallbackTitle={project.title}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Reference Metrics */}
          <div className="mt-6 grid grid-cols-1 gap-4 border-y border-slate-200 py-5 sm:grid-cols-3">
            <div>
              <p className="text-xs text-slate-500">Resultado destacado</p>
              <p className="mt-1 font-[family-name:var(--font-mono)] text-sm font-bold text-[#0E7490] tabular-nums">
                {project.headlineMetric}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Inversión referencial</p>
              <p className="mt-1 font-[family-name:var(--font-mono)] text-sm font-bold text-[#0F172A] tabular-nums">
                {project.investmentRef}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Tiempo de ejecución</p>
              <p className="mt-1 font-[family-name:var(--font-mono)] text-sm font-bold text-[#0F172A] tabular-nums">
                {project.durationRef}
              </p>
            </div>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-slate-700">
            {project.summary}
          </p>

          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <h4 className="text-sm font-bold text-[#0F172A]">Alcance ejecutado</h4>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                {project.scopeDetails.map((detail) => (
                  <li key={detail} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#0E7490]"
                    />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-bold text-[#0F172A]">
                Equipamiento e infraestructura
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                {project.equipment.map((eq) => (
                  <li key={eq} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#1B365D]"
                    />
                    <span>{eq}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-slate-200 pt-5 text-xs text-slate-600">
            <ShieldCheck className="h-4 w-4 text-[#0E7490] shrink-0" aria-hidden="true" />
            <span className="font-semibold text-[#0F172A]">Normas aplicadas:</span>
            <span className="font-[family-name:var(--font-mono)] text-slate-700">
              {project.standardsApplied.join(' · ')}
            </span>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 pt-6">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-11 items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 whitespace-nowrap shrink-0 transition-colors hover:bg-slate-50"
            >
              Cerrar ficha
            </button>
            <button
              type="button"
              onClick={() => onQuoteSimilar(project.relatedServiceId, project.title)}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#1B365D] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#0F172A]"
            >
              Cotizar un proyecto similar
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
