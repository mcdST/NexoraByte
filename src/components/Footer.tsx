import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { PANAMA_CONTACT } from '../data/nexoraData';

type LegalTopic = 'privacidad' | 'terminos' | null;

const FOOTER_LINKS = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#servicios', label: 'Servicios' },
  { href: '#portafolio', label: 'Portafolio' },
  { href: '#cotizacion', label: 'Cotización' },
  { href: '#contacto', label: 'Contacto' },
];

export function Footer() {
  const [legalModal, setLegalModal] = useState<LegalTopic>(null);

  useEffect(() => {
    if (!legalModal) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLegalModal(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [legalModal]);

  return (
    <footer className="border-t border-slate-800 bg-[#0F172A] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="#inicio" aria-label="NEXORA BYTE S.A. — Ir al inicio">
              <BrandLogo inverted />
            </a>
            <p className="mt-3 text-sm font-medium text-[#06B6D4]">
              {PANAMA_CONTACT.tagline}
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-400">
              {PANAMA_CONTACT.company} — Infraestructura de redes corporativas, cableado estructurado certificado y ciberseguridad en {PANAMA_CONTACT.address}.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-sm font-semibold text-white">Secciones</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-slate-400 transition-colors hover:text-[#06B6D4]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-sm font-semibold text-white">Contacto Panamá</p>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>
                <a
                  href={`mailto:${PANAMA_CONTACT.email}`}
                  className="transition-colors hover:text-[#06B6D4]"
                >
                  {PANAMA_CONTACT.email}
                </a>
              </li>
              <li>
                Comercial:{' '}
                <a
                  href={PANAMA_CONTACT.salesPhoneHref}
                  className="font-[family-name:var(--font-mono)] text-slate-200 tabular-nums transition-colors hover:text-[#06B6D4]"
                >
                  {PANAMA_CONTACT.salesPhone}
                </a>
              </li>
              <li>
                SLA 24/7:{' '}
                <a
                  href={PANAMA_CONTACT.slaPhoneHref}
                  className="font-[family-name:var(--font-mono)] text-[#06B6D4] tabular-nums transition-colors hover:text-white"
                >
                  {PANAMA_CONTACT.slaPhone}
                </a>
              </li>
              <li>{PANAMA_CONTACT.address}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {PANAMA_CONTACT.company} Todos los derechos reservados.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => setLegalModal('privacidad')}
              className="text-slate-400 transition-colors hover:text-white"
            >
              Política de Privacidad
            </button>
            <button
              type="button"
              onClick={() => setLegalModal('terminos')}
              className="text-slate-400 transition-colors hover:text-white"
            >
              Términos de Servicio
            </button>
          </div>
        </div>
      </div>

      {legalModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/75 p-4"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="w-full max-w-lg rounded-xl border border-slate-200 bg-white p-6 text-slate-800 shadow-xl sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-4">
              <h3
                id="legal-modal-title"
                className="text-lg font-bold text-[#0F172A]"
              >
                {legalModal === 'privacidad'
                  ? 'Política de Privacidad — NEXORA BYTE S.A.'
                  : 'Términos de Servicio — NEXORA BYTE S.A.'}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                aria-label="Cerrar información legal"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {legalModal === 'privacidad' ? (
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600">
                <p>
                  En cumplimiento con la Ley 81 de Protección de Datos Personales de la República de Panamá, NEXORA BYTE S.A. trata la información suministrada en nuestros formularios exclusivamente para elaborar cotizaciones técnicas, coordinar visitas de replanteo y brindar soporte comercial o SLA.
                </p>
                <p>
                  Los datos no se ceden a terceros sin autorización expresa. Puedes ejercer tus derechos de acceso, rectificación o cancelación escribiendo a {PANAMA_CONTACT.email}.
                </p>
              </div>
            ) : (
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600">
                <p>
                  Los valores calculados por nuestro cotizador en línea constituyen estimaciones referenciales basadas en costos promedio en plaza panameña (ITBMS 7% incluido) y están sujetos a visita técnica de replanteo y verificación de canalizaciones.
                </p>
                <p>
                  La garantía estructural de 25 años aplica a proyectos de cableado pasivo certificados al 100% por NEXORA BYTE S.A. con Fluke DSX-8000 bajo normas ANSI/TIA e ISO/IEC. Equipos activos y mano de obra cuentan con garantía estándar de 12 meses.
                </p>
              </div>
            )}

            <div className="mt-6 flex justify-end border-t border-slate-200 pt-4">
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="inline-flex min-h-10 items-center rounded-lg bg-[#1B365D] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0F172A]"
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
