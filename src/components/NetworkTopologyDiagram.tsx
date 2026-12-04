import { useEffect, useState } from 'react';
import { Maximize2, X, ZoomIn, ZoomOut } from 'lucide-react';
import { ResilientImage } from './ResilientImage';

const DIAGRAM_SRC = './assets/images/diagrama-red-brisas-del-golf.png';
const DIAGRAM_ALT =
  'Diagrama de Red Lógica del Edificio de Oficinas Brisas del Golf: Internet, ISP, Firewall UTM, Core Switch en Rack MDF 42U, backbone vertical Fibra OM4 hacia 20 IDFs por piso, 490 puntos de cableado Cat 6A, Lobby, Sala de conferencias y Roof-top';

export function NetworkTopologyDiagram() {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [zoomLevel, setZoomLevel] = useState<number>(1);

  useEffect(() => {
    if (!isLightboxOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsLightboxOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isLightboxOpen]);

  const openLightbox = () => {
    setZoomLevel(1);
    setIsLightboxOpen(true);
  };

  const handleZoomIn = () => {
    setZoomLevel((prev) => Math.min(2, Number((prev + 0.25).toFixed(2))));
  };

  const handleZoomOut = () => {
    setZoomLevel((prev) => Math.max(1, Number((prev - 0.25).toFixed(2))));
  };

  return (
    <>
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-[#0F172A] px-4 py-3.5 text-white sm:px-6">
          <div>
            <p className="text-sm font-bold text-white">
              Diagrama de Red Lógica — Edificio de Oficinas Brisas del Golf
            </p>
            <p className="mt-0.5 font-[family-name:var(--font-mono)] text-xs text-[#06B6D4]">
              10 Niveles · 1 MDF 42U · 20 IDFs · 490 puntos Cat 6A
            </p>
          </div>
          <button
            type="button"
            onClick={openLightbox}
            className="inline-flex min-h-9 items-center gap-2 rounded-lg border border-slate-700 bg-slate-800/80 px-3.5 py-1.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:border-[#06B6D4] hover:text-[#06B6D4]"
          >
            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            Ampliar diagrama
          </button>
        </div>

        <button
          type="button"
          onClick={openLightbox}
          aria-label="Hacer clic para ampliar el diagrama de red lógica del Edificio Brisas del Golf"
          className="group relative block w-full cursor-zoom-in overflow-hidden bg-white p-3 text-left sm:p-4 focus-visible:outline-2 focus-visible:outline-[#0E7490]"
        >
          <ResilientImage
            src={DIAGRAM_SRC}
            alt={DIAGRAM_ALT}
            fallbackTitle="Diagrama de Red Lógica — Brisas del Golf"
            className="h-auto w-full rounded-lg border border-slate-100 object-contain transition-transform duration-200 group-hover:scale-[1.008]"
          />
          <span className="mt-3 flex items-center justify-center gap-1.5 text-xs font-medium text-slate-500 group-hover:text-[#0E7490]">
            <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
            Haz clic en la imagen para ampliarla y ver el detalle completo
          </span>
        </button>
      </div>

      {/* Modal Lightbox con Zoom */}
      {isLightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Vista ampliada del Diagrama de Red Lógica"
          className="fixed inset-0 z-50 flex flex-col bg-[#0F172A]/90 p-3 backdrop-blur-sm sm:p-6"
          onClick={() => setIsLightboxOpen(false)}
        >
          <div
            className="mx-auto flex w-full max-w-7xl items-center justify-between gap-3 rounded-t-xl border border-b-0 border-slate-700 bg-[#0F172A] px-4 py-3 text-white sm:px-6"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="truncate text-xs font-semibold text-white sm:text-sm">
              Diagrama de Red Lógica — Edificio de Oficinas Brisas del Golf
            </p>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleZoomOut}
                disabled={zoomLevel <= 1}
                aria-label="Reducir zoom"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-800 text-slate-200 transition-colors hover:border-[#06B6D4] hover:text-white disabled:opacity-40"
              >
                <ZoomOut className="h-4 w-4" />
              </button>
              <span className="w-12 text-center font-[family-name:var(--font-mono)] text-xs font-semibold text-[#06B6D4] tabular-nums">
                {Math.round(zoomLevel * 100)}%
              </span>
              <button
                type="button"
                onClick={handleZoomIn}
                disabled={zoomLevel >= 2}
                aria-label="Aumentar zoom"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-800 text-slate-200 transition-colors hover:border-[#06B6D4] hover:text-white disabled:opacity-40"
              >
                <ZoomIn className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsLightboxOpen(false)}
                aria-label="Cerrar vista ampliada"
                className="ml-1 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-800 text-slate-200 transition-colors hover:bg-slate-700 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div
            className="mx-auto flex-1 w-full max-w-7xl overflow-auto rounded-b-xl border border-slate-700 bg-white p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="mx-auto origin-top-left transition-transform duration-150"
              style={{ width: `${zoomLevel * 100}%` }}
            >
              <ResilientImage
                src={DIAGRAM_SRC}
                alt={DIAGRAM_ALT}
                fallbackTitle="Diagrama de Red Lógica — Brisas del Golf"
                className="h-auto w-full rounded object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
