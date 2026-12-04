import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  activeSection: string;
}

const NAV_LINKS = [
  { href: '#inicio', id: 'inicio', label: 'Inicio' },
  { href: '#servicios', id: 'servicios', label: 'Servicios' },
  { href: '#portafolio', id: 'portafolio', label: 'Portafolio' },
  { href: '#cotizacion', id: 'cotizacion', label: 'Cotización' },
  { href: '#contacto', id: 'contacto', label: 'Contacto' },
];

export function Navbar({ activeSection }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line NB Monogram + NEXORA BYTE */}
        <a
          href="#inicio"
          onClick={handleNavClick}
          className="whitespace-nowrap shrink-0 rounded-md py-1"
          aria-label="NEXORA BYTE S.A. — Ir al inicio"
        >
          <BrandLogo />
        </a>

        {/* Zone 2: 5 concise single-line text links */}
        <nav
          aria-label="Navegación principal"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-[#0E7490]'
                    : 'text-slate-600 hover:text-[#0F172A]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-0.5 bg-[#0E7490] transition-transform duration-150 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#cotizacion"
            onClick={handleNavClick}
            className="hidden sm:inline-flex min-h-10 items-center justify-center rounded-lg bg-[#1B365D] px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#0F172A]"
          >
            Cotizar Ahora
          </a>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú de navegación'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#0F172A] transition-colors hover:bg-slate-100 lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Navegación móvil"
          className="border-t border-slate-200 bg-white px-4 py-4 shadow-sm lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={handleNavClick}
                  className={`flex min-h-11 items-center rounded-lg px-3.5 py-2.5 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#0E7490]/10 text-[#0E7490]'
                      : 'text-slate-700 hover:bg-slate-50 hover:text-[#0F172A]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <a
              href="#cotizacion"
              onClick={handleNavClick}
              className="mt-2 flex min-h-11 items-center justify-center rounded-lg bg-[#1B365D] px-4 py-2.5 text-base font-semibold text-white transition-colors hover:bg-[#0F172A]"
            >
              Cotizar Ahora
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
