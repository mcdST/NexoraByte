import { useEffect, useRef, useState, type FormEvent } from 'react';
import { MessageSquare, Send, X } from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  actionHref?: string;
  actionLabel?: string;
}

interface QuickTopic {
  id: string;
  label: string;
  question: string;
  answer: string;
  actionHref?: string;
  actionLabel?: string;
}

const QUICK_TOPICS: QuickTopic[] = [
  {
    id: 'normas',
    label: 'Normas TIA/ISO',
    question: '¿Qué normas ANSI/TIA e ISO aplica NEXORA BYTE S.A.?',
    answer:
      'Ejecutamos cada proyecto bajo estándares ANSI/TIA-568 (Cat 6A 10G), TIA-569 (canalizaciones), TIA-606 (etiquetado termoplástico), TIA-607 (puesta a tierra < 5 Ω), TIA-942 (cuartos MDF/IDF y sellado UL 1479), además de ISO/IEC 11801, ISO/IEC 27001 en ciberseguridad e ISO 31000 en gestión de riesgos.',
    actionHref: '#inicio',
    actionLabel: 'Ver barra de estándares',
  },
  {
    id: 'garantia',
    label: 'Garantía 25 años',
    question: '¿Cómo funciona la garantía de 25 años?',
    answer:
      'Nuestra garantía estructural de 25 años cubre el 100% de los enlaces pasivos de cobre Cat 6A y fibra óptica OM4 tras certificar individualmente cada punto con Fluke DSX-8000 y entregar planos As-Built. Los equipos activos y la mano de obra cuentan con garantía directa de 12 meses.',
    actionHref: '#servicios',
    actionLabel: 'Ver Certificación Fluke',
  },
  {
    id: 'brisas',
    label: 'Proyecto Brisas del Golf',
    question: 'Cuéntame sobre el proyecto Brisas del Golf',
    answer:
      'Para GRUPO NOVA en Brisas del Golf (10 niveles, 40 oficinas) diseñamos e implementamos 490 enlaces Cat 6A, 1,200 m de fibra OM4, 21 cuartos MDF/IDF, 5 VLANs seguras con FortiGate 60F y respaldo UPS. Se ejecutó en 60 días llave en mano con presupuesto auditado de $132,090.27 USD (ITBMS 7% incluido).',
    actionHref: '#portafolio',
    actionLabel: 'Explorar caso de estudio',
  },
  {
    id: 'cotizar',
    label: 'Solicitar cotización',
    question: '¿Cómo puedo solicitar una cotización?',
    answer:
      'Puedes usar nuestro cotizador interactivo en la sección Cotización eligiendo Partida A (~$186.88 USD/pto) o Llave en Mano (~$269.57 USD/pto), puntos Cat 6A y cuartos IDF. Al enviar el formulario obtendrás un ticket NB-COT-2026-XXXX y nuestra respuesta formal en menos de 24 horas hábiles.',
    actionHref: '#cotizacion',
    actionLabel: 'Ir al cotizador',
  },
  {
    id: 'sla',
    label: 'Tiempos SLA',
    question: '¿Cuáles son los tiempos de respuesta SLA?',
    answer:
      'Manejamos 4 niveles SLA: Severidad 1 Crítica (respuesta ≤ 1 h / resolución ≤ 4 h, 24/7 en el +507 6400-8899), Severidad 2 Alta (≤ 2 h / ≤ 8 h), Severidad 3 Media (≤ 4 h / ≤ 24 h) y Severidad 4 Baja (≤ 24 h / ≤ 48 h).',
    actionHref: '#contacto',
    actionLabel: 'Ver tabla SLA y contacto',
  },
];

function matchResponse(input: string): Omit<ChatMessage, 'id' | 'sender'> {
  const normalized = input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

  if (
    normalized.includes('norma') ||
    normalized.includes('tia') ||
    normalized.includes('iso') ||
    normalized.includes('estandar')
  ) {
    const topic = QUICK_TOPICS[0];
    return { text: topic.answer, actionHref: topic.actionHref, actionLabel: topic.actionLabel };
  }
  if (
    normalized.includes('garantia') ||
    normalized.includes('25') ||
    normalized.includes('fluke') ||
    normalized.includes('certific')
  ) {
    const topic = QUICK_TOPICS[1];
    return { text: topic.answer, actionHref: topic.actionHref, actionLabel: topic.actionLabel };
  }
  if (
    normalized.includes('brisas') ||
    normalized.includes('nova') ||
    normalized.includes('vlan') ||
    normalized.includes('proyecto') ||
    normalized.includes('132')
  ) {
    const topic = QUICK_TOPICS[2];
    return { text: topic.answer, actionHref: topic.actionHref, actionLabel: topic.actionLabel };
  }
  if (
    normalized.includes('cotiz') ||
    normalized.includes('precio') ||
    normalized.includes('costo') ||
    normalized.includes('partida') ||
    normalized.includes('presupuesto') ||
    normalized.includes('itbms')
  ) {
    const topic = QUICK_TOPICS[3];
    return { text: topic.answer, actionHref: topic.actionHref, actionLabel: topic.actionLabel };
  }
  if (
    normalized.includes('sla') ||
    normalized.includes('soporte') ||
    normalized.includes('severidad') ||
    normalized.includes('emergencia') ||
    normalized.includes('telefono') ||
    normalized.includes('contacto')
  ) {
    const topic = QUICK_TOPICS[4];
    return { text: topic.answer, actionHref: topic.actionHref, actionLabel: topic.actionLabel };
  }

  return {
    text: 'Puedo ayudarte con información sobre nuestras normas ANSI/TIA e ISO, la garantía estructural de 25 años, el caso de estudio Brisas del Golf (Grupo Nova), cotizaciones referenciales en Panamá o tiempos SLA. Selecciona uno de los temas rápidos o escribe tu consulta específica.',
    actionHref: '#cotizacion',
    actionLabel: 'Ir al formulario de cotización',
  };
}

export function ChatAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'bot',
      text: 'Hola, soy el asistente virtual de NEXORA BYTE S.A. ¿En qué tema técnico o comercial puedo orientarte hoy?',
    },
  ]);

  const scrollEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const handleTopicClick = (topic: QuickTopic) => {
    const timestamp = Date.now();
    setMessages((prev) => [
      ...prev,
      { id: `u-${timestamp}`, sender: 'user', text: topic.question },
      {
        id: `b-${timestamp + 1}`,
        sender: 'bot',
        text: topic.answer,
        actionHref: topic.actionHref,
        actionLabel: topic.actionLabel,
      },
    ]);
  };

  const handleSend = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleaned = inputValue.trim();
    if (!cleaned) return;

    const reply = matchResponse(cleaned);
    const timestamp = Date.now();
    setMessages((prev) => [
      ...prev,
      { id: `u-${timestamp}`, sender: 'user', text: cleaned },
      { id: `b-${timestamp + 1}`, sender: 'bot', ...reply },
    ]);
    setInputValue('');
  };

  return (
    <div className="no-print fixed right-4 bottom-4 z-40 sm:right-6 sm:bottom-6">
      {isOpen ? (
        <div
          role="dialog"
          aria-label="Asistente virtual de NEXORA BYTE S.A."
          className="flex h-[480px] max-h-[80vh] w-[calc(100vw-2rem)] max-w-[360px] flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl"
        >
          {/* Chat Header */}
          <div className="flex items-center justify-between gap-3 bg-[#0F172A] px-4 py-3.5 text-white">
            <div>
              <p className="text-sm font-bold text-white">
                Asistente NEXORA BYTE
              </p>
              <p className="text-[11px] text-[#06B6D4]">
                Consultas sobre redes, normas y SLA
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Cerrar asistente virtual"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-3 overflow-y-auto bg-[#F8FAFC] p-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.sender === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[88%] rounded-xl px-3.5 py-2.5 text-xs leading-relaxed sm:text-[13px] ${
                    msg.sender === 'user'
                      ? 'bg-[#1B365D] text-white'
                      : 'border border-slate-200 bg-white text-slate-800'
                  }`}
                >
                  <p>{msg.text}</p>
                  {msg.actionHref && msg.actionLabel && (
                    <a
                      href={msg.actionHref}
                      onClick={() => setIsOpen(false)}
                      className="mt-2 inline-block text-xs font-bold text-[#0E7490] underline underline-offset-2 hover:text-[#1B365D]"
                    >
                      {msg.actionLabel}
                    </a>
                  )}
                </div>
              </div>
            ))}
            <div ref={scrollEndRef} />
          </div>

          {/* Quick Topic Buttons */}
          <div className="border-t border-slate-200 bg-white px-3 py-2.5">
            <div className="flex flex-wrap gap-1.5">
              {QUICK_TOPICS.map((topic) => (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => handleTopicClick(topic)}
                  className="rounded-md border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 text-[11px] font-semibold text-[#1B365D] whitespace-nowrap transition-colors hover:border-[#0E7490] hover:text-[#0E7490]"
                >
                  {topic.label}
                </button>
              ))}
            </div>
          </div>

          {/* Text Input */}
          <form
            onSubmit={handleSend}
            className="flex items-center gap-2 border-t border-slate-200 bg-white p-3"
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Escribe tu consulta..."
              aria-label="Escribe tu consulta al asistente virtual"
              className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-[#0F172A] placeholder:text-slate-400 focus:border-[#0E7490]"
            />
            <button
              type="submit"
              aria-label="Enviar mensaje"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#1B365D] text-white transition-colors hover:bg-[#0F172A]"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Abrir asistente virtual de NEXORA BYTE"
          className="inline-flex h-12 items-center gap-2 rounded-full bg-[#1B365D] px-4 text-sm font-semibold text-white shadow-lg transition-colors duration-150 hover:bg-[#0F172A]"
        >
          <MessageSquare className="h-4 w-4 text-[#06B6D4]" aria-hidden="true" />
          <span className="hidden sm:inline whitespace-nowrap">Asistente</span>
        </button>
      )}
    </div>
  );
}
