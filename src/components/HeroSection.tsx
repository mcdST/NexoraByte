import { useState } from 'react';
import { ArrowRight, CheckCircle2, Shield } from 'lucide-react';
import {
  ABOUT_CONTENT,
  HERO_KPIS,
  HERO_MEDIA,
  LEADERSHIP_TEAM,
  STANDARDS,
} from '../data/nexoraData';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  const [selectedStandardCode, setSelectedStandardCode] = useState<string>(
    STANDARDS[0].code
  );

  const activeStandard =
    STANDARDS.find((item) => item.code === selectedStandardCode) ?? STANDARDS[0];

  return (
    <section id="inicio" aria-labelledby="hero-heading" className="bg-[#F8FAFC]">
      {/* 1. HERO PRINCIPAL */}
      <div className="mx-auto max-w-7xl px-4 pt-10 pb-14 sm:px-6 sm:pt-14 sm:pb-20 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-6 py-1">
            <div>
              <p className="text-sm font-semibold text-[#0E7490]">
                Infraestructura de Redes y Ciberseguridad Corporativa en Panamá
              </p>

              <h1
                id="hero-heading"
                className="mt-4 text-[clamp(2.25rem,4vw,3.5rem)] font-extrabold leading-[1.08] tracking-tight text-[#0F172A]"
              >
                Conectamos tecnología, protegemos posibilidades.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-[17px]">
                Diseño, instalación, certificación Fluke Networks y aseguramiento de redes corporativas bajo normas ANSI/TIA e ISO/IEC para pequeñas, medianas y grandes empresas.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#cotizacion"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#1B365D] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#0F172A]"
              >
                Solicitar Cotización
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#portafolio"
                className="inline-flex min-h-12 items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0F172A] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#0E7490] hover:text-[#0E7490]"
              >
                Ver Proyecto Destacado
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[260px] overflow-hidden rounded-xl border border-slate-200 bg-[#0F172A] aspect-video lg:aspect-auto">
              <ResilientImage
                src={HERO_MEDIA.image}
                alt={HERO_MEDIA.alt}
                fallbackTitle="NEXORA BYTE S.A. — Infraestructura de Redes en Panamá"
                loading="eager"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Panel de Métricas Clave (KPIs) */}
        <div
          aria-label="Indicadores clave de rendimiento de NEXORA BYTE S.A."
          className="mt-14 grid grid-cols-1 gap-6 border-y border-slate-200 py-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8"
        >
          {HERO_KPIS.map((kpi) => (
            <div key={kpi.label} className="space-y-1.5">
              <p className="font-[family-name:var(--font-mono)] text-3xl font-bold tracking-tight text-[#1B365D] tabular-nums">
                {kpi.value}
              </p>
              <p className="text-sm font-bold text-[#0F172A]">{kpi.label}</p>
              <p className="text-sm leading-relaxed text-slate-600">{kpi.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 2. SOBRE NOSOTROS (IDENTIDAD EMPRESARIAL) */}
      <div className="border-t border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#0E7490]">
              Sobre Nosotros · NEXORA BYTE S.A. · Ciudad de Panamá
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
              Ingeniería de redes construida con rigor normativo y respaldo local.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8">
              <p className="text-xs font-semibold text-[#0E7490]">Misión</p>
              <p className="mt-3 text-base leading-relaxed text-slate-700">
                {ABOUT_CONTENT.mission}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8">
              <p className="text-xs font-semibold text-[#1B365D]">Visión</p>
              <p className="mt-3 text-base leading-relaxed text-slate-700">
                {ABOUT_CONTENT.vision}
              </p>
            </div>
          </div>

          {/* 5 Pilares Estratégicos */}
          <div className="mt-12 border-t border-slate-200 pt-10">
            <h3 className="text-base font-bold text-[#0F172A]">
              Pilares estratégicos
            </h3>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
              {ABOUT_CONTENT.pillars.map((pillar, index) => (
                <div key={pillar.title} className="space-y-1.5">
                  <p className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[#0E7490] tabular-nums">
                    0{index + 1}
                  </p>
                  <p className="text-sm font-bold text-[#0F172A]">{pillar.title}</p>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 3. BARRA INTERACTIVA DE ESTÁNDARES Y NORMATIVAS */}
          <div className="mt-14 rounded-xl border border-slate-200 bg-[#0F172A] p-6 text-white sm:p-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold text-[#06B6D4]">
                  Cumplimiento normativo internacional
                </p>
                <h3 className="mt-1.5 text-xl font-bold tracking-tight text-white">
                  Estándares ANSI/TIA e ISO/IEC que rigen cada instalación
                </h3>
              </div>
              <p className="text-xs text-slate-300">
                Selecciona una norma para consultar su aplicación técnica
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Estándares y normativas técnicas"
              className="mt-6 flex flex-wrap gap-2"
            >
              {STANDARDS.map((std) => {
                const isSelected = std.code === activeStandard.code;
                return (
                  <button
                    key={std.code}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedStandardCode(std.code)}
                    className={`min-h-10 rounded-lg px-3.5 py-2 font-[family-name:var(--font-mono)] text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                      isSelected
                        ? 'bg-[#06B6D4] text-[#0F172A]'
                        : 'border border-slate-700 bg-slate-800/70 text-slate-200 hover:border-[#06B6D4]/70 hover:text-white'
                    }`}
                  >
                    {std.code}
                  </button>
                );
              })}
            </div>

            <div
              role="tabpanel"
              className="mt-6 flex flex-col gap-3 border-t border-slate-800 pt-5 sm:flex-row sm:items-start sm:justify-between"
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#06B6D4]">
                  <Shield className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="font-[family-name:var(--font-mono)] font-semibold">
                    {activeStandard.code}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="text-slate-300">{activeStandard.organization}</span>
                </div>
                <p className="text-base font-bold text-white">
                  {activeStandard.title}
                </p>
                <p className="max-w-3xl text-sm leading-relaxed text-slate-300">
                  {activeStandard.application}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-1.5 text-xs font-medium text-[#06B6D4]">
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="whitespace-nowrap">Verificado en obra</span>
              </div>
            </div>
          </div>

          {/* 4. EQUIPO DIRECTIVO */}
          <div className="mt-16 border-t border-slate-200 pt-14">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-sm font-semibold text-[#0E7490]">
                  Equipo Directivo
                </p>
                <h3 className="mt-1.5 text-2xl font-bold tracking-tight text-[#0F172A]">
                  Liderazgo técnico y operativo de NEXORA BYTE S.A.
                </h3>
              </div>
              <p className="text-sm text-slate-600">
                Profesionales dedicados en Ciudad de Panamá
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {LEADERSHIP_TEAM.map((member) => (
                <article
                  key={member.name}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-5"
                >
                  <div>
                    <div
                      aria-hidden="true"
                      className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#1B365D] font-[family-name:var(--font-mono)] text-sm font-bold text-[#06B6D4]"
                    >
                      {member.initials}
                    </div>
                    <h4 className="mt-4 text-base font-bold text-[#0F172A]">
                      {member.name}
                    </h4>
                    <p className="mt-0.5 text-xs font-semibold text-[#0E7490]">
                      {member.role}
                    </p>
                  </div>
                  <p className="mt-3 border-t border-slate-200 pt-3 text-xs leading-relaxed text-slate-600">
                    {member.focus}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
