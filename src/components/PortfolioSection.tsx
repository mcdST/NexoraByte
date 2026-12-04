import { useState } from 'react';
import { ArrowUpRight, Building2, CheckCircle2, FileText, MapPin } from 'lucide-react';
import {
  BRISAS_CASE_STUDY,
  PORTFOLIO_PROJECTS,
  SLA_TABLE,
  type PortfolioFilter,
  type PortfolioProject,
  type ServiceId,
} from '../data/nexoraData';
import { NetworkTopologyDiagram } from './NetworkTopologyDiagram';
import { ProjectModal } from './ProjectModal';
import { ResilientImage } from './ResilientImage';

interface PortfolioSectionProps {
  onQuoteSimilarProject: (serviceId: ServiceId, projectTitle: string) => void;
}

type CaseStudyTab = 'resumen' | 'arquitectura' | 'presupuesto' | 'riesgos';

const CASE_TABS: { id: CaseStudyTab; label: string }[] = [
  { id: 'resumen', label: 'Resumen y Alcance' },
  { id: 'arquitectura', label: 'Arquitectura Física y Lógica' },
  { id: 'presupuesto', label: 'Ejecución y Presupuesto' },
  { id: 'riesgos', label: 'Riesgos y SLAs' },
];

const GALLERY_FILTERS: PortfolioFilter[] = [
  'Todos',
  'Cableado',
  'Ciberseguridad',
  'Wi-Fi & Data Center',
];

export function PortfolioSection({ onQuoteSimilarProject }: PortfolioSectionProps) {
  const [activeTab, setActiveTab] = useState<CaseStudyTab>('resumen');
  const [galleryFilter, setGalleryFilter] = useState<PortfolioFilter>('Todos');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  const filteredProjects =
    galleryFilter === 'Todos'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((project) => project.tags.includes(galleryFilter));

  const handleQuoteFromModal = (serviceId: ServiceId, projectTitle: string) => {
    setSelectedProject(null);
    onQuoteSimilarProject(serviceId, projectTitle);
  };

  const partidaAPercent = (
    (BRISAS_CASE_STUDY.budget.partidaA / BRISAS_CASE_STUDY.budget.totalTurnkey) *
    100
  ).toFixed(1);
  const partidaBPercent = (
    (BRISAS_CASE_STUDY.budget.partidaB / BRISAS_CASE_STUDY.budget.totalTurnkey) *
    100
  ).toFixed(1);

  return (
    <section
      id="portafolio"
      aria-labelledby="portafolio-heading"
      className="border-t border-slate-200 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-[#0E7490]">
            Portafolio y Casos de Ingeniería
          </p>
          <h2
            id="portafolio-heading"
            className="mt-2 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl"
          >
            Proyectos certificados ejecutados en Ciudad de Panamá.
          </h2>
        </div>

        {/* 1. CASO DE ESTUDIO ESTRELLA: EDIFICIO BRISAS DEL GOLF (GRUPO NOVA) */}
        <div className="mt-10 overflow-hidden rounded-xl border border-slate-200 bg-[#F8FAFC]">
          {/* Header Banner */}
          <div className="border-b border-slate-200 bg-[#0F172A] px-6 py-7 text-white sm:px-8">
            <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
              <div>
                <p className="text-xs font-semibold text-[#06B6D4]">
                  Caso de Estudio Estrella · Cliente: {BRISAS_CASE_STUDY.client}
                </p>
                <h3 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {BRISAS_CASE_STUDY.title}
                </h3>
                <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-slate-300">
                  <MapPin className="h-4 w-4 text-[#06B6D4]" aria-hidden="true" />
                  {BRISAS_CASE_STUDY.location}
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  onQuoteSimilarProject(
                    'cableado-estructurado',
                    BRISAS_CASE_STUDY.title
                  )
                }
                className="inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-lg bg-[#06B6D4] px-5 py-2.5 text-sm font-bold text-[#0F172A] whitespace-nowrap shrink-0 transition-colors hover:bg-cyan-400 lg:self-auto"
              >
                Cotizar proyecto similar
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* 4 Interactive Tabs */}
            <div
              role="tablist"
              aria-label="Secciones del caso de estudio Brisas del Golf"
              className="mt-7 flex flex-wrap gap-2 border-t border-slate-800 pt-5"
            >
              {CASE_TABS.map((tab) => {
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveTab(tab.id)}
                    className={`min-h-10 rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 sm:text-sm ${
                      isSelected
                        ? 'bg-white text-[#0F172A]'
                        : 'border border-slate-700 bg-slate-800/60 text-slate-200 hover:border-[#06B6D4] hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tab Panel Content */}
          <div role="tabpanel" className="p-6 sm:p-8">
            {/* TAB 1: RESUMEN Y ALCANCE */}
            {activeTab === 'resumen' && (
              <div className="space-y-8">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {BRISAS_CASE_STUDY.summaryStats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-lg border border-slate-200 bg-white p-5"
                    >
                      <p className="text-xs font-medium text-slate-500">{stat.label}</p>
                      <p className="mt-1.5 font-[family-name:var(--font-mono)] text-2xl font-bold text-[#1B365D] tabular-nums">
                        {stat.value}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                        {stat.sub}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                  <div className="space-y-3 lg:col-span-6">
                    <h4 className="text-base font-bold text-[#0F172A]">
                      Alcance operativo del edificio corporativo
                    </h4>
                    <p className="text-sm leading-relaxed text-slate-600">
                      El proyecto contempla la infraestructura completa de telecomunicaciones y seguridad lógica para una torre de <strong>10 niveles</strong> con <strong>40 oficinas corporativas</strong>, Lobby principal, Sala de Conferencias ejecutiva y Roof-Top social.
                    </p>
                    <p className="text-sm leading-relaxed text-slate-600">
                      La red soporta <strong>204 estaciones fijas</strong> y un rango de <strong>314 a 417 usuarios concurrentes</strong>, respaldada por <strong>490 enlaces horizontales Cat 6A</strong> certificados a 10 Gbps y <strong>46 tomas reguladas UPS</strong> para operación ininterrumpida.
                    </p>
                  </div>

                  {/* Distribution Visual */}
                  <div className="rounded-lg border border-slate-200 bg-white p-5 lg:col-span-6">
                    <div className="flex items-baseline justify-between">
                      <h4 className="text-sm font-bold text-[#0F172A]">
                        Distribución de los 490 enlaces horizontales Cat 6A
                      </h4>
                      <span className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[#0E7490] tabular-nums">
                        100% Fluke DSX-8000
                      </span>
                    </div>

                    <div className="mt-5 space-y-4">
                      {BRISAS_CASE_STUDY.linkBreakdown.map((row) => (
                        <div key={row.label}>
                          <div className="flex items-center justify-between text-xs font-medium text-slate-700">
                            <span>{row.label}</span>
                            <span className="font-[family-name:var(--font-mono)] font-semibold text-[#0F172A] tabular-nums">
                              {row.count} enlaces ({row.percent}%)
                            </span>
                          </div>
                          <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded bg-slate-100">
                            <div
                              className="h-full rounded"
                              style={{
                                width: `${row.percent}%`,
                                backgroundColor: row.color,
                              }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: ARQUITECTURA FÍSICA Y LÓGICA */}
            {activeTab === 'arquitectura' && (
              <div className="space-y-8">
                <NetworkTopologyDiagram />

                {/* 5 VLANs Table (Responsive overflow-x-auto) */}
                <div>
                  <h4 className="text-base font-bold text-[#0F172A]">
                    Segmentación lógica corporativa — Tabla de 5 VLANs
                  </h4>
                  <p className="mt-1 text-sm text-slate-600">
                    Aislamiento estricto por función para proteger videovigilancia, priorizar voz IP y separar visitantes.
                  </p>

                  <div className="mt-4 overflow-x-auto rounded-lg border border-slate-200 bg-white">
                    <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                      <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                        <tr>
                          <th className="px-4 py-3">ID VLAN</th>
                          <th className="px-4 py-3">Nombre</th>
                          <th className="px-4 py-3">Subred CIDR</th>
                          <th className="px-4 py-3">Propósito operativo</th>
                          <th className="px-4 py-3">Política de seguridad</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 text-slate-700">
                        {BRISAS_CASE_STUDY.vlans.map((vlan) => (
                          <tr key={vlan.id} className="hover:bg-slate-50/70">
                            <td className="px-4 py-3 font-[family-name:var(--font-mono)] text-xs font-bold text-[#1B365D] whitespace-nowrap">
                              {vlan.id}
                            </td>
                            <td className="px-4 py-3 font-[family-name:var(--font-mono)] text-xs font-semibold text-[#0F172A] whitespace-nowrap">
                              {vlan.name}
                            </td>
                            <td className="px-4 py-3 font-[family-name:var(--font-mono)] text-xs font-semibold text-[#0E7490] tabular-nums whitespace-nowrap">
                              {vlan.subnet}
                            </td>
                            <td className="px-4 py-3 text-xs sm:text-sm">
                              {vlan.purpose}
                            </td>
                            <td className="px-4 py-3 text-xs text-slate-600">
                              {vlan.securityPolicy}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Real Hardware Specification */}
                <div>
                  <h4 className="text-base font-bold text-[#0F172A]">
                    Equipamiento real especificado y suministrado
                  </h4>
                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {BRISAS_CASE_STUDY.equipment.map((item) => (
                      <div
                        key={item.role}
                        className="rounded-lg border border-slate-200 bg-white p-4"
                      >
                        <p className="text-xs font-semibold text-[#0E7490]">
                          {item.role}
                        </p>
                        <p className="mt-1.5 text-sm font-medium text-[#0F172A]">
                          {item.spec}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: EJECUCIÓN Y PRESUPUESTO */}
            {activeTab === 'presupuesto' && (
              <div className="space-y-8">
                {/* Budget Audit Card */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <div className="rounded-xl border border-slate-200 bg-[#0F172A] p-6 text-white lg:col-span-5">
                    <p className="text-xs font-semibold text-[#06B6D4]">
                      Inversión total llave en mano (ITBMS 7% incluido)
                    </p>
                    <p className="mt-2 font-[family-name:var(--font-mono)] text-3xl font-bold tracking-tight text-white tabular-nums sm:text-4xl">
                      ${BRISAS_CASE_STUDY.budget.totalTurnkey.toLocaleString('en-US', {
                        minimumFractionDigits: 2,
                      })}{' '}
                      <span className="text-base font-medium text-slate-400">USD</span>
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-slate-300">
                      {BRISAS_CASE_STUDY.budget.suppliers}
                    </p>

                    <div className="mt-6 border-t border-slate-800 pt-4 text-xs text-slate-300">
                      <p className="font-semibold text-white">
                        Esquema de pagos por hitos:
                      </p>
                      <p className="mt-1 font-[family-name:var(--font-mono)] text-[#06B6D4]">
                        40% Anticipo · 40% Avance de Obra · 20% Entrega Certificada
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7">
                    <div>
                      <h4 className="text-base font-bold text-[#0F172A]">
                        Desglose de contratación modular
                      </h4>
                      <p className="mt-1 text-sm text-slate-600">
                        Permite contratar únicamente la obra pasiva certificada o la solución llave en mano completa.
                      </p>

                      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4">
                          <p className="text-xs font-semibold text-[#1B365D]">
                            Partida A · Cableado Pasivo y Certificación
                          </p>
                          <p className="mt-1.5 font-[family-name:var(--font-mono)] text-xl font-bold text-[#0F172A] tabular-nums">
                            ${BRISAS_CASE_STUDY.budget.partidaA.toLocaleString('en-US', {
                              minimumFractionDigits: 2,
                            })}{' '}
                            USD
                          </p>
                          <p className="mt-1 font-[family-name:var(--font-mono)] text-xs text-slate-500 tabular-nums">
                            {partidaAPercent}% del proyecto (~$186.88 / punto)
                          </p>
                        </div>

                        <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4">
                          <p className="text-xs font-semibold text-[#0E7490]">
                            Partida B · Equipos Activos y UPS
                          </p>
                          <p className="mt-1.5 font-[family-name:var(--font-mono)] text-xl font-bold text-[#0F172A] tabular-nums">
                            ${BRISAS_CASE_STUDY.budget.partidaB.toLocaleString('en-US', {
                              minimumFractionDigits: 2,
                            })}{' '}
                            USD
                          </p>
                          <p className="mt-1 font-[family-name:var(--font-mono)] text-xs text-slate-500 tabular-nums">
                            {partidaBPercent}% del proyecto (~$82.69 / punto adicional)
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Visual Proportion Bar */}
                    <div className="mt-5">
                      <div className="flex h-3 w-full overflow-hidden rounded bg-slate-100">
                        <div
                          className="h-full bg-[#1B365D]"
                          style={{ width: `${partidaAPercent}%` }}
                          title={`Partida A: ${partidaAPercent}%`}
                        />
                        <div
                          className="h-full bg-[#06B6D4]"
                          style={{ width: `${partidaBPercent}%` }}
                          title={`Partida B: ${partidaBPercent}%`}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* 60-Day Schedule (6 Stages / 9 Weeks) */}
                <div>
                  <h4 className="text-base font-bold text-[#0F172A]">
                    Cronograma de ejecución — 60 días calendario (6 etapas / 9 semanas)
                  </h4>
                  <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {BRISAS_CASE_STUDY.schedule.map((item) => (
                      <div
                        key={item.stage}
                        className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-5"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <span className="font-[family-name:var(--font-mono)] font-bold text-[#0E7490]">
                              {item.stage} · {item.weeks}
                            </span>
                            {item.payment && (
                              <span className="font-[family-name:var(--font-mono)] font-semibold text-[#1B365D]">
                                {item.payment}
                              </span>
                            )}
                          </div>
                          <h5 className="mt-2.5 text-sm font-bold text-[#0F172A]">
                            {item.title}
                          </h5>
                        </div>
                        <p className="mt-3 border-t border-slate-100 pt-2.5 text-xs text-slate-600">
                          Entregable: {item.milestone}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 4: RIESGOS Y SLAs */}
            {activeTab === 'riesgos' && (
              <div className="space-y-8">
                {/* Warranties + ISO 31000 Matrix Summary */}
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div className="rounded-lg border border-slate-200 bg-white p-5">
                    <div className="flex items-center gap-2 text-sm font-bold text-[#0F172A]">
                      <CheckCircle2 className="h-4 w-4 text-[#0E7490]" aria-hidden="true" />
                      Garantía estructural de 25 años
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      Cubre el 100% de los enlaces pasivos Cat 6A y fibra OM4 tras certificación individual con Fluke DSX-8000 y auditoría documental ANSI/TIA-606.
                    </p>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-white p-5">
                    <div className="flex items-center gap-2 text-sm font-bold text-[#0F172A]">
                      <CheckCircle2 className="h-4 w-4 text-[#1B365D]" aria-hidden="true" />
                      Garantía de equipos y mano de obra (12 meses)
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      Respaldo directo sobre configuración, instalación física, equipamiento activo y stock de contingencia en sitio para continuidad 99.9%.
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="text-base font-bold text-[#0F172A]">
                    Matriz de 15 riesgos gestionados bajo ISO 31000
                  </h4>
                  <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
                    {BRISAS_CASE_STUDY.riskGroups.map((group) => (
                      <div
                        key={group.category}
                        className="rounded-lg border border-slate-200 bg-white p-5"
                      >
                        <p className="text-xs font-bold text-[#1B365D]">
                          {group.category}
                        </p>
                        <p className="mt-2 text-xs leading-relaxed text-slate-600">
                          <strong className="text-[#0F172A]">Riesgos cubiertos:</strong>{' '}
                          {group.examples}
                        </p>
                        <p className="mt-2.5 border-t border-slate-100 pt-2.5 text-xs leading-relaxed text-slate-700">
                          <strong className="text-[#0E7490]">Control aplicado:</strong>{' '}
                          {group.mitigation}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* SLA Table (Responsive overflow-x-auto) */}
                <div>
                  <h4 className="text-base font-bold text-[#0F172A]">
                    Acuerdos de Nivel de Servicio (SLA) — Respuesta y Resolución
                  </h4>
                  <div className="mt-4 overflow-x-auto rounded-lg border border-slate-200 bg-white">
                    <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                      <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                        <tr>
                          <th className="px-4 py-3">Severidad</th>
                          <th className="px-4 py-3">Escenario de incidencia</th>
                          <th className="px-4 py-3">Tiempo de respuesta</th>
                          <th className="px-4 py-3">Tiempo de resolución</th>
                          <th className="px-4 py-3">Ventana de atención</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 text-slate-700">
                        {SLA_TABLE.map((row) => (
                          <tr key={row.severity} className="hover:bg-slate-50/70">
                            <td className="px-4 py-3 whitespace-nowrap">
                              <span className="font-[family-name:var(--font-mono)] text-xs font-bold text-[#0F172A]">
                                {row.severity}
                              </span>
                              <span className="ml-2 text-xs font-semibold text-[#0E7490]">
                                ({row.level})
                              </span>
                            </td>
                            <td className="px-4 py-3 text-xs sm:text-sm">
                              {row.description}
                            </td>
                            <td className="px-4 py-3 font-[family-name:var(--font-mono)] text-xs font-bold text-[#1B365D] tabular-nums whitespace-nowrap">
                              {row.responseTime}
                            </td>
                            <td className="px-4 py-3 font-[family-name:var(--font-mono)] text-xs font-semibold text-[#0F172A] tabular-nums whitespace-nowrap">
                              {row.resolutionTime}
                            </td>
                            <td className="px-4 py-3 text-xs text-slate-600 whitespace-nowrap">
                              {row.availability}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 2. GALERÍA FILTRABLE DE PROYECTOS */}
        <div className="mt-16 border-t border-slate-200 pt-14">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-sm font-semibold text-[#0E7490]">
                Galería de Proyectos en Panamá
              </p>
              <h3 className="mt-1.5 text-2xl font-bold tracking-tight text-[#0F172A]">
                Soluciones implementadas para corporativos y PYMEs
              </h3>
            </div>

            <div
              role="group"
              aria-label="Filtrar proyectos del portafolio"
              className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-[#F8FAFC] p-1 self-start lg:self-auto"
            >
              {GALLERY_FILTERS.map((filter) => {
                const isSelected = galleryFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setGalleryFilter(filter)}
                    aria-pressed={isSelected}
                    className={`min-h-9 rounded-md px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 sm:text-sm ${
                      isSelected
                        ? 'bg-[#1B365D] text-white'
                        : 'text-slate-600 hover:bg-white hover:text-[#0F172A]'
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-colors duration-150 hover:border-[#0E7490]/60"
              >
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 text-left"
                  aria-label={`Abrir ficha técnica de ${project.title}`}
                >
                  <ResilientImage
                    src={project.image}
                    alt={project.imageAlt}
                    fallbackTitle={project.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </button>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                      <span className="font-semibold text-[#0E7490]">
                        {project.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.location}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-[family-name:var(--font-mono)] tabular-nums">
                        {project.year}
                      </span>
                    </div>

                    <h4 className="mt-3 text-lg font-bold tracking-tight text-[#0F172A]">
                      {project.title}
                    </h4>

                    <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                      <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                      {project.client}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-slate-200 pt-4">
                    <p className="font-[family-name:var(--font-mono)] text-sm font-bold text-[#1B365D] tabular-nums">
                      {project.headlineMetric}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {project.metricContext}
                    </p>

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="mt-4 inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-[#F8FAFC] px-4 py-2 text-sm font-semibold text-[#0F172A] whitespace-nowrap transition-colors hover:border-[#1B365D] hover:bg-[#1B365D] hover:text-white"
                    >
                      <FileText className="h-4 w-4" aria-hidden="true" />
                      Ver Ficha Técnica
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onQuoteSimilar={handleQuoteFromModal}
      />
    </section>
  );
}
