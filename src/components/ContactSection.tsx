import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Mail,
  MapPin,
  Phone,
  ShieldAlert,
} from 'lucide-react';
import { PANAMA_CONTACT, SLA_TABLE } from '../data/nexoraData';

interface ContactErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactSection() {
  const [copiedKey, setCopiedKey] = useState<'email' | 'sales' | 'sla' | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ContactErrors>({});
  const [sentBy, setSentBy] = useState<string | null>(null);

  const handleCopy = async (key: 'email' | 'sales' | 'sla', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      setCopiedKey(null);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: ContactErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Ingresa tu nombre.';
    }
    if (!EMAIL_REGEX.test(email.trim())) {
      nextErrors.email = 'Ingresa un correo electrónico válido.';
    }
    if (subject.trim().length < 4) {
      nextErrors.subject = 'Escribe un asunto para tu consulta.';
    }
    if (message.trim().length < 12) {
      nextErrors.message = 'Escribe un mensaje de al menos 12 caracteres.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSentBy(name.trim());
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  return (
    <section
      id="contacto"
      aria-labelledby="contacto-heading"
      className="border-t border-slate-200 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-[#0E7490]">
            Contacto Directo en Panamá
          </p>
          <h2
            id="contacto-heading"
            className="mt-2 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl"
          >
            Coordina una visita técnica o contáctanos ante cualquier consulta.
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Información de Contacto Directo en Panamá */}
          <div className="space-y-6 lg:col-span-6">
            <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-[#F8FAFC]">
              <div className="flex items-start gap-3.5 p-5">
                <MapPin
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#0E7490]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold text-slate-500">Ubicación</p>
                  <p className="mt-0.5 text-sm font-bold text-[#0F172A]">
                    {PANAMA_CONTACT.address}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {PANAMA_CONTACT.coverage}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 p-5">
                <div className="flex items-start gap-3.5">
                  <Mail
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#0E7490]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold text-slate-500">
                      Correo electrónico
                    </p>
                    <a
                      href={`mailto:${PANAMA_CONTACT.email}`}
                      className="text-sm font-bold text-[#0F172A] hover:text-[#0E7490]"
                    >
                      {PANAMA_CONTACT.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('email', PANAMA_CONTACT.email)}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 whitespace-nowrap shrink-0 hover:bg-slate-50"
                >
                  {copiedKey === 'email' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#0E7490]" aria-hidden="true" />
                      Copiado
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copiar
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 p-5">
                <div className="flex items-start gap-3.5">
                  <Phone
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#1B365D]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold text-slate-500">
                      Teléfono comercial
                    </p>
                    <a
                      href={PANAMA_CONTACT.salesPhoneHref}
                      className="font-[family-name:var(--font-mono)] text-sm font-bold text-[#0F172A] tabular-nums hover:text-[#0E7490]"
                    >
                      {PANAMA_CONTACT.salesPhone}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('sales', PANAMA_CONTACT.salesPhone)}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 whitespace-nowrap shrink-0 hover:bg-slate-50"
                >
                  {copiedKey === 'sales' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#0E7490]" aria-hidden="true" />
                      Copiado
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copiar
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 p-5">
                <div className="flex items-start gap-3.5">
                  <ShieldAlert
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#0E7490]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold text-[#0E7490]">
                      Línea de soporte crítico SLA 24/7
                    </p>
                    <a
                      href={PANAMA_CONTACT.slaPhoneHref}
                      className="font-[family-name:var(--font-mono)] text-sm font-bold text-[#0F172A] tabular-nums hover:text-[#0E7490]"
                    >
                      {PANAMA_CONTACT.slaPhone}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('sla', PANAMA_CONTACT.slaPhone)}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 whitespace-nowrap shrink-0 hover:bg-slate-50"
                >
                  {copiedKey === 'sla' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#0E7490]" aria-hidden="true" />
                      Copiado
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copiar
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-start gap-3.5 p-5">
                <Clock
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#1B365D]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold text-slate-500">
                    Horario de atención
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#0F172A]">
                    {PANAMA_CONTACT.hours}
                  </p>
                  <p className="text-xs font-medium text-[#0E7490]">
                    {PANAMA_CONTACT.slaHours}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Formulario de Contacto Rápido */}
          <div className="lg:col-span-6">
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8">
              <h3 className="text-xl font-bold tracking-tight text-[#0F172A]">
                Formulario de contacto rápido
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">
                Escríbenos tus dudas técnicas o solicita una llamada con nuestro equipo de ingeniería.
              </p>

              {sentBy ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-6 rounded-lg border border-cyan-200 bg-white p-5"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#0E7490]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-bold text-[#0F172A]">
                        Mensaje recibido correctamente, {sentBy}
                      </p>
                      <p className="mt-1 text-sm text-slate-600">
                        Gracias por contactar a NEXORA BYTE S.A. Un especialista responderá a tu correo durante nuestra jornada hábil.
                      </p>
                      <button
                        type="button"
                        onClick={() => setSentBy(null)}
                        className="mt-4 inline-flex min-h-10 items-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#0F172A] hover:bg-slate-50"
                      >
                        Enviar otra consulta
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="quick-name"
                        className="block text-sm font-semibold text-[#0F172A]"
                      >
                        Nombre *
                      </label>
                      <input
                        id="quick-name"
                        type="text"
                        autoComplete="name"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                        }}
                        aria-invalid={Boolean(errors.name)}
                        placeholder="Tu nombre"
                        className={`mt-1.5 w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 ${
                          errors.name ? 'border-red-500' : 'border-slate-300 focus:border-[#0E7490]'
                        }`}
                      />
                      {errors.name && (
                        <p
                          role="alert"
                          className="mt-1 flex items-center gap-1 text-xs font-medium text-red-700"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="quick-email"
                        className="block text-sm font-semibold text-[#0F172A]"
                      >
                        Correo *
                      </label>
                      <input
                        id="quick-email"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                        }}
                        aria-invalid={Boolean(errors.email)}
                        placeholder="correo@empresa.pa"
                        className={`mt-1.5 w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 ${
                          errors.email ? 'border-red-500' : 'border-slate-300 focus:border-[#0E7490]'
                        }`}
                      />
                      {errors.email && (
                        <p
                          role="alert"
                          className="mt-1 flex items-center gap-1 text-xs font-medium text-red-700"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="quick-subject"
                      className="block text-sm font-semibold text-[#0F172A]"
                    >
                      Asunto *
                    </label>
                    <input
                      id="quick-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => {
                        setSubject(e.target.value);
                        if (errors.subject) setErrors((p) => ({ ...p, subject: undefined }));
                      }}
                      aria-invalid={Boolean(errors.subject)}
                      placeholder="Ej. Visita técnica en Costa del Este"
                      className={`mt-1.5 w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 ${
                        errors.subject ? 'border-red-500' : 'border-slate-300 focus:border-[#0E7490]'
                      }`}
                    />
                    {errors.subject && (
                      <p
                        role="alert"
                        className="mt-1 flex items-center gap-1 text-xs font-medium text-red-700"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="quick-message"
                      className="block text-sm font-semibold text-[#0F172A]"
                    >
                      Mensaje *
                    </label>
                    <textarea
                      id="quick-message"
                      rows={4}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message) setErrors((p) => ({ ...p, message: undefined }));
                      }}
                      aria-invalid={Boolean(errors.message)}
                      placeholder="Detalla tu consulta técnica o solicitud de reunión..."
                      className={`mt-1.5 w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 ${
                        errors.message ? 'border-red-500' : 'border-slate-300 focus:border-[#0E7490]'
                      }`}
                    />
                    {errors.message && (
                      <p
                        role="alert"
                        className="mt-1 flex items-center gap-1 text-xs font-medium text-red-700"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-[#0F172A] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#1B365D]"
                  >
                    Enviar mensaje
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Tabla Compacta de Tiempos de Respuesta SLA (Severidad 1 a 4) */}
        <div className="mt-14 border-t border-slate-200 pt-12">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold text-[#0E7490]">
                Compromiso de Continuidad Operativa
              </p>
              <h3 className="mt-1 text-xl font-bold tracking-tight text-[#0F172A]">
                Tiempos de respuesta y resolución SLA (Severidad 1 a 4)
              </h3>
            </div>
            <p className="font-[family-name:var(--font-mono)] text-xs text-slate-500">
              Disponibilidad objetivo: 99.9%
            </p>
          </div>

          <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full min-w-[620px] border-collapse text-left text-sm">
              <thead className="border-b border-slate-200 bg-[#F8FAFC] text-xs font-semibold text-slate-600">
                <tr>
                  <th className="px-4 py-3">Nivel de Severidad</th>
                  <th className="px-4 py-3">Tipo de incidente</th>
                  <th className="px-4 py-3">Respuesta</th>
                  <th className="px-4 py-3">Resolución</th>
                  <th className="px-4 py-3">Cobertura</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700">
                {SLA_TABLE.map((row) => (
                  <tr key={row.severity} className="hover:bg-slate-50/70">
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className="font-[family-name:var(--font-mono)] text-xs font-bold text-[#0F172A]">
                        {row.severity}
                      </span>{' '}
                      <span className="text-xs font-semibold text-[#0E7490]">
                        · {row.level}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs sm:text-sm">{row.description}</td>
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
    </section>
  );
}
