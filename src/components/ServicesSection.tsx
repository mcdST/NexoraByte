import {
  Activity,
  ArrowUpRight,
  Cable,
  Server,
  ShieldCheck,
  Wifi,
  Wrench,
} from 'lucide-react';
import { SERVICES, type ServiceId } from '../data/nexoraData';

interface ServicesSectionProps {
  onRequestQuoteForService: (serviceId: ServiceId) => void;
}

const SERVICE_ICONS: Record<ServiceId, typeof Cable> = {
  'cableado-estructurado': Cable,
  'redes-wifi6': Wifi,
  'ciberseguridad-cctv': ShieldCheck,
  'cuartos-tecnicos-ups': Server,
  'certificacion-fluke': Activity,
  'mantenimiento-sla': Wrench,
};

export function ServicesSection({ onRequestQuoteForService }: ServicesSectionProps) {
  return (
    <section
      id="servicios"
      aria-labelledby="servicios-heading"
      className="border-t border-slate-200 bg-[#F8FAFC] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#0E7490]">
              Servicios Especializados
            </p>
            <h2
              id="servicios-heading"
              className="mt-2 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl"
            >
              Infraestructura de redes, seguridad perimetral y continuidad operativa.
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-slate-600">
            Seis líneas de ingeniería diseñadas para implementarse de forma modular o llave en mano bajo estándares internacionales.
          </p>
        </div>

        {/* 6 Tarjetas de Servicios */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => {
            const IconComponent = SERVICE_ICONS[service.id];
            return (
              <article
                key={service.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-colors duration-150 hover:border-[#0E7490]/50 sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#1B365D]/8 text-[#1B365D]">
                      <IconComponent className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-[family-name:var(--font-mono)] text-xs font-medium text-slate-500 tabular-nums">
                      {service.index} · {service.category}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-bold tracking-tight text-[#0F172A] sm:text-xl">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {service.summary}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-slate-200 pt-4 text-sm text-slate-700">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#0E7490]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 border-t border-slate-200 pt-5">
                  <button
                    type="button"
                    onClick={() => onRequestQuoteForService(service.id)}
                    className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-[#1B365D] bg-white px-4 py-2.5 text-sm font-semibold text-[#1B365D] whitespace-nowrap transition-colors duration-150 hover:bg-[#1B365D] hover:text-white"
                  >
                    Cotizar este servicio
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
