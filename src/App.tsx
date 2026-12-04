import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { QuoteSection } from './components/QuoteSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ChatAssistant } from './components/ChatAssistant';
import { type ServiceId } from './data/nexoraData';

const TRACKED_SECTIONS = [
  'inicio',
  'servicios',
  'portafolio',
  'cotizacion',
  'contacto',
];

export function App() {
  const [activeSection, setActiveSection] = useState<string>('inicio');
  const [preselectedService, setPreselectedService] = useState<ServiceId | null>(null);
  const [referenceNote, setReferenceNote] = useState<string | null>(null);
  const [selectionVersion, setSelectionVersion] = useState(0);

  useEffect(() => {
    const elements = TRACKED_SECTIONS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-18% 0px -55% 0px',
        threshold: [0.08, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToQuote = () => {
    const target = document.getElementById('cotizacion');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleRequestQuoteForService = (serviceId: ServiceId) => {
    setPreselectedService(serviceId);
    setReferenceNote(null);
    setSelectionVersion((v) => v + 1);
    scrollToQuote();
  };

  const handleQuoteSimilarProject = (serviceId: ServiceId, projectTitle: string) => {
    setPreselectedService(serviceId);
    setReferenceNote(projectTitle);
    setSelectionVersion((v) => v + 1);
    scrollToQuote();
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <a
        href="#inicio"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[#0F172A] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Ir al contenido principal
      </a>

      <Navbar activeSection={activeSection} />

      <main>
        <HeroSection />
        <ServicesSection onRequestQuoteForService={handleRequestQuoteForService} />
        <PortfolioSection onQuoteSimilarProject={handleQuoteSimilarProject} />
        <QuoteSection
          preselectedService={preselectedService}
          referenceNote={referenceNote}
          selectionVersion={selectionVersion}
        />
        <ContactSection />
      </main>

      <Footer />
      <ChatAssistant />
    </div>
  );
}

export default App;
