import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Printer,
  RotateCcw,
  X,
} from 'lucide-react';
import { SERVICES, type ServiceId } from '../data/nexoraData';

type Modality = 'partida-a' | 'llave-en-mano';

interface QuoteSectionProps {
  preselectedService: ServiceId | null;
  referenceNote: string | null;
  selectionVersion: number;
}

interface FormFields {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  serviceId: ServiceId;
  modality: Modality;
  points: number;
  idfs: number;
  includeFiberOm4: boolean;
  includeFluke: boolean;
  includeMaintenanceSla: boolean;
  comments: string;
}

type FieldErrorKey = 'fullName' | 'company' | 'email' | 'phone';
type FieldErrors = Partial<Record<FieldErrorKey, string>>;

interface QuoteTicket {
  ticketId: string;
  createdAt: string;
  fullName: string;
  company: string;
  email: string;
  phone: string;
  serviceTitle: string;
  modalityLabel: string;
  points: number;
  idfs: number;
  options: string[];
  comments: string;
  subtotal: number;
  itbms: number;
  total: number;
  estimatedDays: string;
}

const RATE_PARTIDA_A = 186.88;
const RATE_LLAVE_EN_MANO = 269.57;
const ITBMS_RATE = 0.07;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PANAMA_PHONE_REGEX = /^(\+?507[\s-]?)?[236789]\d{2,3}[\s-]?\d{4}$/;

const INITIAL_FIELDS: FormFields = {
  fullName: '',
  company: '',
  email: '',
  phone: '',
  serviceId: 'cableado-estructurado',
  modality: 'llave-en-mano',
  points: 60,
  idfs: 2,
  includeFiberOm4: true,
  includeFluke: true,
  includeMaintenanceSla: false,
  comments: '',
};

function validateField(key: FieldErrorKey, value: string): string | undefined {
  const trimmed = value.trim();
  if (key === 'fullName') {
    if (trimmed.length < 3) return 'Ingresa tu nombre completo (mínimo 3 caracteres).';
  }
  if (key === 'company') {
    if (trimmed.length < 2) return 'Ingresa el nombre de tu empresa u organización.';
  }
  if (key === 'email') {
    if (!EMAIL_REGEX.test(trimmed)) {
      return 'Ingresa un correo electrónico válido (ej. nombre@empresa.pa).';
    }
  }
  if (key === 'phone') {
    if (!PANAMA_PHONE_REGEX.test(trimmed)) {
      return 'Ingresa un teléfono válido en Panamá (ej. +507 6000-0000 o 300-4820).';
    }
  }
  return undefined;
}

function formatUsd(amount: number): string {
  return amount.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function QuoteSection({
  preselectedService,
  referenceNote,
  selectionVersion,
}: QuoteSectionProps) {
  const [fields, setFields] = useState<FormFields>(INITIAL_FIELDS);
  const [touched, setTouched] = useState<Partial<Record<FieldErrorKey, boolean>>>({});
  const [errors, setErrors] = useState<FieldErrors>({});
  const [ticket, setTicket] = useState<QuoteTicket | null>(null);

  useEffect(() => {
    if (!preselectedService) return;
    const matchedService = SERVICES.find((s) => s.id === preselectedService);
    setFields((prev) => ({
      ...prev,
      serviceId: preselectedService,
      modality: matchedService ? matchedService.defaultModality : prev.modality,
      includeFluke:
        preselectedService === 'certificacion-fluke' ? true : prev.includeFluke,
      includeMaintenanceSla:
        preselectedService === 'mantenimiento-sla' ? true : prev.includeMaintenanceSla,
      comments:
        referenceNote && prev.comments.trim().length === 0
          ? `Solicito cotización referencial similar al proyecto: ${referenceNote}.`
          : prev.comments,
    }));
  }, [preselectedService, referenceNote, selectionVersion]);

  useEffect(() => {
    if (!ticket) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setTicket(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [ticket]);

  const estimate = useMemo(() => {
    const unitRate =
      fields.modality === 'partida-a' ? RATE_PARTIDA_A : RATE_LLAVE_EN_MANO;
    const basePointsCost = fields.points * unitRate;
    const extraIdfCost = Math.max(0, fields.idfs - 1) * 340;
    const fiberOm4Cost = fields.includeFiberOm4
      ? 950 + fields.idfs * 220
      : 0;
    const flukeCost = fields.includeFluke ? fields.points * 4.5 : 0;
    const maintenanceCost = fields.includeMaintenanceSla
      ? 1450 + fields.points * 3.2
      : 0;

    const subtotal =
      basePointsCost +
      extraIdfCost +
      fiberOm4Cost +
      flukeCost +
      maintenanceCost;
    const itbms = subtotal * ITBMS_RATE;
    const total = subtotal + itbms;

    // Realistic Panama execution schedule scaling (10–60+ calendar days)
    const rawDays = Math.round(
      10 +
        (fields.points / 490) * 42 +
        Math.min(fields.idfs, 20) * 0.45 +
        (fields.modality === 'llave-en-mano' ? 5 : 0)
    );
    const minDays = Math.max(8, rawDays - 3);
    const maxDays = Math.max(minDays + 5, rawDays + 4);
    const weeks = Math.max(2, Math.round(maxDays / 7));

    return {
      unitRate,
      basePointsCost,
      extraIdfCost,
      fiberOm4Cost,
      flukeCost,
      maintenanceCost,
      subtotal,
      itbms,
      total,
      estimatedDays: `${minDays}–${maxDays} días calendario (~${weeks} semanas)`,
    };
  }, [fields]);

  const handleTextChange = (key: FieldErrorKey, value: string) => {
    setFields((prev) => ({ ...prev, [key]: value }));
    if (touched[key]) {
      setErrors((prev) => ({ ...prev, [key]: validateField(key, value) }));
    }
  };

  const handleBlur = (key: FieldErrorKey) => {
    setTouched((prev) => ({ ...prev, [key]: true }));
    setErrors((prev) => ({ ...prev, [key]: validateField(key, fields[key]) }));
  };

  const handlePointsChange = (rawValue: number) => {
    const clamped = Math.max(10, Math.min(600, Number.isNaN(rawValue) ? 10 : rawValue));
    setFields((prev) => ({ ...prev, points: clamped }));
  };

  const handleIdfChange = (rawValue: number) => {
    const clamped = Math.max(1, Math.min(30, Number.isNaN(rawValue) ? 1 : rawValue));
    setFields((prev) => ({ ...prev, idfs: clamped }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: FieldErrors = {
      fullName: validateField('fullName', fields.fullName),
      company: validateField('company', fields.company),
      email: validateField('email', fields.email),
      phone: validateField('phone', fields.phone),
    };

    setTouched({ fullName: true, company: true, email: true, phone: true });
    setErrors(nextErrors);

    const hasErrors = Object.values(nextErrors).some(Boolean);
    if (hasErrors) return;

    const selectedService =
      SERVICES.find((s) => s.id === fields.serviceId) ?? SERVICES[0];

    const selectedOptions: string[] = [];
    if (fields.includeFiberOm4) {
      selectedOptions.push('Backbone de fibra óptica OM4 redundante');
    }
    if (fields.includeFluke) {
      selectedOptions.push('Certificación Fluke Networks DSX-8000');
    }
    if (fields.includeMaintenanceSla) {
      selectedOptions.push('Plan de Mantenimiento Preventivo y SLA');
    }

    const randomTicketNum = Math.floor(1000 + Math.random() * 9000);
    const createdAt = new Date().toLocaleDateString('es-PA', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });

    setTicket({
      ticketId: `NB-COT-2026-${randomTicketNum}`,
      createdAt,
      fullName: fields.fullName.trim(),
      company: fields.company.trim(),
      email: fields.email.trim(),
      phone: fields.phone.trim(),
      serviceTitle: selectedService.title,
      modalityLabel:
        fields.modality === 'partida-a'
          ? 'Solo Partida A (Cableado Pasivo + Certificación)'
          : 'Llave en Mano (Partida A + Partida B Equipos Activos y UPS)',
      points: fields.points,
      idfs: fields.idfs,
      options: selectedOptions,
      comments: fields.comments.trim(),
      subtotal: estimate.subtotal,
      itbms: estimate.itbms,
      total: estimate.total,
      estimatedDays: estimate.estimatedDays,
    });
  };

  const handleNewQuote = () => {
    setTicket(null);
    setFields(INITIAL_FIELDS);
    setTouched({});
    setErrors({});
  };

  return (
    <section
      id="cotizacion"
      aria-labelledby="cotizacion-heading"
      className="border-t border-slate-200 bg-[#F8FAFC] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-[#0E7490]">
            Cotizador Interactivo · Precios Referenciales Panamá
          </p>
          <h2
            id="cotizacion-heading"
            className="mt-2 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl"
          >
            Calcula tu proyecto y genera una solicitud formal de cotización.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Ajusta la cantidad de puntos Cat 6A, pisos o cuartos IDF y la modalidad de contratación para visualizar el estimado referencial con ITBMS 7% incluido al instante.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12"
        >
          {/* COLUMNA IZQUIERDA: FORMULARIO CON VALIDACIÓN EN TIEMPO REAL */}
          <div className="space-y-6 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7">
            {/* Datos de Contacto */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="cot-name"
                  className="block text-sm font-semibold text-[#0F172A]"
                >
                  Nombre completo *
                </label>
                <input
                  id="cot-name"
                  type="text"
                  autoComplete="name"
                  value={fields.fullName}
                  onChange={(e) => handleTextChange('fullName', e.target.value)}
                  onBlur={() => handleBlur('fullName')}
                  aria-invalid={Boolean(errors.fullName)}
                  placeholder="Ej. Ricardo Mendoza"
                  className={`mt-1.5 w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 ${
                    errors.fullName
                      ? 'border-red-500'
                      : 'border-slate-300 focus:border-[#0E7490]'
                  }`}
                />
                {errors.fullName && (
                  <p
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="cot-company"
                  className="block text-sm font-semibold text-[#0F172A]"
                >
                  Empresa / Organización *
                </label>
                <input
                  id="cot-company"
                  type="text"
                  autoComplete="organization"
                  value={fields.company}
                  onChange={(e) => handleTextChange('company', e.target.value)}
                  onBlur={() => handleBlur('company')}
                  aria-invalid={Boolean(errors.company)}
                  placeholder="Ej. Grupo Nova S.A."
                  className={`mt-1.5 w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 ${
                    errors.company
                      ? 'border-red-500'
                      : 'border-slate-300 focus:border-[#0E7490]'
                  }`}
                />
                {errors.company && (
                  <p
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {errors.company}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="cot-email"
                  className="block text-sm font-semibold text-[#0F172A]"
                >
                  Correo electrónico *
                </label>
                <input
                  id="cot-email"
                  type="email"
                  autoComplete="email"
                  value={fields.email}
                  onChange={(e) => handleTextChange('email', e.target.value)}
                  onBlur={() => handleBlur('email')}
                  aria-invalid={Boolean(errors.email)}
                  placeholder="nombre@empresa.pa"
                  className={`mt-1.5 w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 ${
                    errors.email
                      ? 'border-red-500'
                      : 'border-slate-300 focus:border-[#0E7490]'
                  }`}
                />
                {errors.email && (
                  <p
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="cot-phone"
                  className="block text-sm font-semibold text-[#0F172A]"
                >
                  Teléfono en Panamá *
                </label>
                <input
                  id="cot-phone"
                  type="tel"
                  autoComplete="tel"
                  value={fields.phone}
                  onChange={(e) => handleTextChange('phone', e.target.value)}
                  onBlur={() => handleBlur('phone')}
                  aria-invalid={Boolean(errors.phone)}
                  placeholder="+507 6000-0000"
                  className={`mt-1.5 w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 ${
                    errors.phone
                      ? 'border-red-500'
                      : 'border-slate-300 focus:border-[#0E7490]'
                  }`}
                />
                {errors.phone && (
                  <p
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {errors.phone}
                  </p>
                )}
              </div>
            </div>

            {/* Servicio Principal (Sincronizado con los 6 Servicios) */}
            <div className="border-t border-slate-200 pt-5">
              <label
                htmlFor="cot-service"
                className="block text-sm font-semibold text-[#0F172A]"
              >
                Servicio principal
              </label>
              <select
                id="cot-service"
                value={fields.serviceId}
                onChange={(e) =>
                  setFields((prev) => ({
                    ...prev,
                    serviceId: e.target.value as ServiceId,
                  }))
                }
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#0E7490]"
              >
                {SERVICES.map((service) => (
                  <option key={service.id} value={service.id}>
                    {service.index}. {service.title}
                  </option>
                ))}
              </select>
            </div>

            {/* Modalidad de Contratación */}
            <fieldset>
              <legend className="text-sm font-semibold text-[#0F172A]">
                Modalidad de contratación
              </legend>
              <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() =>
                    setFields((prev) => ({ ...prev, modality: 'partida-a' }))
                  }
                  aria-pressed={fields.modality === 'partida-a'}
                  className={`rounded-lg border p-4 text-left transition-colors ${
                    fields.modality === 'partida-a'
                      ? 'border-[#0E7490] bg-[#0E7490]/8 text-[#0F172A]'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold">Solo Partida A</span>
                    <span className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[#0E7490] tabular-nums">
                      ~$186.88 / pto
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-600">
                    Cableado Pasivo Cat 6A + Canalización + Certificación
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setFields((prev) => ({ ...prev, modality: 'llave-en-mano' }))
                  }
                  aria-pressed={fields.modality === 'llave-en-mano'}
                  className={`rounded-lg border p-4 text-left transition-colors ${
                    fields.modality === 'llave-en-mano'
                      ? 'border-[#1B365D] bg-[#1B365D]/8 text-[#0F172A]'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold">Llave en Mano (A + B)</span>
                    <span className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[#1B365D] tabular-nums">
                      ~$269.57 / pto
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-600">
                    Partida A + Equipos Activos, Firewall UTM, Wi-Fi 6 y UPS
                  </p>
                </button>
              </div>
            </fieldset>

            {/* Puntos de Red Cat 6A (Slider + Input) & Pisos/IDFs */}
            <div className="grid grid-cols-1 gap-6 border-t border-slate-200 pt-5 sm:grid-cols-12">
              <div className="sm:col-span-8">
                <div className="flex items-center justify-between gap-3">
                  <label
                    htmlFor="cot-points-number"
                    className="text-sm font-semibold text-[#0F172A]"
                  >
                    Puntos de red Cat 6A (10–600)
                  </label>
                  <input
                    id="cot-points-number"
                    type="number"
                    min={10}
                    max={600}
                    value={fields.points}
                    onChange={(e) => handlePointsChange(Number(e.target.value))}
                    className="w-24 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-right font-[family-name:var(--font-mono)] text-sm font-bold text-[#1B365D] tabular-nums"
                  />
                </div>
                <input
                  id="cot-points-range"
                  type="range"
                  min={10}
                  max={600}
                  step={5}
                  value={fields.points}
                  onChange={(e) => handlePointsChange(Number(e.target.value))}
                  aria-label="Control deslizante de puntos de red Cat 6A"
                  className="mt-3 h-2 w-full cursor-pointer accent-[#0E7490]"
                />
                <div className="mt-1 flex justify-between font-[family-name:var(--font-mono)] text-[11px] text-slate-500 tabular-nums">
                  <span>10 pts</span>
                  <span>150 pts</span>
                  <span>350 pts</span>
                  <span>490 pts</span>
                  <span>600 pts</span>
                </div>
              </div>

              <div className="sm:col-span-4">
                <label
                  htmlFor="cot-idfs"
                  className="block text-sm font-semibold text-[#0F172A]"
                >
                  Pisos / Cuartos IDF
                </label>
                <input
                  id="cot-idfs"
                  type="number"
                  min={1}
                  max={30}
                  value={fields.idfs}
                  onChange={(e) => handleIdfChange(Number(e.target.value))}
                  className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 font-[family-name:var(--font-mono)] text-sm font-bold text-[#0F172A] tabular-nums"
                />
                <p className="mt-1 text-xs text-slate-500">1 MDF + IDFs por nivel</p>
              </div>
            </div>

            {/* Checkboxes Opcionales */}
            <fieldset className="space-y-2.5 border-t border-slate-200 pt-5">
              <legend className="text-sm font-semibold text-[#0F172A]">
                Complementos técnicos opcionales
              </legend>

              <label className="flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-slate-800 hover:border-slate-300">
                <input
                  type="checkbox"
                  checked={fields.includeFiberOm4}
                  onChange={(e) =>
                    setFields((prev) => ({
                      ...prev,
                      includeFiberOm4: e.target.checked,
                    }))
                  }
                  className="h-4 w-4 rounded accent-[#0E7490]"
                />
                <span>Backbone de fibra óptica OM4 redundante</span>
              </label>

              <label className="flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-slate-800 hover:border-slate-300">
                <input
                  type="checkbox"
                  checked={fields.includeFluke}
                  onChange={(e) =>
                    setFields((prev) => ({
                      ...prev,
                      includeFluke: e.target.checked,
                    }))
                  }
                  className="h-4 w-4 rounded accent-[#0E7490]"
                />
                <span>Certificación Fluke Networks DSX-8000 (reportes individuales)</span>
              </label>

              <label className="flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-slate-800 hover:border-slate-300">
                <input
                  type="checkbox"
                  checked={fields.includeMaintenanceSla}
                  onChange={(e) =>
                    setFields((prev) => ({
                      ...prev,
                      includeMaintenanceSla: e.target.checked,
                    }))
                  }
                  className="h-4 w-4 rounded accent-[#0E7490]"
                />
                <span>Plan de Mantenimiento Preventivo y SLA (Severidad 1 ≤ 1 hora)</span>
              </label>
            </fieldset>

            {/* Descripción / Comentarios */}
            <div>
              <label
                htmlFor="cot-comments"
                className="block text-sm font-semibold text-[#0F172A]"
              >
                Descripción del proyecto / comentarios
              </label>
              <textarea
                id="cot-comments"
                rows={3}
                value={fields.comments}
                onChange={(e) =>
                  setFields((prev) => ({ ...prev, comments: e.target.value }))
                }
                placeholder="Indica ubicación en Panamá, requerimientos de Wi-Fi 6, cámaras CCTV PoE, fecha tentativa o necesidad de visita técnica..."
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#0E7490]"
              />
            </div>

            <button
              type="submit"
              className="inline-flex min-h-12 w-full items-center justify-center rounded-lg bg-[#1B365D] px-6 py-3 text-sm font-bold text-white transition-colors duration-150 hover:bg-[#0F172A]"
            >
              Generar Solicitud de Cotización
            </button>
          </div>

          {/* COLUMNA DERECHA: ESTIMADOR DINÁMICO EN VIVO */}
          <aside
            aria-label="Estimador dinámico referencial Panamá"
            className="lg:col-span-5"
          >
            <div className="rounded-xl border border-slate-200 bg-[#0F172A] p-6 text-white sm:p-8 lg:sticky lg:top-24">
              <p className="text-xs font-semibold text-[#06B6D4]">
                Estimador Dinámico en Vivo · Panamá
              </p>
              <h3 className="mt-1.5 text-xl font-bold tracking-tight text-white">
                Resumen Presupuestario Referencial
              </h3>

              <div className="mt-6 space-y-3 border-y border-slate-800 py-5 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-slate-300">
                    Base ({fields.points} pts × ${formatUsd(estimate.unitRate)})
                  </span>
                  <span className="font-[family-name:var(--font-mono)] font-medium text-white tabular-nums">
                    ${formatUsd(estimate.basePointsCost)}
                  </span>
                </div>

                {estimate.extraIdfCost > 0 && (
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-slate-300">
                      Adecuación cuartos IDF ({fields.idfs - 1} adicionales)
                    </span>
                    <span className="font-[family-name:var(--font-mono)] font-medium text-white tabular-nums">
                      ${formatUsd(estimate.extraIdfCost)}
                    </span>
                  </div>
                )}

                {fields.includeFiberOm4 && (
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-slate-300">Backbone Fibra OM4 redundante</span>
                    <span className="font-[family-name:var(--font-mono)] font-medium text-white tabular-nums">
                      ${formatUsd(estimate.fiberOm4Cost)}
                    </span>
                  </div>
                )}

                {fields.includeFluke && (
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-slate-300">Certificación Fluke DSX-8000</span>
                    <span className="font-[family-name:var(--font-mono)] font-medium text-white tabular-nums">
                      ${formatUsd(estimate.flukeCost)}
                    </span>
                  </div>
                )}

                {fields.includeMaintenanceSla && (
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-slate-300">Plan Mantenimiento + SLA anual</span>
                    <span className="font-[family-name:var(--font-mono)] font-medium text-white tabular-nums">
                      ${formatUsd(estimate.maintenanceCost)}
                    </span>
                  </div>
                )}
              </div>

              {/* Subtotal + ITBMS 7% + Total */}
              <div className="mt-5 space-y-2.5 text-sm">
                <div className="flex items-center justify-between text-slate-300">
                  <span>Subtotal estimado</span>
                  <span className="font-[family-name:var(--font-mono)] font-semibold text-white tabular-nums">
                    ${formatUsd(estimate.subtotal)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-slate-300">
                  <span>ITBMS Panamá (7.0%)</span>
                  <span className="font-[family-name:var(--font-mono)] font-semibold text-[#06B6D4] tabular-nums">
                    ${formatUsd(estimate.itbms)}
                  </span>
                </div>
                <div className="mt-4 border-t border-slate-800 pt-4">
                  <p className="text-xs text-slate-400">
                    Total Estimado Referencial (USD / B/.)
                  </p>
                  <p className="mt-1 font-[family-name:var(--font-mono)] text-3xl font-bold tracking-tight text-white tabular-nums">
                    B/. {formatUsd(estimate.total)}{' '}
                    <span className="text-sm font-medium text-[#06B6D4]">USD</span>
                  </p>
                </div>
              </div>

              <div className="mt-6 rounded-lg border border-slate-800 bg-slate-900/70 p-4 text-xs">
                <p className="font-semibold text-slate-200">
                  Tiempo estimado de ejecución:
                </p>
                <p className="mt-1 font-[family-name:var(--font-mono)] text-sm font-semibold text-[#06B6D4] tabular-nums">
                  {estimate.estimatedDays}
                </p>
                <p className="mt-2.5 leading-relaxed text-slate-400">
                  Incluye referencia de materiales, canalización, mano de obra especializada y margen operativo del 16%. Cifra referencial sujeta a visita técnica de replanteo en sitio.
                </p>
              </div>
            </div>
          </aside>
        </form>
      </div>

      {/* MODAL DE CONFIRMACIÓN PROFESIONAL CON TICKET Y PRINT PDF */}
      {ticket && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="ticket-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/75 p-4 backdrop-blur-[2px]"
          onClick={() => setTicket(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-5">
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="mt-0.5 h-6 w-6 shrink-0 text-[#0E7490]"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-[family-name:var(--font-mono)] text-xs font-bold text-[#0E7490]">
                    TICKET {ticket.ticketId} · {ticket.createdAt}
                  </p>
                  <h3
                    id="ticket-modal-title"
                    className="mt-1 text-xl font-bold text-[#0F172A]"
                  >
                    Solicitud de Cotización Confirmada
                  </h3>
                  <p className="mt-1 text-xs text-slate-600">
                    NEXORA BYTE S.A. · Ciudad de Panamá · Respuesta formal en menos de 24 horas hábiles.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setTicket(null)}
                aria-label="Cerrar confirmación de cotización"
                className="no-print inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <dl className="mt-5 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs text-slate-500">Solicitante</dt>
                <dd className="font-semibold text-[#0F172A]">{ticket.fullName}</dd>
                <dd className="text-xs text-slate-600">{ticket.company}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Contacto registrado</dt>
                <dd className="font-medium text-[#0F172A]">{ticket.email}</dd>
                <dd className="font-[family-name:var(--font-mono)] text-xs text-slate-600 tabular-nums">
                  {ticket.phone}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs text-slate-500">Servicio y modalidad</dt>
                <dd className="font-semibold text-[#0F172A]">{ticket.serviceTitle}</dd>
                <dd className="text-xs text-slate-600">{ticket.modalityLabel}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Dimensionamiento</dt>
                <dd className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[#0F172A] tabular-nums">
                  {ticket.points} puntos Cat 6A · {ticket.idfs} piso(s)/IDF
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Ejecución estimada</dt>
                <dd className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[#0E7490] tabular-nums">
                  {ticket.estimatedDays}
                </dd>
              </div>
            </dl>

            {ticket.options.length > 0 && (
              <div className="mt-4 border-t border-slate-200 pt-4">
                <p className="text-xs font-semibold text-slate-500">
                  Complementos incluidos
                </p>
                <ul className="mt-2 space-y-1 text-xs text-slate-700">
                  {ticket.options.map((opt) => (
                    <li key={opt} className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 text-[#0E7490]" aria-hidden="true" />
                      <span>{opt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {ticket.comments && (
              <div className="mt-4 border-t border-slate-200 pt-4">
                <p className="text-xs font-semibold text-slate-500">Comentarios</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-700">
                  {ticket.comments}
                </p>
              </div>
            )}

            <div className="mt-5 rounded-lg border border-slate-200 bg-[#F8FAFC] p-4">
              <div className="flex justify-between text-xs text-slate-600">
                <span>Subtotal referencial</span>
                <span className="font-[family-name:var(--font-mono)] font-semibold tabular-nums">
                  ${formatUsd(ticket.subtotal)} USD
                </span>
              </div>
              <div className="mt-1.5 flex justify-between text-xs text-slate-600">
                <span>ITBMS Panamá (7.0%)</span>
                <span className="font-[family-name:var(--font-mono)] font-semibold tabular-nums">
                  ${formatUsd(ticket.itbms)} USD
                </span>
              </div>
              <div className="mt-3 flex items-baseline justify-between border-t border-slate-200 pt-3">
                <span className="text-sm font-bold text-[#0F172A]">
                  Total Estimado Referencial
                </span>
                <span className="font-[family-name:var(--font-mono)] text-lg font-bold text-[#1B365D] tabular-nums">
                  B/. {formatUsd(ticket.total)} USD
                </span>
              </div>
            </div>

            <div className="no-print mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 pt-5">
              <button
                type="button"
                onClick={handleNewQuote}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 whitespace-nowrap shrink-0 hover:bg-slate-50"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Nueva Cotización
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#1B365D] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 hover:bg-[#0F172A]"
              >
                <Printer className="h-4 w-4" aria-hidden="true" />
                Imprimir / Guardar PDF
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
